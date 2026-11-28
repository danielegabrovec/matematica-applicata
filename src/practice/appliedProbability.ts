import { decimal, family, fraction, numeric, tex } from './appliedMath';

export const appliedProbability = [
  family('eventi-bayes', 'app-bayes-guasti-lotto', 'Dai guasti attesi agli allarmi veri', 'Intermedio',
    'Un allarme può provenire da un’unità guasta o da una funzionante. Bayes ripartisce la massa dei segnali fra queste due origini usando prevalenza e tassi condizionati.',
    i => {
      const k=i+3, total=100+7*k;
      return {
        statement: tex`In un lotto omogeneo la probabilità di guasto è $${k}/100$. Un controllo segnala quattro guasti su cinque in media e segnala un falso allarme su dieci unità funzionanti. Qual è la probabilità che un’unità segnalata sia guasta? `,
        hint: 'Dividi i segnali veri per tutti i segnali. Usa cento unità come base per i conteggi attesi.',
        solution: tex`Le probabilità congiunte di segnale vero e falso sono $8\cdot${k}/1000$ e $(100-${k})/1000$. Dividendo la prima per la somma si ottiene $${fraction(8*k,total)}\approx${decimal(8*k/total)}$. `,
        verification: tex`Il rapporto fra segnali veri e falsi è $${8*k}/${100-k}$, pari alle probabilità relative iniziali moltiplicate per il rapporto $0{,}8/0{,}1=8$. Normalizzandolo si recupera la stessa probabilità. `,
        answer: numeric('Probabilità di guasto dato il segnale', (8*k)+'/'+total, 'Nel denominatore includi anche i falsi allarmi.', 1e-6),
      };
    }),
  family('eventi-bayes', 'app-urna-estrazione-condizionata', 'Due estrazioni senza reinserimento', 'Base',
    'Condizionare significa restringere il modello agli esiti compatibili con ciò che è noto. Dopo un’estrazione senza reinserimento cambiano il totale e soltanto il conteggio del colore estratto.',
    i => {
      const r=i+2, b=i+5, n=r+b;
      return {
        statement: tex`Un’urna contiene $${r}$ gettoni rossi e $${b}$ blu. Si estrae due volte senza reinserire. Calcola la probabilità di rosso alla seconda estrazione se la prima è blu, e la probabilità della sequenza blu–rosso. `,
        hint: 'Dopo il blu restano tutti i gettoni rossi ma il totale è diminuito di uno. Il prodotto con la probabilità del primo blu dà la sequenza.',
        solution: tex`Dopo un blu restano $${r}$ rossi su $${n-1}$ gettoni, quindi $P(R_2\mid B_1)=${fraction(r,n-1)}$. Moltiplicando per $P(B_1)=${fraction(b,n)}$ si ottiene $P(B_1,R_2)=${fraction(r*b,n*(n-1))}$. `,
        verification: tex`La sequenza inversa rosso–blu ha prodotto $${r}/${n}\cdot${b}/${n-1}$, uguale perché si scambiano solo i numeratori. La probabilità condizionata è maggiore di $${r}/${n}$ poiché il precedente blu lascia meno gettoni totali. `,
        answer: numeric('Probabilità condizionata del secondo rosso', r+'/'+(n-1), 'Riduci il totale di uno e mantieni integro il conteggio dei rossi.', 1e-6),
      };
    }),
  family('variabili-distribuzioni', 'app-binomiali-eventi-zero-uno', 'Probabilità di al più un evento', 'Base',
    'Nelle prove binomiali, ogni posizione in cui cade l’unico successo fornisce la stessa probabilità. L’espressione per al più un successo somma le due masse per zero e uno.',
    i => {
      const n=i+3, p=(.75**n)+(n*.25*.75**(n-1));
      return {
        statement: tex`Un dispositivo compie $${n}$ tentativi indipendenti. Ciascuno fallisce con probabilità $1/4$. Qual è la probabilità di al più un fallimento? `,
        hint: 'Considera sia zero fallimenti sia un fallimento. Nel secondo caso scegli la sua posizione.',
        solution: tex`Per zero fallimenti si ha $(3/4)^{${n}}$. Per uno le $${n}$ posizioni possibili danno $${n}(1/4)(3/4)^{${n-1}}$. La somma è $(${n}+3)3^{${n-1}}/4^{${n}}\approx${decimal(p)}$. `,
        verification: tex`Il rapporto fra la massa di un errore e quella di zero errori vale $${n}/3$. Usando quel rapporto sulla massa $(3/4)^{${n}}$ si recupera la stessa somma. `,
        answer: numeric('Probabilità di al più un fallimento', p, 'Somma i due casi e moltiplica la massa di un singolo ordine per il numero delle posizioni.', 2e-7),
      };
    }),
  family('variabili-distribuzioni', 'app-uniforme-intervallo-coda', 'Coda e attesa di una misura uniforme', 'Base',
    'Con densità costante sull’intervallo, la probabilità di un sottosegmento è la sua lunghezza divisa per quella totale. La simmetria pone l’attesa al punto medio.',
    i => {
      const a=i+1, width=i+4, b=a+width;
      return {
        statement: tex`Una misura $X$ ha distribuzione uniforme su $[${a},${b}]$. Calcola $P(X>${a+2})$ ed $E[X]$. `,
        hint: 'Disegna il tratto ammesso e la soglia sulla stessa retta. La parte a destra della soglia ha probabilità proporzionale alla lunghezza.',
        solution: tex`La lunghezza totale è $${width}$ e quella oltre soglia vale $${width-2}$. La coda vale $${fraction(width-2,width)}$. Il punto medio è $(${a}+${b})/2=${fraction(a+b,2)}$. `,
        verification: tex`La probabilità complementare è $2/${width}$. Le due probabilità sommano a uno; la riflessione attorno a $(${a}+${b})/2$ lascia invariata la densità. `,
        answer: numeric('Probabilità oltre soglia', (width-2)+'/'+width, 'Pesa la lunghezza della parte a destra della soglia sul totale.', 1e-6),
      };
    }),
  family('statistica-inferenza', 'app-mediana-campione-estremo', 'Confrontare media e mediana con un estremo', 'Base',
    'La media è lineare in tutte le osservazioni; sostituirne una cambia la media di un quinto in un campione di cinque. La mediana cambia solo quando cambia il valore nell’ordine centrale.',
    i => {
      const n=i+1, extremum=2*n+5, sum=6*n+9, delta=extremum-(n+3);
      return {
        statement: tex`Descrivi il centro dei dati $${n},${n+1},${n+1},${n+2},${extremum}$ con media e mediana. Sostituisci l’ultimo valore con $${n+3}$ e confronta. `,
        hint: 'I dati sono ordinati. Calcola una somma per la media e individua la terza osservazione per la mediana.',
        solution: tex`La somma iniziale è $${sum}$ e la media $${fraction(sum,5)}$. La mediana è $${n+1}$. Il valore estremo diminuisce di $${delta}$, quindi la nuova somma è $${sum-delta}$ e la media $${fraction(sum-delta,5)}$. Il valore centrale resta $${n+1}$. `,
        verification: tex`La differenza fra le medie vale $${fraction(delta,5)}$, cioè la variazione di una sola osservazione divisa per cinque. La sostituzione interessa una posizione a destra della mediana. `,
        answer: numeric('Media originale', sum+'/5', 'Somma tutti e cinque i dati prima di dividere.'),
      };
    }),
  family('statistica-inferenza', 'app-intervallo-media-nota-sigma', 'Intervallo normale con incertezza nota', 'Intermedio',
    'Con dati indipendenti e normali e deviazione standard di popolazione nota, la media ha deviazione standard pari a quella della singola lettura divisa per la radice del campione.',
    i => {
      const mean=45+i, sd=6+i, se=sd/5, m=1.96*se;
      return {
        statement: tex`Da un campione normale indipendente di $25$ osservazioni ottieni media $${mean}$; la deviazione standard della popolazione è $${sd}$. Costruisci l’intervallo al $95\%$ con quantile $1{,}96$. `,
        hint: 'Prima converti la deviazione della singola lettura in errore standard della media. Poi costruisci due estremi simmetrici.',
        solution: tex`L’errore standard è $${sd}/5=${decimal(se)}$. Il margine è $1{,}96\cdot${decimal(se)}=${decimal(m)}$. Gli estremi sono $${mean}\pm${decimal(m)}$, quindi $[${decimal(mean-m)};\,${decimal(mean+m)}]$. `,
        verification: tex`Il punto medio degli estremi è $${mean}$. Ricentrando e dividendo per $${decimal(se)}$ si ritrovano le soglie $-1{,}96$ e $1{,}96$. `,
        answer: numeric('Estremo superiore', mean+m, 'Sommare il margine alla media dà il limite superiore.', 1e-6),
      };
    }),
  family('campionamento-leggi-limite', 'app-covarianza-tabella-binaria', 'Covarianza da una distribuzione congiunta', 'Intermedio',
    'Per due indicatori binari, il prodotto vale uno solo quando entrambi sono uno. La covarianza confronta quella massa con il prodotto delle marginali.',
    i => {
      const n=i+2, total=2*n+6, numerator=n*(n+1)-6;
      return {
        statement: tex`Per $(X,Y)\in\{0,1\}^2$ i conteggi degli esiti ordinati $(0,0),(0,1),(1,0),(1,1)$ sono $${n},2,3,${n+1}$. Dividi per il totale e trova le marginali di successo e la covarianza. `,
        hint: 'Ricava ciascuna marginale sommando i conteggi corrispondenti. Il valore atteso di XY usa solo l’ultimo conteggio.',
        solution: tex`Il totale è $${total}$. Le marginali sono $E[X]=${fraction(n+4,total)}$ ed $E[Y]=${fraction(n+3,total)}$. Il prodotto ha media $${fraction(n+1,total)}$. La loro differenza con il prodotto delle marginali dà $\operatorname{Cov}(X,Y)=${fraction(numerator,total**2)}$. `,
        verification: tex`Per una tabella binaria normalizzata, la covarianza è il determinante della matrice delle probabilità. Il numeratore del determinante dei quattro conteggi è $${n}(${n+1})-2\cdot3=${numerator}$. Per normalizzarlo si divide per $${total}^2$. `,
        answer: numeric('Covarianza', numerator+'/'+(total**2), 'Sottrai il prodotto delle due marginali alla probabilità congiunta di due successi.', 1e-6),
      };
    }),
  family('campionamento-leggi-limite', 'app-correzione-popolazione-finita', 'Precisione della media in una popolazione finita', 'Avanzato',
    'Senza reinserimento due estrazioni da una popolazione fissa sono negativamente correlate. L’errore standard riflette la frazione di popolazione che resta inesplorata.',
    i => {
      const n=i+3, pop=n*n, sd=2*n, withReplacement=sd/Math.sqrt(n), corrected=withReplacement*Math.sqrt(n/(n+1));
      return {
        statement: tex`Su $${pop}$ record la deviazione standard della popolazione è $${sd}$, calcolata dividendo per la numerosità totale. Estrai $${n}$ record. Confronta l’errore standard della media con e senza reinserimento. `,
        hint: 'Trova prima l’errore standard indipendente. Per l’altro caso moltiplicalo per la radice della correzione finita.',
        solution: tex`Con reinserimento si ottiene $${sd}/\sqrt{${n}}\approx${decimal(withReplacement)}$. Qui $N=${n}^2$, quindi $(N-n)/(N-1)=${n}/${n+1}$. Dopo la correzione l’errore standard è $${sd}/\sqrt{${n+1}}\approx${decimal(corrected)}$. `,
        verification: tex`Il rapporto fra le varianze è $${n}/${n+1}$, strettamente minore di uno. Le unità dell’errore standard restano quelle dei record perché la correzione è adimensionale. `,
        answer: numeric('Errore standard senza reinserimento', corrected, 'Applica la radice quadrata del fattore di popolazione finita.', 1e-6),
      };
    }),
  family('intervalli-test-ipotesi', 'app-test-media-t', 'Test t bilaterale a un campione', 'Intermedio',
    'La statistica t confronta la distanza della media campionaria dalla media nulla con il suo errore standard. Il verso bilaterale usa il modulo e confronta con la soglia delle due code.',
    i => {
      const mean=50+(i+1)/4, t=(mean-50)/2, reject=t>2.131;
      return {
        statement: tex`Un campione di $16$ letture indipendenti normali ha media $${decimal(mean)}$ e deviazione standard campionaria $8$. Testa $H_0:\mu=50$ al $5\%$ con soglia t bilaterale $2{,}131$. `,
        hint: 'Standardizza la differenza usando la deviazione della media, poi confronta il modulo con la soglia.',
        solution: tex`L’errore standard è $8/\sqrt{16}=2$. La statistica è $(${decimal(mean)}-50)/2=${decimal(t)}$. Il modulo è ${reject?'maggiore':'minore'} di $2{,}131$: ${reject?'si rifiuta':'si mantiene non rifiutata'} l’ipotesi nulla. `,
        verification: tex`L’intervallo al $95\%$ è centrato in $${decimal(mean)}$ con margine $2\cdot2{,}131=4{,}262$. Il suo limite inferiore vale $${decimal(mean-4.262)}$, ${reject?'sopra':'sotto'} la media nulla $50$. `,
        answer: numeric('Statistica t', t, 'Usa la deviazione standard della media, quindi dividi per 2.'),
      };
    }),
  family('intervalli-test-ipotesi', 'app-wilson-senza-eventi', 'Limite di Wilson quando non si osservano eventi', 'Avanzato',
    'Quando la proporzione osservata vale zero, l’intervallo di Wilson rimane informativo. Centro e raggio coincidono e il limite positivo diminuisce al crescere del campione.',
    i => {
      const n=18+i, z=1.96, upper=z*z/(n+z*z);
      return {
        statement: tex`In $${n}$ prove binomiali indipendenti non compare l’evento cercato. Calcola l’estremo superiore dell’intervallo di Wilson bilaterale al $95\%$ usando $z=1{,}96$. `,
        hint: 'Sostituisci la proporzione osservata zero nelle formule di centro e raggio. I due valori coincidono.',
        solution: tex`Per $\widehat p=0$, centro e raggio valgono ciascuno $z^2/[2(n+z^2)]$. L’estremo superiore è $3{,}8416/(${n}+3{,}8416)\approx${decimal(upper)}$, mentre l’inferiore vale zero. `,
        verification: tex`All’estremo calcolato vale $${n}p/(1-p)=3{,}8416$, la forma del test di score quando i successi osservati sono zero. Il limite rimane fra zero e uno. `,
        answer: numeric('Limite superiore di Wilson', upper, 'L’estremo superiore è il doppio del centro.', 1e-6),
      };
    }),
  family('modelli-residui-anova', 'app-ols-tre-punti-curvatura', 'Stimare una retta e leggere gli scarti', 'Intermedio',
    'Per una retta con intercetta, il centro dei dati appartiene al fit. I residui sommano a zero, ma segni sistematici alle estremità possono rivelare una forma curva.',
    i => {
      const k=i+2, slope=1.5*k, intercept=1-k/6;
      return {
        statement: tex`Adatta con minimi quadrati una retta con intercetta ai punti $(0,1),(1,${1+k}),(2,${1+3*k})$. Trova i residui e interpreta la loro forma. `,
        hint: 'Con ascisse simmetriche attorno a uno, i due estremi determinano la pendenza. Usa il centro campionario per l’intercetta.',
        solution: tex`La pendenza è $(${1+3*k}-1)/2=${fraction(3*k,2)}$. Il centro ha ascissa uno e ordinata $1+4\cdot${k}/3$, quindi l’intercetta è $${fraction(6-k,6)}$. I residui osservato meno stimato sono $${fraction(k,6)},${fraction(-k,3)},${fraction(k,6)}$. Ai bordi il modello sottostima e in mezzo sovrastima. `,
        verification: tex`La somma dei residui è zero e il loro prodotto scalare con $(0,1,2)$ è $${fraction(-k,3)}+2\cdot${fraction(k,6)}=0$. Sono le due equazioni normali del fit. `,
        answer: numeric('Pendenza stimata', slope, 'Le ascisse sono equidistanti e il punto centrale non contribuisce al numeratore centrato.'),
        plot: { title:'Osservazioni e retta OLS', xLabel:'x', yLabel:'y', series:[
          { label:'Osservazioni', points:[[0,1],[1,1+k],[2,1+3*k]] },
          { label:'Retta', points:[[0,intercept],[2,intercept+2*slope]] },
        ] },
      };
    }),
  family('modelli-residui-anova', 'app-indipendenza-chi-quadro', 'Test di indipendenza in una tabella simmetrica', 'Intermedio',
    'Con marginali uguali, tutti gli attesi sotto indipendenza sono uguali. Lo scarto di ogni cella contribuisce al chi-quadrato attraverso il suo quadrato e il reciproco della sua frequenza attesa.',
    i => {
      const k=i+1,m=k+10, chi=4*k*k/m, rejection=chi>3.841;
      return {
        statement: tex`Una tabella $2\times2$ contiene conteggi $${m+k},10$ nella prima riga e $10,${m+k}$ nella seconda. Calcola il chi-quadrato di Pearson e confrontalo con la soglia $3{,}841$. `,
        hint: 'Ricava prima gli attesi dai marginali. La simmetria rende uguali tutti e quattro gli attesi.',
        solution: tex`Ogni marginale vale $${2*m}$ e l’atteso nelle quattro celle è $${m}$. Gli scarti alternano $+${k}$ e $-${k}$. Perciò $\chi^2=4\cdot${k}^2/${m}\approx${decimal(chi)}$, ${rejection?'oltre':'sotto'} la soglia con un grado di libertà. `,
        verification: tex`Gli attesi ricostruiscono i marginali $2\cdot${m}$. Gli scarti hanno somma zero in ogni riga e colonna e non cambiano la statistica se scambi le due etichette. `,
        answer: numeric('Statistica chi-quadrato', (4*k*k)+'/'+m, 'Somma i quattro scarti al quadrato divisi per lo stesso atteso.', 1e-6),
      };
    }),
  family('catene-markov', 'app-markov-flusso-e-equilibrio', 'Bilanciare due flussi di transizione', 'Intermedio',
    'In una catena a due stati, stazionarietà equivale a uguagliare la massa trasferita in direzioni opposte. Lo squilibrio iniziale si smorza con una potenza del fattore subdominante.',
    i => {
      const k=i+1, factor=1-.4-k/100, limit=40/(40+k);
      return {
        statement: tex`Da $A$ si passa a $B$ con probabilità $40/100$ e da $B$ ad $A$ con probabilità $${k}/100$. Completa le permanenze, trova la probabilità stazionaria di $B$ e spiega la convergenza partendo da $A$. `,
        hint: 'In equilibrio il flusso A verso B e quello B verso A coincidono. Esamina anche il fattore che moltiplica la distanza dall’equilibrio per passo.',
        solution: tex`Le permanenze sono $60/100$ e $${100-k}/100$. Se $u=\pi(B)$, allora $40(1-u)=${k}u$, da cui $u=${fraction(40,40+k)}$. Per la probabilità al tempo $j$, $u_{j+1}=0{,}4+(1-0{,}4-${k}/100)u_j$. La differenza da $u$ è moltiplicata per $${decimal(factor)}$ a ogni passo. `,
        verification: tex`I due flussi sono entrambi $40\cdot${k}/[100(40+${k})]$. Il fattore $${decimal(factor)}$ è tra zero e uno e porta la differenza iniziale a zero. `,
        answer: numeric('Probabilità stazionaria di B', '40/'+(40+k), 'Bilancia i flussi scambiati fra gli stati.', 1e-6),
        plot: { title:'Avvicinamento all’equilibrio da A', xLabel:'Passo', yLabel:'Probabilità di B', series:[
          {label:'Distribuzione da A',points:Array.from({length:12},(_,step)=>[step,limit*(1-factor**step)])},
          {label:'Equilibrio',points:[[0,limit],[11,limit]]},
        ] },
      };
    }),
  family('catene-markov', 'app-assorbimento-ripetizione', 'Probabilità di completare una prova ripetuta', 'Intermedio',
    'Condizionare sul primo passo produce un’equazione fra la probabilità di assorbimento e quella di tornare allo stato iniziale. Il tempo medio include sempre il costo del primo passo.',
    i => {
      const k=i+10, stay=75-k, exit=k+25;
      return {
        statement: tex`Una prova passa allo stato assorbente «esito valido» con probabilità $${k}/100$, allo stato assorbente «scarto» con $25/100$, o resta in prova. Parti dallo stato di prova. Trova la probabilità finale di esito valido e i passi medi. `,
        hint: 'Crea due equazioni condizionando sul primo passo: una per arrivare all’esito valido e l’altra per il tempo.',
        solution: tex`La permanenza è $${stay}/100$. La probabilità $h$ soddisfa $h=${k}/100+(${stay}/100)h$, da cui $h=${fraction(k,exit)}$. Il tempo medio $t$ soddisfa $t=1+(${stay}/100)t$, quindi $t=${fraction(100,exit)}$ passi. `,
        verification: tex`Dopo $j$ tentativi la probabilità di non aver terminato è $(${stay}/100)^j$, che va a zero. Sommare i pesi degli esiti validi possibili al primo, secondo e ai passi successivi produce la stessa serie geometrica. `,
        answer: numeric('Passi medi fino all’assorbimento', '100/'+exit, 'Il tempo medio è il reciproco della probabilità di uscire dallo stato di prova.', 1e-6),
      };
    }),
];
