import { Suspense, useCallback, useRef, useState } from 'react';
import { FlaskConical, MoveUpRight } from 'lucide-react';
import { labs, labPath, type Chapter } from './lib/catalog';
import { storeProject } from './lib/projects';
import { labComponents } from './LabHost';
import { Icon } from './ui';

export default function LessonWidget({ chapter }: { chapter: Chapter }) {
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [issue, setIssue] = useState('');
  const model = useRef<unknown>(null);
  const capture = useCallback((value: unknown) => { model.current = value; }, []);
  const validate = useCallback(() => {}, []);
  const kind = chapter.lab;
  if (!kind) return null;
  const lab = labs.find((entry) => entry.id === kind)!;
  const Component = labComponents[kind];
  async function openCopy() {
    if (!kind || busy) return;
    const id = crypto.randomUUID();
    const path = labPath(kind, chapter.preset) + '?progetto=' + id;
    if (!model.current) { window.location.hash = path + '&nuovo=1'; return; }
    setBusy(true);
    try {
      await storeProject({ id, kind, preset: chapter.preset, name: chapter.title + ' · esempio', model: model.current, updated: Date.now() });
      window.location.hash = path;
    } catch {
      setIssue('Impossibile salvare la copia nell’archivio locale.');
      setBusy(false);
    }
  }
  return <div className="lesson-widget">
    {Component && <details onToggle={(event) => { if (event.currentTarget.open) setLoaded(true); }}>
      <summary><span className="lesson-widget-icon"><FlaskConical size={19}/></span><span><strong>Esplora l’esempio interattivo</strong><small>{lab.title}</small></span><Icon name="chevronDown" size={17}/></summary>
      {loaded && <div className="lesson-widget-body"><Suspense fallback={<p className="muted">Apertura dell’esempio…</p>}>
        <Component preset={chapter.preset} project={null} onProjectChange={capture} onValidate={validate}/>
      </Suspense></div>}
    </details>}
    <div className="lesson-widget-tools">
      <button type="button" className="text-link" disabled={busy} onClick={() => void openCopy()}><MoveUpRight size={15}/> Apri una copia nel laboratorio</button>
      {issue && <span role="status">{issue}</span>}
    </div>
  </div>;
}
