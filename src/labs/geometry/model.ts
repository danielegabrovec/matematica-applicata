export type Vec2 = [number, number]
export type Vec3 = [number, number, number]
export type GeometryKind = 'point' | 'segment' | 'line' | 'circle' | 'intersection'
export type SpaceKind = 'vector' | 'line' | 'plane' | 'point'
type Base = { id: string; name: string }
export type PlanarObject = Base & (
  | { kind: 'point'; coordinates: Vec2 }
  | { kind: 'segment' | 'line' | 'circle'; a: string; b: string }
  | { kind: 'intersection'; a: string; b: string; branch: 0 | 1 }
)
export type SpatialObject = Base & { kind: SpaceKind; coordinates: Vec3; direction: Vec3 }
export type Project = { mode: '2d' | '3d'; range: number; planar: PlanarObject[]; spatial: SpatialObject[] }
export const typeNames: Record<GeometryKind | SpaceKind, string> = {
  point: 'Punto', segment: 'Segmento', line: 'Retta', circle: 'Circonferenza', intersection: 'Intersezione', vector: 'Vettore', plane: 'Piano',
}
export const objectColors = ['#194fd7', '#c4561b', '#07836e', '#8760c4', '#a52b69', '#176eaa']

type PlanarValue = { type: 'point'; coordinates: Vec2 }
  | { type: 'axis'; a: Vec2; b: Vec2; segment: boolean }
  | { type: 'circle'; center: Vec2; radius: number }
export type Resolved = { object: PlanarObject; value?: PlanarValue; error?: string }

const epsilon = 1e-9
export const bound = 10_000
const hypot = ([x, y]: Vec2) => Math.hypot(x, y)
const add = ([x, y]: Vec2, [u, v]: Vec2): Vec2 => [x + u, y + v]
const sub = ([x, y]: Vec2, [u, v]: Vec2): Vec2 => [x - u, y - v]
const scale = ([x, y]: Vec2, amount: number): Vec2 => [x * amount, y * amount]
const cross = ([x, y]: Vec2, [u, v]: Vec2) => x * v - y * u
const dot = ([x, y]: Vec2, [u, v]: Vec2) => x * u + y * v
const accepts = (segment: boolean, t: number) => !segment || (t >= -epsilon && t <= 1 + epsilon)

type Axis = Extract<PlanarValue, { type: 'axis' }>
type Circle = Extract<PlanarValue, { type: 'circle' }>

function axisIntersection(first: Axis, second: Axis): Vec2[] {
  const direction = sub(first.b, first.a)
  const other = sub(second.b, second.a)
  const firstLength = hypot(direction)
  const secondLength = hypot(other)
  if (firstLength === 0 && secondLength === 0) return hypot(sub(first.a, second.a)) <= epsilon ? [first.a] : []
  if (firstLength === 0) return axisIntersection(second, first)
  if (secondLength === 0) {
    const delta = sub(second.a, first.a)
    const t = dot(delta, direction) / firstLength ** 2
    return Math.abs(cross(direction, delta)) / firstLength <= epsilon && accepts(first.segment, t) ? [second.a] : []
  }
  const determinant = cross(direction, other)
  if (Math.abs(determinant) <= epsilon * firstLength * secondLength) return []
  const difference = sub(second.a, first.a)
  const t = cross(difference, other) / determinant
  const u = cross(difference, direction) / determinant
  return accepts(first.segment, t) && accepts(second.segment, u) ? [add(first.a, scale(direction, t))] : []
}

function axisCircle(axis: Axis, circle: Circle): Vec2[] {
  const direction = sub(axis.b, axis.a)
  const delta = sub(circle.center, axis.a)
  const length = hypot(direction)
  if (length === 0) return Math.abs(hypot(delta) - circle.radius) <= epsilon * circle.radius ? [axis.a] : []
  const center = dot(delta, direction) / length ** 2
  const distance = Math.abs(cross(delta, direction)) / length
  const radiusSquared = circle.radius ** 2 - distance ** 2
  const tolerance = epsilon * Math.max(circle.radius ** 2, distance ** 2)
  if (radiusSquared < -tolerance) return []
  const spread = Math.sqrt(Math.max(0, radiusSquared)) / length
  const positions = Math.abs(radiusSquared) <= tolerance ? [center] : [center - spread, center + spread]
  return positions.filter(t => accepts(axis.segment, t)).map(t => add(axis.a, scale(direction, t)))
}

