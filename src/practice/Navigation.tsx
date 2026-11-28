export default function PracticeNavigation({
  page,
}: {
  page: 'capitoli' | 'serie' | 'schede' | 'quaderno';
}) {
  const tabs = [
    ['capitoli', '#/esercizi', 'Problemi dei capitoli'],
    ['serie', '#/pratica', 'Serie di allenamento'],
    ['schede', '#/scheda', 'Schede di prova'],
    ['quaderno', '#/quaderno', 'Il mio quaderno'],
  ] as const;
  return (
    <nav className="practice-tabs" aria-label="Sezioni dell’eserciziario">
      {tabs.map(([id, href, title]) => (
        <a key={id} href={href} aria-current={page === id ? 'page' : undefined}>
          {title}
        </a>
      ))}
    </nav>
  );
}
