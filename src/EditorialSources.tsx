import { useEffect, useRef } from 'react';
import { Markdown } from './Reader';

const articles = import.meta.glob<string>(
  '../docs/{indici-*,audit-1.2*,banca-*,prove-di-sintesi,guida-studio,repertorio,volumi}.md',
  {
    eager: true,
    query: '?raw',
    import: 'default',
  },
);
function toReaderLink(_whole: string, target: string) {
  const chapter = /^\.\.\/content\/[a-z0-9-]+\/([a-z0-9-]+)\.md(?:#([a-z0-9-]+))?$/.exec(target);
  if (chapter) return '](#/capitolo/' + chapter[1] + (chapter[2] ? '/' + chapter[2] : '') + ')';
  const doc = /^(?:\.\/)?((?:indici-|audit-|banca-)[a-z0-9.-]+|prove-di-sintesi|guida-studio|repertorio|volumi)\.md$/.exec(target);
  if (doc) return '](#/informazioni/' + doc[1] + ')';
  if (target === '../README.md')
    return '](https://github.com/danielegabrovec/matematica-applicata#sviluppo-e-collaudo)';
  return _whole;
}
export default function EditorialSources({ active }: { active?: string }) {
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const selected = Array.from(list.current?.querySelectorAll('details') ?? []).find(
      (item) => item.dataset.article === active,
    );
    if (selected) {
      selected.open = true;
      selected.scrollIntoView({ block: 'start' });
      selected.querySelector('summary')?.focus({ preventScroll: true });
    }
  }, [active]);
  return (
    <div className="editorial-sources" ref={list}>
      <h2>Fonti e revisione dell’indice</h2>
      {Object.entries(articles).map(([file, text]) => {
        const [title, ...body] = text.trim().split('\n');
        const id = file.split('/').at(-1)?.replace(/\.md$/, '');
        return (
          <details key={file} data-article={id}>
            <summary>{title.replace(/^#\s*/, '')}</summary>
            <div className="chapter-prose">
              <Markdown>{body.join('\n').replace(/\]\(([^)]+)\)/g, toReaderLink)}</Markdown>
            </div>
          </details>
        );
      })}
    </div>
  );
}
