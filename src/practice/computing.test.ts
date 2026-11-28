import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { checkAnswer } from '../lib/answers'
import { computing } from './computing'

const firstAnswers: Record<string, number> = {
  'disc-quantificatore-soglia': 3,
  'disc-implicazione-multipli': 2,
  'disc-classi-intervallo': 4,
  'disc-reticolo-divisori': 12,
  'disc-induzione-termini-dispari': 24,
  'disc-combinazioni-sponsor': 36,
  'disc-euclide-bezout': 2,
  'disc-resti-due-moduli': 4,
  'disc-cammino-costo-salti': 6,
  'disc-dfs-preordine-catena': 4,
  'disc-ricorrenza-albero-binario': 10,
  'disc-dp-gettoni': 2,
  'disc-ordinamento-dipendenze': 2,
  'disc-bellman-ciclo-raggiungibile': 0,
  'disc-kruskal-quattro-nodi': 7,
  'disc-eulero-multiarco': 0,
  'disc-automa-parita': 0,
  'disc-automa-suffisso': 1,
  'dig-decifra-complemento-due': 3,
  'dig-de-morgan-vettori': 29,
  'dig-sommatore-riporto-overflow': 0,
  'dig-mux-tabella-selezione': 0,
  'dig-contatore-enable': 1,
  'dig-clock-periodo-setup': 355,
  'dig-fsm-rilevatore-sovrapposizione': 0,
  'dig-hold-margine': -7,
  'dig-cache-decodifica-indirizzo': 2,
  'dig-mix-istruzioni-cpi': 72,
  'dig-rv32-branch-pc': 260,
  'dig-pipeline-riempimento-stalli': 2200,
  'dig-cpu-accumulo-traccia': 0,
  'dig-cpu-offset-allineamento': 8,
  'dig-partitore-ohm-potenza': 2,
  'dig-rc-carica-energia': 20,
  'dig-margini-rumore-interfaccia': -20,
  'dig-cmos-potenza-attivita': 8,
  'dig-endian-parola-quattro-byte': 17826562,
  'dig-stack-frame-arrotondamento': 992,
  'dig-cache-amat-penalita': 2.9,
  'dig-amdahl-speedup-limite': 40 / 21,
}

const family = (id: string) => computing.find(item => item.id === id)!

describe('Banca di matematica discreta e digitale', () => {
  it('copre 20 capitoli con due metodi e 32 consegne distinte per metodo', () => {
    const counts = new Map<string, number>()
    const ids = new Set<string>()
    const statements = new Set<string>()
    for (const item of computing) {
      expect(ids.has(item.id)).toBe(false)
      ids.add(item.id)
      expect(item.theory.length).toBeGreaterThan(60)
      counts.set(item.chapter, (counts.get(item.chapter) ?? 0) + 1)
      for (let i = 0; i < 32; i += 1) {
        const p = item.build(i)
        expect(statements.has(p.statement), item.id + ' / ' + i).toBe(false)
        statements.add(p.statement)
        expect(p.hint.length).toBeGreaterThan(35)
        expect(p.solution.length).toBeGreaterThan(60)
        expect(p.verification.length).toBeGreaterThan(40)
        expect(Number.isFinite(Number(p.answer?.value)), item.id + ' / ' + i).toBe(true)
      }
    }
    expect(counts.size).toBe(20)
    expect([...counts.values()]).toEqual(Array(20).fill(2))
    expect(statements.size).toBe(1280)
  })

  it('confronta una variante di ogni famiglia con un risultato calcolato a mano', () => {
    expect(Object.keys(firstAnswers).sort()).toEqual(computing.map(item => item.id).sort())
    for (const [id, expected] of Object.entries(firstAnswers)) {
      expect(Number(family(id).build(0).answer?.value), id).toBeCloseTo(expected, 9)
    }
  })

  it('rende tutte le formule e conserva coordinate numeriche finite', () => {
    let illustrated = 0
    for (const item of computing) {
      for (let i = 0; i < 32; i += 1) {
        const { statement, hint, solution, verification, plot } = item.build(i)
        for (const part of [statement, hint, solution, verification]) {
          expect(part, item.id + ' / ' + i).not.toMatch(/\b(?:NaN|undefined|Infinity)\b/)
          expect((part.match(/\$/g) ?? []).length % 2, item.id + ' / ' + i).toBe(0)
          for (const [, math] of part.matchAll(/\$([^$\n]+)\$/g)) {
            expect(() => katex.renderToString(math, { throwOnError: true }), item.id + ' / ' + math).not.toThrow()
          }
        }
        if (plot) {
          illustrated += 1
          for (const serie of plot.series) {
            expect(serie.points.length).toBeGreaterThan(1)
            expect(serie.points.flat().every(Number.isFinite), item.id + ' / ' + i).toBe(true)
          }
        }
      }
    }
    expect(illustrated).toBe(160)
  })

  it('distingue il pareggio nei cammini dal caso in cui BFS sceglie il cammino più caro', () => {
    const paths = family('disc-cammino-costo-salti')
    expect(paths.build(8).solution).toContain('entrambi i cammini')
    expect(paths.build(9).answer?.value).toBe('15')
    expect(paths.build(20).solution).toContain('percorrendo A → B → C')
  })

  it('riproduce la sovrapposizione di impulsi, il disallineamento e le scadenze di hold', () => {
    const fsm = family('dig-fsm-rilevatore-sovrapposizione')
    expect(Array.from({ length: 32 }, (_, i) => Number(fsm.build(i).answer?.value)).sort()).toContain(4)
    const load = family('dig-cpu-offset-allineamento')
    expect(load.build(0).solution).toContain('è allineato')
    expect(load.build(1).solution).toContain('si ferma prima di scrivere')
    const hold = family('dig-hold-margine')
    expect(Number(hold.build(0).answer?.value)).toBeLessThan(0)
    expect(Number(hold.build(31).answer?.value)).toBeGreaterThan(0)
  })

  it('riporta nei grafici il valore risolto di RC, Amdahl e del ciclo negativo', () => {
    const rc = family('dig-rc-carica-energia').build(5)
    const tau = Number(rc.answer?.value)
    expect(rc.plot?.series[0].points[8]).toBeTruthy()
    expect(rc.plot?.series[0].points[8][0]).toBe(tau)
    const supply = rc.plot?.series[1].points[0][1] ?? 0
    expect(rc.plot?.series[0].points[8][1]).toBeCloseTo(supply * (1 - Math.exp(-1)), 9)
    const amdahl = family('dig-amdahl-speedup-limite').build(9)
    expect(amdahl.plot?.series[0].points[2][1]).toBeCloseTo(Number(amdahl.answer?.value), 9)
    expect(checkAnswer('2,500', amdahl.answer!)).toBe('correct')
    expect(checkAnswer('5/2', amdahl.answer!)).toBe('correct')
    const cycle = family('disc-bellman-ciclo-raggiungibile').build(1)
    expect(cycle.plot?.series[0].points[6][1]).toBe(Number(cycle.answer?.value))
  })
})
