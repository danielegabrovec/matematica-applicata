import { useEffect, useMemo, useRef, useState } from 'react';
import { downloadFile, type LabProps } from '../../lib/projects';
import {
  clampJoint, createJoint, decodeRobot, forwardKinematics, interpolate, inversePosition,
  isPlanar2R, positionJacobian, rankColumns, robotPresets,
} from './engine';
import type { Joint, JointType, RobotProject, Vec3 } from './engine';
import { quat, Scene2d, useRobotView, world } from './scene';
import './robot.css';

const axes = ['x', 'y', 'z'] as const;
const jointTypes: Record<JointType, string> = { revolute: 'Rotativo', prismatic: 'Prismatico', fixed: 'Fisso' };
const short = (n: number, decimal = 4) => Math.abs(n) < 10 ** -decimal ? '0' : Number(n.toFixed(decimal)).toString().replace('.', ',');

function valid(value: unknown) {
  try { decodeRobot(value); return true; } catch { return false; }
}

function initial(project: unknown, preset?: string) {
  if (project) return decodeRobot(project);
  return preset === 'planare' ? robotPresets.planar() : robotPresets.spatial();
}

function Numeric({ label, value, onValue }: {
  label: string; value: number; onValue: (revision: number) => void; step?: number;
}) {
  const [draft, setDraft] = useState(() => Number(value.toFixed(6)).toString());
  useEffect(() => { setDraft(Number(value.toFixed(6)).toString()); }, [value]);
  return <input className="field robot-number" aria-label={label} type="text" inputMode="decimal" value={draft}
    onChange={event => setDraft(event.target.value)}
    onKeyDown={event => {
      if (event.key === 'Enter') event.currentTarget.blur();
      if (event.key === 'Escape') setDraft(Number(value.toFixed(6)).toString());
    }}
    onBlur={() => {
      const cleaned = draft.trim().replace(',', '.').replace(/−/g, '-');
      const next = cleaned ? Number(cleaned) : NaN;
      if (Number.isFinite(next) && Math.abs(next - value) > 0.0000005) onValue(next);
      setDraft(Number(value.toFixed(6)).toString());
    }} />;
}

