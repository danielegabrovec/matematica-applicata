import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { Box, ChartSpline, Download, Plus, RotateCcw, X } from 'lucide-react';
import { decimal, downloadFile, downloadSvg, type LabProps } from '../../lib/projects';
import Graph3D, { colors, type SurfaceResult } from './Graph3D';
import { defaultGraph, scale, validGraph, type GraphProject, type GraphResult, type Point } from './engine';
import './graph.css';

const w = 720, h = 365;
const x0 = 63, x1 = 685, y0 = 318, y1 = 25;
const lerp = (ratio: number, min: number, max: number) => min + ratio * (max - min);
function ticks(min: number, max: number, count: number) {
  const value = (max - min) / count;
  const factor = 10 ** Math.floor(Math.log10(value));
  const gap = ([1,2,2.5,5,10].find((v) => v >= value / factor) ?? 10) * factor;
  const first = Math.ceil(min/gap - 1e-10);
  const last = Math.floor(max/gap + 1e-10);
  return Array.from({length: Math.min(20, Math.max(0,last-first+1))}, (_,i) => {
    const v = (first+i) * gap;
    return Math.abs(v) < 1e-12 * Math.max(1, Math.abs(max - min)) ? 0 : v;
  });
}
function BoundField({ label, value, commit }: { label: string; value: number; commit: (value: number) => void }) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => { setDraft(String(value)); }, [value]);
  function apply() {
    const cleaned = draft.trim().replace(',', '.').replace(/−/g, '-');
    const parsed = Number(cleaned);
    if (cleaned && Number.isFinite(parsed) && Math.abs(parsed) <= 1e9) {
      if (parsed !== value) commit(parsed);
      setDraft(String(parsed));
    } else {
      setDraft(String(value));
    }
  }
  return <label className="field">{label}<input type="text" inputMode="decimal" value={draft}
    onChange={(e) => setDraft(e.target.value)} onBlur={apply}
    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); apply(); } if (e.key === 'Escape') setDraft(String(value)); }}/></label>;
}
function Plot({ project, result, onCursor, slice = false }: {
  project: GraphProject; result: GraphResult; onCursor: (value: number) => void; slice?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const clip = useId();
  const { xMin, xMax, cursorX } = project;
  const yMin = result.mode === '2d' ? result.yMin : result.zMin, yMax = result.mode === '2d' ? result.yMax : result.zMax;
  const px = (value: number) => lerp(scale(value, xMin,xMax),x0,x1);
  const py = (value: number) => lerp(scale(value, yMin,yMax),y0,y1);
  const curves = result.mode === '2d' ? result.curves : result.surfaces.map((surface) => ({ ...surface, segments: surface.slice }));
  const guideX = px(cursorX);
  const primary = result.mode === '2d' ? result.curves[0] : undefined;
  const secant = primary?.secant;
  const tangent = primary?.tangent;
  function draw(points: Point[]) {
    return points.map(([x,y],i) => (i ? 'L' : 'M') + px(x).toFixed(2) + ',' + Math.max(-1e5, Math.min(1e5,py(y))).toFixed(2)).join(' ');
  }
  return <div className="graph-plot">
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={slice ? 'Grafico della sezione a y costante' : 'Grafico delle funzioni nel piano cartesiano'}
      onPointerDown={(event) => {
        const matrix = event.currentTarget.getScreenCTM();
        if (matrix) {
          const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
          if (p.x >= x0 && p.x <= x1 && p.y >= y1 && p.y <= y0) onCursor(lerp(scale(p.x,x0,x1),xMin,xMax));
        }
      }}>
      <defs><clipPath id={clip}><rect x={x0} y={y1} width={x1-x0} height={y0-y1}/></clipPath></defs>
      <rect x="0" y="0" width={w} height={h} fill="#f8fbff" rx="9"/>
      <g fill="#4b6083" fontSize="12" fontFamily="Source Sans 3 Variable, system-ui, sans-serif">
        {ticks(xMin,xMax,9).map((x) => <g key={x}><line x1={px(x)} y1={y1} x2={px(x)} y2={y0} stroke={x === 0 ? '#97afd0' : '#dce7f6'}/><text x={px(x)} y={y0+19} textAnchor="middle">{decimal(x,4)}</text></g>)}
        {ticks(yMin,yMax,7).map((y) => <g key={y}><line x1={x0} y1={py(y)} x2={x1} y2={py(y)} stroke={y === 0 ? '#97afd0' : '#dce7f6'}/><text x={x0-8} y={py(y)+4} textAnchor="end">{decimal(y,4)}</text></g>)}
        <text x={x1+7} y={y0+19}>x</text><text x={x0-7} y={y1-7} textAnchor="end">{slice ? 'z' : 'y'}</text>
      </g>
      <g clipPath={'url(#'+clip+')'}>
        <line x1={guideX} x2={guideX} y1={y1} y2={y0} stroke="#536e95" strokeDasharray="4 5"/>
        {tangent && primary?.value != null && <line
          x1={px(xMin)} y1={Math.max(-1e5, Math.min(1e5, py(primary.value + tangent.slope * (xMin - cursorX))))}
          x2={px(xMax)} y2={Math.max(-1e5, Math.min(1e5, py(primary.value + tangent.slope * (xMax - cursorX))))}
          stroke="#13795b" strokeWidth="1.9" strokeDasharray="5 3"/>}
        {secant && primary?.value != null && <g stroke="#a64e28" strokeWidth="2">
          <line x1={guideX} y1={py(primary.value)} x2={px(secant.x)} y2={py(secant.y)} strokeDasharray="7 4"/>
          <circle cx={px(secant.x)} cy={py(secant.y)} r="5" fill="#fff"/>
        </g>}
        {curves.map((curve,index) => <g key={curve.id} stroke={colors[index]}>
          {curve.segments.map((segment,i) => <path key={i} d={draw(segment)} fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />)}
          {curve.value !== null && <circle cx={guideX} cy={py(curve.value)} r="4.5" fill={colors[index]} stroke="white" strokeWidth="1.4"/>}
        </g>)}
      </g>
      <rect x={x0} y={y1} width={x1-x0} height={y0-y1} fill="none" stroke="#9cb3d1"/>
    </svg>
    {result.mode==='2d' && project.showTangent && <p className="secant-reading" role="status">{tangent && primary?.value!=null ?
      'Tangente stimata in ('+decimal(cursorX)+'; '+decimal(primary.value)+'): pendenza f′(x) ≈ '+decimal(tangent.slope)+'.' :
      'Tangente non determinabile in modo regolare al punto scelto.'}</p>}
    {result.mode==='2d' && project.secantX!==undefined && <p className="secant-reading" role="status">{secant && primary?.value!=null ?
      'Sulla prima curva, da ('+decimal(cursorX)+'; '+decimal(primary.value)+') a ('+decimal(secant.x)+'; '+decimal(secant.y)+'), la pendenza media Δy/Δx vale '+decimal(secant.slope)+'.' :
      'Scegli due ascisse distinte sullo stesso tratto disegnato.'}</p>}
    <button className="button secondary" type="button" onClick={() => ref.current && downloadSvg(ref.current, slice ? 'sezione.svg' : 'grafico.svg')}><Download size={14}/> Esporta SVG</button>
  </div>;
}

function Contours({ result, project, onPoint }: { result: SurfaceResult; project: GraphProject; onPoint: (x:number,y:number)=>void }) {
  const paths = useMemo(() => {
    const surface = result.surfaces.find((entry) => entry.faces.length);
    if (!surface) return [];
    const { steps, zMin, zMax } = result;
    const stride = steps + 1;
    const values = surface.values;
    return Array.from({length: 8}, (_,i) => {
      const level = lerp((i+1)/9,zMin,zMax);
      const segments: string[] = [];
      for (let row=0; row<steps; row++) for (let col=0; col<steps; col++) {
        const index = row*stride+col;
        const corners = [
          [col,row,values[index]], [col+1,row,values[index+1]], [col+1,row+1,values[index+stride+1]], [col,row+1,values[index+stride]],
        ] as [number, number, number | null][];
        if (corners.some((corner) => corner[2] === null)) continue;
        const pairs: Point[] = [];
        for (let edge = 0; edge < 4; edge++) {
          const [x,y,a] = corners[edge], [x2,y2,b] = corners[(edge+1)%4];
          if (a === null || b === null || (a >= level) === (b >= level) || Math.abs(a-b)> (zMax-zMin)*.65) continue;
          const ratio = (level-a)/(b-a);
          pairs.push([41+300*lerp(ratio,x,x2)/steps,197-172*lerp(ratio,y,y2)/steps]);
        }
        if (pairs.length >= 2) {
          for (let at = 0; at+1 < pairs.length; at += 2) {
            const pair = pairs.slice(at,at+2).map(([x,y])=>x.toFixed(1)+','+y.toFixed(1));
            segments.push('M'+pair[0]+'L'+pair[1]);
          }
        }
      }
      return { level, path: segments.join('') };
    });
  }, [result]);
  const ref = useRef<SVGSVGElement>(null);
  return <div className="graph-plot">
    <svg ref={ref} viewBox="0 0 365 230" role="img" aria-label="Curve di livello della prima superficie" onPointerDown={event=>{
      const matrix=event.currentTarget.getScreenCTM();
      if (!matrix) return;
      const p=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
      if(p.x>=41 && p.x<=341 && p.y>=25 && p.y<=197) onPoint(lerp((p.x-41)/300,project.xMin,project.xMax),lerp((197-p.y)/172,project.yMin,project.yMax));
    }}>
      <rect width="365" height="230" rx="8" fill="#f8fbff"/>
      <rect x="41" y="25" width="300" height="172" fill="#f2f7ff" stroke="#a2b8d9"/>
      {paths.map(({level,path},index)=> <path key={level} d={path} fill="none" stroke={`hsl(${226-6*index} 62% ${36+index*3}%)`} strokeWidth="1.4"><title>Quota {decimal(level)}</title></path>)}
      <path d={`M41,${197-172*scale(project.cursorY,project.yMin,project.yMax)}H341`} stroke="#4b638a" strokeDasharray="4 4"/>
      <circle cx={41+300*scale(project.cursorX,project.xMin,project.xMax)} cy={197-172*scale(project.cursorY,project.yMin,project.yMax)} r="3.8" fill="#163f94"/>
      <g fill="#4b6083" fontSize="12" fontFamily="system-ui"><text x="347" y="212">x</text><text x="27" y="22">y</text>
      <text x="41" y="215">{decimal(project.xMin,4)}</text><text x="341" y="215" textAnchor="end">{decimal(project.xMax,4)}</text>
      <text x="36" y="199" textAnchor="end">{decimal(project.yMin,4)}</text><text x="36" y="38" textAnchor="end">{decimal(project.yMax,4)}</text></g>
    </svg>
    <p className="contour-hint">Tocca una posizione per spostare la sezione. Da tastiera usa i cursori x e y.</p>
    <details className="contour-key"><summary>Quote delle isolinee</summary><ul>{paths.map(({level,path},i)=>path && <li key={level}><i style={{background:'hsl('+(226-6*i)+' 62% '+(36+i*3)+'%)'}}/>{decimal(level,4)}</li>)}</ul></details>
    <button className="button secondary" type="button" onClick={() => ref.current && downloadSvg(ref.current, 'curve-di-livello.svg')}><Download size={14}/> Esporta SVG</button>
  </div>;
}

export default function GraphLab({ project, preset, onProjectChange, onValidate }: LabProps) {
  const [model, setModel] = useState(() => validGraph(project) ? project : defaultGraph(preset));
  const [rendered, setRendered] = useState<{ result: GraphResult; project: GraphProject }>();
  const [error, setError] = useState('');
  const worker = useRef<Worker | null>(null);
  const serial = useRef(0);
  const pending = useRef(model);
  const is3d = model.mode === '3d';
  const key = is3d ? 'surfaces' : 'curves';
  const formulas = model[key];
  useEffect(() => { onValidate(validGraph); }, [onValidate]);
  useEffect(() => { onProjectChange(model); }, [model,onProjectChange]);
  useEffect(() => {
    const instance = new Worker(new URL('./graph.worker.ts', import.meta.url), { type: 'module' });
    worker.current = instance;
    instance.onmessage = ({ data }) => {
      if (data.id !== serial.current) return;
      setError(data.error ?? '');
      setRendered(data.result ? { result: data.result, project: pending.current } : undefined);
    };
    instance.onerror = () => setError('Il motore di campionamento non è disponibile.');
    return () => { instance.terminate(); worker.current = null; };
  }, []);
  useEffect(() => {
    const id = ++serial.current;
    pending.current = model;
    const timer = setTimeout(() => worker.current?.postMessage({ id, project: model }), 55);
    return () => clearTimeout(timer);
  }, [model]);
  function set(patch: Partial<GraphProject>) { setModel((current) => ({ ...current, ...patch })); }
  function setBound(field: 'xMin' | 'xMax' | 'yMin' | 'yMax', value: number) {
    if (!Number.isFinite(value) || Math.abs(value) > 1e9) return;
    setModel((current) => {
      const next = { ...current, [field]: value };
      next.cursorX = Math.max(next.xMin, Math.min(next.xMax,next.cursorX));
      if (next.secantX !== undefined) next.secantX = Math.max(next.xMin,Math.min(next.xMax,next.secantX));
      next.cursorY = Math.max(next.yMin, Math.min(next.yMax,next.cursorY));
      return next;
    });
  }
  function bound(label: string, field: 'xMin'|'xMax'|'yMin'|'yMax'): ReactNode {
    return <BoundField key={field} label={label} value={model[field]} commit={(v) => setBound(field, v)}/>;
  }
  const result = rendered?.result.mode === model.mode ? rendered.result : undefined;
  const view = rendered?.project ?? model;
  function exportData() {
    if (!result) return;
    if (result.mode === '2d') {
      const lines = result.curves.flatMap((curve) => curve.segments.flatMap((part,i) => part.map(([x,y])=>[curve.id,i,x,y].join(','))));
      downloadFile('curve.csv','\uFEFF'+['curva,tratto,x,y',...lines].join('\r\n'),'text/csv;charset=utf-8');
    } else {
      const width = result.steps + 1;
      const lines = result.surfaces.flatMap((surface) => surface.values.flatMap((z,i) => z === null ? [] : [[surface.id,
        lerp((i%width)/result.steps,view.xMin,view.xMax), lerp(Math.floor(i/width)/result.steps,view.yMin,view.yMax), z].join(',')]));
      downloadFile('superfici.csv','\uFEFF'+['superficie,x,y,z',...lines].join('\r\n'),'text/csv;charset=utf-8');
    }
  }
  return <div className="lab graph-lab">
    <div className="lab-toolbar graph-tabs" aria-label="Tipo di grafico">
      <button type="button" className={'button '+(!is3d ? 'primary' : 'secondary')} aria-pressed={!is3d} onClick={() => set({mode:'2d'})}><ChartSpline size={17}/> Curve 2D</button>
      <button type="button" className={'button '+(is3d ? 'primary' : 'secondary')} aria-pressed={is3d} onClick={() => set({mode:'3d'})}><Box size={17}/> Superfici 3D</button>
      <button className="button secondary graph-reset" type="button" onClick={() => setModel(defaultGraph(preset))}><RotateCcw size={15}/> Ripristina</button>
    </div>
    <div className="lab-grid graph-grid">
      <section className="lab-panel">
        <h2>{is3d ? 'Superfici' : 'Funzioni'}</h2>
        <div className="lab-fields">{formulas.map((entry,index) => <div className="graph-formula-row" key={entry.id}>
          <span className="graph-dot" style={{background:colors[index]}}/>
          <label className="field"><span>{is3d ? 'z' : 'y'}{formulas.length > 1 ? ' ' + (index + 1) : ''} =</span><input
            aria-label={(is3d ? 'Formula della superficie ' : 'Formula della curva ') + (index+1)} maxLength={600} spellCheck={false} value={entry.formula}
            onChange={(event) => set({[key]:formulas.map((f) => f.id === entry.id ? {...f, formula:event.target.value} : f)})}/></label>
          {formulas.length>1 && <button type="button" className="icon-button" aria-label={'Rimuovi formula '+(index+1)} onClick={() => set({[key]:formulas.filter((f)=>f.id!==entry.id)})}><X size={16}/></button>}
        </div>)}</div>
        <button type="button" className="button secondary graph-add" disabled={formulas.length >= (is3d ? 3 : 4)} onClick={() => set({[key]:[...formulas,{id:crypto.randomUUID(),formula:is3d?'x*y':'x'}]})}><Plus size={15}/>{is3d ? 'Aggiungi superficie' : 'Aggiungi funzione'}</button>
        <p className="muted graph-hint">Usa {is3d ? 'x, y, a' : 'x e a'}, parentesi e funzioni come sin, exp e sqrt. Gli angoli sono in radianti.</p>
        <hr/>
        <h2>Dominio</h2>
        <div className="graph-bounds">{bound('x minimo','xMin')}{bound('x massimo','xMax')}
          {is3d && <>{bound('y minimo','yMin')}{bound('y massimo','yMax')}</>}</div>
        <hr/>
        <h2>Parametro e cursori</h2>
        <label className="field graph-slider"><span>Parametro a <output>{decimal(model.a)}</output></span><input type="range" min="-8" max="8" step=".05" value={model.a} onChange={(event)=>set({a:event.target.valueAsNumber})}/></label>
        {model.xMax>model.xMin && <label className="field graph-slider"><span>Coordinata x <output>{decimal(model.cursorX)}</output></span><input type="range" min={model.xMin} max={model.xMax} step={(model.xMax-model.xMin)/400} value={model.cursorX} onChange={(event)=>set({cursorX:event.target.valueAsNumber})}/></label>}
        {!is3d && model.xMax>model.xMin && <>
          <label className="secant-switch"><input type="checkbox" checked={Boolean(model.showTangent)} onChange={event=>set({showTangent:event.target.checked})}/> Mostra la tangente sulla prima curva</label>
          <label className="secant-switch"><input type="checkbox" checked={model.secantX!==undefined} onChange={event=>set({secantX:event.target.checked ? (model.cursorX>=(model.xMin+model.xMax)/2 ? model.xMin : model.xMax) : undefined})}/> Mostra la secante sulla prima curva</label>
          {model.secantX!==undefined && <label className="field graph-slider"><span>Seconda ascissa <output>{decimal(model.secantX)}</output></span><input type="range" min={model.xMin} max={model.xMax} step={(model.xMax-model.xMin)/400} value={model.secantX} onChange={e=>set({secantX:e.target.valueAsNumber})}/></label>}
        </>}
        {is3d && model.yMax>model.yMin && <label className="field graph-slider"><span>Sezione a y costante <output>{decimal(model.cursorY)}</output></span><input type="range" min={model.yMin} max={model.yMax} step={(model.yMax-model.yMin)/400} value={model.cursorY} onChange={(event)=>set({cursorY:event.target.valueAsNumber})}/></label>}
      </section>
      <section className="lab-output graph-output" aria-label="Risultati del grafico">
        <div className="graph-result-head"><h2>{is3d ? 'Vista tridimensionale' : 'Piano cartesiano'}</h2><button type="button" className="button secondary" onClick={exportData} disabled={!result}><Download size={14}/> CSV</button></div>
        {error ? <p className="lab-error" role="alert">{error}</p> : !result ? <p className="muted">Campionamento…</p> :
          <>{result.mode === '2d' ? <Plot project={view} result={result} onCursor={(value)=>set({cursorX:value})}/> :
            <><Graph3D result={result} project={view}/>
              <div className="graph-subviews"><details open><summary>Curve di livello</summary><Contours result={result} project={view} onPoint={(x,y)=>set({cursorX:x,cursorY:y})}/></details><details open><summary>Sezione a y = {decimal(view.cursorY)}</summary><Plot project={view} result={result} onCursor={(value)=>set({cursorX:value})} slice/></details></div></>}
            <div className="table-scroll graph-values">
              <table><caption>Valori al cursore</caption><thead><tr><th>Espressione</th><th>x</th>{result.mode === '3d' && <th>y</th>}<th>{result.mode === '3d' ? 'z' : 'y'}</th></tr></thead>
                <tbody>{(result.mode === '2d' ? result.curves : result.surfaces).map((entry,index)=><tr key={entry.id}>
                  <td><span className="graph-dot" style={{background:colors[index]}}/> <code>{entry.formula}</code>{entry.error && <div className="lab-error">{entry.error}</div>}</td><td>{decimal(view.cursorX)}</td>
                  {result.mode === '3d' && <td>{decimal(view.cursorY)}</td>}<td>{entry.value === null ? 'Non definito' : decimal(entry.value)}</td></tr>)}</tbody></table>
            </div>
          </>}
      </section>
    </div>
  </div>;
}