function circleIntersection(first: Circle, second: Circle): Vec2[] {
  const delta = sub(second.center, first.center)
  const distance = hypot(delta)
  const tolerance = epsilon * Math.max(first.radius, second.radius)
  if (distance <= tolerance || distance > first.radius + second.radius + tolerance ||
    distance < Math.abs(first.radius - second.radius) - tolerance) return []
  const along = (first.radius ** 2 - second.radius ** 2 + distance ** 2) / (2 * distance)
  const center = add(first.center, scale(delta, along / distance))
  const across = Math.sqrt(Math.max(0, first.radius ** 2 - along ** 2))
  if (across <= tolerance) return [center]
  const shift = scale([-delta[1], delta[0]], across / distance)
  return [add(center, shift), sub(center, shift)]
}

export function resolvePlanar(items: PlanarObject[]): Resolved[] {
  const known = new Map<string, Resolved>()
  return items.map(item => {
    const resolved: Resolved = { object: item }
    known.set(item.id, resolved)
    if (item.kind === 'point') {
      resolved.value = { type: 'point', coordinates: item.coordinates }
      return resolved
    }
    const first = known.get(item.a)?.value
    const second = known.get(item.b)?.value
    if (!first || !second) {
      resolved.error = 'Un oggetto di partenza non è definito.'
      return resolved
    }
    if (item.kind === 'intersection') {
      let solutions: Vec2[] = []
      if (first.type === 'axis' && second.type === 'axis') solutions = axisIntersection(first, second)
      else if (first.type === 'axis' && second.type === 'circle') solutions = axisCircle(first, second)
      else if (first.type === 'circle' && second.type === 'axis') solutions = axisCircle(second, first)
      else if (first.type === 'circle' && second.type === 'circle') solutions = circleIntersection(first, second)
      const coordinates = solutions[item.branch]
      if (coordinates && coordinates.every(Number.isFinite)) resolved.value = { type: 'point', coordinates }
      else resolved.error = solutions.length > 0 ? 'È disponibile una sola intersezione.' : 'Non c’è un’intersezione isolata per questi oggetti.'
      return resolved
    }
    if (first.type !== 'point' || second.type !== 'point') {
      resolved.error = 'La costruzione richiede due punti.'
      return resolved
    }
    const length = hypot(sub(second.coordinates, first.coordinates))
    if (length <= epsilon && item.kind !== 'segment') {
      resolved.error = 'I due punti coincidono. Spostane uno.'
      return resolved
    }
    if (item.kind === 'circle') resolved.value = { type: 'circle', center: first.coordinates, radius: length }
    else resolved.value = { type: 'axis', a: first.coordinates, b: second.coordinates, segment: item.kind === 'segment' }
    return resolved
  })
}

export function describePlanar(resolved: Resolved): { values: number[]; explanation: string } {
  const value = resolved.value
  if (!value) return { values: [], explanation: resolved.error ?? 'Oggetto non definito' }
  if (value.type === 'point') return { values: value.coordinates, explanation: 'Coordinate (x, y)' }
  if (value.type === 'circle') return { values: [...value.center, value.radius], explanation: 'Centro (x, y) e raggio' }
  const [dx, dy] = sub(value.b, value.a)
  const length = Math.hypot(dx, dy)
  return value.segment
    ? { values: [length], explanation: 'Lunghezza' }
    : { values: [-dy / length, dx / length, (dy * value.a[0] - dx * value.a[1]) / length], explanation: 'Coefficienti di ax + by + c = 0' }
}

export function describeSpatial(object: SpatialObject) {
  const length = Math.hypot(...object.direction)
  if (object.kind === 'point') return { values: object.coordinates, explanation: 'Coordinate (x, y, z)' }
  if (length <= epsilon) return { values: [], explanation: 'La direzione o la normale deve avere norma positiva.' }
  if (object.kind === 'plane') {
    const normal = object.direction.map(value => value / length)
    const d = -normal.reduce((sum, value, index) => sum + value * object.coordinates[index], 0)
    return { values: [...normal, d], explanation: 'Coefficienti di ax + by + cz + d = 0' }
  }
  return { values: [...object.direction, length], explanation: 'Componenti e norma della direzione' }
}

