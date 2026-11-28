import { describe, expect, it } from 'vitest'
import { describePlanar, describeSpatial, isGeometryProject, makeGeometryProject, resolvePlanar } from './model'
import type { PlanarObject } from './model'

const objects: PlanarObject[] = [
  { id: 'O', name: 'O', kind: 'point', coordinates: [0, 0] },
  { id: 'A', name: 'A', kind: 'point', coordinates: [2, 0] },
  { id: 'B', name: 'B', kind: 'point', coordinates: [4, 0] },
  { id: 'C', name: 'C', kind: 'point', coordinates: [4, 3] },
  { id: 'circle', name: 'c', kind: 'circle', a: 'O', b: 'A' },
  { id: 'ray', name: 'r', kind: 'line', a: 'O', b: 'B' },
  { id: 'seg', name: 's', kind: 'segment', a: 'O', b: 'A' },
  { id: 'P', name: 'P', kind: 'intersection', a: 'circle', b: 'ray', branch: 0 },
  { id: 'Q', name: 'Q', kind: 'intersection', a: 'circle', b: 'ray', branch: 1 },
  { id: 'T', name: 'T', kind: 'intersection', a: 'circle', b: 'seg', branch: 0 },
  { id: 'U', name: 'U', kind: 'intersection', a: 'circle', b: 'seg', branch: 1 },
]

describe('costruzioni geometriche', () => {
  it('calcola entrambe le intersezioni di retta e circonferenza e rispetta gli estremi di un segmento', () => {
    const values = new Map(resolvePlanar(objects).map(entry => [entry.object.id, describePlanar(entry)]))
    expect(values.get('P')?.values).toEqual([-2, 0])
    expect(values.get('Q')?.values).toEqual([2, 0])
    expect(values.get('T')?.values).toEqual([2, 0])
    expect(values.get('U')?.values).toEqual([])
  })

  it('ricalcola gli oggetti dipendenti quando si sposta un punto e segnala le degenerazioni', () => {
    const moved = objects.map(item => item.id === 'A' && item.kind === 'point' ? { ...item, coordinates: [1, 0] as [number, number] } : item)
    expect(describePlanar(resolvePlanar(moved)[7]).values).toEqual([-1, 0])
    const coincident = objects.map(item => item.id === 'A' && item.kind === 'point' ? { ...item, coordinates: [0, 0] as [number, number] } : item)
    expect(resolvePlanar(coincident).find(entry => entry.object.id === 'circle')?.error).toMatch(/coincidono/)
  })

  it('espone l’equazione normalizzata del piano e rileva la normale nulla', () => {
    const plane = { id: 'pi', name: 'π', kind: 'plane' as const, coordinates: [0, 0, 2] as [number, number, number], direction: [0, 0, 3] as [number, number, number] }
    expect(describeSpatial(plane).values).toEqual([0, 0, 1, -2])
    expect(describeSpatial({ ...plane, direction: [0, 0, 0] }).values).toEqual([])
  })

  it('accetta i preset e respinge riferimenti mancanti o ciclici', () => {
    const project = makeGeometryProject('intersezioni')
    expect(isGeometryProject(project)).toBe(true)
    expect(isGeometryProject(makeGeometryProject('piano'))).toBe(true)
    expect(isGeometryProject({ ...project, planar: [...objects].reverse() })).toBe(false)
    expect(isGeometryProject({ ...project, planar: [{ id: 'P', name: 'P', kind: 'segment', a: 'P', b: 'A' }] })).toBe(false)
  })
})
