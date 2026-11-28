import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, CornerDownLeft, Search, X } from 'lucide-react';
import { areas } from './lib/catalog';
import { searchTypes, type SearchItem } from './lib/search';
import { Icon } from './ui';

const icons = { Capitolo: 'book', Definizione: 'book', Teoria: 'book', Formula: 'sigma', Figura: 'chart', Esercizio: 'ruler', Soluzione: 'complete', Laboratorio: 'layers' };

export default function SearchDialog({ close, go, open }: { close: () => void; go: (hash: string) => void; open: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const worker = useRef<Worker | null>(null);
  const sequence = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('');
  const [type, setType] = useState('');
  const [hits, setHits] = useState<SearchItem[]>([]);
  const [active, setActive] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!open) { dialog.current?.close(); return; }
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
  }, [open]);
  useEffect(() => {
    const w = new Worker(new URL('./lib/search.worker.ts', import.meta.url), { type: 'module' });
    worker.current = w;
    w.onmessage = ({ data }) => {
      if (data.id !== sequence.current) return;
      setHits(data.hits ?? []);
      setError(data.error ?? '');
      setActive(0);
      setWaiting(false);
    };
    w.onerror = () => { setError('Il motore di ricerca non è disponibile.'); setWaiting(false); };
    return () => { w.terminate(); worker.current = null; };
  }, []);
  useEffect(() => {
    if (!open) return;
    const id = ++sequence.current;
    const value = query.trim();
    setError('');
    if (!value) { setHits([]); setWaiting(false); return; }
    setWaiting(true);
    const timeout = window.setTimeout(() => worker.current?.postMessage({
      query: value, id, area, type, indexUrl: new URL('search-index.json', location.href).href,
    }), 75);
    return () => window.clearTimeout(timeout);
  }, [query, area, type, open]);
  useEffect(() => {
    if (hits.length > 0 && active >= 0) document.getElementById('search-hit-' + active)?.scrollIntoView({ block: 'nearest' });
  }, [active, hits.length]);
  function select(href: string) { close(); go(href); }
  return <dialog ref={dialog} className="search-dialog" aria-label="Cerca nel manuale" onCancel={(event) => { event.preventDefault(); close(); }}
    onClick={(event) => { if (event.target === dialog.current) close(); }}>
    <div className="search-body">
      <div className="search-input-row">
        <Search size={22} aria-hidden="true" />
        <input ref={input} aria-label="Cerca argomenti, formule ed esercizi" value={query} placeholder="Cerca nel manuale…"
          role="combobox" aria-expanded={Boolean(query && hits.length)} aria-controls="search-hits" aria-autocomplete="list"
          aria-activedescendant={hits.length ? 'search-hit-' + active : undefined} onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (!hits.length || waiting) return;
            if (event.key === 'ArrowDown') { event.preventDefault(); setActive((active + 1) % hits.length); }
            if (event.key === 'ArrowUp') { event.preventDefault(); setActive((active + hits.length - 1) % hits.length); }
            if (event.key === 'Enter') { event.preventDefault(); select(hits[active].href); }
          }} />
        <button type="button" className="icon-button" aria-label="Chiudi ricerca" onClick={close}><X size={20}/></button>
      </div>
      <div className="search-filters">
        <select aria-label="Materia" value={area} onChange={(event) => setArea(event.target.value)}><option value="">Tutte le materie</option>{areas.map((entry) => <option key={entry.id} value={entry.id}>{entry.short}</option>)}</select>
        <select aria-label="Tipo di risultato" value={type} onChange={(event) => setType(event.target.value)}><option value="">Tutti i contenuti</option>{searchTypes.map((entry) => <option key={entry}>{entry}</option>)}</select>
      </div>
      {!query.trim() && <div className="search-empty"><p>Cerca un concetto, un simbolo o il titolo di un esercizio.</p><div className="search-suggestions">{['gradiente', 'frazioni', 'Bayes', 'sommatore'].map((suggestion) => <button key={suggestion} onClick={() => {setQuery(suggestion); input.current?.focus();}}>{suggestion}</button>)}</div></div>}
      {query.trim() && (error || waiting || !hits.length) && <p className="search-empty" role="status">{error || (waiting ? 'Ricerca in corso…' : 'Nessun risultato. Prova un sinonimo o modifica i filtri.')}</p>}
      <div id="search-hits" className="search-hits" role="listbox" aria-label="Risultati">
        {!waiting && Boolean(query.trim()) && hits.map((hit, index) => <button key={hit.id} type="button" role="option" tabIndex={-1}
          id={'search-hit-' + index} className={'search-hit' + (active === index ? ' active' : '')} aria-selected={active === index} onMouseEnter={() => setActive(index)} onClick={() => select(hit.href)}>
          <span className="icon-tile icon-blue"><Icon name={icons[hit.type]} size={18}/></span>
          <span className="search-hit-copy"><strong>{hit.title}</strong><span>{hit.preview}</span></span>
          <small>{hit.type} · {hit.context}</small>
        </button>)}
      </div>
      <div className="search-footer"><span><ArrowUp size={13}/><ArrowDown size={13}/> Scegli</span><span><CornerDownLeft size={14}/> Vai al risultato</span><span><kbd>Esc</kbd> Chiudi</span></div>
    </div>
  </dialog>;
}
