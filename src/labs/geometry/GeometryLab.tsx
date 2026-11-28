import { lazy, Suspense, useEffect, useId, useMemo, useState } from 'react'
import { Box, Download, Layers3, Plus, ScanLine, Trash2 } from 'lucide-react'
import { decimal, downloadFile } from '../../lib/projects'
import type { LabProps } from '../../lib/projects'
import {
  bound, describePlanar, describeSpatial, isGeometryProject, makeGeometryProject, newId, objectColors, resolvePlanar, typeNames,
} from './model'
import type { GeometryKind, PlanarObject, Project, SpaceKind, SpatialObject, Vec2, Vec3 } from './model'
import PlaneCanvas from './PlaneCanvas'
import './geometry.css'

const SpaceScene = lazy(() => import('./SpaceScene'))
const planarKinds: GeometryKind[] = ['point', 'segment', 'line', 'circle', 'intersection']
const spatialKinds: SpaceKind[] = ['point', 'vector', 'line', 'plane']
const coordinateNames = ['x', 'y', 'z']
const describe = (values: number[]) => values.map(value => decimal(value, 7)).join(' · ')

function NumericField({ value, label, commit }: { value: number; label: string; commit: (value: number) => void }) {
  const [source, setSource] = useState(String(value))
  const [invalid, setInvalid] = useState(false)
  const hintId = useId()
  useEffect(() => { setSource(String(value)); setInvalid(false) }, [value])
  function save() {
    const text = source.trim().replace(',', '.').replace('−', '-')
    const next = Number(text)
    if (!text || !Number.isFinite(next) || Math.abs(next) > bound) {
      setInvalid(true)
      return
    }
    setInvalid(false)
    setSource(String(next))
    if (next !== value) commit(next)
  }
  return <label className="geo-coordinate-field">
    <span>{label}</span>
    <input className="field" type="text" inputMode="decimal" value={source} aria-invalid={invalid} aria-describedby={invalid ? hintId : undefined}
      onChange={event => { setSource(event.target.value.slice(0, 20)); setInvalid(false) }}
      onBlur={save} onKeyDown={event => {
        if (event.key === 'Enter') { event.preventDefault(); event.currentTarget.blur() }
        if (event.key === 'Escape') { setSource(String(value)); setInvalid(false) }
      }} />
    {invalid && <small id={hintId}>Valore da −10.000 a 10.000.</small>}
  </label>
}

function exportMeasurements(rows: { name: string; kind: string; explanation: string; values: number[] }[]) {
  const quote = (value: string) => '"' + (/^[=+\-@\t\r\n]/u.test(value) ? "'" + value : value).replaceAll('"', '""') + '"'
  const data = rows.map(row => [
    quote(row.name), quote(row.kind), quote(row.explanation),
    ...Array.from({ length: 4 }, (_, index) => index < row.values.length ? String(row.values[index]) : ''),
  ].join(','))
  downloadFile('geometria-misure.csv', '\uFEFF' + ['oggetto,tipo,significato,valore_1,valore_2,valore_3,valore_4', ...data].join('\r\n'), 'text/csv;charset=utf-8')
}

const isPointKind = (kind: GeometryKind) => kind === 'point' || kind === 'intersection'
const candidatesFor = (items: PlanarObject[], kind: GeometryKind) =>
  items.filter(item => kind === 'intersection' ? !isPointKind(item.kind) : isPointKind(item.kind))

