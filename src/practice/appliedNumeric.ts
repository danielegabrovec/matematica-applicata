import { decimal, family, fraction, numeric, tex } from './appliedMath';

export const appliedNumeric = [
  family('errori-zeri', 'app-bisezione-quadrata', 'Due dimezzamenti con cambio di segno', 'Base',
    'Una radice di una funzione continua rimane intrappolata quando si mantiene una parentesi con segni opposti. Ogni valutazione del punto medio dimezza la lunghezza della parentesi.',
    i => {
      const n = i + 2, target = n * (n + 1);
      return {
        statement: tex`Determina la parentesi della radice positiva di $f(x)=x^2-${target}$ dopo due passi di bisezione su $[${n},${n+1}]$.`,
        hint: 'Controlla il segno del quadrato del medio rispetto al termine costante. Mantieni la metà che conserva il cambio di segno.',
        solution: tex`Gli estremi danno $-${n}$ e $${n+1}$. Il primo medio è $${n}+1/2$, con $f=1/4>0$. Il secondo medio è $${n}+1/4$, dove $f=(1-8\cdot${n})/16<0$. Rimane $[${fraction(4*n+1,4)},${fraction(2*n+1,2)}]$.`,
        verification: tex`Gli estremi finali hanno segni opposti. La larghezza è $1/2-1/4=1/4$, un quarto della larghezza iniziale. Il valore $\sqrt{${target}}\approx${decimal(Math.sqrt(target))}$ appartiene alla parentesi. `,
        answer: numeric('Qual è il nuovo estremo inferiore?', (4*n+1)/4, 'Il secondo medio è nella metà sinistra della prima parentesi.'),
        plot: { title: 'Passaggi della bisezione', xLabel: 'x', yLabel: 'f(x)', series: [
          { label: 'Funzione', points: Array.from({length:17}, (_, j) => { const x=n+j/16; return [x,x*x-target]; }) },
          { label: 'Asse delle ascisse', points: [[n,0],[n+1,0]] },
        ] },
      };
    }),
  family('errori-zeri', 'app-sottrazione-razionalizzata', 'Evitare la cancellazione tra radicali', 'Intermedio',
    'Sottrarre due valori quasi uguali può perdere cifre significative. Razionalizzare il numeratore trasforma la differenza in un quoziente che usa una somma e conserva la scala del risultato.',
    i => {
      const n = i+12, d = 1/(Math.hypot(n,1)+n);
      return {
        statement: tex`Trasforma $\sqrt{${n*n+1}}-${n}$ in una forma senza sottrazione fra numeri vicini. Stima il risultato a sei cifre significative. `,
        hint: 'Moltiplica numeratore e denominatore per la somma dei due termini. Riconosci una differenza di quadrati.',
        solution: tex`Poiché $${n}^2=${n*n}$, il prodotto della differenza per $\sqrt{${n*n+1}}+${n}$ vale $1$. La forma equivalente è $1/(\sqrt{${n*n+1}}+${n})\approx${decimal(d)}$. Il denominatore usa una somma di valori positivi. `,
        verification: tex`Moltiplicando il risultato esatto per il denominatore si ottiene uno. Inoltre $\sqrt{${n*n+1}}>${n}$, quindi la risposta è positiva e minore di $1/${2*n}$. `,
        answer: numeric('Quanto vale la differenza?', d, 'Inserisci il reciproco della somma dei radicali oppure il suo valore decimale.', 1e-7),
      };
    }),
  family('interpolazione-simulazione', 'app-trapezi-tempi-irregolari', 'Trapezi con tempi di misura irregolari', 'Base',
    'Una retta tra due campioni ha media pari alla semisomma delle altezze. Integrarla significa moltiplicare questa media per la durata locale, che può cambiare tra due misure.',
    i => {
      const n=i+2, last=n+2, y=n+4, part=(last-1)*(4+y)/2;
      return {
        statement: tex`Un misuratore di portata registra $2,4,${y}$ litri al secondo agli istanti $0,1,${last}$ s. Quanti litri risultano integrando l’interpolante lineare a tratti? `,
        hint: 'Determina separatamente le basi dei due trapezi. Ogni altezza è una misura di portata.',
        solution: tex`Il primo intervallo contribuisce $1(2+4)/2=3$ L. Il secondo dura $${last-1}$ s e contribuisce $${last-1}(4+${y})/2=${decimal(part)}$ L. Il totale è $${decimal(part+3)}$ L. `,
        verification: tex`La media temporale è $${decimal((part+3)/last)}$ L/s, compresa fra la portata minima $2$ e la massima $${y}$. Moltiplicandola per $${last}$ s si ottiene nuovamente il volume. `,
        answer: numeric('Volume totale in litri', part+3, 'Pesa la media di ogni coppia con la durata del suo intervallo.'),
      };
    }),
  family('interpolazione-simulazione', 'app-interpolante-seconda-differenza', 'Ricostruzione di un quadratico da tre nodi', 'Intermedio',
    'Tre ascisse distinte determinano un solo polinomio di grado al più due. Con nodi simmetrici, somma e differenza dei valori opposti isolano rispettivamente il termine quadratico e quello lineare.',
    i => {
      const n=i+2, left=2-n, right=2+n, value=5+2*n;
      return {
        statement: tex`Il polinomio $p$ di grado al più due vale $${left},1,${right}$ rispettivamente in $x=-1,0,1$. Ricava i coefficienti e calcola $p(2)$. `,
        hint: 'Il nodo centrale dà il termine costante. Aggiungi e sottrai le equazioni nei nodi opposti.',
        solution: tex`Scrivi $p=ax^2+bx+c$. Da $p(0)=1$ segue $c=1$. La somma $${left}+${right}=4$ dà $2a+2=4$, quindi $a=1$. La differenza $${right}-(${left})=2\cdot${n}$ dà $b=${n}$. Infine $p(2)=4+2\cdot${n}+1=${value}$. `,
        verification: tex`La seconda differenza dei dati è $${right}-2\cdot1+(${left})=2$. Su nodi unitari, questa è precisamente due volte il coefficiente di $x^2$. `,
        answer: numeric('Qual è p(2)?', value, 'Il valore in zero è il termine costante; gli altri due nodi determinano a e b.'),
      };
    }),
  family('segnali-fourier', 'app-filtro-differenze-impulsi', 'Un filtro differenziale su un impulso di durata finita', 'Base',
    'La convoluzione discreta con i coefficienti uno e meno uno calcola la differenza fra campione corrente e precedente. Per una sequenza finita conta anche la caduta a zero dopo l’ultimo campione.',
    i => {
      const n=i+2, m=n+3;
      return {
        statement: tex`Un ingresso digitale ha campioni $[${n},${m}]$ e vale zero negli altri istanti. Calcola l’uscita del filtro $h=[1,-1]$ nel supporto da $0$ a $2$. `,
        hint: 'Rimpiazza la somma di convoluzione con la differenza tra campione attuale e quello precedente.',
        solution: tex`Il primo precedente è zero, quindi $y[0]=${n}$. Segue $y[1]=${m}-${n}=3$. Al campione successivo l’ingresso torna a zero, quindi $y[2]=-${m}$. `,
        verification: tex`Integrando per somma i tre cambiamenti si torna al livello zero: $${n}+3-${m}=0$. Il filtro annulla la componente costante. `,
        answer: numeric('Valore di y[2]', -m, 'Al passo dopo l’ultimo campione devi ancora sottrarre il campione precedente.'),
      };
    }),
  family('segnali-fourier', 'app-tono-alias-frequenza', 'Trovare l’alias di un tono sotto Nyquist', 'Intermedio',
    'I campioni di un esponenziale complesso sono invariati se la frequenza cambia di un multiplo della frequenza di campionamento. Per il coseno si può anche cambiare il segno della frequenza.',
    i => {
      const n=i+3, sample=100+10*n, signal=sample-n;
      return {
        statement: tex`Un convertitore campiona a $${sample}$ Hz un coseno analogico di frequenza $${signal}$ Hz e fase iniziale zero. Identifica la frequenza equivalente fra $0$ e la frequenza di Nyquist. `,
        hint: 'Sottrai un periodo completo in frequenza digitale, quindi usa il fatto che il coseno è pari.',
        solution: tex`La frequenza ripiegata con segno è $${signal}-${sample}=-${n}$ Hz. Per un indice intero $k$, la fase originale è $2\pi k-2\pi k\,${n}/${sample}$. Il coseno coincide con quello a $${n}$ Hz, sotto $${sample/2}$ Hz. `,
        verification: tex`Per il primo campione le due fasi sommano esattamente a $2\pi$. Per il campione $k$ la somma è $2\pi k$, quindi vale la stessa identità. `,
        answer: numeric('Frequenza equivalente in Hz', n, 'Misura lo scarto rispetto alla frequenza di campionamento.'),
      };
    }),
  family('fattorizzazioni-stabilita', 'app-lu-moltiplicatore-due', 'Fattori triangolari e sostituzioni', 'Intermedio',
    'L’eliminazione di Gauss produce il fattore superiore. Il moltiplicatore dell’eliminazione va nel fattore inferiore; risolvere due sistemi triangolari riusa la fattorizzazione.',
    i => {
      const n=i+1, a=n+2, b=a+n, c=2*a+3*n;
      return {
        statement: tex`Fattorizza senza scambi $A=\begin{bmatrix}${a}&1\\${2*a}&3\end{bmatrix}$ e risolvi $Ax=(${b},${c})^\top$. `,
        hint: 'La prima colonna determina il moltiplicatore. Risolvi il sistema inferiore prima di quello superiore.',
        solution: tex`Il moltiplicatore è $2$. Quindi $L=\begin{bmatrix}1&0\\2&1\end{bmatrix}$ e $U=\begin{bmatrix}${a}&1\\0&1\end{bmatrix}$. La sostituzione in avanti dà $z=(${b},${c}-2\cdot${b})=(${b},${n})$. In $Ux=z$ si ha $x_2=${n}$ e $x_1=(${b}-${n})/${a}=1$. `,
        verification: tex`$A(1,${n})^\top$ produce $(${a}+${n},${2*a}+3\cdot${n})^\top=(${b},${c})^\top$. Il prodotto dei pivot è $${a}$, diverso da zero. `,
        answer: numeric('Seconda componente della soluzione', n, 'Elimina il termine sotto il pivot e usa lo stesso moltiplicatore sul termine noto.'),
      };
    }),
  family('fattorizzazioni-stabilita', 'app-perturbazione-direzionale', 'Sensibilità di un sistema diagonale', 'Intermedio',
    'La sensibilità non è uniforme in tutte le direzioni. Nella seconda coordinata di una matrice diagonale piccola, risolvere il sistema divide la perturbazione per il corrispondente coefficiente.',
    i => {
      const k=i+3;
      return {
        statement: tex`Per $A=\operatorname{diag}(1,1/${k})$, il secondo termine noto aumenta di $1/${k*k}$. Trova la variazione della soluzione e il numero di condizionamento in norma 2. `,
        hint: 'Calcola le due variazioni come sistemi scalari. Il condizionamento usa il rapporto fra il maggiore e il minore valore singolare.',
        solution: tex`Il primo asse non è perturbato. Il secondo divide $1/${k*k}$ per $1/${k}$, dando $1/${k}$. I valori singolari sono $1$ e $1/${k}$, dunque $\kappa_2(A)=${k}$. `,
        verification: tex`Applicare $A$ all’incremento $(0,1/${k})$ restituisce $(0,1/${k*k})$. Una perturbazione uguale nel primo termine noto rimarrebbe invariata. `,
        answer: numeric('Incremento della seconda componente', '1/'+k, 'Dividi la perturbazione per il coefficiente che agisce sulla stessa coordinata.'),
      };
    }),
  family('ottimizzazione-monte-carlo', 'app-gradiente-vincolo-superiore', 'Gradiente proiettato su un intervallo', 'Intermedio',
    'Un passo di gradiente proponibile senza vincoli può uscire dal dominio. La proiezione seleziona il punto ammissibile più vicino e il bordo può essere ottimo con derivata diversa da zero.',
    i => {
      const n=i+2, center=n+2;
      return {
        statement: tex`Minimizza $L(x)=(x-${center})^2$ su $[0,${n}]$. Parti da $x_0=${fraction(n,2)}$ ed esegui un passo con $\eta=1/2$ seguito da proiezione. `,
        hint: 'Calcola prima il punto proposto senza vincoli. La proiezione riporta ogni proposta oltre il bordo all’estremo corrispondente.',
        solution: tex`$L'(x)=2(x-${center})$, quindi il passo non vincolato con $\eta=1/2$ produce $${center}$. La proiezione sul dominio dà $${n}$. In tutto l’intervallo $x<${center}$, per cui avvicinarsi al bordo destro riduce la distanza. Il minimo è $L(${n})=4$. `,
        verification: tex`Ogni punto ammissibile ha $x\le${n}$ e quindi distanza da $${center}$ almeno $2$. La soluzione raggiunge l’infimo e soddisfa il vincolo. `,
        answer: numeric('Posizione dopo la proiezione', n, 'La proposta non vincolata è oltre il bordo.'),
      };
    }),
  family('ottimizzazione-monte-carlo', 'app-costo-precisione-montecarlo', 'Campioni richiesti per un obiettivo di precisione', 'Base',
    'Per un estimatore formato da una media di campioni indipendenti con varianza fissata, l’errore standard è inversamente proporzionale alla radice quadrata della numerosità.',
    i => {
      const m=200+20*i, k=i+2, next=m*k*k;
      return {
        statement: tex`Una stima Monte Carlo usa $${m}$ campioni indipendenti. Quanti campioni sono necessari per dividere il suo errore standard per $${k}$, mantenendo la stessa varianza per campione? `,
        hint: 'La precisione scala con la radice della numerosità. Trasforma il fattore richiesto in un fattore sul numero di campioni.',
        solution: tex`Se il campione passa da $${m}$ a $N$, il rapporto fra errori standard è $\sqrt{${m}/N}$. Imporre il rapporto $1/${k}$ dà $N=${m}\cdot${k}^2=${next}$. `,
        verification: tex`Sostituendo $${next}$ si ottiene $\sqrt{${m}/${next}}=1/${k}$. Un campione in meno produrrebbe un errore standard maggiore del valore richiesto. `,
        answer: numeric('Numerosità minima', next, 'Il fattore di precisione va elevato al quadrato.'),
      };
    }),
  family('differenze-quadratura-adattiva', 'app-richardson-sul-cubico', 'Cancellare l’errore quadratico', 'Intermedio',
    'Per un cubico, la differenza centrata ha un solo termine di troncamento proporzionale al quadrato del passo. Una combinazione di due stime lo cancella esattamente in aritmetica esatta.',
    i => {
      const n=i+1, target=3*n*n, coarse=target+1/16, fine=target+1/64;
      return {
        statement: tex`Per $f(x)=x^3$ nel punto $x=${n}$ calcola le differenze centrate con passi $1/4$ e $1/8$. Applica l’estrapolazione quadratica di Richardson. `,
        hint: 'Espandi i due cubi. Nella differenza sopravvivono solo i termini con potenze dispari del passo.',
        solution: tex`Per un passo $h$, il numeratore è $6\cdot${n}^2h+2h^3$, quindi $D_h=${target}+h^2$. Le stime sono $${decimal(coarse)}$ e $${decimal(fine)}$. La combinazione $(4D_{1/8}-D_{1/4})/3$ cancella i contributi $h^2$ e dà $${target}$. `,
        verification: tex`La derivata simbolica $3x^2$ vale $${target}$ nel punto. Gli errori delle due differenze centrate sono esattamente in rapporto quattro. `,
        answer: numeric('Stima estrapolata', target, 'Pesa la stima fine con quattro e sottrai la grossolana.'),
      };
    }),
  family('differenze-quadratura-adattiva', 'app-simpson-quartico-corretto', 'Stimare la correzione di Simpson su un pannello', 'Avanzato',
    'Simpson integra esattamente i polinomi fino al grado tre. Per un quartico, dimezzare il passo riduce esattamente di sedici volte il suo errore dominante in aritmetica esatta.',
    i => {
      const n=i+1, coef=n===1?'':String(n);
      return {
        statement: tex`Integra $f(x)=${coef}x^4$ su $[0,1]$ con Simpson usando due e quattro sottointervalli. Ricava la correzione a posteriori e la stima finale. `,
        hint: 'La correzione da aggiungere alla stima fine è la differenza fra le stime divisa per quindici.',
        solution: tex`Con due intervalli, $S_2=(${n}/6)(4/16+1)=${fraction(5*n,24)}$. Con quattro, i valori interni sono $${n}/256$, $${n}/16$, $81\cdot${n}/256$ e i pesi sono $4,2,4$, perciò $S_4=${fraction(77*n,384)}$. La correzione $(S_4-S_2)/15$ vale $${fraction(-n,1920)}$. La somma dà $${fraction(n,5)}$. `,
        verification: tex`La primitiva è $${coef}x^5/5$. Gli errori di $S_2$ e $S_4$ sono rispettivamente $${fraction(n,120)}$ e $${fraction(n,1920)}$, in rapporto sedici. `,
        answer: numeric('Stima con correzione', n+'/5', 'Somma alla stima fine la differenza divisa per quindici.'),
      };
    }),
  family('ode-impliciti-runge-kutta', 'app-eulero-instabile-e-implicito', 'Stesso passo, stabilità diversa', 'Intermedio',
    'Sull’equazione lineare di decadimento, Eulero esplicito ha fattore uno meno l’intensità per il passo. Eulero implicito risolve un’equazione a ogni passo e il suo fattore positivo rimane sotto uno.',
    i => {
      const k=i+5, explicit=1-k/2, implicit=1/(1+k/2);
      return {
        statement: tex`Simula $\dot y=-${k}y$, $y(0)=1$, con due passi di ampiezza $1/2$. Confronta Eulero esplicito e implicito al tempo uno. `,
        hint: 'Per ciascun metodo ricava il fattore con cui moltiplicare il valore precedente. Applica quel fattore due volte.',
        solution: tex`L’esplicito usa $y_{j+1}=(1-${k}/2)y_j$; dopo due passi vale $(1-${k}/2)^2=${decimal(explicit**2)}$. Nell’implicito, $y_{j+1}=y_j-(${k}/2)y_{j+1}$, quindi dopo due passi vale $1/(1+${k}/2)^2\approx${decimal(implicit**2)}$. `,
        verification: tex`Il fattore esplicito è $${decimal(explicit)}$ e ha modulo maggiore di uno, mentre quello implicito è $${decimal(implicit)}$ ed è fra zero e uno. Il valore esatto $e^{-${k}}$ decade. `,
        answer: numeric('Secondo valore di Eulero esplicito', explicit**2, 'Eleva al quadrato il fattore di aggiornamento esplicito.'),
        plot: { title:'Decadimento esatto e metodi di Eulero', xLabel:'t', yLabel:'y', series:[
          {label:'Esatto',points:Array.from({length:11},(_,j)=>[j/10,Math.exp(-k*j/10)])},
          {label:'Esplicito',points:[[0,1],[.5,explicit],[1,explicit**2]]},
          {label:'Implicito',points:[[0,1],[.5,implicit],[1,implicit**2]]},
        ] },
      };
    }),
  family('ode-impliciti-runge-kutta', 'app-heun-pendenza-al-bordo', 'Previsione e correzione con Heun', 'Intermedio',
    'Heun valuta la pendenza al punto iniziale e all’estremo previsto da Eulero. La media delle due pendenze tiene conto di come la derivata cambia all’interno del passo.',
    i => {
      const n=i+1, euler=3*n/2, heun=(13*n+1)/8, exact=(n+1)*Math.exp(.5)-1.5;
      return {
        statement: tex`Per $\dot y=t+y$ con $y(0)=${n}$, approssima $y(1/2)$ con un passo di Eulero e uno di Heun. `,
        hint: 'Usa il valore ottenuto con Eulero come ingresso per la seconda valutazione di t+y.',
        solution: tex`$k_1=${n}$, quindi Eulero dà $${n}+${n}/2=${decimal(euler)}$. Al tempo $1/2$ la seconda pendenza è $1/2+${decimal(euler)}$. Heun stima $${n}+(${n}+1/2+${decimal(euler)})/4=${fraction(13*n+1,8)}$. `,
        verification: tex`La soluzione esatta è $(${n}+1)e^t-t-1$, che dà circa $${decimal(exact)}$ al mezzo secondo. L’errore di Heun è circa $${decimal(exact-heun)}$, rispetto a $${decimal(exact-euler)}$ di Eulero. `,
        answer: numeric('Valore stimato da Heun', (13*n+1)+'/8', 'Fai la media delle due pendenze prima di moltiplicarla per mezzo.'),
      };
    }),
  family('convoluzione-dft-filtri', 'app-convoluzione-ripiegata', 'Convoluzione lineare e ripiegamento circolare', 'Intermedio',
    'Il prodotto di DFT di lunghezza N implementa la convoluzione circolare. I coefficienti della convoluzione lineare oltre l’ultimo indice ricadono sui primi indici con lo stesso resto modulo N.',
    i => {
      const n=i+2, middle=2*n+1;
      return {
        statement: tex`Convolvi linearmente $x=[${n},1]$ e $h=[1,2]$. Confronta con l’uscita di una moltiplicazione delle due DFT di lunghezza due. `,
        hint: 'Trova i tre campioni della convoluzione lineare. Nella DFT a due punti, somma gli indici con lo stesso resto modulo due.',
        solution: tex`La convoluzione lineare ha coefficienti $${n}$, $2\cdot${n}+1=${middle}$ e $2$. A periodo due, l’indice $2$ confluisce nell’indice $0$, così la circolare è $[${n+2},${middle}]$. `,
        verification: tex`Le somme sono uguali: $${n}+${middle}+2=(${n}+1)(1+2)$. Portando entrambe le sequenze ad almeno tre campioni con zeri si evita il ripiegamento. `,
        answer: numeric('Primo coefficiente della convoluzione circolare', n+2, 'L’ultimo coefficiente della lineare ricade nel primo della circolare.'),
      };
    }),
  family('convoluzione-dft-filtri', 'app-dft-offset-coseno', 'Separare valore medio e oscillazione nella DFT', 'Intermedio',
    'L’indice zero della DFT contiene la somma dei campioni. Una sinusoide reale centrata su un bin distribuisce l’ampiezza fra i due indici di frequenza opposta.',
    i => {
      const n=i+3;
      return {
        statement: tex`Calcola la DFT a quattro punti di $[${n+2},${n},${n-2},${n}]$ con la normalizzazione del capitolo. Distingui il contributo costante dalle componenti oscillanti. `,
        hint: 'Separa il vettore costante dal coseno discreto di ampiezza due. Per il vettore costante calcola prima il bin zero.',
        solution: tex`Il livello costante $${n}$ contribuisce solo a $X[0]=4\cdot${n}=${4*n}$. La parte $[2,0,-2,0]$ ha $X[1]=X[3]=4$ e $X[2]=0$. La trasformata è $[${4*n},4,0,4]$. `,
        verification: tex`All’indice temporale zero la trasformata inversa somma $(${4*n}+4+4)/4=${n+2}$. Alla frequenza zero si ritrova la media $${4*n}/4=${n}$. `,
        answer: numeric('Valore del bin zero', 4*n, 'Il bin zero somma tutti e quattro i campioni.'),
      };
    }),
];
