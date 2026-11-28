import { useCallback, useEffect, useRef, useState, lazy, Suspense, type ComponentType } from 'react';
import { Download, FilePlus2, FolderOpen, Trash2 } from 'lucide-react';
import { labs, labPath, slug, type LabId } from './lib/catalog';
import { deleteProject, downloadFile, parseProject, projectEnvelope, readProject, storeProject, type LabProps } from './lib/projects';
import { IconTile } from './ui';

const files = import.meta.glob<{ default: ComponentType<LabProps> }>('./labs/*/*Lab.tsx');
const paths: Record<LabId, string> = {
  graph: './labs/graph/GraphLab.tsx', geometry: './labs/geometry/GeometryLab.tsx', calculator: './labs/calculator/CalculatorLab.tsx',
  ode: './labs/ode/OdeLab.tsx', algorithms: './labs/algorithms/AlgorithmsLab.tsx', cpu: './labs/cpu/CpuLab.tsx',
  circuit: './labs/circuit/CircuitLab.tsx', robot: './labs/robot/RobotLab.tsx',
};
export const labComponents = Object.fromEntries(Object.entries(paths).map(([kind, path]) => [kind, files[path] ? lazy(files[path]) : null])) as Record<LabId, ReturnType<typeof lazy<ComponentType<LabProps>>> | null>;

export default function LabHost({ kind, preset, id, fresh, navigate }: { kind: LabId; preset?: string; id?: string; fresh?: boolean; navigate: (href: string) => void }) {
  const item = labs.find((lab) => lab.id === kind)!;
  const Component = labComponents[kind];
  const key = id || 'draft-' + kind + '-' + (preset || 'predefinito');
  const title = item.title + (preset ? ' · ' + preset.replace(/-/g, ' ') : '');
  const [initial, setInitial] = useState<unknown>(null);
  const [name, setName] = useState(title);
  const [ready, setReady] = useState(false);
  const [hasModel, setHasModel] = useState(false);
  const [saveState, setSaveState] = useState('');
  const [notice, setNotice] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const current = useRef<unknown>(null);
  const validator = useRef<(value: unknown) => boolean>(() => false);
  const input = useRef<HTMLInputElement>(null);
  const nameRef = useRef(name);
  const revision = useRef(0);
  useEffect(() => {
    let live = true;
    readProject(key).then((project) => {
      if (!live) return;
      if (project) { setInitial(project.model); current.current = project.model; setName(project.name); nameRef.current = project.name; setHasModel(true); }
      else if (id && !fresh) setNotice('Il progetto richiesto non è più disponibile. Puoi iniziarne uno nuovo.');
      setReady(true);
    }).catch(() => { if (live) { setNotice('Impossibile aprire l’archivio locale. Puoi esportare il tuo lavoro in JSON.'); setReady(true); } });
    return () => { live = false; };
  }, [key, id, fresh]);
  const register = useCallback((fn: (value: unknown) => boolean) => { validator.current = fn; }, []);
  const publish = useCallback((model: unknown) => {
    const request = ++revision.current;
    current.current = model;
    setHasModel(true);
    void storeProject({ id: key, kind, preset, model, name: nameRef.current, updated: Date.now() }).then(() => {
      if (request === revision.current) setSaveState('Salvato in locale');
    }).catch(() => { if (request === revision.current) setSaveState('Salvataggio non riuscito. Esporta il progetto per conservarlo.'); });
  }, [key, kind, preset]);
  function newProject() {
    navigate(labPath(kind, preset) + '?progetto=' + crypto.randomUUID() + '&nuovo=1');
  }
  async function importFile(file: File) {
    try {
      if (file.size > 5_000_000) throw new Error('Il file supera la dimensione massima di 5 MB.');
      const model = parseProject(await file.text(), kind, validator.current);
      const newId = crypto.randomUUID();
      await storeProject({ id: newId, kind, preset, model, name: file.name.replace(/\.json$/i, '') + ' (copia)', updated: Date.now() });
      navigate(labPath(kind, preset) + '?progetto=' + newId);
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Impossibile aprire il progetto.'); }
  }
  return <div className="content-wrap studio">
    <header className="studio-head">
      <div className="studio-heading"><IconTile icon={item.icon} color={item.color}/><div><h1>{item.title}</h1><p>{item.description}</p></div></div>
      <div className="studio-actions">
        <button type="button" className="button secondary" onClick={newProject}><FilePlus2 size={16}/> Nuovo</button>
        <button type="button" className="button secondary" disabled={!hasModel} onClick={() => input.current?.click()}><FolderOpen size={16}/> Apri JSON</button>
        <input type="file" ref={input} accept=".json,application/json" hidden onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) void importFile(file);
        }}/>
        <button type="button" className="button primary" disabled={!hasModel} onClick={() => {
          downloadFile((slug(name) || kind) + '.json', JSON.stringify(projectEnvelope(kind, current.current), null, 2), 'application/json');
        }}><Download size={16}/> Esporta JSON</button>
      </div>
    </header>
    <div className="studio-file"><label>Progetto <input aria-label="Nome del progetto" maxLength={100} value={name} onChange={(event) => {
      nameRef.current = event.target.value;
      setName(event.target.value);
      if (hasModel) publish(current.current);
    }}/></label><div className="studio-file-meta"><span role="status">{saveState}</span>{id && (confirmDelete ? <span className="project-confirm">
      <button type="button" className="button primary" onClick={() => {
        void deleteProject(key).then(() => navigate('#/progetti')).catch(() => setNotice('Impossibile eliminare il progetto.'));
      }}>Conferma eliminazione</button>
      <button type="button" className="button secondary" onClick={() => setConfirmDelete(false)}>Annulla</button>
    </span> : <button type="button" className="icon-button" aria-label="Elimina progetto" title="Elimina progetto" onClick={() => setConfirmDelete(true)}><Trash2 size={16}/></button>)}</div></div>
    {notice && <p className="notice" role="status">{notice} <button className="text-link" onClick={() => setNotice('')}>Chiudi</button></p>}
    {ready && Component ? <Suspense fallback={<p className="muted">Apertura del laboratorio…</p>}>
      <Component preset={preset} project={initial} onProjectChange={publish} onValidate={register}/>
    </Suspense> : <p className="muted">{Component ? 'Caricamento del progetto…' : 'Il laboratorio è in preparazione.'}</p>}
  </div>;
}
