import {useEffect,useId,useMemo,useRef,useState} from 'react';
import {downloadFile,downloadSvg,type LabProps} from '../../lib/projects';
import {isDraft,methods,presets,solveOde,type OdeProject} from './engine';
import './ode.css';

const palette=['#a74926','#3653ac','#087254','#362737'];
const dashed=['6 4','2 3','','11 3 2 3'];
function display(value:number) {
  if (!Number.isFinite(value)) return 'Oltre la scala';
  const magnitude = Math.abs(value);
  if (magnitude >= 1e8 || (magnitude > 0 && magnitude < 1e-5)) return value.toExponential(5).replace('.', ',');
  return value.toLocaleString('it-IT',{maximumSignificantDigits:6});
}
type Solution=ReturnType<typeof solveOde>;

function Plot({result,hidden}:{result:Solution;hidden:ReadonlySet<string>}) {
  const chart=useRef<SVGSVGElement>(null), title=useId(), description=useId();
  const allSeries:Array<{name:string;values:Array<number|null>;index:number}>=result.trajectories.map((s,index)=>({...s,index}));
  if(result.comparison) allSeries.push({name:'Confronto',values:result.comparison,index:result.trajectories.length});
  const series=allSeries.filter(s=>!hidden.has(s.name));
  const finite=series.flatMap(s=>s.values.filter((v):v is number=>v!==null));
  const magnitude=finite.length?(Math.max(...finite.map(Math.abs))||1):1;
  let low=finite.length?Math.min(...finite)/magnitude:-1,high=finite.length?Math.max(...finite)/magnitude:1;
  if(low===high){
    const limit=Number.MAX_VALUE/magnitude;
    low=Math.max(-limit,low-.1);high=Math.min(limit,high+.1);
  }
  const x=(i:number)=>77+i*546/(result.times.length-1);
  const y=(v:number)=>216-(v/magnitude-low)*179/(high-low);
  return <div className="ode-plot"><div className="ode-plot-scroll" tabIndex={0} role="region" aria-label="Vista scorrevole delle traiettorie">
    <svg ref={chart} viewBox="0 0 660 296" role="img" aria-labelledby={title} aria-describedby={description} xmlns="http://www.w3.org/2000/svg"
      fontFamily="system-ui, sans-serif" fontSize="13" fill="#243e35">
    <title id={title}>Traiettorie numeriche in funzione del tempo</title>
    <desc id={description}>Tempo t sull’asse orizzontale e valore y sull’asse verticale. Serie {series.map(s=>s.name).join(', ')}. I valori di ciascun passo sono consultabili nella tabella.</desc>
    <rect width="660" height="296" fill="#ffffff"/>
    {Array.from({length:5},(_,i)=>{const v=low+(high-low)*i/4, py=216-i*179/4;
      return <g key={i}><line x1="77" x2="623" y1={py} y2={py} stroke="#ccd8d2"/><text x="70" y={py+4} textAnchor="end">{display(v*magnitude)}</text></g>;})}
    {[0,1,2,3,4].map(i=>{const k=Math.round((result.times.length-1)*i/4);return <g key={i}>{(i===0 || k!==Math.round((result.times.length-1)*(i-1)/4)) && <text x={x(k)} y="237" textAnchor="middle">{display(result.times[k])}</text>}</g>})}
    <path d="M77 35V216H625" fill="none" stroke="#4d6258"/><text x="72" y="22">y</text><text x="638" y="236">t</text>
    {series.map(({values,name,index})=>{let gap=true;let path='';values.forEach((v,i)=>{if(v===null){gap=true;return;}path+=(gap?'M':'L')+x(i).toFixed(2)+' '+y(v).toFixed(2)+' ';gap=false;});
      return <path key={name} d={path} stroke={palette[index]} fill="none" strokeWidth="2.5" strokeDasharray={dashed[index]}><title>{name}</title></path>;})}
    <g>{series.map((s,i)=><g key={s.name} transform={'translate('+(86+i*132)+' 270)'}>
      <line x2="29" stroke={palette[s.index]} strokeWidth="3" strokeDasharray={dashed[s.index]}/><text x="36" y="4">{s.name}</text>
    </g>)}</g>
  </svg></div>
    <button type="button" className="button secondary" onClick={()=>{if(chart.current)downloadSvg(chart.current,'traiettorie-ode.svg');}}>Esporta grafico SVG</button></div>;
}
function valid(raw:unknown){if(!isDraft(raw))return false;try {solveOde(raw);return true;} catch{return false;}}
export default function OdeLab({project,preset,onValidate,onProjectChange}:LabProps) {
  const initialPreset=preset&&Object.hasOwn(presets,preset)?preset:'decadimento';
  const [model,setModel]=useState<OdeProject>(()=>isDraft(project)?project:presets[initialPreset].model);
  const [example,choose]=useState(initialPreset);
  const [hidden,setHidden]=useState<Set<string>>(()=>new Set());
  const parsed=useMemo(()=>{try{return {result:solveOde(model)};}catch(error){return {issue:(error as Error).message};}},[model]);
  useEffect(()=>onValidate(valid),[onValidate]);
  useEffect(()=>onProjectChange(model),[model,onProjectChange]);
  const result=parsed.result;
  const field=(key:keyof OdeProject,name:string)=><label className="field" key={key}>{name}<input maxLength={key==='rhs'||key==='reference'?600:32} value={model[key]} onChange={e=>setModel({...model,[key]:e.target.value})}/></label>;
  function toggleSeries(name:string){
    setHidden(prev=>{const next=new Set(prev);if(next.has(name))next.delete(name);else next.add(name);return next;});
  }
  function scaleSteps(factor:number){
    const current=Number(model.count.trim());
    if(!Number.isInteger(current)||current<1) return;
    const next=Math.max(1,Math.min(500,Math.round(current*factor)));
    if(next!==current) setModel({...model,count:String(next)});
  }
  function csv(){
    if(!result)return;
    const headers=['t',...methods,...(result.comparison?['Confronto']:[])];
    const rows=result.times.map((t,i)=>[t,...result.trajectories.map(s=>s.values[i]??''),...(result.comparison?[result.comparison[i]??'']:[])].join(';'));
    downloadFile('equazioni-differenziali.csv','\uFEFF'+[headers.join(';'),...rows].join('\r\n'),'text/csv;charset=utf-8');
  }
  const visibleNames=[...methods,...(result?.comparison?['Confronto']:[])];
  return <div className="ode-lab"><section className="lab-panel"><h2>Problema di Cauchy</h2>
    <div className="ode-presets"><label className="field">Esempio<select value={example} onChange={e=>choose(e.target.value)}>{Object.entries(presets).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
    <button type="button" className="button secondary" onClick={()=>{setModel({...presets[example].model});setHidden(new Set());}}>Carica esempio</button></div>
    <div className="ode-inputs">{field('rhs','Derivata f(t, y)')}{field('reference','Curva di confronto g(t), facoltativa')}{field('initial','Valore iniziale y₀')}{field('start','Tempo iniziale')}{field('end','Tempo finale')}{field('count','Numero di passi')}</div></section>
    {parsed.issue && <p className="notice" role="alert">{parsed.issue}</p>}
    {result && <section className="lab-panel"><h2>Confronto dei metodi</h2>
    <div className="lab-actions"><p style={{margin:0}}>Passo h = {display(result.h)}.</p>
      <button type="button" className="button secondary" disabled={result.times.length-1>=500} onClick={()=>scaleSteps(2)}>Dimezza passo (×2)</button>
      <button type="button" className="button secondary" disabled={result.times.length-1<=1} onClick={()=>scaleSteps(0.5)}>Raddoppia passo (÷2)</button>
    </div>
    <div className="lab-actions" role="group" aria-label="Serie visibili nel grafico" style={{marginTop:8}}>
      {visibleNames.map(name=><label key={name} style={{display:'inline-flex',alignItems:'center',gap:5,fontSize:14}}>
        <input type="checkbox" checked={!hidden.has(name)} onChange={()=>toggleSeries(name)}/>{name}
      </label>)}
    </div>
    {result.warnings.map(msg=><p key={msg} className="notice" role="status">{msg}</p>)}<Plot result={result} hidden={hidden}/>
    <div className="ode-scroll" tabIndex={0} role="region" aria-label="Valori finali dei metodi">
      <table><caption>Valori al tempo finale {display(result.times.at(-1)!)}</caption><thead><tr><th scope="col">Metodo</th><th scope="col">Valore finale</th>{result.comparison && <th scope="col">Scarto assoluto da g(t)</th>}</tr></thead><tbody>
      {result.trajectories.map(s=>{const v=s.values[result.times.length-1],reference=result.comparison?.at(-1);return <tr key={s.name}><th scope="row">{s.name}</th><td>{v===undefined?'Interrotto':display(v)}</td>{result.comparison&&<td>{v===undefined || reference==null?'—':display(Math.abs(v-reference))}</td>}</tr>;})}</tbody></table>
    </div>
    <details><summary>Tabella di tutti i passi</summary><div className="ode-scroll"><table><thead><tr>{['t',...methods,...(result.comparison?['Confronto']:[])].map(v=><th key={v}>{v}</th>)}</tr></thead><tbody>
    {result.times.map((t,i)=><tr key={i}><th>{display(t)}</th>{result.trajectories.map(s=><td key={s.name}>{s.values[i]===undefined?'—':display(s.values[i])}</td>)}{result.comparison && <td>{result.comparison[i]===null?'—':display(result.comparison[i]!)}</td>}</tr>)}</tbody></table></div></details>
    <button className="button secondary" onClick={csv}>Esporta valori CSV</button></section>}</div>;
}