const point = (id: string, x: number, y: number): PlanarObject => ({ id, name: id, kind: 'point', coordinates: [x, y] })
const segment = (a: string, b: string): PlanarObject => ({ id: a + b, name: a + b, kind: 'segment', a, b })
export function makeGeometryProject(preset?: string): Project {
  const triangle: PlanarObject[] = [point('A', -4.4, -2.2), point('B', 4.7, -2.2), point('C', -1.05, 2.8), segment('A', 'B'), segment('B', 'C'), segment('C', 'A')]
  const intersections: PlanarObject[] = [
    point('A', -1.6, 0), point('B', 1.1, 0.2), point('C', -4.8, -1.5), point('D', 4.4, 2),
    { id: 'g1', name: 'c', kind: 'circle', a: 'A', b: 'B' }, { id: 'g2', name: 'r', kind: 'line', a: 'C', b: 'D' },
    { id: 'g3', name: 'P', kind: 'intersection', a: 'g2', b: 'g1', branch: 0 },
    { id: 'g4', name: 'Q', kind: 'intersection', a: 'g2', b: 'g1', branch: 1 },
  ]
  const spatial: SpatialObject[] = [
    { id: 'p1', name: 'π', kind: 'plane', coordinates: [0, 0, 0.6], direction: [-0.4, 0.5, 1] },
    { id: 'r1', name: 'r', kind: 'line', coordinates: [-1.2, 0, -1], direction: [0.5, 0.25, 1] },
    { id: 'n1', name: 'n', kind: 'vector', coordinates: [0, 0, 0.6], direction: [-0.4, 0.5, 1] },
  ]
  return { mode: preset === 'piano' ? '3d' : '2d', range: 6, planar: preset === 'intersezioni' ? intersections : triangle, spatial }
}

export function newId() {
  return crypto.randomUUID()
}

const record = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value)
const finite = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= bound
const vector = (value: unknown, size: number) => Array.isArray(value) && value.length === size && value.every(finite)
const identity = (value: Record<string, unknown>): value is Record<string, unknown> & Base =>
  typeof value.id === 'string' && /^[a-z0-9_-]{1,80}$/i.test(value.id) && typeof value.name === 'string' && value.name.length > 0 && value.name.length <= 26

export function isGeometryProject(value: unknown): value is Project {
  if (!record(value) || (value.mode !== '2d' && value.mode !== '3d') || !finite(value.range) || value.range < 0.25) return false
  if (!Array.isArray(value.planar) || value.planar.length > 80 || !Array.isArray(value.spatial) || value.spatial.length > 40) return false
  const kinds = new Map<string, string>()
  for (const item of value.planar) {
    if (!record(item) || !identity(item) || kinds.has(item.id) || typeof item.kind !== 'string') return false
    if (item.kind === 'point') {
      if (!vector(item.coordinates, 2)) return false
    } else {
      if (typeof item.a !== 'string' || typeof item.b !== 'string' || item.a === item.b) return false
      const first = kinds.get(item.a)
      const second = kinds.get(item.b)
      if (!first || !second) return false
      const firstPoint = first === 'point' || first === 'intersection'
      const secondPoint = second === 'point' || second === 'intersection'
      if (item.kind === 'intersection') {
        if (firstPoint || secondPoint || (item.branch !== 0 && item.branch !== 1)) return false
      } else if (!['segment', 'line', 'circle'].includes(item.kind) || !firstPoint || !secondPoint) return false
    }
    kinds.set(item.id, item.kind)
  }
  const spatialIds = new Set<string>()
  for (const item of value.spatial) {
    if (!record(item) || !identity(item) || spatialIds.has(item.id) || !['vector', 'line', 'plane', 'point'].includes(String(item.kind)) ||
      !vector(item.coordinates, 3) || !vector(item.direction, 3)) return false
    spatialIds.add(item.id)
  }
  return true
}
