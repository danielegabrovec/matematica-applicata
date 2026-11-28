import { decimal, family, fraction, numeric, tex } from './appliedMath';

export const appliedRobotics = [
  family('riferimenti-rigidi', 'app-posa-sensore-antioraria', 'Trasformare un rilevamento locale in coordinate mondo', 'Base',
    'La matrice di una posa rigida orienta gli assi del sensore nello spazio mondo. La traslazione specifica l’origine del sensore nel mondo e si applica dopo la rotazione del punto locale.',
    i => {
      const n=i+2;
      return {
        statement: tex`Un sensore è ruotato di $90^\circ$ in senso antiorario e ha origine mondo $(${n},2)$. Trasforma il punto misurato $(${n+1},1)$ e scrivi il controllo con la posa inversa. `,
        hint: 'Segui il verso del primo asse locale dopo la rotazione. Nel calcolo inverso rimuovi la traslazione prima di ruotare.',
        solution: tex`La rotazione trasforma $(x,y)$ in $(-y,x)$. Il punto ruota in $(-1,${n+1})$ e dopo la traslazione diventa $(${n-1},${n+3})$ nel mondo. `,
        verification: tex`Tolto $(${n},2)$ si torna a $(-1,${n+1})$. La rotazione oraria $(x,y)\mapsto(y,-x)$ riporta $(${n+1},1)$. `,
        answer: numeric('Coordinata x nel mondo', n-1, 'La rotazione scambia gli assi e cambia il segno della seconda coordinata locale.'),
      };
    }),
  family('riferimenti-rigidi', 'app-comporre-due-frame', 'Composizione con traslazioni in riferimenti diversi', 'Intermedio',
    'Comporre due pose richiede di portare le traslazioni nello stesso riferimento. La traslazione della prima posa viene ruotata dalla seconda prima di essere sommata.',
    i => {
      const n=i+2;
      return {
        statement: tex`Da $C$ a $B$ usa una rotazione antioraria di $90^\circ$ e traslazione $(1,-${n})$. Da $B$ ad $A$ usa la stessa rotazione e traslazione $(${n},1)$. Trova la posa composta e trasforma $(2,1)$ da $C$ ad $A$. `,
        hint: 'Moltiplica le due rotazioni. Ruota anche la prima traslazione prima di aggiungerla alla seconda.',
        solution: tex`L’angolo composto è $180^\circ$. La prima traslazione, ruotata dalla seconda posa, diventa $(${n},1)$ e la somma è $(${2*n},2)$. Il punto ruotato è $(-2,-1)$, quindi il risultato è $(${2*n-2},1)$. `,
        verification: tex`Usando la posa da $C$ a $B$ separatamente si ottiene $(0,${2-n})$. L’ultima rotazione e traslazione portano $(${n-2},0)$ a $(${2*n-2},1)$, lo stesso risultato. `,
        answer: numeric('Coordinata x finale in A', 2*n-2, 'La prima traslazione cambia base prima della somma.'),
      };
    }),
  family('cinematica-jacobiano', 'app-cinematica-diretta-secondo-orizzontale', 'Posa planare con gomito piegato', 'Base',
    'Il primo segmento punta secondo il primo angolo. Il secondo punta secondo la somma dei due angoli. La somma dei due spostamenti dà la posizione della punta.',
    i => {
      const n=i+1, m=n+3;
      return {
        statement: tex`Un braccio planare ha lunghezze $${n}$ e $${m}$ unità. Calcola la posizione finale e l’orientamento del secondo segmento per $q_1=\pi/2$ e $q_2=-\pi/2$. `,
        hint: 'Disegna il primo link verticale. Per il secondo somma i due angoli prima di calcolare seno e coseno.',
        solution: tex`Il primo link raggiunge $(0,${n})$. L’orientamento assoluto del secondo è $\pi/2-\pi/2=0$, quindi esso aggiunge $(${m},0)$. La punta è $(${m},${n})$. `,
        verification: tex`La distanza della punta dalla base è $\sqrt{${n*n+m*m}}$, che coincide con la diagonale dei due segmenti ortogonali. Il secondo link è orizzontale e punta a destra. `,
        answer: numeric('Coordinata x della punta', m, 'Il secondo segmento usa l’angolo totale, pari a zero.'),
        plot: { title:'Dalla base alla punta', xLabel:'x', yLabel:'y', series:[
          {label:'Link 1',points:[[0,0],[0,n]]},
          {label:'Link 2',points:[[0,n],[m,n]]},
        ] },
      };
    }),
  family('cinematica-jacobiano', 'app-jacobiano-velocita-punta', 'Dai movimenti dei giunti alla velocità della punta', 'Intermedio',
    'Il Jacobiano trasforma le velocità articolari in velocità cartesiana. Ogni colonna rappresenta il movimento prodotto da un solo giunto alla configurazione corrente.',
    i => {
      const a=i+2, b=i+3;
      return {
        statement: tex`Un braccio planare a due giunti ha lunghezze $${a}$ e $${b}$. In $q=(0,\pi/2)$ calcola $J$ e la velocità della punta per $\dot q=(1,-2)^\top$. `,
        hint: 'Deriva entrambi i componenti della posizione. Nel secondo link ricorda che compaiono entrambi gli angoli.',
        solution: tex`Per $q_1=0$, il primo link dà solo contributo verticale $${a}$. L’angolo assoluto del secondo è $\pi/2$, quindi contribuisce a entrambe le colonne con $(-${b},0)^\top$. Ne segue $J=\begin{bmatrix}-${b}&-${b}\\${a}&0\end{bmatrix}$ e $v=(${b},${a})^\top$. `,
        verification: tex`La prima colonna più meno due volte la seconda dà $( -${b}+2\cdot${b},${a})$. Il determinante è $${a*b}\ne0$, perciò entrambe le direzioni cartesiane sono accessibili a questa posa. `,
        answer: numeric('Componente orizzontale della velocità', b, 'Somma la prima colonna e −2 volte la seconda.'),
      };
    }),
  family('traiettorie-controllo-stima', 'app-traiettoria-cubica-picco', 'A metà di una traiettoria cubica', 'Intermedio',
    'La legge cubica con velocità nulla agli estremi concentra la velocità massima a metà del movimento. La derivazione rispetto al tempo introduce il reciproco della durata.',
    i => {
      const n=i+2, duration=i+5, peak=3*n/(2*duration);
      return {
        statement: tex`Sposta un giunto da zero a $${n}$ rad in $${duration}$ s con $s(t/T)=3(t/T)^2-2(t/T)^3$. Calcola posizione e velocità a metà durata. `,
        hint: 'Distingui il tempo normalizzato dal tempo in secondi. Per derivare moltiplica per 1/T.',
        solution: tex`A metà, il tempo normalizzato vale $1/2$ e l’avanzamento vale $1/2$, quindi $q=${fraction(n,2)}$ rad. La velocità è $(${n}/${duration})(6u-6u^2)$, con $u=t/T$, e nel punto vale $${fraction(3*n,2*duration)}$ rad/s. `,
        verification: tex`La derivata si annulla agli estremi e integra lungo tutta la durata un angolo $${n}$ rad. Il quadratico $6u-6u^2$ ha massimo $3/2$ a metà, quindi la velocità calcolata è il picco. `,
        answer: numeric('Velocità a metà durata in rad/s', peak, 'Deriva la legge rispetto al tempo normalizzato e applica il fattore Δq/T.', 1e-6),
      };
    }),
  family('traiettorie-controllo-stima', 'app-kalman-peso-della-misura', 'Media corretta da una misura rumorosa', 'Intermedio',
    'Nel modello scalare con misura diretta, la previsione e la lettura entrano come media a pesi inversamente proporzionali alle loro varianze. L’innovazione è l’incremento prima del peso del sensore.',
    i => {
      const n=i+2, r=i+1, denominator=4+r, updated=n+12/denominator;
      return {
        statement: tex`La previsione scalare è $${n}$ m con varianza $4$ m². Una misura indipendente è $${n+3}$ m con varianza $${r}$ m². Calcola la stima corretta. `,
        hint: 'L’innovazione è misura meno previsione. Pesala con il rapporto fra varianza prevista e somma delle varianze.',
        solution: tex`L’innovazione è $3$ m. Il guadagno è $4/(4+${r})=${fraction(4,denominator)}$, quindi la stima è $${n}+3\cdot4/${denominator}=${fraction(n*denominator+12,denominator)}$ m. `,
        verification: tex`La media con pesi di precisione $1/4$ e $1/${r}$ produce $\bigl(${n}/4+(${n+3})/${r}\bigr)/(1/4+1/${r})$. Il risultato cade fra le due misure. `,
        answer: numeric('Stima corretta in metri', updated, 'Sposta la previsione verso la misura di tre volte il guadagno.', 1e-6),
      };
    }),
  family('dinamica-manipolatori', 'app-coppia-statica-al-giunto', 'Coppia che equilibra la gravità', 'Base',
    'In equilibrio statico velocità e accelerazione sono nulle. La coppia richiesta bilancia il momento della gravità, proporzionale alla massa, alla distanza e al seno dell’angolo dalla verticale.',
    i => {
      const n=i+1, torque=5*n/2;
      return {
        statement: tex`Massa puntiforme $${n}$ kg a $0{,}5$ m da un giunto, $g=10$ m/s². L’asta è ferma a $\pi/6$ dalla verticale verso il basso. Calcola la coppia di mantenimento in verso positivo. `,
        hint: 'La gravità è verticale. Trova il braccio perpendicolare alla sua linea d’azione.',
        solution: tex`La distanza orizzontale è $0{,}5\sin(\pi/6)=0{,}25$ m. La forza pesa $10\cdot${n}$ N, quindi il momento ha modulo $${fraction(5*n,2)}$ N·m. La coppia dell’attuatore ha verso opposto rispetto al momento gravitazionale. `,
        verification: tex`Nell’equazione dinamica restano solo $\tau$ e $mg\ell\sin q$. Sostituendo i dati si ottiene ancora $${n}\cdot10\cdot0{,}5\cdot0{,}5=${decimal(torque)}$. `,
        answer: numeric('Coppia di mantenimento in N·m', torque, 'Moltiplica il peso per la distanza orizzontale della massa dal giunto.'),
      };
    }),
  family('dinamica-manipolatori', 'app-coppia-da-forza-verticale', 'Trasferire una forza alla coppia articolare', 'Intermedio',
    'Il prodotto del Jacobiano trasposto per la forza fornisce la coppia generalizzata equivalente. La conservazione della potenza permette un controllo indipendente.',
    i => {
      const n=i+1, force=n+2, torque=n*force/2;
      return {
        statement: tex`Una punta segue $p(q)=(${n}\cos q,${n}\sin q)$ in metri. In $q=\pi/3$ riceve forza $(0,${force})$ N. Trova la coppia equivalente. `,
        hint: 'Calcola il Jacobiano di posizione rispetto a q. Con una forza verticale contribuisce solo la sua componente verticale.',
        solution: tex`La componente verticale del Jacobiano è $${n}\cos(\pi/3)=${fraction(n,2)}$ m/rad. Quindi $\tau=J^\top F=${fraction(n*force,2)}$ N·m, positiva per la convenzione angolare antioraria. `,
        verification: tex`Con velocità articolare $1$ rad/s, la punta ha velocità verticale $${fraction(n,2)}$ m/s. La potenza della forza è $${decimal(torque)}$ W, uguale a quella della coppia trovata. `,
        answer: numeric('Coppia equivalente in N·m', torque, 'Moltiplica la forza per la componente verticale della derivata di p.'),
      };
    }),
  family('pianificazione-configurazioni', 'app-griglia-sopra-barriera', 'Un percorso di costo minimo sulla griglia', 'Intermedio',
    'Con mosse ortogonali e costo unitario, la distanza di Manhattan è un limite inferiore. Un percorso senza passi all’indietro raggiunge il limite se evita tutte le celle vietate.',
    i => {
      const a=i+1,x=a+2,cost=a+4;
      return {
        statement: tex`Nella griglia $0\le q_1\le${x}$, $0\le q_2\le2$, sono vietate $(${a},0)$ e $(${a},1)$. Trova un percorso ortogonale minimo da $(0,0)$ a $(${x},2)$ e il numero di passi. `,
        hint: 'Individua una riga libera che attraversi la colonna bloccata. Conta separatamente passi verticali e orizzontali netti.',
        solution: tex`Sali da $(0,0)$ a $(0,2)$ con due passi verticali. Avanza poi lungo la riga $2$ fino a $(${x},2)$ con $${x}$ passi orizzontali. Solo la riga $2$ attraversa la colonna $${a}$, perciò il percorso è ammissibile e costa $${cost}$ passi. `,
        verification: tex`Ogni cammino deve accumulare $${x}$ spostamenti orizzontali netti e due verticali netti. La somma $${x}+2=${cost}$ è un limite inferiore e il cammino proposto lo raggiunge. `,
        answer: numeric('Costo minimo in passi', cost, 'La riga superiore consente un cammino senza inversioni.'),
        plot: { title:'Percorso senza collisione', xLabel:'q₁', yLabel:'q₂', series:[
          {label:'Percorso',points:[[0,0],[0,2],[x,2]]},
          {label:'Celle vietate',points:[[a,0],[a,1]]},
        ] },
      };
    }),
  family('pianificazione-configurazioni', 'app-tempo-cubico-due-vincoli', 'Durata comune con due limiti di velocità', 'Intermedio',
    'Con il profilo cubico, il picco della derivata normalizzata è tre mezzi. Una durata condivisa deve rispettare entrambi i limiti, quindi si sceglie il maggiore dei due tempi minimi.',
    i => {
      const n=i+2, first=.3*n, second=2.5, duration=Math.max(first,second), exactDuration=3*n>25?(3*n)+'/10':'5/2';
      return {
        statement: tex`Due giunti si muovono rispettivamente di $${fraction(n,10)}$ rad e $1$ rad. Hanno limiti di velocità $0{,}5$ e $0{,}6$ rad/s. Con profilo cubico e tempi sincronizzati, trova la durata minima. `,
        hint: 'Scrivi il massimo della velocità in funzione di T per ciascun giunto. Applica il vincolo più stringente.',
        solution: tex`Il picco è $(3/2)|\Delta q|/T$. Dal primo giunto segue $T\ge3\cdot${n}/10=${decimal(first)}$ s; dal secondo segue $T\ge(3/2)/0{,}6=2{,}5$ s. Il più severo è quello del ${first>second?'primo':'secondo'} giunto e la durata minima è $${decimal(duration)}$ s. `,
        verification: tex`Alla durata trovata i picchi sono $${decimal((.15*n)/duration)}$ e $${decimal(1.5/duration)}$ rad/s. Entrambi rispettano il vincolo e almeno uno lo raggiunge. `,
        answer: numeric('Durata minima in secondi', exactDuration, 'Prendi il massimo dei tempi necessari ai due giunti.'),
      };
    }),
  family('fusione-sensori-kalman', 'app-kalman-predizione-covarianza', 'Propagare la covarianza di posizione e velocità', 'Avanzato',
    'Una previsione a velocità costante mescola l’errore di velocità con quello di posizione. La nuova covarianza si trova applicando la trasformazione lineare da entrambi i lati.',
    i => {
      const n=i+2, h=n/10, variance=4+h*h;
      return {
        statement: tex`Lo stato $(p,v)$ ha media $(2,1)^\top$ e covarianza $\operatorname{diag}(4,1)$. Prevedi posizione e covarianza dopo $${fraction(n,10)}$ s a velocità costante e con la covarianza di processo nulla. `,
        hint: 'Usa la matrice con uno in diagonale e il passo nella posizione in alto a destra. Moltiplica la covarianza da entrambi i lati.',
        solution: tex`La previsione della posizione è $2+${fraction(n,10)}= ${decimal(2+h)}$ m, la velocità resta $1$. L’errore di posizione incorpora $${fraction(n,10)}$ volte l’errore di velocità, quindi la covarianza diventa $\begin{bmatrix}${decimal(variance)}&${decimal(h)}\\${decimal(h)}&1\end{bmatrix}$. `,
        verification: tex`La matrice di previsione ha determinante uno, quindi il determinante di $P^-$ resta $4$. Infatti $${decimal(variance)}-${decimal(h)}^2=4$. `,
        answer: numeric('Varianza prevista della posizione', variance, 'Al 4 iniziale si aggiunge la varianza della velocità moltiplicata per il quadrato del passo.', 1e-6),
      };
    }),
  family('fusione-sensori-kalman', 'app-nis-misura-controllo', 'Rendere confrontabili gli scarti delle misure', 'Intermedio',
    'L’innovazione scalare normalizzata al quadrato compara una discrepanza con la propria varianza. Il confronto in unità originali dà lo stesso esito se si riscalano le soglie.',
    i => {
      const n=i+1, nu=n/2, score=n*n/16, outside=score>3.841;
      return {
        statement: tex`In un aggiornamento scalare l’innovazione è $${fraction(n,2)}$ m con varianza $4$ m². Calcola la statistica normalizzata al quadrato e confronta con $3{,}841$. `,
        hint: 'Eleva al quadrato l’innovazione e dividi per la varianza. Puoi anche dividere prima per la deviazione standard e poi elevare al quadrato.',
        solution: tex`La statistica è $\nu^2/S=(${fraction(n,2)})^2/4=${fraction(n*n,16)}$. È ${outside?'superiore':'inferiore'} a $3{,}841$ e quindi l’innovazione cade ${outside?'oltre':'entro'} la soglia scelta. `,
        verification: tex`In unità originali il limite di modulo è $\sqrt{4\cdot3{,}841}\approx3{,}92$ m. Il modulo osservato è $${decimal(nu)}$ m, ${outside?'superiore':'inferiore'} allo stesso limite. `,
        answer: numeric('Innovazione normalizzata al quadrato', score, 'Eleva l’innovazione al quadrato e poi dividi per quattro.'),
      };
    }),
  family('raggiungibilita-osservabilita', 'app-osservabilita-coordinata-nascosta', 'Ricostruire una coordinata dalle uscite', 'Intermedio',
    'Due uscite forniscono due equazioni lineari sullo stato iniziale. Se le righe C e CA sono indipendenti si può recuperare anche la coordinata che il sensore non legge direttamente.',
    i => {
      const n=i+2, first=n*n+2, second=2*n*n+2;
      return {
        statement: tex`Per $x_{t+1}=Ax_t$ con $A=\begin{bmatrix}1&${n}\\0&1\end{bmatrix}$, osservi solo $y_t=(1,0)x_t$. Le prime letture sono $2$ e $${first}$. Ricostruisci lo stato iniziale e prevedi la terza lettura. `,
        hint: 'La prima lettura dà già una coordinata. Usa il cambiamento della lettura dopo un passo per ricavare l’altra.',
        solution: tex`La prima componente è $2$. La differenza $${first}-2=${n*n}$ vale $${n}$ volte la coordinata nascosta, che è $${n}$. Questa rimane costante e aggiunge $${n*n}$ a ogni passo; la terza lettura è $${second}$. `,
        verification: tex`La matrice con righe $(1,0)$ e $(1,${n})$ ha determinante $${n}$. Applicare $A^2$ a $(2,${n})^\top$ conferma che l’uscita cresce di due volte $${n*n}$. `,
        answer: numeric('Terza lettura', second, 'La differenza fra la seconda e la prima lettura resta la stessa al passo successivo.'),
      };
    }),
];
