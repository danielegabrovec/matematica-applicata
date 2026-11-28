import { Markdown } from './Reader';

const indices = import.meta.glob<string>('../docs/indici-*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export default function EditorialSources() {
  return (
    <div className="editorial-sources">
      <h2>Come è stato costruito l’indice</h2>
      {Object.entries(indices).map(([file, text]) => {
        const [title, ...body] = text.trim().split('\n');
        const document = body
          .join('\n')
          .replace(/\]\(\.\.\/content\/[a-z0-9-]+\/([a-z0-9-]+)\.md\)/g, '](#/capitolo/$1)');
        return (
          <details key={file}>
            <summary>{title.replace(/^#\s*/, '')}</summary>
            <div className="chapter-prose">
              <Markdown>{document}</Markdown>
            </div>
          </details>
        );
      })}
    </div>
  );
}
