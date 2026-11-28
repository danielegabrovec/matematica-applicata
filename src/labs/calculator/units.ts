type ConversionUnit = { id: string; name: string; scale: number; offset?: number }
type UnitGroup = { id: string; title: string; units: ConversionUnit[] }

export const unitGroups: UnitGroup[] = [
  { id: 'length', title: 'Lunghezza', units: [
    { id: 'm', name: 'm', scale: 1 }, { id: 'km', name: 'km', scale: 1000 },
    { id: 'cm', name: 'cm', scale: 0.01 }, { id: 'mm', name: 'mm', scale: 0.001 },
    { id: 'in', name: 'in', scale: 0.0254 }, { id: 'ft', name: 'ft', scale: 0.3048 },
  ] },
  { id: 'mass', title: 'Massa', units: [
    { id: 'kg', name: 'kg', scale: 1 }, { id: 'g', name: 'g', scale: 0.001 },
    { id: 'mg', name: 'mg', scale: 1e-6 }, { id: 'lb', name: 'lb', scale: 0.45359237 },
  ] },
  { id: 'time', title: 'Tempo', units: [
    { id: 's', name: 's', scale: 1 }, { id: 'ms', name: 'ms', scale: 0.001 },
    { id: 'min', name: 'min', scale: 60 }, { id: 'h', name: 'h', scale: 3600 },
  ] },
  { id: 'angle', title: 'Angolo piano', units: [
    { id: 'rad', name: 'rad', scale: 1 }, { id: 'deg', name: '°', scale: Math.PI / 180 },
    { id: 'turn', name: 'giri', scale: 2 * Math.PI },
  ] },
  { id: 'temperature', title: 'Temperatura assoluta', units: [
    { id: 'K', name: 'K', scale: 1 }, { id: 'C', name: '°C', scale: 1, offset: 273.15 },
    { id: 'F', name: '°F', scale: 5 / 9, offset: 273.15 - 32 * 5 / 9 },
  ] },
  { id: 'area', title: 'Area', units: [
    { id: 'm2', name: 'm²', scale: 1 }, { id: 'cm2', name: 'cm²', scale: 0.0001 },
    { id: 'mm2', name: 'mm²', scale: 1e-6 }, { id: 'ha', name: 'ha', scale: 10_000 },
  ] },
  { id: 'volume', title: 'Volume', units: [
    { id: 'm3', name: 'm³', scale: 1 }, { id: 'L', name: 'L', scale: 0.001 },
    { id: 'ml', name: 'mL', scale: 1e-6 }, { id: 'cm3', name: 'cm³', scale: 1e-6 },
  ] },
  { id: 'speed', title: 'Velocità', units: [
    { id: 'm/s', name: 'm/s', scale: 1 }, { id: 'km/h', name: 'km/h', scale: 1 / 3.6 },
    { id: 'mph', name: 'mph', scale: 0.44704 },
  ] },
  { id: 'frequency', title: 'Frequenza', units: [
    { id: 'Hz', name: 'Hz', scale: 1 }, { id: 'kHz', name: 'kHz', scale: 1000 },
    { id: 'MHz', name: 'MHz', scale: 1e6 },
  ] },
  { id: 'energy', title: 'Energia', units: [
    { id: 'J', name: 'J', scale: 1 }, { id: 'kJ', name: 'kJ', scale: 1000 },
    { id: 'Wh', name: 'Wh', scale: 3600 }, { id: 'kWh', name: 'kWh', scale: 3_600_000 },
  ] },
  { id: 'voltage', title: 'Tensione elettrica', units: [
    { id: 'V', name: 'V', scale: 1 }, { id: 'mV', name: 'mV', scale: 0.001 },
    { id: 'kV', name: 'kV', scale: 1000 },
  ] },
  { id: 'current', title: 'Corrente elettrica', units: [
    { id: 'A', name: 'A', scale: 1 }, { id: 'mA', name: 'mA', scale: 0.001 },
    { id: 'uA', name: 'µA', scale: 1e-6 },
  ] },
  { id: 'resistance', title: 'Resistenza elettrica', units: [
    { id: 'ohm', name: 'Ω', scale: 1 }, { id: 'kohm', name: 'kΩ', scale: 1000 },
    { id: 'Mohm', name: 'MΩ', scale: 1e6 },
  ] },
  { id: 'power', title: 'Potenza', units: [
    { id: 'W', name: 'W', scale: 1 }, { id: 'mW', name: 'mW', scale: 0.001 },
    { id: 'kW', name: 'kW', scale: 1000 }, { id: 'MW', name: 'MW', scale: 1e6 },
  ] },
  { id: 'force', title: 'Forza', units: [
    { id: 'N', name: 'N', scale: 1 }, { id: 'kN', name: 'kN', scale: 1000 },
    { id: 'lbf', name: 'lbf', scale: 4.4482216152605 },
  ] },
  { id: 'pressure', title: 'Pressione', units: [
    { id: 'Pa', name: 'Pa', scale: 1 }, { id: 'kPa', name: 'kPa', scale: 1000 },
    { id: 'bar', name: 'bar', scale: 100_000 }, { id: 'atm', name: 'atm', scale: 101_325 },
  ] },
  { id: 'angularVelocity', title: 'Velocità angolare', units: [
    { id: 'rad/s', name: 'rad/s', scale: 1 }, { id: 'deg/s', name: '°/s', scale: Math.PI / 180 },
    { id: 'rpm', name: 'rpm', scale: (2 * Math.PI) / 60 },
  ] },
  { id: 'data', title: 'Dati digitali', units: [
    { id: 'B', name: 'B', scale: 1 }, { id: 'bit', name: 'bit', scale: 0.125 },
    { id: 'kB', name: 'kB', scale: 1000 }, { id: 'MB', name: 'MB', scale: 1e6 },
    { id: 'GB', name: 'GB', scale: 1e9 }, { id: 'KiB', name: 'KiB', scale: 1024 },
    { id: 'MiB', name: 'MiB', scale: 1024 ** 2 }, { id: 'GiB', name: 'GiB', scale: 1024 ** 3 },
  ] },
]

export function convertUnits(value: number, groupId: string, sourceId: string, targetId: string) {
  const group = unitGroups.find(entry => entry.id === groupId)
  const source = group?.units.find(unit => unit.id === sourceId)
  const target = group?.units.find(unit => unit.id === targetId)
  if (!group || !source || !target || !Number.isFinite(value)) throw new Error('Inserisci un valore finito e due unità della stessa grandezza.')
  let canonical = value * source.scale + (source.offset ?? 0)
  if (groupId === 'temperature') {
    if (canonical < -1e-12) throw new Error('La temperatura si trova sotto lo zero assoluto.')
    canonical = Math.max(0, canonical)
  }
  const converted = (canonical - (target.offset ?? 0)) / target.scale
  if (!Number.isFinite(converted)) throw new Error('Il valore convertito è troppo grande per essere rappresentato.')
  return {
    converted, source: source.name, target: target.name, canonical, canonicalUnit: group.units[0].name,
    sourceFactor: source.scale, sourceOffset: source.offset ?? 0,
    targetFactor: target.scale, targetOffset: target.offset ?? 0,
  }
}