export default function RobotLab({ preset, project, onProjectChange, onValidate }: LabProps) {
  const [robot, setRobot] = useState(() => initial(project, preset));
  const [selected, setSelected] = useState(() => robot.joints[0].id);
  const [kind, setKind] = useState<JointType>('revolute');
  const [notice, setNotice] = useState('');
  const [solution, setSolution] = useState<ReturnType<typeof inversePosition>>();
  const [time, setTime] = useState<number>();
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const diagram = useRef<SVGSVGElement>(null);
  const active = robot.joints.find(joint => joint.id === selected);
  useEffect(() => onValidate(valid), [onValidate]);
  useEffect(() => onProjectChange(robot), [robot, onProjectChange]);

  const last = robot.waypoints.at(-1)?.time ?? 0;
  const first = robot.waypoints[0]?.time ?? 0;
  const q = useMemo(() => time === undefined ? robot.q : interpolate(robot.waypoints, time) ?? robot.q, [robot.q, robot.waypoints, time]);
  const pose = useMemo(() => forwardKinematics(robot.joints, q), [robot.joints, q]);
  const jacobian = useMemo(() => positionJacobian(robot.joints, q), [robot.joints, q]);
  const planar = isPlanar2R(robot.joints);
  const rank = rankColumns(jacobian);
  const path = useMemo(() => robot.waypoints.length < 2 ? [] : Array.from({ length: 101 }, (_, index) =>
    forwardKinematics(robot.joints, interpolate(robot.waypoints, first + (last - first) * index / 100)!).tip.position
  ), [first, last, robot.joints, robot.waypoints]);
  const { view, fallback } = useRobotView(stage, pose, robot.target, path, selected);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const start = performance.now();
    const begin = Math.min(last, time ?? first);
    function animate(now: number) {
      const next = Math.min(last, begin + (now - start) / 1000);
      setTime(next);
      if (next >= last) setPlaying(false);
      else frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing, first, last]);

  function stopPreview() { setTime(undefined); setPlaying(false); }

  function update(next: RobotProject) {
    try {
      setRobot(decodeRobot(next));
      setSolution(undefined);
      setNotice('');
      return true;
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Il modello non è valido.');
      return false;
    }
  }

  function updateJoint(id: string, patch: Partial<Joint>) {
    const joints = robot.joints.map(joint => joint.id === id ? { ...joint, ...patch } : joint);
    const adjusted = (values: number[]) => values.map((value, i) => clampJoint(joints[i], value));
    if (update({ ...robot, joints, q: adjusted(robot.q), waypoints: robot.waypoints.map(point => ({ ...point, q: adjusted(point.q) })) })) stopPreview();
  }

  function replaceJointType(joint: Joint, type: JointType) {
    const defaults = createJoint(joint.id, joint.name, type, joint.xyz, type === 'prismatic' ? [1, 0, 0] : [0, 0, 1]);
    updateJoint(joint.id, { type, min: defaults.min, max: defaults.max, axis: defaults.axis });
  }

  function selectPreset(value: string) {
    const next = value === 'vuoto'
      ? { version: 1 as const, joints: [createJoint('tool', 'Utensile', 'fixed', [0, 0, 0])], q: [0], target: [1, 0, 0] as Vec3, waypoints: [] }
      : value === 'planare' ? robotPresets.planar() : robotPresets.spatial();
    update(next);
    setSelected(next.joints[0].id);
    stopPreview();
    view.current?.preset('iso');
  }

  function addJoint() {
    const axis: Vec3 = kind === 'prismatic' ? [1, 0, 0] : [0, 0, 1];
    const joint = createJoint(crypto.randomUUID(), 'Giunto ' + (robot.joints.length + 1), kind, [0.5, 0, 0], axis);
    const index = robot.joints.at(-1)?.type === 'fixed' ? robot.joints.length - 1 : robot.joints.length;
    const addAt = <TValue,>(values: TValue[], value: TValue) => [...values.slice(0, index), value, ...values.slice(index)];
    if (update({
      ...robot, joints: addAt(robot.joints, joint), q: addAt(robot.q, 0),
      waypoints: robot.waypoints.map(point => ({ ...point, q: addAt(point.q, 0) })),
    })) { setSelected(joint.id); stopPreview(); }
  }

  function removeJoint() {
    const index = robot.joints.findIndex(joint => joint.id === selected);
    const omit = <TValue,>(values: TValue[]) => values.filter((_, i) => i !== index);
    const joints = omit(robot.joints);
    if (update({ ...robot, joints, q: omit(robot.q), waypoints: robot.waypoints.map(point => ({ ...point, q: omit(point.q) })) })) {
      setSelected(joints[Math.min(index, joints.length - 1)].id);
      stopPreview();
    }
  }

  function moveJoint(offset: -1 | 1) {
    const index = robot.joints.findIndex(joint => joint.id === selected);
    const destination = index + offset;
    if (destination < 0 || destination >= robot.joints.length) return;
    const move = <TValue,>(values: TValue[]) => {
      const copy = [...values];
      [copy[index], copy[destination]] = [copy[destination], copy[index]];
      return copy;
    };
    if (update({
      ...robot, joints: move(robot.joints), q: move(robot.q),
      waypoints: robot.waypoints.map(point => ({ ...point, q: move(point.q) })),
    })) stopPreview();
  }

  function updatePose(index: number, value: number) {
    if (update({ ...robot, q: q.map((known, i) => i === index ? clampJoint(robot.joints[i], value) : known) })) stopPreview();
  }

  function addWaypoint() {
    const waypoint = { time: robot.waypoints.length ? last + 1 : 0, q: [...q] };
    if (update({ ...robot, waypoints: [...robot.waypoints, waypoint] })) stopPreview();
  }

  function changeWaypoint(index: number, changes: Partial<RobotProject['waypoints'][number]>) {
    if (update({ ...robot, waypoints: robot.waypoints.map((point, i) => i === index ? { ...point, ...changes } : point) })) stopPreview();
  }

  function exportFormat(format: 'svg' | 'png' | 'csv') {
    if (format === 'csv') {
      const header = ['t_s', ...robot.joints.map(joint => 'q_' + joint.id + (joint.type === 'prismatic' ? '_m' : joint.type === 'revolute' ? '_rad' : '_fixed')), 'x_m', 'y_m', 'z_m', 'qx', 'qy', 'qz', 'qw'];
      const samples = robot.waypoints.length < 2 ? [{ time: time ?? first, q }] : Array.from({ length: 101 }, (_, i) => {
        const pointTime = first + (last - first) * i / 100;
        return { time: pointTime, q: interpolate(robot.waypoints, pointTime)! };
      });
      const rows = samples.map(sample => {
        const { tip } = forwardKinematics(robot.joints, sample.q);
        return [sample.time, ...sample.q, ...tip.position, ...quat(tip.rotation)].map(value => Number(value.toFixed(10))).join(',');
      });
      downloadFile('cinematica-robot.csv', '\uFEFF' + [header.join(','), ...rows].join('\r\n'), 'text/csv;charset=utf-8');
      return;
    }
    if (format === 'png' && view.current && !fallback) {
      const { renderer, scene, camera } = view.current;
      renderer.render(scene, camera);
      renderer.domElement.toBlob(blob => { if (blob) downloadFile('robot.png', blob); }, 'image/png');
      return;
    }
    if (!diagram.current) return;
    const copy = diagram.current.cloneNode(true) as SVGSVGElement;
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    copy.setAttribute('width', '620');
    copy.setAttribute('height', '366');
    const markup = new XMLSerializer().serializeToString(copy);
    if (format === 'svg') { downloadFile('robot.svg', markup, 'image/svg+xml;charset=utf-8'); return; }
    const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1240; canvas.height = 732;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(blob => { if (blob) downloadFile('robot.png', blob); }, 'image/png');
      }
      URL.revokeObjectURL(url);
    };
    image.onerror = () => { URL.revokeObjectURL(url); setNotice('Non ho potuto esportare la vista in PNG.'); };
    image.src = url;
  }

  function rotateView(mode: 'iso' | 'top') {
    const radius = Math.max(1, ...pose.frames.map(frame => world(frame.position).length()), world(robot.target).length());
    view.current?.preset(mode, radius * 1.3);
  }

  function vectorEditor(joint: Joint, key: 'axis' | 'rpy' | 'xyz', title: string, names: readonly string[] = axes) {
    return <fieldset className="robot-vector"><legend>{title}</legend>{names.map((name, index) => <label key={name}>
      <span>{name}</span><Numeric label={title + ' ' + name} value={joint[key][index]} onValue={value => {
        const copy: Vec3 = [...joint[key]];
        copy[index] = value;
        updateJoint(joint.id, { [key]: copy });
      }} />
    </label>)}</fieldset>;
  }


  return <section className="lab robot-studio">
    <div className="lab-head">
      <div>
        <h2 className="lab-title">Cinematica robotica</h2>
        <p className="muted">Modifica i giunti, risolvi la posizione e riproduci una traiettoria.</p>
      </div>
      <div className="lab-toolbar">
        <label>Modello <select className="field" value="" onChange={event => selectPreset(event.target.value)}>
          <option value="" disabled>Carica un modello</option><option value="planare">Braccio planare 2R</option><option value="spaziale">Manipolatore spaziale</option><option value="vuoto">Catena minima</option>
        </select></label>
        <button className="button secondary" onClick={() => exportFormat('svg')}>SVG</button>
        <button className="button secondary" onClick={() => exportFormat('png')}>PNG</button>
        <button className="button secondary" onClick={() => exportFormat('csv')}>CSV</button>
      </div>
    </div>
    {notice && <p className="lab-status" role="status">{notice}</p>}
    <div className="robot-workbench">
      <div className="robot-main">
        <section className="lab-panel robot-scene">
          <header className="robot-heading">
            <h2>Manipolatore</h2>
            <div className="lab-actions">
              <button className="button secondary" disabled={fallback} onClick={() => rotateView('iso')}>Isometrica</button>
              <button className="button secondary" disabled={fallback} onClick={() => rotateView('top')}>Dall’alto</button>
            </div>
          </header>
          <div className="robot-visual" ref={stage}>
            {fallback && <Scene2d pose={pose} target={robot.target} path={path} />}
            <div className="robot-axes-key"><span>X</span><span>Y</span><span>Z</span></div>
          </div>
          <div hidden><Scene2d svgRef={diagram} pose={pose} target={robot.target} path={path} /></div>
          <div className="robot-metrics">
            {pose.tip.position.map((value, i) => <div key={i}><span>Utensile · {axes[i]}</span><strong>{short(value)} <small>m</small></strong></div>)}
            <div><span>Rango Jacobiano</span><strong>{rank}{(() => {
              const movable = robot.joints.filter(joint => joint.type !== 'fixed').length;
              const maxRank = planar ? 2 : Math.min(3, movable);
              return maxRank > 0 && rank < maxRank ? <small> · singolare</small> : null;
            })()}</strong></div>
          </div>
          <p className="muted robot-help">{fallback ? 'Vista in proiezione. La cinematica e la traiettoria restano disponibili.' : 'Trascina per ruotare, scorri per ingrandire. Gli assi colorati indicano l’orientamento locale dell’utensile.'}</p>
        </section>
        <div className="robot-results">
          <section className="lab-panel robot-articulation">
            <h2>Coordinate articolari</h2>
            <div className="robot-sliders">
              {robot.joints.map((joint, i) => joint.type !== 'fixed' && <div className="robot-slider" key={joint.id}>
                <label htmlFor={`joint-${joint.id}`}>{joint.name}</label>
                <input id={`joint-${joint.id}`} type="range" min={joint.min} max={joint.max} step="0.01" value={q[i]} onChange={event => updatePose(i, Number(event.target.value))} />
                <Numeric label={joint.name + ' in ' + (joint.type === 'revolute' ? 'radianti' : 'metri')} value={q[i]} step={0.01} onValue={value => updatePose(i, value)} />
                <span>{joint.type === 'revolute' ? 'rad' : 'm'}</span>
              </div>)}
            </div>
            <details className="robot-jacobian"><summary>Jacobiano della posizione</summary>
              <div className="table-scroll"><table><thead><tr><th></th>{robot.joints.map(joint => <th key={joint.id}>{joint.name}</th>)}</tr></thead>
                <tbody>{axes.map((axis, row) => <tr key={axis}><th>{axis}</th>{jacobian.map((column, i) => <td key={robot.joints[i].id}>{short(column[row])}</td>)}</tr>)}</tbody>
              </table></div>
            </details>
          </section>
          <section className="lab-panel robot-inverse">
            <h2>Cinematica inversa</h2>
            <p className="muted robot-help">Bersaglio dell’utensile rispetto alla base, in metri.</p>
            <div className="robot-vector">{axes.map((axis, i) => <label key={axis}><span>{axis}</span>
              <Numeric label={axis + ' del bersaglio'} value={robot.target[i]} onValue={value => {
                const target: Vec3 = [...robot.target]; target[i] = value; update({ ...robot, target });
              }} />
            </label>)}</div>
            <div className="lab-actions">
              <button className="button primary" onClick={() => setSolution(inversePosition({ ...robot, q }))}>Risolvi posizione</button>
              <button className="button secondary" onClick={() => update({ ...robot, target: [...pose.tip.position] })}>Usa posa attuale</button>
            </div>
            {solution && <div className="robot-solution" role="status">
              <p>{solution.message} {solution.error > 0 && `Residuo ${short(solution.error, 6)} m.`}</p>
              {solution.solutions.map((values, i) => <button className="button secondary" key={i} onClick={() => {
                update({ ...robot, q: values }); setSolution(solution); stopPreview();
              }}>Applica soluzione {i + 1} · {values.filter((_, j) => robot.joints[j].type !== 'fixed').map(value => short(value, 3)).join(' / ')}</button>)}
            </div>}
          </section>
        </div>
      </div>
      <aside className="lab-panel robot-inspector">
        <h2>Catena articolata</h2>
        <div className="robot-chain" aria-label="Ordine dei giunti">
          {robot.joints.map((joint, i) => <button className="robot-chain-item" key={joint.id} aria-pressed={selected === joint.id} onClick={() => setSelected(joint.id)}>
            <span aria-hidden="true">{i + 1}</span>{joint.name}<small>{jointTypes[joint.type]}</small>
          </button>)}
        </div>
        <div className="robot-add">
          <select className="field" aria-label="Tipo del nuovo giunto" value={kind} onChange={event => setKind(event.target.value as JointType)}>
            {Object.entries(jointTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <button className="button primary" disabled={robot.joints.length >= 12} onClick={addJoint}>Aggiungi</button>
        </div>
        {active && <div className="robot-joint-fields">
          <h3>Modifica giunto</h3>
          <label>Nome <input className="field" maxLength={40} value={active.name} onChange={event => updateJoint(active.id, { name: event.target.value })} /></label>
          <label>Tipo <select className="field" value={active.type} onChange={event => replaceJointType(active, event.target.value as JointType)}>
            {Object.entries(jointTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select></label>
          {vectorEditor(active, 'xyz', 'Traslazione locale (m)')}
          {vectorEditor(active, 'rpy', 'Rotazione locale (rad)', ['roll', 'pitch', 'yaw'])}
          {active.type !== 'fixed' && <>
            {vectorEditor(active, 'axis', 'Asse locale')}
            <fieldset className="robot-vector"><legend>Limiti ({active.type === 'revolute' ? 'rad' : 'm'})</legend>
              <label><span>Min</span><Numeric label="Limite minimo del giunto" value={active.min} onValue={value => updateJoint(active.id, { min: value })} /></label>
              <label><span>Max</span><Numeric label="Limite massimo del giunto" value={active.max} onValue={value => updateJoint(active.id, { max: value })} /></label>
            </fieldset>
          </>}
          <div className="lab-actions">
            <button className="button secondary" disabled={robot.joints[0].id === active.id} aria-label="Sposta il giunto prima" onClick={() => moveJoint(-1)}>Sposta su</button>
            <button className="button secondary" disabled={robot.joints.at(-1)!.id === active.id} aria-label="Sposta il giunto dopo" onClick={() => moveJoint(1)}>Sposta giù</button>
          </div>
          <button className="button secondary" disabled={robot.joints.length < 2} onClick={removeJoint}>Rimuovi giunto</button>
        </div>}
      </aside>
    </div>

    <section className="lab-panel robot-trajectory">
      <div className="robot-heading">
        <h2>Traiettoria articolare</h2>
        <div className="lab-actions">
          <button className="button secondary" disabled={robot.waypoints.length >= 100} onClick={addWaypoint}>Aggiungi posa attuale</button>
          <button className="button primary" disabled={robot.waypoints.length < 2}
            onClick={() => {
              if (playing) { setPlaying(false); return; }
              if (time === undefined || time >= last) setTime(first);
              setPlaying(true);
            }}>{playing ? 'Pausa' : 'Riproduci'}</button>
          <button className="button secondary" disabled={time === undefined} onClick={stopPreview}>Torna alla posa</button>
        </div>
      </div>
      {robot.waypoints.length > 1 && <label className="robot-time"><span>{short(time ?? first, 2)} s</span>
        <input aria-label="Tempo della traiettoria" type="range" min={first} max={last} step="0.01" value={time ?? first} onChange={event => {
          setPlaying(false); setTime(Number(event.target.value));
        }} />
      </label>}
      {robot.waypoints.length ? <div className="table-scroll"><table><thead><tr><th>Tempo (s)</th>{robot.joints.filter(joint => joint.type !== 'fixed').map(joint =>
        <th key={joint.id}>{joint.name} ({joint.type === 'revolute' ? 'rad' : 'm'})</th>)}
        <th>Posa</th></tr></thead>
        <tbody>{robot.waypoints.map((point, i) => <tr key={i}><td><Numeric label={'Tempo della posa ' + (i + 1)} value={point.time} onValue={value => changeWaypoint(i, { time: value })} /></td>
          {point.q.map((value, j) => robot.joints[j].type !== 'fixed' && <td key={robot.joints[j].id}><Numeric label={robot.joints[j].name + ' alla posa ' + (i + 1)} value={value}
            onValue={next => changeWaypoint(i, { q: point.q.map((known, index) => index === j ? next : known) })} /></td>)}
          <td><button className="robot-remove" type="button" onClick={() => {
            update({ ...robot, waypoints: robot.waypoints.filter((_, index) => index !== i) }); stopPreview();
          }}>Rimuovi {i + 1}</button></td></tr>)}</tbody>
      </table></div> : <p className="muted robot-help">Registra almeno due pose per creare una traiettoria.</p>}
    </section>
  </section>;
}






