import type { Family, Level, Problem } from './types';

function lesson(
  chapter: string,
  id: string,
  title: string,
  level: Level,
  theory: string,
  build: Family['build'],
): Family {
  return { chapter, id, title, level, theory, build };
}
function result(
  statement: string,
  hint: string,
  solution: string,
  verification: string,
  prompt: string,
  value: number | string,
  retry: string,
): Problem {
  return { statement, hint, solution, verification, answer: { prompt, value: String(value), retry } };
}
function hamming(n: number) {
  const bits = Array<number>(8).fill(0);
  [3, 5, 6, 7].forEach((p, i) => (bits[p] = (n >> (3 - i)) & 1));
  for (const p of [1, 2, 4]) bits[p] = bits.reduce((v, b, j) => v ^ (j & p ? b : 0), 0);
  return bits;
}
function toWord(bits: number[]) {
  return bits.slice(1).join('');
}
function terms(a: number) {
  return a < 0 ? '−' + Math.abs(a) : '+' + a;
}
export const extensions: Family[] = [
  lesson(
    'equazioni-irrazionali',
    'radice-candidati-segno',
    'Candidati del quadrato e vincolo di segno',
    'Intermedio',
    'La radice quadrata principale è non negativa. Isolare la radice e imporre che il secondo membro sia non negativo rende reversibile il passaggio ai quadrati.',
    (i) => {
      const r = 2 + (i % 8),
        b = 1 + Math.floor(i / 8),
        a = r * r - r - b,
        x = b + r,
        other = b + 1 - r;
      return result(
        'Risolvi √(x' +
          terms(a) +
          ') = x−' +
          b +
          ' e determina che cosa succede al secondo candidato del quadrato.',
        'Poni y=x−' + b + ' e annota il segno ammissibile di y.',
        'Il secondo membro richiede y≥0. Il quadrato porta a y²=y+' +
          (r * r - r) +
          '. Le radici sono ' +
          r +
          ' e ' +
          (1 - r) +
          ', con somma 1 e prodotto ' +
          r * (1 - r) +
          '. Solo la prima è non negativa. Tornando a x si ha ' +
          x +
          '.',
        'Nel punto ' +
          x +
          ' il radicando vale ' +
          r * r +
          ' e la radice vale ' +
          r +
          '. L’altro candidato x=' +
          other +
          ' produrrebbe il lato destro negativo.',
        'Qual è la soluzione reale?',
        x,
        'Verifica il segno del secondo membro prima di accettare i candidati.',
      );
    },
  ),
  lesson(
    'equazioni-irrazionali',
    'radice-guida-sensori',
    'Incrocio tra due misure di distanza',
    'Avanzato',
    'Sul piano la distanza fra (x,0) e (0,h) è la radice di x²+h². Un modello fisico richiede anche di controllare la posizione sulla guida e le unità delle letture.',
    (i) => {
      const b = 2 + (i % 8),
        h = b + 2 + Math.floor(i / 8),
        num = h * h - b * b,
        den = 2 * b;
      return result(
        'Una guida è la semiretta x≥0. Un riferimento si trova ' +
          h +
          ' m sopra l’origine. La seconda lettura vale x+' +
          b +
          ' metri. A quale ascissa le due distanze coincidono?',
        'Rappresenta la prima distanza con Pitagora. Sulla guida entrambe le letture sono già non negative.',
        'Dal confronto fra √(x²+' +
          h * h +
          ') e x+' +
          b +
          ' si passa ai quadrati. Dopo la cancellazione di x² resta ' +
          den +
          'x=' +
          num +
          '. La posizione è ' +
          num +
          '/' +
          den +
          ' metri, positiva e dunque interna alla guida.',
        'Alla posizione ottenuta la seconda lettura è positiva. Inoltre (x+' +
          b +
          ')²−x²=' +
          den +
          'x+' +
          b * b +
          '=' +
          h * h +
          ', perciò anche la prima dà la stessa distanza.',
        'Scrivi l’ascissa in metri.',
        num + '/' + den,
        'Sviluppa anche il doppio prodotto del binomio.',
      );
    },
  ),
  lesson(
    'codici-hamming',
    'hamming-correggi-sindrome',
    'Localizzare il bit invertito',
    'Base',
    'Le posizioni da 1 a 7 sono numerate da sinistra. I controlli di peso 1, 2, 4 verificano le posizioni che hanno quel bit nella propria etichetta. La somma pesata degli esiti individua un singolo errore.',
    (i) => {
      const message = i % 16,
        position = ((3 * message + Math.floor(i / 16) + 1) % 7) + 1,
        original = hamming(message),
        received = original.slice();
      received[position] ^= 1;
      const sums = [1, 2, 4].map((p) => received.reduce((v, b, j) => v + (j & p ? b : 0), 0));
      return result(
        'La parola Hamming(7,4) ricevuta è ' +
          toWord(received) +
          '. Posizioni da sinistra, parità pari e al più un errore. Recupera posizione e messaggio.',
        'Conta gli uno nei gruppi 1357, 2367 e 4567. Riduci ciascun conteggio modulo due.',
        'I gruppi contengono ' +
          sums.join(', ') +
          ' uno. Gli esiti in ordine di peso sono ' +
          sums.map((v) => v % 2).join(', ') +
          '. La sindrome vale ' +
          position +
          '. Invertendo quel bit si ottiene ' +
          toWord(original) +
          '. Le posizioni 3, 5, 6 e 7 danno ' +
          message.toString(2).padStart(4, '0') +
          '.',
        'La parola corretta differisce in una sola posizione dalla parola ricevuta. Su di essa ognuno dei tre gruppi contiene un numero pari di uno.',
        'Quale posizione va invertita?',
        position,
        'Assegna ai tre esiti i pesi 1, 2 e 4.',
      );
    },
  ),
  lesson(
    'codici-hamming',
    'hamming-due-errori',
    'Riconoscere la sindrome di due alterazioni',
    'Avanzato',
    'Sul campo binario le sindromi si sommano con XOR. Il controllo globale di parità consente di distinguere due errori da uno, sotto l’ipotesi che al massimo due bit siano stati alterati.',
    (i) => {
      const msg = (i * 5) % 16,
        a = 1 + (i % 4),
        b = 5 + (Math.floor(i / 4) % 3),
        orig = hamming(msg),
        received = orig.slice();
      received[a] ^= 1;
      received[b] ^= 1;
      return result(
        'La parola valida ' +
          toWord(orig) +
          ' subisce inversioni nelle posizioni ' +
          a +
          ' e ' +
          b +
          '. Trova la falsa posizione che suggerirebbe il correttore a errore singolo e interpreta la parità globale.',
        'Scrivi le due posizioni su tre bit e applica XOR cifra per cifra.',
        'La parola ricevuta è ' +
          toWord(received) +
          '. La sindrome binaria è ' +
          a.toString(2).padStart(3, '0') +
          ' XOR ' +
          b.toString(2).padStart(3, '0') +
          ' = ' +
          (a ^ b).toString(2).padStart(3, '0') +
          '. La posizione suggerita è ' +
          (a ^ b) +
          '. La parità globale è ancora corretta perché sono cambiati due bit. Con l’estensione SECDED si segnala un errore doppio.',
        'Sommando anche la colonna della falsa posizione alle due colonne alterate si ottiene la colonna nulla. Una terza inversione ingannerebbe i controlli locali.',
        'Quale posizione suggerirebbe la sola sindrome?',
        a ^ b,
        'Somma modulo due le etichette delle posizioni, non i numeri in aritmetica ordinaria.',
      );
    },
  ),
  lesson(
    'quadratura-gaussiana',
    'gauss-momenti-centrati',
    'Integrare un cubo in coordinate centrate',
    'Intermedio',
    'La regola simmetrica a due nodi integra esattamente i primi quattro monomi. Sul dominio [m−h,m+h] ogni nodo ha peso h e scostamento dal centro pari a h/√3.',
    (i) => {
      const m = 2 + (i % 8),
        h = 1 + Math.floor(i / 8),
        a = 1 + (i % 5),
        b = 1 + (i % 3),
        num = 6 * h * a + 2 * b * h ** 3;
      return result(
        'Integra la funzione ' +
          a +
          '+' +
          b +
          'u²+u³, dove u=x−' +
          m +
          ', da x=' +
          (m - h) +
          ' a x=' +
          (m + h) +
          ' usando due nodi di Gauss.',
        'Sfrutta la simmetria per sommare le due valutazioni senza espandere le potenze di x.',
        'La semilunghezza è ' +
          h +
          '. Ai nodi u²=' +
          h * h +
          '/3 e i cubi sono opposti. La somma dei valori è 2·(' +
          a +
          '+' +
          b +
          '·' +
          h * h +
          '/3). Moltiplicando per il peso ' +
          h +
          ' si ottiene ' +
          num +
          '/3.',
        'L’integrale esatto della costante vale ' +
          2 * h * a +
          ', il quadrato contribuisce ' +
          2 * b * h ** 3 +
          '/3 e il cubo zero. La linearità restituisce lo stesso risultato.',
        'Quanto vale l’integrale?',
        num + '/3',
        'Il peso di ciascuna valutazione è la semilunghezza.',
      );
    },
  ),
  lesson(
    'quadratura-gaussiana',
    'gauss-errore-quartica',
    'Misurare il primo errore di quadratura',
    'Avanzato',
    'Il primo monomio che sfugge al grado tre è il quarto. Confrontando campioni e primitiva dello stesso polinomio si misura un errore effettivo, comprensivo della scala dell’intervallo.',
    (i) => {
      const c = 1 + (i % 8),
        h = 1 + Math.floor(i / 8),
        p = c * h ** 5;
      return result(
        'Per f(x)=' +
          (c === 1 ? '' : c) +
          'x⁴ su [−' +
          h +
          ',' +
          h +
          '] calcola integrale esatto, approssimazione gaussiana a due nodi ed errore assoluto.',
        'Ai due nodi la quarta potenza è h⁴/9. Ricorda che il peso è h.',
        'I campioni uguali danno Q=' +
          2 * p +
          '/9. La primitiva c·x⁵/5 dà I=' +
          2 * p +
          '/5. Portando a denominatore 45, lo scarto I−Q è ' +
          8 * p +
          '/45.',
        'Entrambi i risultati sono positivi e Q/I=5/9 per qualsiasi c e h positivi. Lo scarto è quindi quattro noni del valore esatto.',
        'Qual è l’errore assoluto?',
        8 * p + '/45',
        'Il fattore di scala dell’integrale è h alla quinta potenza.',
      );
    },
  ),
  lesson(
    'diffusione-griglia',
    'calore-profilo-nodi',
    'Un passo di diffusione su cinque nodi',
    'Base',
    'Per r=1/4 ogni nodo interno riceve un quarto di ciascun vicino e conserva metà del proprio valore. Tutti i nuovi dati si calcolano dal profilo iniziale.',
    (i) => {
      const side = 1 + (i % 8),
        c = 10 + 2 * Math.floor(i / 8),
        left = (2 * side + c) / 4,
        mid = (2 * c + 2 * side) / 4;
      const p = result(
        'Con estremità fredde e r=1/4 il profilo iniziale è (0; ' +
          side +
          '; ' +
          c +
          '; ' +
          side +
          '; 0). Calcola l’intero profilo dopo un passo.',
        'Usa la simmetria per limitare i conti al centro e al primo nodo interno.',
        'Il primo nodo interno riceve 0/4+' +
          side +
          '/2+' +
          c +
          '/4 = ' +
          left.toLocaleString('it-IT') +
          '. Il centro riceve due contributi ' +
          side +
          '/4 e conserva ' +
          c +
          '/2, arrivando a ' +
          mid.toLocaleString('it-IT') +
          '. Il profilo è (' +
          [0, left, mid, left, 0].map((v) => v.toLocaleString('it-IT')).join('; ') +
          ').',
        'Il nuovo massimo resta tra minimo e massimo iniziali. Sottraendo le somme interne si trova la perdita ' +
          side +
          '/2 verso i due bordi freddi.',
        'Qual è il nuovo valore centrale?',
        mid,
        'Metà del centro si somma a un quarto di ciascun vicino.',
      );
      p.plot = {
        title: 'Temperatura prima e dopo un passo',
        xLabel: 'Indice del nodo',
        yLabel: 'Temperatura',
        series: [
          { label: 'Iniziale', points: [0, side, c, side, 0].map((v, k) => [k, v]) },
          { label: 'Dopo un passo', points: [0, left, mid, left, 0].map((v, k) => [k, v]) },
        ],
      };
      return p;
    },
  ),
  lesson(
    'diffusione-griglia',
    'calore-passo-massimo',
    'Scegliere il passo per il principio del massimo',
    'Intermedio',
    'Per un aggiornamento esplicito monodimensionale a coefficienti costanti, il massimo passo che lascia tutti i pesi non negativi soddisfa αΔt/Δx²=1/2.',
    (i) => {
      const dx = 2 + (i % 8),
        k = 1 + Math.floor(i / 8),
        sq = dx * dx;
      return result(
        'In una barra α=' +
          k +
          ' mm²/s e i nodi distano ' +
          dx +
          ' mm. Determina il massimo passo temporale che conserva il principio del massimo. Che cosa succede se dimezzi la distanza?',
        'Il rapporto r non ha dimensioni. Isola Δt quando il coefficiente del nodo centrale diventa zero.',
        'Il massimo passo è Δx²/(2α)=' +
          sq +
          '/' +
          2 * k +
          ' s. Con distanza dimezzata, la nuova soglia è ' +
          sq +
          '/' +
          8 * k +
          ' s. Per percorrere lo stesso tempo occorrono quattro volte i passi.',
        'Al limite si ha r=1/2. Il nodo futuro è esattamente la media dei due vicini e il suo valore resta nel loro intervallo.',
        'Qual è il massimo passo iniziale in secondi?',
        sq + '/' + 2 * k,
        'Eleva al quadrato la distanza, poi dividi per due volte la diffusività.',
      );
    },
  ),
  lesson(
    'attenzione-softmax',
    'attenzione-lettura-causale',
    'Confrontare attenzione piena e causale',
    'Intermedio',
    'Dopo la maschera, i pesi ammessi devono ancora sommare uno. Con punteggi espressi come logaritmi dei pesi, gli esponenziali restituiscono quei pesi prima della normalizzazione.',
    (i) => {
      const a = 1 + (i % 8),
        b = 2 + Math.floor(i / 8),
        v = 4 + (i % 5),
        w = 13 + (i % 4),
        t = 3 + (i % 3),
        num = a * v + b * w;
      return result(
        'Una query in seconda posizione osserva punteggi ln(' +
          a +
          '), ln(' +
          b +
          '), ln(3) e valori ' +
          v +
          ', ' +
          w +
          ', ' +
          t +
          '. Calcola l’uscita causale e confrontala con quella piena.',
        'Dopo la maschera normalizza i primi due pesi dividendo per la loro somma.',
        'I pesi causali sono ' +
          a +
          '/' +
          (a + b) +
          ' e ' +
          b +
          '/' +
          (a + b) +
          '. Il valore di uscita è (' +
          a +
          '·' +
          v +
          '+' +
          b +
          '·' +
          w +
          ')/' +
          (a + b) +
          '=' +
          num +
          '/' +
          (a + b) +
          '. Senza maschera il terzo valore aggiunge ' +
          3 * t +
          ' al numeratore e 3 al denominatore, portando a ' +
          (num + 3 * t) +
          '/' +
          (a + b + 3) +
          '.',
        'La media causale è compresa tra i primi due valori. Cambiando la terza lettura il risultato causale resta invariato.',
        'Quanto vale l’uscita causale?',
        num + '/' + (a + b),
        'Escludi il terzo peso anche dal denominatore.',
      );
    },
  ),
  lesson(
    'attenzione-softmax',
    'attenzione-costo-memoria',
    'Contare le coppie e la memoria delle teste',
    'Base',
    'Ogni coppia query–key occupa una cella della matrice dei punteggi. Il triangolo causale include la diagonale, mentre un’allocazione piena riserva spazio anche per le coppie mascherate.',
    (i) => {
      const n = 16 + 4 * (i % 8),
        heads = 1 + Math.floor(i / 8),
        size = 4 * heads * n * n,
        active = (heads * n * (n + 1)) / 2;
      return result(
        'Per ' +
          n +
          ' posizioni e ' +
          heads +
          ' teste calcola le coppie causali totali e i byte allocati per tutte le matrici complete dei punteggi in float32.',
        'Conta prima le coppie di una testa. Distingui poi le celle ammesse dalle celle riservate.',
        'Per testa la regione causale contiene ' +
          n +
          '·' +
          (n + 1) +
          '/2 coppie. Per tutte le teste sono ' +
          active +
          '. La matrice piena usa invece ' +
          heads +
          '·' +
          n +
          '² celle e ciascuna richiede 4 byte, in totale ' +
          size +
          ' byte.',
        'Dividendo i byte per quattro e per il numero di teste si ritrova ' +
          n * n +
          ', il quadrato della lunghezza.',
        'Quanti byte occupano i punteggi delle matrici complete?',
        size,
        'Usa quattro byte per cella e conta tutte le teste.',
      );
    },
  ),
  lesson(
    'raggiungibilita-osservabilita',
    'stato-trasferimento-carrello',
    'Progettare due comandi per un arrivo assegnato',
    'Intermedio',
    'Nel carrello con p successiva uguale a p+v e v successiva uguale a v+u, il primo ingresso ha due passi per agire, il secondo uno. Per questo modificano la posizione finale in modo diverso.',
    (i) => {
      const pos = i % 8,
        vel = 1 + Math.floor(i / 8),
        dest = 12 + (i % 5),
        final = i % 3,
        first = dest - pos - 2 * vel,
        second = final - vel - first;
      return result(
        'Con passo unitario parti da (p,v)=(' +
          pos +
          ',' +
          vel +
          ') e arriva in due passi a (' +
          dest +
          ',' +
          final +
          '). Trova entrambi i comandi del carrello p′=p+v, v′=v+u.',
        'Scrivi lo stato dopo il primo passo e sostituiscilo una seconda volta.',
        'La posizione finale è ' +
          pos +
          '+2·' +
          vel +
          '+u₀, perciò u₀=' +
          first +
          '. La velocità finale è ' +
          vel +
          '+u₀+u₁, e per arrivare a ' +
          final +
          ' occorre u₁=' +
          second +
          '.',
        'Dopo il primo passo lo stato è (' +
          (pos + vel) +
          ',' +
          (vel + first) +
          '). Applicando il secondo comando la posizione diventa ' +
          dest +
          ' e la velocità ' +
          final +
          '.',
        'Quanto vale il secondo comando?',
        second,
        'Prima calcola il comando che fissa la posizione finale.',
      );
    },
  ),
  lesson(
    'raggiungibilita-osservabilita',
    'stato-ricostruzione-rumore',
    'Ricostruire una velocità con errore limitato',
    'Avanzato',
    'Con moto uniforme fra due letture, la velocità si ricava dalla loro differenza. Due errori limitati di segno opposto possono sommarsi nella differenza, e la divisione per il passo amplifica il disturbo.',
    (i) => {
      const start = 100 + (i % 8),
        dt = 1 + Math.floor(i / 8),
        delta = 5 + (i % 7),
        eps = 1 + (i % 3);
      return result(
        'In ' +
          dt +
          ' secondi il sensore passa da ' +
          start +
          ' a ' +
          (start + delta) +
          ' centimetri. Ciascuna lettura ha errore assoluto ≤' +
          eps +
          ' cm. Stima velocità e massimo errore compatibile con il moto uniforme.',
        'Per il caso peggiore scegli un errore positivo alla seconda lettura e uno negativo alla prima.',
        'La velocità stimata è ' +
          delta +
          '/' +
          dt +
          ' cm/s. Gli estremi compatibili della differenza sono ' +
          (delta - 2 * eps) +
          ' e ' +
          (delta + 2 * eps) +
          ' cm. La massima distanza dalla stima è dunque ' +
          2 * eps +
          '/' +
          dt +
          ' cm/s.',
        'Se i due errori fossero uguali, si cancellerebbero. Se fossero opposti e di modulo massimo, si raggiungerebbe il limite appena trovato.',
        'Quanto vale il massimo errore assoluto in cm/s?',
        2 * eps + '/' + dt,
        'Somma i massimi errori delle due letture prima della divisione.',
      );
    },
  ),
];
