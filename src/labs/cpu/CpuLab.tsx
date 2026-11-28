import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { type LabProps } from '../../lib/projects';
import {
  assemble,
  basePC,
  defaultCpu,
  examples,
  hex,
  isCpuDraft,
  readMemory,
  simulate,
  stepLimit,
  type CpuProject,
  type Instruction,
} from './engine';
import './cpu.css';

const fields = {
  R: [
    ['funct7', 7],
    ['rs2', 5],
    ['rs1', 5],
    ['funct3', 3],
    ['rd', 5],
    ['opcode', 7],
  ],
  I: [
    ['imm', 12],
    ['rs1', 5],
    ['funct3', 3],
    ['rd', 5],
    ['opcode', 7],
  ],
  S: [
    ['imm[11:5]', 7],
    ['rs2', 5],
    ['rs1', 5],
    ['funct3', 3],
    ['imm[4:0]', 5],
    ['opcode', 7],
  ],
  B: [
    ['imm[12|10:5]', 7],
    ['rs2', 5],
    ['rs1', 5],
    ['funct3', 3],
    ['imm[4:1|11]', 5],
    ['opcode', 7],
  ],
} as const;
function Encoding({ instruction }: { instruction: Instruction }) {
  let bit = 0;
  const word = instruction.word.toString(2).padStart(32, '0');
  return (
    <div className="cpu-encoding">
      <h3>Codifica della prossima istruzione</h3>
      <p>
        Formato {instruction.format} · <code>{hex(instruction.word)}</code>
      </p>
      <div className="cpu-bits">
        {fields[instruction.format].map(([name, width]) => {
          const digits = word.slice(bit, bit + width);
          bit += width;
          return (
            <span key={name}>
              <small>{name}</small>
              <code>{digits}</code>
            </span>
          );
        })}
      </div>
    </div>
  );
}
function validFile(raw: unknown) {
  if (!isCpuDraft(raw)) return false;
  try {
    assemble(raw.source);
    readMemory(raw.data);
    return true;
  } catch {
    return false;
  }
}
export default function CpuLab({ project, preset, onValidate, onProjectChange }: LabProps) {
  const [model, setModel] = useState<CpuProject>(() =>
    isCpuDraft(project) ? project : defaultCpu(preset),
  );
  const [all, setAll] = useState(false);
  const [showHex, setShowHex] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [presetChoice, choose] = useState(preset && Object.hasOwn(examples, preset) ? preset : 'accumulo');
  const compiled = useMemo(() => {
    try {
      return { program: assemble(model.source), memory: readMemory(model.data) };
    } catch (e) {
      return { issue: (e as Error).message };
    }
  }, [model.source, model.data]);
  const state = useMemo(
    () =>
      compiled.program && compiled.memory
        ? simulate(compiled.program, compiled.memory, model.steps)
        : undefined,
    [compiled, model.steps],
  );
  useEffect(() => onValidate(validFile), [onValidate]);
  useEffect(() => onProjectChange(model), [model, onProjectChange]);
  const step = state?.trace.length ?? 0;
  const next = state && compiled.program?.[(state.pc - basePC) / 4];
  const last = state?.trace.at(-1);
  useEffect(() => {
    if (!playing) return;
    if (!next || !!state?.error || step >= stepLimit) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setModel((m) => ({ ...m, steps: step + 1 })), 420);
    return () => window.clearTimeout(timer);
  }, [playing, next, state?.error, step]);
  function go(steps: number) {
    setPlaying(false);
    setModel((m) => ({ ...m, steps }));
  }
  function finish() {
    if (!compiled.program || !compiled.memory) return;
    setPlaying(false);
    const end = simulate(compiled.program, compiled.memory, stepLimit);
    go(Math.min(stepLimit, end.trace.length + (end.error ? 1 : 0)));
  }
  return (
    <div className="lab cpu-lab">
      <div className="cpu-grid">
        <section className="lab-panel">
          <h2>Programma e dati iniziali</h2>
          <label className="field">
            Esempio
            <select value={presetChoice} onChange={(e) => choose(e.target.value)}>
              {Object.entries(examples).map(([id, example]) => (
                <option key={id} value={id}>
                  {example.title}
                </option>
              ))}
            </select>
          </label>
          <button className="button secondary" onClick={() => setModel(defaultCpu(presetChoice))}>
            Carica esempio
          </button>
          <label className="field">
            Programma assembly
            <textarea
              rows={10}
              maxLength={8192}
              value={model.source}
              spellCheck={false}
              onChange={(e) => setModel({ ...model, source: e.target.value, steps: 0 })}
            />
          </label>
          <label className="field">
            Memoria iniziale (indirizzo: valore)
            <textarea
              rows={3}
              maxLength={4096}
              value={model.data}
              spellCheck={false}
              onChange={(e) => setModel({ ...model, data: e.target.value, steps: 0 })}
            />
          </label>
          <details>
            <summary>Istruzioni e convenzioni</summary>
            <p>
              Il PC parte da 0x100. Ogni istruzione occupa quattro byte. I registri x0–x31 contengono 32 bit
              e x0 legge sempre zero. La memoria dati separata contiene 64 parole inizialmente nulle, agli
              indirizzi 0, 4, …, 252.
            </p>
            <p>
              <code>add sub and or xor</code> usano tre registri. <code>addi</code> usa un immediato fra
              −2048 e 2047. <code>lw</code> e <code>sw</code> usano la forma <code>x3,4(x1)</code>. I salti{' '}
              <code>beq bne blt</code> accettano due registri e un’etichetta. Per i commenti usa #.
            </p>
            <p>
              Un passo esegue una istruzione completa. L’editor riavvia la traccia quando modifichi il
              programma o i dati.
            </p>
          </details>
        </section>
        <section className="lab-output">
          <h2>Esecuzione</h2>
          <div className="lab-actions">
            <button className="button secondary" disabled={!model.steps} onClick={() => go(0)}>
              <RotateCcw size={15} /> Riavvia
            </button>
            <button
              className="button secondary"
              disabled={!model.steps}
              onClick={() => go(state?.error ? step : Math.max(0, step - 1))}
            >
              <ArrowLeft size={15} /> Passo indietro
            </button>
            <button
              type="button"
              className="button primary"
              disabled={!next || !!state?.error || step >= stepLimit}
              onClick={() => go(step + 1)}
            >
              Esegui istruzione <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="button secondary"
              disabled={(!next || !!state?.error || step >= stepLimit) && !playing}
              onClick={() => setPlaying((v) => !v)}
            >
              {playing ? <><Pause size={15} /> Pausa</> : <><Play size={15} /> Anima</>}
            </button>
            <button
              type="button"
              className="button secondary"
              disabled={!next || !!state?.error || step >= stepLimit}
              onClick={finish}
            >
              <Play size={15} /> Esegui fino alla fine
            </button>
          </div>
          {compiled.issue && (
            <p className="lab-error" role="alert">
              {compiled.issue}
            </p>
          )}
          {state && (
            <>
              <p className="cpu-status" role="status">
                {state.error ||
                  (state.done
                    ? 'Programma terminato'
                    : step >= stepLimit
                      ? 'Raggiunto il limite di 512 passi'
                      : 'Prossimo PC ' + hex(state.pc, 3))}{' '}
                · {step} istruzioni eseguite
              </p>
              <div className="cpu-flow">
                <div>
                  <small>PC precedente</small>
                  <code>{last ? hex(last.pc, 3) : '—'}</code>
                </div>
                <ArrowRight size={16} />
                <div>
                  <small>Istruzione eseguita</small>
                  <code>{last?.text ?? '—'}</code>
                </div>
                <ArrowRight size={16} />
                <div>
                  <small>Effetto</small>
                  <strong>{last?.effect ?? 'Registri inizializzati a zero'}</strong>
                </div>
              </div>
              {next && <Encoding instruction={next} />}
              {compiled.program && (
                <details>
                  <summary>Programma assemblato ({compiled.program.length} istruzioni)</summary>
                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>PC</th>
                          <th>Parola</th>
                          <th>Istruzione</th>
                        </tr>
                      </thead>
                      <tbody>
                        {compiled.program.map((inst, idx) => {
                          const addr = basePC + idx * 4;
                          return (
                            <tr key={addr} className={state.pc === addr ? 'cpu-changed' : ''}>
                              <th><code>{hex(addr, 3)}</code></th>
                              <td><code>{hex(inst.word)}</code></td>
                              <td><code>{inst.text}</code></td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </details>
              )}
              <h3>Registri e memoria</h3>
              <label className="cpu-check">
                <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> Mostra
                anche tutte le celle a zero
              </label>
              <label className="cpu-check">
                <input type="checkbox" checked={showHex} onChange={(e) => setShowHex(e.target.checked)} /> Mostra
                anche la rappresentazione esadecimale
              </label>
              <div className="cpu-values">
                <table>
                  <caption>Registri · interi con segno</caption>
                  <thead>
                    <tr>
                      <th>Registro</th>
                      <th>Valore</th>
                      {showHex && <th>Esadecimale</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {state.registers.map(
                      (n, i) =>
                        (all ||
                          n !== 0 ||
                          i === 0 ||
                          last?.register === i ||
                          next?.rd === i ||
                          next?.rs1 === i ||
                          next?.rs2 === i) && (
                          <tr key={i} className={last?.register === i ? 'cpu-changed' : ''}>
                            <th>x{i}</th>
                            <td title={hex(n)}>{n}</td>
                            {showHex && <td><code>{hex(n)}</code></td>}
                          </tr>
                        ),
                    )}
                  </tbody>
                </table>
                <table>
                  <caption>Memoria · parole da 4 byte</caption>
                  <thead>
                    <tr>
                      <th>Indirizzo</th>
                      <th>Valore</th>
                      {showHex && <th>Esadecimale</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {state.memory.map(
                      (n, i) =>
                        (all || n !== 0 || i === 0 || last?.address === 4 * i) && (
                          <tr key={i} className={last?.address === 4 * i ? 'cpu-changed' : ''}>
                            <th>{4 * i}</th>
                            <td title={hex(n)}>{n}</td>
                            {showHex && <td><code>{hex(n)}</code></td>}
                          </tr>
                        ),
                    )}
                  </tbody>
                </table>
              </div>
              {!!step && (
                <details>
                  <summary>Traccia delle {step} istruzioni</summary>
                  <ol className="cpu-trace">
                    {state.trace.map((t, i) => (
                      <li key={i}>
                        <code>
                          {hex(t.pc, 3)} · {t.text}
                        </code>
                        <span>
                          {t.effect} · PC → {hex(t.next, 3)}
                        </span>
                      </li>
                    ))}
                  </ol>
                </details>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
