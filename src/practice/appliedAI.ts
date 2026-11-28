import { decimal, family, fraction, numeric, tex } from './appliedMath';

export const appliedAI = [
  family('ottimizzazione-regressione', 'app-minimi-quadrati-origine', 'Una retta vincolata a passare per l’origine', 'Intermedio',
    'Il gradiente della perdita quadratica si annulla quando il vettore degli scarti è ortogonale alla colonna delle caratteristiche. Una singola colonna non nulla determina un minimo unico.',
    i => {
      const n=i+2, w=(3*n+4)/5;
      return {
        statement: tex`Stima $w$ in $\widehat y=wx$ dai dati $(1,${n})$ e $(2,${n+2})$. Calcola anche gli scarti con convenzione stimato meno osservato. `,
        hint: 'Annulla la derivata della somma dei due quadrati. Ricorda il fattore due nella derivata del secondo residuo.',
        solution: tex`$L(w)=[(w-${n})^2+(2w-${n+2})^2]/2$. Si ha $L'(w)=5w-${3*n+4}$, quindi $w=${fraction(3*n+4,5)}$. Gli scarti sono $${fraction(4-2*n,5)}$ e $${fraction(n-2,5)}$. `,
        verification: tex`La loro combinazione pesata con $1,2$ vale zero: $${fraction(4-2*n,5)}+2\cdot${fraction(n-2,5)}=0$. Inoltre $L''=5>0$. `,
        answer: numeric('Pendenza ottima', (3*n+4)+'/5', 'La condizione di stazionarietà è 5w uguale alla somma dei prodotti xy.'),
        plot: { title:'Perdita quadratica intorno al minimo', xLabel:'w', yLabel:'L(w)', series:[
          {label:'Perdita',points:Array.from({length:17},(_,j)=>{const a=w-2+j/4;return [a,((a-n)**2+(2*a-n-2)**2)/2];})},
        ] },
      };
    }),
  family('ottimizzazione-regressione', 'app-regolarizzazione-ridge-scalare', 'Lo spostamento indotto da una penalità ridge', 'Intermedio',
    'La penalità quadratica aggiunge curvatura e sposta l’ottimo verso lo zero. Lo spostamento dipende dal rapporto fra curvatura della perdita sui dati e peso della penalità.',
    i => {
      const lambda=i+1, target=i+6, numerator=4*target, denominator=4+lambda;
      return {
        statement: tex`La sola perdita sui dati è $2(w-${target})^2$. Aggiungi una penalità $\tfrac{${lambda}}2w^2$. Calcola il nuovo minimo e confrontalo con quello senza penalità. `,
        hint: 'Deriva separatamente la perdita sui dati e la penalità. Trova il punto in cui i contributi si compensano.',
        solution: tex`La derivata totale è $4(w-${target})+${lambda}w$. Annullandola otteniamo $w=4\cdot${target}/(4+${lambda})=${fraction(numerator,denominator)}$. Senza penalità il minimo è $${target}$; il fattore di contrazione è $4/${denominator}<1$. `,
        verification: tex`Sostituendo $w=${fraction(numerator,denominator)}$ nella derivata totale si ottiene $\left(4+${lambda}\right)w-${numerator}=0$. La seconda derivata vale $${denominator}>0$. `,
        answer: numeric('Valore minimizzante dopo la penalità', numerator+'/'+denominator, 'Sposta tutti i termini in w dalla stessa parte.', 1e-6),
      };
    }),
  family('pca-dimensioni', 'app-pca-dati-rango-uno', 'Una sola componente per dati allineati', 'Intermedio',
    'Se i dati centrati sono multipli di un solo vettore, la covarianza campionaria ha rango uno. La direzione dei dati cattura tutta la varianza e la direzione ortogonale ne cattura zero.',
    i => {
      const k=i+1, eigen=1+k*k;
      return {
        statement: tex`Applica la PCA ai punti $(-1,-${k})$, $(0,0)$ e $(1,${k})$. Calcola covarianza campionaria, autovalore principale e direzione unitaria. `,
        hint: 'La media è al centro. Scrivi i due punti estremi come opposti del medesimo vettore e somma i loro prodotti esterni.',
        solution: tex`Con media zero e divisore $n-1=2$, otteniamo $C=\begin{bmatrix}1&${k}\\${k}&${k*k}\end{bmatrix}$. È il prodotto esterno di $(1,${k})$. La direzione è $(1,${k})/\sqrt{${eigen}}$, con autovalore $${eigen}$. La direzione ortogonale $(-${k},1)$ ha autovalore zero. `,
        verification: tex`Traccia $=1+${k*k}=${eigen}$ e determinante $=${k*k}-${k}^2=0$. Sono la somma e il prodotto dei due autovalori trovati. `,
        answer: numeric('Autovalore principale', eigen, 'Il prodotto esterno moltiplica la sua direzione per la norma al quadrato.'),
      };
    }),
  family('pca-dimensioni', 'app-pca-ricostruzione-e-errore', 'Ricostruzione lungo un asse principale', 'Base',
    'La ricostruzione da un solo punteggio è la proiezione ortogonale. L’errore è perpendicolare alla direzione conservata e ne quantifica l’informazione scartata.',
    i => {
      const n=i+3, residual=(n-2)/2, squared=2*residual**2;
      return {
        statement: tex`Un punto centrato è $p=(${n},2)$. Conserva soltanto la direzione $v=(1,1)/\sqrt2$. Trova il punteggio, la ricostruzione e l’errore quadratico. `,
        hint: 'Proietta sul versore con un prodotto scalare. Moltiplica per lo stesso versore per ritornare nello spazio originale.',
        solution: tex`Il punteggio è $(${n}+2)/\sqrt2$. La ricostruzione ha entrambe le componenti uguali a $${fraction(n+2,2)}$. Il residuo è $(${fraction(n-2,2)},${fraction(2-n,2)})$. La sua norma al quadrato vale $${fraction((n-2)**2,2)}$. `,
        verification: tex`Le componenti del residuo sommano a zero, quindi è ortogonale a $v$. Sottraendo la norma al quadrato della proiezione da $${n}^2+4$ si ritrova $${decimal(squared)}$. `,
        answer: numeric('Norma al quadrato del residuo', squared, 'Usa entrambe le coordinate del residuo nel calcolo della norma.'),
        plot: { title:'Proiezione sulla direzione conservata', xLabel:'x₁', yLabel:'x₂', series:[
          {label:'Direzione principale',points:[[0,0],[n,n]]},
          {label:'Residuo',points:[[(n+2)/2,(n+2)/2],[n,2]]},
        ] },
      };
    }),
  family('classificazione-backprop', 'app-logistica-gradiente-predizione-errata', 'Propagare la log-loss nello score binario', 'Intermedio',
    'Per classificazione binaria con sigmoide e log-loss, la derivata rispetto allo score è probabilità meno etichetta. Il gradiente di un peso è questa differenza moltiplicata per la caratteristica corrispondente.',
    i => {
      const k=i+2, p=k/(1+k);
      return {
        statement: tex`Per una lettura con etichetta $y=0$, il modello logistico produce $z=\ln ${k}$ e l’ingresso è $(2,-${k})$. Calcola probabilità positiva, perdita e gradiente rispetto ai due pesi. `,
        hint: 'Trasforma la sigmoide in una frazione usando l’esponenziale dello score. Dallo score ai pesi entra un fattore per coordinata.',
        solution: tex`$p=1/(1+1/${k})=${fraction(k,k+1)}$. La perdita per $y=0$ è $-\ln(1-p)=\ln(${k+1})$. Con $\delta_z=p$, il gradiente è $(${fraction(2*k,k+1)},${fraction(-k*k,k+1)})$. `,
        verification: tex`Un piccolo passo opposto al gradiente riduce lo score: il suo cambiamento di primo ordine è $-\eta p(4+${k*k})<0$. La probabilità positiva, errata per questa lettura, diminuisce. `,
        answer: numeric('Prima componente del gradiente', (2*k)+'/'+(k+1), 'Moltiplica la derivata rispetto allo score per la prima caratteristica, che vale 2.', 1e-6),
      };
    }),
  family('classificazione-backprop', 'app-softmax-compensata', 'Valutare softmax con score molto grandi', 'Avanzato',
    'La softmax dipende solo dalle differenze fra score. Sottrarre il massimo evita di calcolare esponenziali enormi e mantiene i rapporti fra probabilità.',
    i => {
      const b=1000+i, k=i+3, loss=Math.log((k+3)/k);
      return {
        statement: tex`Tre classi hanno score $${b}+\ln2$, $${b}+\ln ${k}$ e $${b}$. La classe vera è la seconda. Calcola softmax e perdita usando un riscalamento stabile. `,
        hint: 'Sottrai lo stesso score di riferimento a tutte le classi. Valuta gli esponenziali dei soli score traslati e normalizza.',
        solution: tex`Sottraendo $${b}+\ln ${k}$ si ottengono pesi $2/${k}$, $1$, $1/${k}$. Normalizzati, diventano $(${fraction(2,k+3)},${fraction(k,k+3)},${fraction(1,k+3)})$. La perdita è $\ln((${k}+3)/${k})\approx${decimal(loss)}$. `,
        verification: tex`I numeratori pesati $2,${k},1$ sommano a $${k+3}$, quindi le probabilità sommano a uno. La classe vera ha il peso maggiore e la sua perdita è positiva. `,
        answer: numeric('Probabilità della classe vera', k+'/'+(k+3), 'Normalizza i tre pesi proporzionali a 2, k e 1.', 1e-6),
      };
    }),
  family('verosimiglianza-miscele', 'app-mle-map-bernoulli', 'La stima puntuale dopo una prior simmetrica', 'Intermedio',
    'La massima verosimiglianza usa soltanto la probabilità dei dati. La stima MAP massimizza il prodotto fra likelihood e prior, che può aggiungere sostegno alle regioni centrali.',
    i => {
      const k=i+2, n=2*k+3, success=k+1;
      return {
        statement: tex`Su $${n}$ prove di Bernoulli osservi $${success}$ successi. Trova MLE e MAP con prior Beta$(2,2)$, proporzionale a $p(1-p)$. `,
        hint: 'Esprimi il modello in potenze di p e 1−p. Nel posterior moltiplica ciascuna potenza per il fattore corrispondente della prior.',
        solution: tex`La MLE è $${fraction(success,n)}$. Nella posterior gli esponenti sono $${success+1}$ e $${n-success+1}$. Annullando $${success+1}/p-${n-success+1}/(1-p)$ si ottiene MAP $${fraction(success+1,n+2)}$. `,
        verification: tex`Entrambe le stime sono sotto $1/2$ perché gli insuccessi superano i successi di uno. La MAP è più vicina a $1/2$: il denominatore aumenta di due mantenendo lo stesso scarto fra i conteggi. `,
        answer: numeric('Stima MAP', (success+1)+'/'+(n+2), 'La prior Beta(2,2) aggiunge un fattore p e un fattore 1−p.', 1e-6),
      };
    }),
  family('verosimiglianza-miscele', 'app-responsabilita-miscela-due', 'Responsabilità di due componenti latenti', 'Intermedio',
    'In una miscela, ogni componente contribuisce con densità locale per peso a priori. Il rapporto di questi contributi indica quanto ciascuna componente spiega un dato osservato.',
    i => {
      const k=i+2, denominator=2*k+3;
      return {
        statement: tex`Una miscela ha pesi $2/5$ e $3/5$. Alla lettura $x$ le due densità valgono rispettivamente $${k}/[2(${k}+1)]$ e $1/[2(${k}+1)]$. Calcola le due responsabilità. `,
        hint: 'Moltiplica densità per peso a priori. Dividi ogni contributo per la loro somma comune.',
        solution: tex`Dopo aver cancellato il denominatore comune $10(${k}+1)$, i contributi sono proporzionali a $${2*k}$ e $3$. Le responsabilità sono $${fraction(2*k,denominator)}$ e $${fraction(3,denominator)}$. `,
        verification: tex`Il rapporto posteriori è $${2*k}/3$, pari al rapporto a priori $2/3$ moltiplicato per il rapporto delle densità $${k}$. Le due responsabilità normalizzate sommano a uno. `,
        answer: numeric('Responsabilità della prima componente', (2*k)+'/'+denominator, 'Non confondere la densità locale con il peso a priori.', 1e-6),
      };
    }),
  family('margini-svm-kernel', 'app-margine-supporto-unidimensionale', 'Trovare la soglia di margine massimo', 'Intermedio',
    'In una dimensione, due classi separate da un intervallo hanno margine massimo quando la soglia è al punto medio delle osservazioni più vicine. Il punteggio si scala per mandare questi punti ai livelli meno uno e uno.',
    i => {
      const n=i+2;
      return {
        statement: tex`Sulla retta, i campioni negativi sono $-${n+2}$ e $-1$; i positivi sono $${n+1}$ e $${n+3}$. Trova soglia e margine geometrico massimi e un punteggio normalizzato. `,
        hint: 'Individua i due punti più vicini sui lati opposti. La soglia deve stare a metà fra loro.',
        solution: tex`La fascia è fra $-1$ e $${n+1}$ e ha ampiezza $${n+2}$. Soglia $=${fraction(n,2)}$ e margine $=${fraction(n+2,2)}$. Un punteggio normalizzato è $s(x)=(2x-${n})/${n+2}$. `,
        verification: tex`$s(-1)=-1$ e $s(${n+1})=1$. Spostare la soglia da $${fraction(n,2)}$ ridurrebbe la distanza dal punto di supporto sul lato dello spostamento. `,
        answer: numeric('Margine geometrico da un lato', (n+2)/2, 'Dividi la distanza fra i due punti di supporto per due.'),
      };
    }),
  family('margini-svm-kernel', 'app-kernel-polinomiale-espansione', 'Ricavare un prodotto scalare in caratteristiche quadratiche', 'Intermedio',
    'Il kernel polinomiale di grado due contiene termini costanti, lineari e quadratici. Si può valutare con un solo prodotto originale senza costruire le caratteristiche esplicite.',
    i => {
      const n=i+1,kernel=4*n*n;
      return {
        statement: tex`Per $x=(${n},1)$ e $z=(2,-1)$ valuta $K(x,z)=(1+x^\top z)^2$. Verifica l’espansione separando i due contributi del prodotto scalare. `,
        hint: 'Il contributo della seconda coordinata è negativo. Espandi il quadrato dopo aver indicato con u e v i due prodotti.',
        solution: tex`$u=2\cdot${n}$, $v=-1$. Quindi $K=(1+u+v)^2=(2\cdot${n})^2=${kernel}$. Nell’espansione $1+2u+2v+u^2+2uv+v^2$, i termini che non contengono $u$ si annullano e anche $2u+2uv=0$. `,
        verification: tex`Scambiare i due vettori lascia invariati i prodotti per coordinata. Anche il calcolo diretto con $x^\top z=${2*n-1}$ dà $[1+(${2*n-1})]^2=${kernel}$. `,
        answer: numeric('Valore del kernel', kernel, 'Calcola prima 1 più il prodotto scalare, poi eleva al quadrato.'),
      };
    }),
  family('valutazione-generalizzazione', 'app-prevalenza-precisione-coorte', 'Eseguire la verifica su una coorte sbilanciata', 'Intermedio',
    'Il richiamo dipende dal comportamento sui positivi, mentre la precisione condiziona su una predizione positiva. Il numero di falsi allarmi dipende quindi anche da quante unità negative entrano nella coorte.',
    i => {
      const k=i+1, tp=80*k, fp=5*(100-k), total=tp+fp;
      return {
        statement: tex`In una coorte di $10\,000$ casi, il $${k}\%$ è positivo. Un classificatore ha sensibilità $80\%$ e specificità $95\%$. Quanti sono i positivi veri fra tutte le predizioni positive? Esprimi la precisione. `,
        hint: 'Calcola i veri positivi sui casi positivi e i falsi positivi sui negativi. Per precisione dividi per i due contributi insieme.',
        solution: tex`I casi positivi sono $${100*k}$ e i veri positivi $${tp}$. Dei $${10000-100*k}$ negativi, il $5\%$ produce $${fp}$ falsi allarmi. La precisione è $${fraction(tp,total)}\approx${decimal(tp/total)}$. `,
        verification: tex`Il tasso di veri allarmi sull’intera coorte è $0{,}8\cdot${k}/100$. Quello di falsi allarmi è $0{,}05(1-${k}/100)$. Condizionando sulle loro somme si ottiene lo stesso rapporto. `,
        answer: numeric('Precisione fra zero e uno', tp+'/'+total, 'Il denominatore contiene i veri e i falsi allarmi.', 1e-6),
      };
    }),
  family('valutazione-generalizzazione', 'app-standardizzazione-train-validazione', 'Trasportare centro e scala nel fold di validazione', 'Intermedio',
    'Per confrontare nuovi dati con un modello, la trasformazione usa il centro e la scala stimati in addestramento. Ricalcolarli sulla validazione userebbe informazioni del campione destinato alla verifica.',
    i => {
      const n=i+2, value=2*n+6, center=n+2, sd=Math.sqrt(8/3), score=(value-center)/sd;
      return {
        statement: tex`Un fold di addestramento ha letture $${n},${n+2},${n+4}$. Standardizza una lettura di validazione $${value}$ con la varianza di training calcolata con divisore tre. `,
        hint: 'Stima centro e deviazione usando le tre letture di addestramento. Applica poi la trasformazione alla lettura separata.',
        solution: tex`Il centro di training è $${center}$ e gli scarti sono $-2,0,2$, quindi la deviazione è $\sqrt{8/3}$. Lo score di $${value}$ vale $(${value}-${center})/\sqrt{8/3}\approx${decimal(score)}$. `,
        verification: tex`Le tre letture trasformate hanno media zero e varianza uno con il divisore usato. Invertendo lo score si somma $${center}$ al suo prodotto per $\sqrt{8/3}$ e si recupera $${value}$. `,
        answer: numeric('Lettura standardizzata', score, 'Sottrai la media di addestramento e dividi per la sua deviazione.', 1e-6),
      };
    }),
  family('entropia-codici', 'app-bilancio-bit-codice-prefisso', 'Calcolare i bit di un registro codificato', 'Base',
    'Per un codice di prefisso, la lunghezza totale si calcola pesando le lunghezze delle parole per il numero delle occorrenze. Una rappresentazione fissa per quattro simboli usa due bit per ciascun evento.',
    i => {
      const n=i+2, bits=3*n+11, fixed=4*n+10;
      return {
        statement: tex`Codifica gli eventi $A,B,C,D$ con $0$, $10$, $110$, $111$. Un registro contiene rispettivamente $${n+2},${n},2,1$ occorrenze. Quanti bit richiedono questo codice e un codice a due bit fissi? `,
        hint: 'Moltiplica ogni conteggio per la lunghezza della sua parola. Per il codice fisso somma prima tutte le occorrenze.',
        solution: tex`Il codice di prefisso usa $(${n}+2)+2\cdot${n}+3\cdot2+3\cdot1=${bits}$ bit. Gli eventi sono $${2*n+5}$, quindi il fisso usa $${fixed}$ bit. La differenza vale $${fixed-bits}$ bit a favore del codice di prefisso. `,
        verification: tex`Rispetto ai due bit fissi, $A$ risparmia $${n+2}$ bit in totale, $B$ è neutro e i tre simboli lunghi costano tre bit in più. Il risparmio netto è $${fixed-bits}$. `,
        answer: numeric('Lunghezza del registro con il codice di prefisso', bits, 'I due simboli C costano tre bit ciascuno.'),
      };
    }),
  family('entropia-codici', 'app-entropia-binaria-modello-uniforme', 'Costo della previsione uniforme su una sorgente sbilanciata', 'Avanzato',
    'La cross-entropia pesa il costo delle parole del modello con la distribuzione reale. Con due classi equiprobabili nel modello, questo costo è un bit; la divergenza è la differenza dall’entropia della sorgente.',
    i => {
      const n=i+2,p=n/(n+1),q=1/(n+1),entropy=-p*Math.log2(p)-q*Math.log2(q);
      return {
        statement: tex`Una sorgente binaria ha probabilità $(${n}/(${n}+1),1/(${n}+1))$. Calcola entropia di Shannon, cross-entropia rispetto al modello uniforme e divergenza in bit. `,
        hint: 'Nel modello uniforme entrambi i simboli costano un bit. Per l’entropia usa invece le probabilità reali.',
        solution: tex`L’entropia è $-(${n}/${n+1})\log_2(${n}/${n+1})-(1/${n+1})\log_2(1/${n+1})\approx${decimal(entropy)}$ bit. La cross-entropia uniforme è un bit. La divergenza è la differenza, circa $${decimal(1-entropy)}$ bit. `,
        verification: tex`Inserendo direttamente i rapporti reali divisi per $1/2$ in $D_{\mathrm{KL}}$, a ciascun logaritmo di probabilità si aggiunge uno. Poiché i pesi sommano a uno, si ottiene esattamente $1-H$. `,
        answer: numeric('Divergenza in bit', 1-entropy, 'Sottrai l’entropia della sorgente al costo uniforme di un bit.', 1e-6),
      };
    }),
  family('attenzione-softmax', 'app-attenzione-pesi-e-valori', 'Dai prodotti scalari alla combinazione dei valori', 'Intermedio',
    'L’attenzione scalata usa le somiglianze fra query e chiavi per costruire pesi positivi di somma uno. L’uscita è una combinazione convessa dei valori, nello spazio dei valori.',
    i => {
      const n=i+2;
      return {
        statement: tex`Sia $q=(1,0)$, con chiavi $(\sqrt2\ln ${n},0)$ e $(0,0)$ e valori $(${n+1},0)$ e $(0,2)$. Trova i pesi dell’attenzione scalata e l’uscita vettoriale. `,
        hint: 'Il prodotto scalare con la query seleziona la prima componente. Dividi gli score per la radice della dimensione delle chiavi.',
        solution: tex`Gli score scalati sono $\ln ${n}$ e $0$. Dopo softmax i pesi sono $${fraction(n,n+1)}$ e $${fraction(1,n+1)}$. L’uscita è $(${n},${fraction(2,n+1)})$, somma dei valori ponderati. `,
        verification: tex`Il rapporto fra i pesi è $${n}$, l’esponenziale della differenza degli score. Le componenti dell’uscita sono comprese fra le corrispondenti componenti dei valori. `,
        answer: numeric('Peso del primo valore', n+'/'+(n+1), 'Normalizza i pesi non riscalati n e 1.', 1e-6),
      };
    }),
];