export default function GeometryLab({ preset, project, onProjectChange, onValidate }: LabProps) {
  const [draft, setDraft] = useState<Project>(() => isGeometryProject(project) ? project : makeGeometryProject(preset))
  const [selectedPlanar, setSelectedPlanar] = useState(draft.planar[0]?.id ?? '')
  const [selectedSpatial, setSelectedSpatial] = useState(draft.spatial[0]?.id ?? '')
  const [planarKind, setPlanarKind] = useState<GeometryKind>('point')
  const [spatialKind, setSpatialKind] = useState<SpaceKind>('vector')
  const [firstPick, setFirstPick] = useState('')
  const [secondPick, setSecondPick] = useState('')
  const [notice, setNotice] = useState('')
  const id = useId()
  const isPlanar = draft.mode === '2d'
  const selected = isPlanar ? selectedPlanar : selectedSpatial
  const resolved = useMemo(() => resolvePlanar(draft.planar), [draft.planar])
  const planarObject = draft.planar.find(object => object.id === selectedPlanar)
  const spatialObject = draft.spatial.find(object => object.id === selectedSpatial)
  const eligible = candidatesFor(draft.planar, planarKind)
  const addFirstId = eligible.find(item => item.id === firstPick)?.id ?? eligible[0]?.id ?? ''
  const addSecondId = eligible.find(item => item.id === secondPick && item.id !== addFirstId)?.id
    ?? eligible.find(item => item.id !== addFirstId)?.id ?? ''
  const optionsForEditor = planarObject ? candidatesFor(draft.planar.slice(0, draft.planar.indexOf(planarObject)), planarObject.kind) : []
  const objects = isPlanar ? draft.planar : draft.spatial
  const range3d = Math.max(3, ...draft.spatial.map(object => Math.max(...object.coordinates.map(Math.abs), ...object.coordinates.map(
    (value, index) => Math.abs(value + (object.kind === 'vector' ? object.direction[index] : 0)),
  )) * 1.2))
  const measurements = isPlanar
    ? resolved.map(entry => ({ id: entry.object.id, name: entry.object.name, kind: typeNames[entry.object.kind], ...describePlanar(entry) }))
    : draft.spatial.map(object => ({ id: object.id, name: object.name, kind: typeNames[object.kind], ...describeSpatial(object) }))

  useEffect(() => { onValidate(isGeometryProject) }, [onValidate])
  useEffect(() => { onProjectChange(draft) }, [draft, onProjectChange])

  function selectObject(selectedId: string) {
    if (isPlanar) setSelectedPlanar(selectedId)
    else setSelectedSpatial(selectedId)
    setNotice('')
  }

  function updatePlanar(objectId: string, update: (object: PlanarObject) => PlanarObject) {
    setDraft(previous => ({ ...previous, planar: previous.planar.map(item => item.id === objectId ? update(item) : item) }))
  }

  function updateSpatial(objectId: string, update: (object: SpatialObject) => SpatialObject) {
    setDraft(previous => ({ ...previous, spatial: previous.spatial.map(item => item.id === objectId ? update(item) : item) }))
  }

  function movePoint(objectId: string, coordinates: Vec2) {
    updatePlanar(objectId, object => object.kind === 'point' ? { ...object, coordinates } : object)
  }

  function makeObject() {
    const objectId = newId()
    setNotice('')
    if (isPlanar) {
      if (draft.planar.length >= 80) { setNotice('La costruzione piana può contenere al massimo 80 oggetti.'); return }
      const name = typeNames[planarKind] + ' ' + (1 + draft.planar.filter(item => item.kind === planarKind).length)
      let object: PlanarObject
      if (planarKind === 'point') object = { id: objectId, name, kind: 'point', coordinates: [0, 0] }
      else {
        if (!addFirstId || !addSecondId) {
          setNotice(planarKind === 'intersection' ? 'Aggiungi prima due segmenti, rette o circonferenze.' : 'Aggiungi prima due punti distinti.')
          return
        }
        object = planarKind === 'intersection'
          ? { id: objectId, name, kind: planarKind, a: addFirstId, b: addSecondId, branch: 0 }
          : { id: objectId, name, kind: planarKind, a: addFirstId, b: addSecondId }
      }
      setDraft(previous => ({ ...previous, planar: [...previous.planar, object] }))
      setSelectedPlanar(objectId)
    } else {
      if (draft.spatial.length >= 40) { setNotice('La costruzione spaziale può contenere al massimo 40 oggetti.'); return }
      const name = typeNames[spatialKind] + ' ' + (1 + draft.spatial.filter(item => item.kind === spatialKind).length)
      const object: SpatialObject = { id: objectId, name, kind: spatialKind, coordinates: [0, 0, 0], direction: [1, .5, 1] }
      setDraft(previous => ({ ...previous, spatial: [...previous.spatial, object] }))
      setSelectedSpatial(objectId)
    }
  }

  function removeObject() {
    if (isPlanar && draft.planar.some(item => item.kind !== 'point' && (item.a === selected || item.b === selected))) {
      setNotice('Rimuovi prima gli oggetti che dipendono da questa costruzione.')
      return
    }
    const remaining = objects.filter(item => item.id !== selected)
    if (isPlanar) setDraft(previous => ({ ...previous, planar: previous.planar.filter(item => item.id !== selected) }))
    else setDraft(previous => ({ ...previous, spatial: previous.spatial.filter(item => item.id !== selected) }))
    selectObject(remaining[0]?.id ?? '')
  }

  function switchMode(mode: Project['mode']) {
    if (mode === draft.mode) return
    setNotice('')
    setDraft(previous => ({ ...previous, mode }))
  }

  function sourceLabel(kind: GeometryKind, index: number) {
    if (kind === 'circle') return index === 0 ? 'Centro' : 'Punto sulla circonferenza'
    if (kind === 'intersection') return index === 0 ? 'Primo oggetto' : 'Secondo oggetto'
    return index === 0 ? 'Primo punto' : 'Secondo punto'
  }

  function editName(object: PlanarObject | SpatialObject, name: string) {
    const value = name.slice(0, 26)
    if (value.length === 0) return
    if (isPlanar) updatePlanar(object.id, item => ({ ...item, name: value }))
    else updateSpatial(object.id, item => ({ ...item, name: value }))
  }

  function editCoordinate(index: number, value: number, isDirection = false) {
    if (isPlanar && planarObject?.kind === 'point') {
      const coordinates: Vec2 = [...planarObject.coordinates]
      coordinates[index] = value
      movePoint(planarObject.id, coordinates)
    } else if (spatialObject) updateSpatial(spatialObject.id, item => {
      const key = isDirection ? 'direction' : 'coordinates'
      const values: Vec3 = [...item[key]]
      values[index] = value
      return { ...item, [key]: values }
    })
  }

  function coordinateFields(title: string, values: number[], direction = false) {
    return <fieldset className="geo-coordinate-group"><legend>{title}</legend>
      <div className="geo-coordinate-inputs">
        {values.map((value, index) => <NumericField key={index} label={coordinateNames[index]} value={value} commit={next => editCoordinate(index, next, direction)} />)}
      </div>
    </fieldset>
  }

  const activeObject = isPlanar ? planarObject : spatialObject
  const [nameDraft, setNameDraft] = useState(activeObject?.name ?? '')
  useEffect(() => { setNameDraft(activeObject?.name ?? '') }, [activeObject?.id, activeObject?.name])
  const info = measurements.find(item => item.id === selected)
  function loadPreset(presetKey: string) {
    const next = makeGeometryProject(presetKey)
    setDraft(next)
    setSelectedPlanar(next.planar[0]?.id ?? '')
    setSelectedSpatial(next.spatial[0]?.id ?? '')
    setNotice('')
  }
  return <div className="lab geo-lab">
    <div className="geo-mode-tabs" role="group" aria-label="Tipo di costruzione">
      <button type="button" className="button secondary" aria-pressed={isPlanar} onClick={() => switchMode('2d')}>
        <ScanLine size={17} aria-hidden="true" /> Piano 2D
      </button>
      <button type="button" className="button secondary" aria-pressed={!isPlanar} onClick={() => switchMode('3d')}>
        <Box size={17} aria-hidden="true" /> Spazio 3D
      </button>
      <select className="field" aria-label="Carica un modello geometrico" value="" onChange={event => { if (event.target.value) loadPreset(event.target.value) }} style={{ width: 'auto' }}>
        <option value="" disabled>Modelli pronti…</option>
        <option value="triangolo">Triangolo (2D)</option>
        <option value="intersezioni">Retta e circonferenza (2D)</option>
        <option value="piano">Piano e retta (3D)</option>
      </select>
    </div>
    <div className="geo-layout">
      <section className="lab-panel geo-editor" aria-labelledby={id + '-editor'}>
        <h3 id={id + '-editor'}>Costruisci</h3>
        <div className="geo-add-group">
          <label className="geo-input"><span>Nuovo oggetto</span><select className="field" value={isPlanar ? planarKind : spatialKind}
            onChange={event => {
              if (isPlanar) { setPlanarKind(event.target.value as GeometryKind); setFirstPick(''); setSecondPick('') }
              else setSpatialKind(event.target.value as SpaceKind)
            }}>
            {(isPlanar ? planarKinds : spatialKinds).map(option => <option key={option} value={option}>{typeNames[option]}</option>)}
          </select></label>
          {isPlanar && planarKind !== 'point' && <>
            <label className="geo-input"><span>{sourceLabel(planarKind, 0)}</span><select className="field" value={addFirstId} onChange={event => setFirstPick(event.target.value)}>
              {!eligible.length && <option value="">Aggiungi un oggetto</option>}
              {eligible.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select></label>
            <label className="geo-input"><span>{sourceLabel(planarKind, 1)}</span><select className="field" value={addSecondId} onChange={event => setSecondPick(event.target.value)}>
              {eligible.length < 2 && <option value="">Aggiungi un oggetto</option>}
              {eligible.filter(item => item.id !== addFirstId).map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select></label>
          </>}
          <button type="button" className="button primary" onClick={makeObject}><Plus size={17} aria-hidden="true" /> Aggiungi</button>
        </div>
        <div className="geo-list-head"><h4>Oggetti</h4><span className="muted">{objects.length}</span></div>
        <div className="geo-object-list" role="group" aria-label="Oggetti della costruzione">
          {objects.map((object, index) => <button key={object.id} type="button" aria-pressed={selected === object.id} onClick={() => selectObject(object.id)}>
            <i aria-hidden="true" style={{ background: objectColors[index % objectColors.length] }} />
            <span>{object.name}</span><small>{typeNames[object.kind]}</small>
          </button>)}
          {objects.length === 0 && <p className="muted">Aggiungi un oggetto per iniziare.</p>}
        </div>
        {activeObject && <div className="geo-object-settings" key={activeObject.id}>
          <label className="geo-input"><span>Nome</span><input className="field" value={nameDraft}
            onChange={event => {
              const next = event.target.value.slice(0, 26)
              setNameDraft(next)
              if (next.trim()) editName(activeObject, next)
            }}
            onBlur={() => {
              const trimmed = nameDraft.trim()
              if (trimmed) { editName(activeObject, trimmed); setNameDraft(trimmed) }
              else setNameDraft(activeObject.name)
            }}
            maxLength={26} /></label>
          {isPlanar && planarObject?.kind === 'point' && coordinateFields('Coordinate', planarObject.coordinates)}
          {isPlanar && planarObject && planarObject.kind !== 'point' && <>
            {(['a', 'b'] as const).map((key, index) => <label className="geo-input" key={key}>
              <span>{sourceLabel(planarObject.kind, index)}</span>
              <select className="field" value={planarObject[key]} onChange={event => {
                const value = event.target.value
                updatePlanar(planarObject.id, item => item.kind === 'point' ? item : { ...item, [key]: value })
              }}>
                {optionsForEditor.filter(item => item.id !== planarObject[key === 'a' ? 'b' : 'a']).map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>)}
            {planarObject.kind === 'intersection' && <label className="geo-input"><span>Ramo</span><select className="field" value={planarObject.branch}
              onChange={event => {
                const branch = event.target.value === '0' ? 0 : 1
                updatePlanar(planarObject.id, item => item.kind === 'intersection' ? { ...item, branch } : item)
              }}>
              <option value="0">Prima intersezione</option><option value="1">Seconda intersezione</option>
            </select></label>}
          </>}
          {!isPlanar && spatialObject && <>
            {coordinateFields(spatialObject.kind === 'point' ? 'Coordinate' : 'Punto di origine', spatialObject.coordinates)}
            {spatialObject.kind !== 'point' && coordinateFields(spatialObject.kind === 'plane' ? 'Normale' : 'Direzione', spatialObject.direction, true)}
          </>}
          {info && <p className="geo-selection-info">{info.explanation}{info.values.length > 0 && <strong>{describe(info.values)}</strong>}</p>}
          <button type="button" className="button secondary geo-remove" onClick={removeObject}><Trash2 size={15} aria-hidden="true" /> Rimuovi oggetto</button>
        </div>}
        {notice && <p className="geo-notice" role="status">{notice}</p>}
      </section>
      <section className="lab-panel geo-display" aria-labelledby={id + '-display'}>
        <div className="geo-display-header"><h3 id={id + '-display'}>{isPlanar ? 'Piano cartesiano' : 'Spazio cartesiano'}</h3><Layers3 size={19} aria-hidden="true" /></div>
        {isPlanar
          ? <PlaneCanvas resolved={resolved} range={draft.range} selected={selected} select={selectObject} move={movePoint}
            changeRange={range => setDraft(previous => ({ ...previous, range }))} onError={setNotice} />
          : <Suspense fallback={<p className="muted">Preparazione della vista tridimensionale…</p>}><SpaceScene objects={draft.spatial} selected={selected} extent={range3d} /></Suspense>}
        <div className="geo-measure-heading"><h4>Misure e coordinate</h4>
          <button type="button" className="button secondary" disabled={measurements.length === 0} onClick={() => exportMeasurements(measurements)}>
            <Download size={15} aria-hidden="true" /> CSV
          </button>
        </div>
        {measurements.length > 0 ? <div className="table-scroll geo-measurements" role="region" aria-label="Misure e coordinate" tabIndex={0}>
          <table>
            <thead><tr><th scope="col">Oggetto</th><th scope="col">Misura</th><th scope="col">Valore</th></tr></thead>
            <tbody>{measurements.map(item => <tr key={item.id} className={selected === item.id ? 'selected' : ''}>
              <th scope="row">{item.name} <small>{item.kind}</small></th><td>{item.explanation}</td><td>{item.values.length ? describe(item.values) : '—'}</td>
            </tr>)}</tbody>
          </table>
        </div> : <p className="muted">Le misure compaiono dopo l’aggiunta di un oggetto.</p>}
      </section>
    </div>
  </div>
}
