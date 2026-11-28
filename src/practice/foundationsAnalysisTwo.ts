import type { Family } from './types';
import { family, task, pair, fraction, numeric, t } from './foundationsCommon';

export const foundationsAnalysisTwo: Family[] = [
  family('superfici-gradiente', 'piano-tangente-resto-esatto', 'Piano tangente e scarto esatto', 'Intermedio',
    'Il gradiente dà le pendenze coordinate. Il piano tangente sottrae tutte le variazioni di primo ordine.',
    (i) => {
      const [a,k]=pair(i), b=1, z=a*a+k;
      return task(t`Per $z=x^2+${k}y^2$, trova il piano tangente sopra $(${a},${b})$ e indica di quanto il grafico se ne discosta a spostamento $(h,l)$.`,
        'Calcola le due derivate parziali nel punto. Poi sviluppa i quadrati dopo la traslazione.',
        t`Il gradiente vale $(${2*a},${2*k})$ nel punto e la quota è $${z}$. Il piano è $z=${z}+${2*a}(x-${a})+${2*k}(y-1)$. A spostamento $(h,l)$ lo sviluppo del grafico aggiunge al piano $h^2+${k}l^2$.`,
        t`Lo scarto è sempre non negativo e si annulla solo a $h=l=0$. Inoltre $(h^2+${k}l^2)/\sqrt{h^2+l^2}\le${k}\sqrt{h^2+l^2}\to0$, che verifica la condizione di contatto al primo ordine.`);
    }),
  family('superfici-gradiente', 'derivata-direzione-da-vettore', 'Pendenza per unità di distanza', 'Base',
    'La derivata direzionale è il prodotto scalare con un versore. Parametrizzare con un vettore non unitario dà una variazione per unità di parametro.',
    (i) => {
      const [a,b]=pair(i), c=a*a+b*b, p=2*a+b;
      return task(t`Per $f(x,y)=x^2+y$ calcola la derivata direzionale in $(1,2)$ verso $v=(${a},${b})$.`,
        'Dividi il vettore per la sua lunghezza prima del prodotto scalare.',
        t`$\nabla f(1,2)=(2,1)$. Il versore è $(${a},${b})/\sqrt{${c}}$, quindi la derivata è $${p}/\sqrt{${c}}$.`,
        t`Percorrendo distanza con segno $s$ si ottiene $f=3+${p}s/\sqrt{${c}}+${fraction(a*a,c)}s^2$. Il coefficiente lineare conferma il tasso trovato.`,
        {...numeric(p/Math.sqrt(c), 'Ricontrolla i passaggi e le quantità del testo.', 'Pendenza per unità di distanza', 0.001)});
    }),
  family('integrali-campi', 'paraboloide-volume-dischi', 'Volume sotteso a un paraboloide', 'Avanzato',
    'Nelle polari il fattore r misura la dilatazione di area. Un secondo calcolo può usare sezioni orizzontali.',
    (i) => {
      const [R,k]=pair(i), h=k*R*R;
      return task(t`Calcola il volume tra $z=${k}(${R*R}-x^2-y^2)$ e $z=0$ dove la superficie è sopra il piano.`,
        'In polari il dominio è un disco, e la quota dipende solo dal raggio.',
        t`$0\le r\le${R}$ e $0\le\theta\le2\pi$. Il volume vale $${2*k}\pi\int_0^{${R}}(${R*R}-r^2)r\,dr=${fraction(k*R**4,2)}\pi$.`,
        t`Alla quota $z$ il disco ha raggio quadrato $${R*R}-z/${k}$. La sua area decresce linearmente da $${R*R}\pi$ a zero in altezza $${h}$. L’integrale è altezza per area media, ossia $${fraction(k*R**4,2)}\pi$.`);
    }),
  family('integrali-campi', 'circolazione-campo-rotazione', 'Circolazione sul bordo del disco', 'Intermedio',
    'Il rotore piano si integra sul disco per ottenere la circolazione antioraria, oppure si parametrizza il bordo.',
    (i) => {
      const [a,R]=pair(i);
      return task(t`Calcola la circolazione di $F(x,y)=(-${a}y,${a}x)$ lungo $x^2+y^2=${R*R}$ orientato in senso antiorario.`,
        'Il campo è tangente al bordo. Con Green il rotore è costante.',
        t`$\partial_xQ-\partial_yP=${a}-(-${a})=${2*a}$. Green dà $${2*a}$ per l’area $${R*R}\pi$, ossia $${2*a*R*R}\pi$.`,
        t`Scegli $\gamma(\theta)=(${R}\cos\theta,${R}\sin\theta)$. Vale $F(\gamma)=${a}\gamma'$, quindi $F(\gamma)\cdot\gamma'=${a}\|\gamma'\|^2=${a*R*R}$. Su $[0,2\pi]$ conferma il risultato.`);
    }),
  family('cambi-variabili-multipli', 'rettangolo-parallelogramma-jacobiano', 'Area dopo una trasformazione affine', 'Intermedio',
    'La trasformazione affine moltiplica le aree per il valore assoluto del determinante della parte lineare.',
    (i) => {
      const [a,b]=pair(i), D=a*b-1;
      return task(t`Il rettangolo $0\le u\le${a}$, $0\le v\le2$ va in $(x,y)=(${a}u+v+1,u+${b}v-2)$. Trova l’area dell’immagine.`,
        'Il termine di traslazione cambia i vertici ma non l’area. Calcola il determinante della parte lineare.',
        t`La matrice jacobiana è $\begin{pmatrix}${a}&1\\1&${b}\end{pmatrix}$ e il determinante positivo vale $${D}$. L’area è $${2*a}\cdot${D}=${2*a*D}$.`,
        t`I lati adiacenti dell’immagine hanno vettori $(${a*a},${a})$ e $(2,${2*b})$. Il determinante dei lati vale $${2*a*a*b}-${2*a}=${2*a*D}$.`,
        {...numeric(2*a*D, 'Ricontrolla i passaggi e le quantità del testo.', 'Area dell’immagine')});
    }),
  family('cambi-variabili-multipli', 'guscio-sferico-volume', 'Volume di un guscio sferico', 'Avanzato',
    'In coordinate sferiche l’elemento di volume è r² sen φ. Il raggio può variare su un intervallo che esclude il centro.',
    (i) => {
      const [a,b]=pair(i), R=a+b, d=R**3-a**3;
      return task(t`Integra la funzione costante $1$ sulla regione $${a*a}\le x^2+y^2+z^2\le${R*R}$ in coordinate sferiche.`,
        'Il raggio percorre lo spessore del guscio. L’azimut fa un giro completo e l’angolo polare va dal polo nord al polo sud.',
        t`Gli intervalli sono $r\in[${a},${R}]$, $\theta\in[0,2\pi]$, $\phi\in[0,\pi]$. L’integrale di $\sin\phi$ dà $2$, quello in $\theta$ dà $2\pi$. Integrando $r^2$ si trova $4\pi(${R}^3-${a}^3)/3=${fraction(4*d,3)}\pi$.`,
        t`Per una sfera di raggio $s$ si può ottenere il volume integrando i dischi $\pi(s^2-z^2)$ da $-s$ a $s$. La differenza dei due volumi restituisce lo stesso guscio.`);
    }),
  family('equazioni-dinamica', 'dimezzamento-esponenziale-dati', 'Dimezzamento misurato in due istanti', 'Intermedio',
    'In un decadimento esponenziale i rapporti a distanza temporale uguale sono costanti. Il tasso si estrae con il logaritmo.',
    (i) => {
      const [a,b]=pair(i), T=b+1, start=8*a, end=a;
      return task(t`Un segnale esponenziale positivo vale $${start}$ a $t=0$ e $${end}$ a $t=${T}$ s. Trova la costante $k>0$ in $u'=-ku$ e il tempo di dimezzamento.`,
        'Il rapporto tra i valori è una potenza di 1/2. I logaritmi trasformano il prodotto kT in una quantità nota.',
        t`$u(t)=${start}e^{-kt}$. Per il dato finale vale $e^{-${T}k}=1/8=2^{-3}$, quindi $k=3\ln2/${T}$ e $T_{1/2}=\ln2/k=${fraction(T,3)}$ s.`,
        t`In $${T}$ secondi entrano esattamente tre tempi di dimezzamento. La catena di valori è $${start}\to${4*a}\to${2*a}\to${a}$, che riproduce le misure.`,
        {...numeric(T + '/3', 'Ricontrolla i passaggi e le quantità del testo.', 'Tempo di dimezzamento in secondi')});
    }),
  family('equazioni-dinamica', 'sorgente-primo-ordine-stazionario', 'Equilibrio e transitorio con sorgente', 'Intermedio',
    'Per u′ = q−ku si sottrae l’equilibrio q/k. Lo scarto residuo risolve un’equazione omogenea.',
    (i) => {
      const [k,b]=pair(i), E=k+b, u0=b;
      return task(t`Risolvi $u'=${k*E}-${k}u$, $u(0)=${u0}$. Trova il primo tempo al quale lo scarto dall’equilibrio vale un quarto di quello iniziale.`,
        'Prima trova il valore per cui il membro destro si annulla e poi tratta la differenza come un decadimento.',
        t`L’equilibrio è $u_*=${E}$. Lo scarto $w=u-u_*$ soddisfa $w'=-${k}w$ e $w(0)=-${k}$. Quindi $u(t)=${E}-${k}e^{-${k}t}$ e $t=\ln4/${k}$.`,
        t`Derivando la formula si ottiene $${k*k}e^{-${k}t}$, pari a $${k*E}-${k}u(t)$. Inoltre al tempo trovato $u=${E}-${fraction(k,4)}$ e lo scarto decresce strettamente da $${k}$ a zero.`);
    }),
  family('serie-funzioni', 'potenze-uniformi-supremo', 'Convergenza delle potenze su un compatto', 'Intermedio',
    'La convergenza uniforme a zero equivale alla convergenza a zero del supremo del modulo su tutto il dominio.',
    (i) => {
      const [a,b]=pair(i), R=a+b, q=a/R;
      return task(t`Considera $f_n(x)=(x/${R})^n$ su $[0,${a}]$. Determina il supremo dell’errore rispetto a zero e spiega cosa cambia su $[0,${R})$.`,
        'Sul chiuso l’errore massimo è all’estremo destro. Sul semiaperto controlla i valori che si avvicinano al bordo.',
        t`Su $[0,${a}]$, $\sup|f_n|=(${fraction(a,R)})^n\to0$, perciò la convergenza è uniforme. Su $[0,${R})$, limiti puntuali ancora zero ma $\sup|f_n|=1$ per ogni $n$, dunque non uniforme.`,
        t`Per $x_n=${R}(1-\frac1{2n})$ nell’intervallo lungo, Bernoulli dà $f_n(x_n)\ge1/2$ per $n\ge1$. Questa scelta di punti impedisce un solo indice valido per tutti con tolleranza minore di $1/2$.`,
        {...numeric(a + '/' + R, 'Ricontrolla i passaggi e le quantità del testo.', 'Supremo per n = 1 sul chiuso')});
    }),
  family('serie-funzioni', 'serie-potenza-estremi-armonici', 'Estremi di una serie di potenze', 'Avanzato',
    'Il criterio del rapporto dà l’interno del raggio di convergenza. Agli estremi bisogna valutare le serie risultanti.',
    (i) => {
      const [c,r]=pair(i), l=c-r, h=c+r;
      return task(t`Determina raggio e intervallo di convergenza per $\sum_{n=1}^{\infty}\frac{(x-${c})^n}{n\cdot${r}^n}$.`,
        'Prima guarda il valore assoluto di x meno il centro, diviso per il raggio. Il segno distingue i due estremi.',
        t`Il rapporto tra moduli tende a $|x-${c}|/${r}$. Il raggio è $${r}$. A $x=${l}$ ottieni $\sum(-1)^n/n$, convergente per Leibniz e non assolutamente. A $x=${h}$ ottieni $\sum1/n$, divergente. L’intervallo è $[${l},${h})$.`,
        t`Dentro il raggio i moduli sono dominati dalla geometrica di rapporto $|x-${c}|/${r}$. Fuori, i moduli $q^n/n$ con $q>1$ non tendono a zero. A destra la divergenza si verifica raggruppando in blocchi fra potenze consecutive di due.`);
    }),
  family('curve-parametriche', 'elica-lunghezza-giro', 'Lunghezza e passo di un’elica', 'Intermedio',
    'La lunghezza di un arco regolare è l’integrale del modulo della velocità. In un’elica circolare la velocità ha modulo costante.',
    (i) => {
      const [a,b]=pair(i), d=a*a+b*b;
      return task(t`Per $\gamma(t)=(${a}\cos t,${a}\sin t,${b}t)$, $0\le t\le2\pi$, calcola lunghezza e passo di un giro.`,
        'Combina il contributo angolare con quello verticale tramite il teorema di Pitagora.',
        t`La velocità è $(-${a}\sin t,${a}\cos t,${b})$ con modulo $\sqrt{${d}}$. La lunghezza è $2\pi\sqrt{${d}}$. L’aumento di quota a un giro è $${2*b}\pi$.`,
        t`Sviluppando il cilindro in un rettangolo, un giro diventa un segmento con proiezioni $${2*a}\pi$ e $${2*b}\pi$. La sua lunghezza conferma $2\pi\sqrt{${d}}$.`);
    }),
  family('curve-parametriche', 'parametrica-tangente-verticale-regolare', 'Tangente verticale con velocità non nulla', 'Intermedio',
    'L’annullamento di x′ indica tangente verticale se la velocità complessiva resta non nulla.',
    (i) => {
      const [a,b]=pair(i);
      return task(t`Per $\gamma(t)=((t-${a})^2,${b}t+1)$ trova la tangente in $t=${a}$ e stabilisci se la curva è regolare nel punto.`,
        'Guarda entrambe le componenti della velocità, quindi indica la retta con il punto per cui passa.',
        t`$\gamma(${a})=(0,${a*b+1})$ e $\gamma'(t)=(2(t-${a}),${b})$. Alla data ascissa del parametro la velocità è $(0,${b})$, non nulla. La tangente è $x=0$.`,
        t`Eliminando $t$ si ottiene $x=(y-${a*b+1})^2/${b*b}$. Il rapporto $\Delta x/\Delta y$ tende a zero quando $y\to${a*b+1}$, confermando l’andamento verticale.`);
    }),
  family('implicita-ottimi', 'funzione-implicita-ramo-ellisse', 'Derivata locale di un ramo ellittico', 'Intermedio',
    'Se F_y è diverso da zero si può esprimere localmente y come funzione di x e derivare con y′ = −F_x/F_y.',
    (i) => {
      const [a,b]=pair(i);
      return task(t`Vicino a $(${a},${b})$, esprimi l’ellisse $x^2+2y^2=${a*a+2*b*b}$ come grafico di y e ricava la pendenza della tangente.`,
        'Scegli il ramo passando per il punto, poi controlla che la parziale rispetto a y sia non nulla.',
        t`$F_y=4y$, dunque nel punto $F_y=${4*b}>0$. Poni $y=\sqrt{(${a*a+2*b*b}-x^2)/2}$. Derivando l’identità $2x+4yy'=0$ si ottiene $y'(${a})=${fraction(-a,2*b)}$.`,
        t`La normale è $(${2*a},${4*b})$. Il vettore $(1,${fraction(-a,2*b)})$ le è ortogonale e ha prima componente non nulla, perciò è una direzione tangente valida. Nel punto dato il ramo positivo restituisce $y=\sqrt{${b*b}}=${b}$.`,
        {...numeric((-a) + '/' + (2 * b), 'Ricontrolla i passaggi e le quantità del testo.', 'Pendenza della tangente')});
    }),
  family('implicita-ottimi', 'lagrange-su-disco-lineare', 'Massimo di un costo lineare sul disco', 'Avanzato',
    'In una regione compatta gli estremi esistono. Su un bordo regolare si possono individuare con il parallelismo dei gradienti.',
    (i) => {
      const [a,b]=pair(i), R=2+b, c=a*a+b*b;
      return task(t`Trova massimo e minimo di $f(x,y)=${a}x+${b}y$ nel disco $x^2+y^2\le${R*R}$ e i punti corrispondenti.`,
        'Il gradiente del costo è costante e non nullo. Sul bordo deve essere parallelo al vettore posizione.',
        t`Nessun estremo cade all’interno. Lagrange sul bordo dà $(${a},${b})=2\lambda(x,y)$. I candidati sono $\pm${R}(${a},${b})/\sqrt{${c}}$. I valori sono rispettivamente $+${R}\sqrt{${c}}$ e $-${R}\sqrt{${c}}$.`,
        t`Cauchy–Schwarz dà $|${a}x+${b}y|\le\sqrt{${c}}\sqrt{x^2+y^2}\le${R}\sqrt{${c}}$. I due punti hanno norma $${R}$ e raggiungono i due limiti.`);
    }),
  family('potenziali-green-stokes', 'lavoro-potenziale-verifica-segmento', 'Lavoro tra due punti in campo conservativo', 'Intermedio',
    'Per un campo gradiente, il lavoro dipende dagli estremi come differenza di potenziale.',
    (i) => {
      const [a,b]=pair(i), W=2*a*b+b*b;
      return task(t`Determina il lavoro di $F=(2y,2x+2y)$ da $(0,0)$ a $(${a},${b})$ lungo una qualunque curva regolare a tratti.`,
        'Integra la prima componente in x e usa la seconda per trovare il termine dipendente solo da y.',
        t`Da $\Phi_x=2y$ risulta $\Phi=2xy+g(y)$. Da $\Phi_y=2x+2y$ ricavo $g(y)=y^2+C$. Il lavoro è $\Phi(${a},${b})-\Phi(0,0)=2\cdot${a}\cdot${b}+${b}^2=${W}$.`,
        t`Sul segmento $\gamma(t)=(${a}t,${b}t)$ si ha $F(\gamma)\cdot\gamma'=2(${2*a*b}+${b*b})t$. Da $0$ a $1$ l’integrale è $${W}$.`,
        {...numeric(W, 'Ricontrolla i passaggi e le quantità del testo.', 'Lavoro')});
    }),
  family('potenziali-green-stokes', 'rettangolo-flusso-divergenza', 'Flusso attraverso quattro lati', 'Intermedio',
    'Il flusso uscente di un campo attraverso il bordo piano è l’integrale della sua divergenza sulla regione.',
    (i) => {
      const [a,b]=pair(i), R=a+b, flux=(a+b)*a*b;
      return task(t`Calcola il flusso uscente di $F=(${a}x,${b}y)$ da $[0,${a}]\times[0,${b}]$.`,
        'Confronta la somma dei contributi dei lati con l’area moltiplicata per la divergenza.',
        t`La divergenza costante è $${a}+${b}=${R}$. L’area del rettangolo è $${a*b}$, quindi il flusso è $${flux}$.`,
        t`I lati sugli assi non contribuiscono perché la componente normale è nulla. Il lato destro contribuisce $${a*a}\cdot${b}$ e quello alto $${b*b}\cdot${a}$. La somma vale $${flux}$.`,
        {...numeric(flux, 'Ricontrolla i passaggi e le quantità del testo.', 'Flusso uscente')});
    }),
  family('sistemi-laplace', 'laplace-forzamento-esponenziale', 'Trasformata della risposta forzata', 'Avanzato',
    'La derivata ha trasformata sU(s)−u(0). I fratti semplici riconducono a trasformate elementari.',
    (i) => {
      const [k,c]=pair(i), e=k+c;
      return task(t`Usa Laplace per risolvere $u'+${k}u=${c}e^{-${e}t}$ con $u(0)=0$.`,
        'La trasformata del secondo membro ha un polo distinto da quello della risposta omogenea.',
        t`$(s+${k})U=${c}/(s+${e})$. Scompongo $U=\frac{${c}}{(s+${k})(s+${e})}=\frac1{s+${k}}-\frac1{s+${e}}$. Quindi $u=e^{-${k}t}-e^{-${e}t}$.`,
        t`In $t=0$ i termini si cancellano. La derivata più $${k}$ volte la funzione annulla il primo esponenziale e lascia $(${e}-${k})e^{-${e}t}=${c}e^{-${e}t}$.`);
    }),
  family('sistemi-laplace', 'sistema-simmetrico-modi-stabili', 'Separare la media dalla differenza', 'Avanzato',
    'In un sistema simmetrico di due stati somma e differenza possono produrre due equazioni scalari disaccoppiate.',
    (i) => {
      const [a,b]=pair(i), d=a+b;
      return task(t`Risolvi $x'=-${d}x+${b}y$, $y'=${b}x-${d}y$, con $(x(0),y(0))=(2,0)$. Quale modo decade più rapidamente?`,
        'Somma e sottrai le equazioni prima di cercare gli esponenziali.',
        t`Per $s=x+y$ si ha $s'=-${a}s$. Per $r=x-y$ si ha $r'=-${a+2*b}r$. Entrambi partono da $2$, dunque $x=e^{-${a}t}+e^{-${a+2*b}t}$ e $y=e^{-${a}t}-e^{-${a+2*b}t}$. Il modo differenza decade più rapidamente.`,
        t`I vettori $(1,1)$ e $(1,-1)$ moltiplicati per la matrice originale danno rispettivamente $-${a}(1,1)$ e $-${a+2*b}(1,-1)$. La loro somma iniziale è $(2,0)$.`);
    }),
];
