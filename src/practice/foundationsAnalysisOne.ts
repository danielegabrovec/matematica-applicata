import type { Family } from './types';
import { family, task, pair, fraction, numeric, polynomial, t } from './foundationsCommon';

export const foundationsAnalysisOne: Family[] = [
  family('reali-completezza', 'estremo-intervallo-aperto', 'Supremo e punti arbitrariamente vicini', 'Base',
    'Un maggiorante domina ogni elemento. Il minimo dei maggioranti è il supremo e può restare fuori dall’insieme.',
    (i) => {
      const [a, b] = pair(i), left = -a, right = a + b;
      return task(t`Trova infimo, supremo e massimi o minimi di $[${left},${right})$. Dato $\varepsilon>0$, costruisci un elemento più vicino di $\varepsilon$ al supremo.`,
        'Controlla gli estremi separatamente. Per stare nell’intervallo anche con una tolleranza grande, limita la distanza scelta alla metà della sua larghezza.',
        t`L’infimo è $${left}$ e viene raggiunto. $${right}$ è un maggiorante. Poni $d=\min(\varepsilon/2,${fraction(right-left,2)})$ e $x=${right}-d$. Allora $${left}<x<${right}$ e $0<${right}-x<\varepsilon$. Dunque $${right}$ è il supremo. Non c’è massimo.`,
        t`Se $m<${right}$, prendi $\varepsilon=${right}-m$. Il punto costruito soddisfa $x>m$, quindi $m$ non può essere un maggiorante. Nessun punto può essere massimo perché la media tra quel punto e $${right}$ è ancora nell’insieme ed è maggiore.`);
    }),
  family('reali-completezza', 'successione-soglia-primo-termine', 'Monotonia, limite e soglia', 'Intermedio',
    'Per una successione crescente e limitata superiormente, il limite è il supremo dei termini. Il limite non dà automaticamente la prima posizione che soddisfa una tolleranza.',
    (i) => {
      const [a,b] = pair(i), k = a * b + 1;
      const n = a*k-b;
      return task(t`Per $n\ge1$ poni $u_n=${b}-\frac{${a}}{n+${b}}$. Dimostra che cresce e trova il primo $n$ con $|u_n-${b}|\le 1/${k}$.`,
        'Il denominatore cresce e il termine frazionario viene sottratto. Per la soglia, moltiplica entrambi i membri per quantità positive.',
        t`Poiché $n+${b}$ cresce, la frazione positiva diminuisce e $u_n$ cresce. Il limite è $${b}$ perché $${a}/(n+${b})\to0$. La soglia equivale a $${a}\cdot${k}\le n+${b}$, ossia $n\ge${n}$.`,
        t`A $n=${n}$ il divario è esattamente $1/${k}$. A $n=${n-1}$ il denominatore è $${a*k-1}$ anziché $${a*k}$ e il divario è maggiore. La monotonia esclude tutti i precedenti.`,
        {...numeric(n, 'Ricontrolla i passaggi e le quantità del testo.', 'Primo indice')});
    }),
  family('successioni-limiti', 'epsilon-delta-affine', 'Distanza ammessa nell’argomento', 'Base',
    t`Il limite in $a$ richiede che per ogni $\varepsilon>0$ si possa scegliere un $\delta>0$ con $0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon$.`,
    (i) => {
      const [m,a] = pair(i), L=m*a+1;
      return task(t`Per $f(x)=${m}x+1$ e $a=${a}$, trova il limite e il più grande $\delta$ che funziona con $\varepsilon=1/${a}$.`,
        'Sottrai il valore nel punto e raccogli il coefficiente angolare dal valore assoluto.',
        t`Il candidato è $L=${L}$. Vale $|f(x)-${L}|=${m}|x-${a}|$. Basta scegliere $\delta=\varepsilon/${m}$. Per la tolleranza richiesta, $\delta=1/${a*m}$. La stessa formula con $\varepsilon$ arbitrario prova il limite.`,
        t`Se $\delta'>1/${a*m}$, allora $x=${a}+1/${a*m}$ rientra in $0<|x-a|<\delta'$, ma lo scarto in uscita è esattamente $1/${a}$. La disuguaglianza stretta fallisce.`,
        {...numeric('1/' + (a * m), 'Ricontrolla i passaggi e le quantità del testo.', 'Valore di δ')});
    }),
  family('successioni-limiti', 'rimozione-buco-continuita', 'Definire il valore mancante', 'Base',
    'Una discontinuità eliminabile si corregge sostituendo il valore nel punto con il limite finito dei valori vicini.',
    (i) => {
      const [a,b] = pair(i), L=2*a+b;
      return task(t`Per $x\ne${a}$ definisci $f(x)=\frac{x^2+${b}x-${a*(a+b)}}{x-${a}}$, mentre $f(${a})=k$. Scegli $k$ per la continuità.`,
        'Il numeratore si annulla nel punto escluso. Fattorizza prima di sostituire.',
        t`Scrivo il numeratore come $(x-${a})(x+${a+b})$. Nel dominio iniziale $f(x)=x+${a+b}$. Il limite per $x\to${a}$ è $${L}$ e impone $k=${L}$.`,
        t`Con questa scelta $f$ coincide su tutto $\mathbb R$ con la retta $y=x+${a+b}$. Un valore di $k$ diverso lascia il limite invariato e dunque crea una discontinuità.`,
        {...numeric(L, 'Ricontrolla i passaggi e le quantità del testo.', 'Valore da assegnare a k')});
    }),
  family('derivate-taylor', 'tangente-radicale-normalizzata', 'Tangente a una radice di quadratica', 'Intermedio',
    'La derivata della radice si ottiene per composizione. La pendenza della tangente si può controllare direttamente con il rapporto incrementale.',
    (i) => {
      const [a,b] = pair(i), w=a*a+b;
      return task(t`Trova la tangente al grafico di $f(x)=\sqrt{x^2+${b}}$ in $x=${a}$.`,
        'Deriva la radice prima rispetto al suo argomento e poi moltiplica per la derivata dell’argomento.',
        t`Per la catena $f'(x)=x/\sqrt{x^2+${b}}$. Il punto è $(${a},\sqrt{${w}})$ e la pendenza è $${a}/\sqrt{${w}}$. La tangente è $y=\sqrt{${w}}+\frac{${a}}{\sqrt{${w}}}(x-${a})$.`,
        t`Razionalizzando $\frac{f(${a}+h)-f(${a})}{h}$ si ottiene $\frac{${2*a}+h}{\sqrt{(${a}+h)^2+${b}}+\sqrt{${w}}}$. Per $h\to0$ dà esattamente la pendenza trovata.`);
    }),
  family('derivate-taylor', 'esponenziale-taylor-tolleranza', 'Quanto vale il resto di Taylor?', 'Avanzato',
    t`Per $e^z$ il termine di Lagrange di ordine due è $e^\xi z^3/6$ con $\xi$ compreso tra $0$ e $z$.`,
    (i) => {
      const n=i+1, z=n/1000;
      const approx=1+z+z*z/2, upper=Math.exp(z)*z**3/6;
      return task(t`Approssima $e^{${fraction(n,1000)}}$ con Taylor di grado due. Il valore esatto dista dall’approssimazione meno di $10^{-5}$?`,
        'Usa direttamente lo sviluppo di e elevato a z. Stima la terza derivata sul segmento che collega 0 e z.',
        t`Per $z=${fraction(n,1000)}$, si ha $P_2(z)=1+z+z^2/2=${approx.toFixed(8)}$. Essendo $z>0$, $0<R_2\le e^zz^3/6$. Il maggiorante è circa $${upper.toExponential(4).replace('e-',String.raw`\times10^{-`)+'}'}$ e rimane sotto $10^{-5}$.`,
        t`La serie dalla potenza tre parte da $z^3/6$. Il rapporto tra termini successivi è al più $z/4$. Per confronto geometrico il resto è al più $\frac{z^3}{6(1-z/4)}<10^{-5}$ già per $z\le32/1000$.`);
    }),
  family('integrali-serie', 'integrale-retta-area-firmata', 'Area geometrica e area firmata', 'Base',
    'L’integrale definito somma contributi positivi sopra l’asse e negativi sotto. Per l’area geometrica occorre integrare il valore assoluto.',
    (i) => {
      const [a,b]=pair(i), right=b+1, neg=a*b*b, pos=a*right*right;
      return task(t`Su $[${-b},${right}]$ calcola l’integrale di $f(x)=${a}x$ e l’area tra retta e asse orizzontale.`,
        'Il segno cambia in zero. Se calcoli l’area, tratta separatamente i due triangoli.',
        t`Una primitiva è $F(x)=${a === 2 ? '' : fraction(a, 2)}x^2$. Quindi l’integrale è $\frac{${pos}-${neg}}2=${fraction(pos-neg,2)}$. L’area somma i moduli ed è $\frac{${pos}+${neg}}2=${fraction(pos+neg,2)}$.`,
        t`Il triangolo di sinistra ha base $${b}$ e altezza $${a*b}$. Quello di destra ha base $${right}$ e altezza $${a*right}$. Dalle aree $\frac12bh$ si ottengono gli stessi contributi.`,
        {...numeric((pos+neg)/2,'Somma le aree dei due triangoli.','Area geometrica'), plot:{title:'I due contributi separati dallo zero',xLabel:'x',yLabel:'f(x)',series:[{label:'Sotto l’asse',points:[[-b,-a*b],[0,0]]},{label:'Sopra l’asse',points:[[0,0],[right,a*right]]}]}});
    }),
  family('integrali-serie', 'geometrica-infinita-coda-esatta', 'Somma di una coda geometrica', 'Intermedio',
    t`Per $|q|<1$, la somma da $n=N$ è $q^N/(1-q)$. Il rapporto e il primo termine della coda sono dati distinti.`,
    (i) => {
      const [a,b]=pair(i), den=a**(b-1)*(a-1);
      return task(t`Calcola $\sum_{n=${b}}^\infty ${a}^{-n}$ indicando da quale termine comincia la somma.`,
        'Raccogli la prima potenza presente e usa la somma a partire da 1.',
        t`Il primo termine è $${a}^{-${b}}$ e il rapporto è $1/${a}$. Riscrivo la serie come $${a}^{-${b}}\sum_{j=0}^\infty(1/${a})^j$. Vale $${a}^{-${b}}/(1-1/${a})=1/${den}$.`,
        t`Moltiplicando la coda per $1/${a}$ si ottiene la stessa coda spostata di un posto. Sottraendola rimane $${a}^{-${b}}$ e $1/${den}$ soddisfa questa identità.`);
    }),
  family('limiti-metodi', 'radicale-coniugato-limite', 'Limite con una differenza di radicali', 'Base',
    'Moltiplicare per il coniugato sostituisce la differenza di radicali con una differenza di quadrati e può far emergere un fattore comune.',
    (i) => {
      const [a,b]=pair(i);
      return task(t`Calcola $\lim_{x\to0}\frac{\sqrt{${a*a}+${b}x}-${a}}{x}$.`,
        'Moltiplica numeratore e denominatore per la somma delle due quantità al numeratore.',
        t`Vicino a zero il radicando è positivo. Per $x\ne0$ la frazione diventa $\frac{${b}x}{x(\sqrt{${a*a}+${b}x}+${a})}$. Dopo la cancellazione resta un denominatore che tende a $${2*a}$. Il limite è $${fraction(b,2*a)}$.`,
        t`La frazione iniziale è il rapporto incrementale di $g(x)=\sqrt{${a*a}+${b}x}$ in zero. Per la catena $g'(0)=${b}/(2\sqrt{${a*a}})$ conferma il limite.`,
        {...numeric(b + '/' + (2 * a), 'Ricontrolla i passaggi e le quantità del testo.', 'Valore del limite')});
    }),
  family('limiti-metodi', 'razionale-asintoti-obliquo-verticale', 'Individuare i due asintoti', 'Intermedio',
    'Una retta inclinata è un asintoto all’infinito se la differenza fra la funzione e la retta tende a zero. Un polo va studiato dai singoli lati.',
    (i) => {
      const [h,m]=pair(i), r=2*m+1, q=1, num=polynomial([[m,'x^2'],[q-m*h,'x'],[r-q*h,'']]);
      return task(t`Trova gli asintoti di $f(x)=\frac{${num}}{x-${h}}$, con il verso dei limiti laterali.`,
        'Dividi per il denominatore e separa il resto costante.',
        t`Il numeratore è $(x-${h})(${m}x+1)+${r}$. Dunque $f(x)=${m}x+1+${r}/(x-${h})$. Il termine di resto tende a zero ai due infiniti e dà l’asintoto $y=${m}x+1$. Vicino a $${h}$ ha segno del denominatore e diverge, dunque $x=${h}$ è verticale con $-\infty$ a sinistra e $+\infty$ a destra.`,
        t`Il numeratore in $x=${h}$ vale $${r}>0$, quindi quel fattore non è cancellabile. Inoltre $f(x)/x\to${m}$ e $f(x)-${m}x\to 1$, due controlli diretti dei coefficienti della retta.`);
    }),
  family('teoremi-derivate', 'rolle-parabola-punto-medio', 'Trovare il punto garantito da Rolle', 'Base',
    'Con continuità sul chiuso, derivabilità nell’interno e valori uguali agli estremi, esiste un punto interno con derivata nulla.',
    (i) => {
      const [a,b]=pair(i), z=a+b;
      return task(t`Applica Rolle a $f(x)=(x-${a})(x-${z})$ su $[${a},${z}]$. Trova il punto garantito.`,
        'Controlla i tre requisiti. La derivata di un prodotto di due fattori lineari è una funzione affine.',
        t`Il polinomio è continuo e derivabile. Agli estremi vale zero. Si ha $f'(x)=(x-${z})+(x-${a})=2x-${a+z}$. L’unico annullamento è $c=${fraction(a+z,2)}$, strettamente interno.`,
        t`I punti a uguale distanza dal centro tra le due radici hanno lo stesso prodotto. La retta tangente nel centro di simmetria della parabola è orizzontale.`,
        {...numeric((a+z)/2, 'Ricontrolla i passaggi e le quantità del testo.', 'Ascissa di c')});
    }),
  family('teoremi-derivate', 'lagrange-limite-logaritmo', 'Stima del logaritmo con Lagrange', 'Intermedio',
    'Il rapporto incrementale è il valore della derivata in un punto interno. Se la derivata è monotona, basta valutarla ai due estremi per racchiuderlo.',
    (i) => {
      const [a,n]=pair(i), b=a+n;
      return task(t`Racchiudi $\ln(${b}/${a})$ tra due frazioni applicando il teorema di Lagrange su $[${a},${b}]$.`,
        'La funzione logaritmo ha derivata 1/x, strettamente decrescente nell’intervallo positivo.',
        t`Per un $c\in(${a},${b})$ vale $\ln(${b})-\ln(${a})=(${b}-${a})/c=${n}/c$. Pertanto $${fraction(n,b)}<\ln(${b}/${a})<${fraction(n,a)}$.`,
        t`L’integrale di $1/x$ su $[${a},${b}]$ sta tra le aree dei rettangoli di altezza $1/${b}$ e $1/${a}$. La disuguaglianza è stretta perché la funzione varia nell’interno.`);
    }),
  family('studio-funzione-razionale', 'estremi-sui-due-rami', 'Estremi e curvatura sui due rami', 'Avanzato',
    'Quando una funzione non è definita in un punto, i segni delle derivate vanno studiati su componenti disgiunte del dominio.',
    (i) => {
      const [a,r]=pair(i);
      return task(t`Studia monotonia, estremi locali e concavità di $f(x)=(x-${a})+\frac{${r*r}}{x-${a}}$.`,
        'Escludi il polo. Poni u = x meno la posizione del polo e scrivi il segno della prima derivata in termini di |u|.',
        t`Con $u=x-${a}$, il dominio esclude $u=0$. $f'=1-${r*r}/u^2$ si annulla per $u=\pm${r}$. Cresce se $|u|>${r}$, decresce se $0<|u|<${r}$. Ha massimo locale $(${a-r},${-2*r})$ e minimo locale $(${a+r},${2*r})$. La derivata seconda è $${2*r*r}/u^3$, negativa a sinistra del polo e positiva a destra.`,
        t`Per $u>0$, $u+${r*r}/u-${2*r}=(u-${r})^2/u\ge0$. Questo prova il minimo del ramo positivo senza derivate. Dalla disparità in $u$ segue il massimo del ramo negativo.`);
    }),
  family('studio-funzione-razionale', 'stazionario-razionale-senza-estremo', 'Un punto stazionario che non è un estremo', 'Intermedio',
    'La condizione di stazionarietà da sola non garantisce un estremo. Il cambio di segno di f′ o il confronto con i valori vicini decide il caso.',
    (i) => {
      const [a,b]=pair(i);
      return task(t`Studia la monotonia di $f(x)=\frac{(x-${a})^3}{${b}+(x-${a})^2}$ e classifica ogni punto stazionario.`,
        'Il denominatore è sempre positivo. Usa la regola del quoziente dopo aver traslato l’origine.',
        t`Poni $u=x-${a}$. Allora $f'=\frac{u^2(u^2+${3*b})}{(${b}+u^2)^2}$. È positiva salvo in $u=0$. Perciò la funzione è strettamente crescente su ciascun lato e, per continuità, su tutto $\mathbb R$. L’unico punto stazionario è $(${a},0)$ e non è un estremo.`,
        t`Il segno di $f$ coincide con quello di $u^3$. Prima di $${a}$ tutti i valori sono negativi, dopo sono positivi, e quindi in ogni intorno del punto si hanno valori sia più piccoli sia più grandi.`);
    }),
  family('tecniche-integrali', 'integrazione-fratti-due-poli', 'Fratti semplici con estremi sicuri', 'Avanzato',
    'Per denominatori di primo grado distinti il sistema per i coefficienti dei fratti semplici si ricava moltiplicando per il denominatore comune.',
    (i) => {
      const [a,b]=pair(i), lo=a+1, hi=a+b;
      return task(t`Calcola $\int_{${lo}}^{${hi}}\frac{dx}{x^2-${a*a}}$.`,
        'Fattorizza usando la differenza di quadrati. I poli sono entrambi fuori dall’intervallo.',
        t`La scomposizione è $\frac1{${2*a}}(\frac1{x-${a}}-\frac1{x+${a}})$. La primitiva sul tratto è $\frac1{${2*a}}\ln\frac{x-${a}}{x+${a}}$. Agli estremi i rapporti sono $${fraction(b,2*a+b)}$ e $1/${2*a+1}$. Il risultato è $\frac1{${2*a}}\ln\left(${fraction(b*(2*a+1),2*a+b)}\right)$.`,
        t`Derivando la primitiva e riunendo i due fratti si ricava $1/(x^2-${a*a})$. Il logaritmo trovato è positivo perché $${b}(${2*a+1})>${2*a+b}$, coerente con il segno dell’integrando.`);
    }),
  family('tecniche-integrali', 'volume-radice-dischi-gusci', 'Volume per dischi e per gusci', 'Intermedio',
    'Ruotando attorno all’asse x, una sezione perpendicolare è un disco di raggio y. Se si integra in y, i contributi sono gusci di raggio y.',
    (i) => {
      const [a,b]=pair(i), w=a*b;
      return task(t`Ruota attorno all’asse x la regione $0\le x\le${b}$ e $0\le y\le\sqrt{${a}x}$. Calcola il volume.`,
        'L’area della sezione è π volte il quadrato dell’altezza del grafico in x.',
        t`In ascissa $x$ il disco ha area $\pi(\sqrt{${a}x})^2=${a}\pi x$. Il volume è $\int_0^{${b}}${a}\pi x\,dx=${fraction(a*b*b,2)}\pi$.`,
        t`I gusci in $y$ hanno lunghezza $${b}-y^2/${a}$ e raggio $y$. Da $0$ a $\sqrt{${w}}$ il contributo integrato è $2\pi[${b === 2 ? '' : fraction(b, 2)}y^2-\frac{y^4}{${4*a}}]_0^{\sqrt{${w}}}=${fraction(a*b*b,2)}\pi$.`);
    }),
  family('sostituzioni-integrali', 'sostituzione-orientamento-esponenziale', 'Sostituzione con estremi invertiti', 'Intermedio',
    'Quando la nuova variabile decresce, gli estremi trasformati sono in ordine inverso. Il segno del differenziale va conservato.',
    (i) => {
      const [a,b]=pair(i), z=a*b*b;
      return task(t`Calcola $\int_0^{${b}}x e^{-${a}x^2}\,dx$ ponendo $u=-${a}x^2$.`,
        'Scrivi du in funzione di x dx e manda separatamente gli estremi nel nuovo asse.',
        t`Da $du=-${2*a}x\,dx$ segue $x\,dx=-du/${2*a}$. Gli estremi diventano $0$ e $-${z}$. L’integrale è $-\frac1{${2*a}}[e^u]_0^{-${z}}=\frac{1-e^{-${z}}}{${2*a}}$.`,
        t`Derivando $-e^{-${a}x^2}/${2*a}$ si ricava $x e^{-${a}x^2}$. L’area sotto il grafico è positiva, come conferma l’espressione perché $e^{-${z}}<1$.`);
    }),
  family('sostituzioni-integrali', 'sostituzione-trigonometrica-semicircolo', 'Radicale circolare e scelta del ramo', 'Avanzato',
    t`La sostituzione $x=a\sin t$ riduce $\sqrt{a^2-x^2}$ ad $a|\cos t|$. Sul ramo $[-\pi/2,\pi/2]$ il coseno è non negativo.`,
    (i) => {
      const [a,b]=pair(i), R=a+b;
      return task(t`Calcola $\int_0^{${a}}\frac{dx}{\sqrt{${R*R}-x^2}}$ con una sostituzione trigonometrica.`,
        'Usa il seno per trasformare la differenza di quadrati in un quadrato di coseno. Ricorda che l’estremo superiore è minore del raggio.',
        t`Poni $x=${R}\sin t$ e scegli $0\le t\le\arcsin(${fraction(a,R)})<\pi/2$. Si ha $dx=${R}\cos t\,dt$ e il denominatore è $${R}\cos t$. Rimane $\int_0^{\arcsin(${fraction(a,R)})}\!dt=\arcsin(${fraction(a,R)})$.`,
        t`La funzione $A(x)=\arcsin(x/${R})$ ha $A(0)=0$ e derivata $\frac{1/${R}}{\sqrt{1-x^2/${R*R}}}=\frac1{\sqrt{${R*R}-x^2}}$ nell’intervallo.`);
    }),
  family('criteri-serie', 'telescopica-scarto-coda', 'Una serie telescopica con resto', 'Intermedio',
    'La somma parziale di una differenza fra termini consecutivi conserva solo i due contributi agli estremi.',
    (i) => {
      const [m,b]=pair(i), a=m+b, N=m+10;
      return task(t`Calcola $\sum_{n=${m}}^\infty\frac1{(n+${b})(n+${b+1})}$ e il resto dopo aver incluso $n=${N}$.`,
        'Scrivi ciascun termine come differenza di due reciproci con denominatori consecutivi.',
        t`Vale $\frac1{(n+${b})(n+${b+1})}=\frac1{n+${b}}-\frac1{n+${b+1}}$. La somma fino a $N$ è $1/${a}-1/(N+${b+1})$. All’infinito dà $1/${a}$ e per $N=${N}$ il pezzo mancante è $1/${N+b+1}$.`,
        t`La coda a partire da $N+1$ non supera $1/(N+${b+1})$: ogni addendo coincide con l’integrale di $1/x^2$ da $n+${b}$ a $n+${b+1}$. Questi intervalli riempiono la semiretta a partire da $N+${b+1}$ e danno proprio lo stesso valore.`);
    }),
  family('criteri-serie', 'alternata-garantire-resto', 'Soglia garantita per una serie alternata', 'Intermedio',
    'Per una serie alternata con moduli decrescenti a zero, il modulo del resto è al più il primo termine omesso.',
    (i) => {
      const [a,b]=pair(i), q=(i+3)*a+b+1, N=Math.ceil((q-b)/a)-1;
      return task(t`Per $\sum_{n=1}^\infty(-1)^{n-1}/(${a}n+${b})$, determina il primo $N$ per cui il maggiorante di Leibniz sul resto non supera $1/${q}$.`,
        'La stima usa l’indice successivo a quello dell’ultimo termine sommato.',
        t`I moduli sono decrescenti a zero. Per $S_N$ vale $|S-S_N|\le1/(${a}(N+1)+${b})$. Richiedo $${a}(N+1)+${b}\ge${q}$, cioè $N+1\ge${fraction(q-b,a)}$. Il primo indice ammesso è $N=${N}$.`,
        t`Le somme parziali pari crescono e le dispari decrescono per raggruppamenti di due termini. Il limite rimane fra $S_N$ e $S_{N+1}$, distanti $1/${a*(N+1)+b}$. Per $N=${N-1}$ la distanza è $1/${a*N+b}$, maggiore della tolleranza.`,
        {...numeric(N, 'Ricontrolla i passaggi e le quantità del testo.', 'Primo indice certificato')});
    }),
];
