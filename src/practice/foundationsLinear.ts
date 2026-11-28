import type { Family } from './types';
import { family, task, pair, fraction, numeric, polynomial, signed, t } from './foundationsCommon';

export const foundationsLinear: Family[] = [
  family('matrici-gauss', 'gauss-eliminazione-due-righe', 'Eliminare con il primo pivot', 'Base',
    'Aggiungere a una riga un multiplo di un’altra conserva l’insieme delle soluzioni. Un pivot non nullo consente la risalita.',
    (i) => {
      const [a,b]=pair(i), x=b, y=-a, B1=x+2*y, B2=a*x+(2*a+1)*y;
      return task(t`Usa Gauss sul sistema $x+2y=${B1}$, $${a}x+${2*a+1}y=${B2}$.`,
        'Sottrai dalla seconda equazione un multiplo della prima per eliminare x.',
        t`Con $R_2\gets R_2-${a}R_1$ il coefficiente di $y$ è $(${2*a+1})-2\cdot${a}=1$. Il termine noto è ${' '} $${B2}-${a}(${B1})=${y}$. Sostituendo nella prima, $x=${B1}-2(${y})=${x}$.`,
        t`Con $(${x},${y})$, i due membri sinistri valgono rispettivamente $${x}+2(${y})=${B1}$ e $${a}\cdot${x}+${2*a+1}(${y})=${B2}$. I due pivot sono unitari e rendono unica la coppia.`,
        numeric(x,'Dopo avere trovato y, sostituiscilo nella prima equazione.','Ascissa della soluzione'));
    }),
  family('matrici-gauss', 'gauss-riga-dipendente-compatibilita', 'Compatibilità di una riga dipendente', 'Intermedio',
    'Una riga nulla nella matrice dei coefficienti richiede zero anche nel termine noto. Una sola equazione effettiva in due incognite lascia un parametro libero.',
    (i) => {
      const [a,b]=pair(i), c=a+b;
      return task(t`Al variare di $k$, classifica le soluzioni di $x+${a}y=${b}$, $${c}x+${c*a}y=k$. Parametrizza quelle esistenti.`,
        'La seconda riga dei coefficienti è multipla della prima. Riduci anche il termine noto.',
        t`$R_2-${c}R_1$ dà $0=k-${c*b}$. Per $k\ne${c*b}$ il sistema è incompatibile. Per $k=${c*b}$ la prima riga dà la famiglia $(x,y)=(${b}-${a}t,t)$ per $t\in\mathbb R$.`,
        t`Per ogni $t$, il membro sinistro della prima vale $${b}$, mentre il secondo è sempre $${c}b=${c*b}$ perché è multiplo del primo. Questo prova sia la sufficienza sia l’impossibilità negli altri casi.`);
    }),
  family('spazi-map-proiezioni', 'ortoproiezione-residuo-da-generatore', 'Proiezione su una direzione obliqua', 'Intermedio',
    'Il coefficiente di proiezione su un generatore non unitario è il prodotto scalare diviso per il quadrato della norma del generatore.',
    (i) => {
      const [a,b]=pair(i), d=1+a*a+b*b;
      return task(t`Proietta $w=(1,0,0)$ sulla retta per l’origine generata da $v=(1,${a},${b})$. Calcola anche il residuo.`,
        'Per annullare il prodotto scalare del residuo con v, poni prima il candidato uguale a t volte v.',
        t`Imponendo $(w-tv)\cdot v=0$ ottengo $1-${d}t=0$. La proiezione è $(1,${a},${b})/${d}$ e il residuo è $(${d-1},${-a},${-b})/${d}$.`,
        t`Il loro prodotto scalare ha numeratore $${d-1}-${a*a}-${b*b}=0$. Le norme al quadrato sono $1/${d}$ e $${d-1}/${d}$, che sommate danno $\|w\|^2=1$.`,
        numeric('1/' + d,'Dividi il prodotto w·v per v·v.','Coefficiente del generatore'));
    }),
  family('spazi-map-proiezioni', 'nucleo-immagine-base-pivot', 'Base del nucleo e dimensione dell’immagine', 'Intermedio',
    'Il rango è il numero di pivot. Rango più dimensione del nucleo restituisce il numero di colonne.',
    (i) => {
      const [a,b]=pair(i);
      return task(t`Per $A=\begin{pmatrix}1&0&${a}\\0&1&-${b}\end{pmatrix}$, determina nucleo e immagine con una base di ciascuno.`,
        'Le prime due colonne mostrano già il rango. Risolvi le due condizioni del sistema omogeneo.',
        t`Le prime due colonne sono indipendenti e generano $\mathbb R^2$, immagine intera. Dal sistema $x+${a}z=0$, $y-${b}z=0$ ottengo $(x,y,z)=z(${-a},${b},1)$. Quel vettore è una base del nucleo.`,
        t`La terza colonna è $${a}$ volte la prima meno $${b}$ volte la seconda, dunque la dipendenza produce esattamente la combinazione $(${-a},${b},1)$. Le dimensioni $1+2=3$ confermano che non manca alcuna direzione.`);
    }),
  family('autovalori-svd', 'matrice-simmetrica-potenza-modi', 'Potenza di matrice attraverso due modi', 'Intermedio',
    'Una potenza di A agisce su ogni autovettore elevando l’autovalore alla stessa potenza. È utile decomporre prima il dato iniziale.',
    (i) => {
      const [a,b]=pair(i), d=a+b, plus=d+b;
      return task(t`Per $A=\begin{pmatrix}${d}&${b}\\${b}&${d}\end{pmatrix}$, calcola $A^3(2,0)^T$ usando gli autovettori.`,
        'Controlla le direzioni somma e differenza, poi scomponi il vettore iniziale.',
        t`$(1,1)^T$ ha autovalore $${plus}$ e $(1,-1)^T$ ha autovalore $${a}$. La loro somma è $(2,0)^T$. Dopo tre applicazioni, $${plus}^3(1,1)^T+${a}^3(1,-1)^T=(${plus**3+a**3},${plus**3-a**3})^T$.`,
        t`Per prodotto diretto $A^2(2,0)^T=(${2*(d*d+b*b)},${4*d*b})^T$. Moltiplicando ancora per A si ottengono $${2*d*(d*d+3*b*b)}$ e $${2*b*(3*d*d+b*b)}$, uguali alle componenti ottenute.`);
    }),
  family('autovalori-svd', 'svd-rettangolare-colonne-ortogonali', 'Valori singolari di un sensore rettangolare', 'Avanzato',
    'I valori singolari sono le radici degli autovalori di AᵀA. Se le colonne sono ortogonali, i loro quadrati di norma sono sulla diagonale.',
    (i) => {
      const [a,b]=pair(i), c=a*a+b*b;
      return task(t`Trova i valori singolari e una SVD sottile di $A=\begin{pmatrix}${a}&-${b}\\${b}&${a}\\1&0\end{pmatrix}$.`,
        'Usa le norme delle colonne e normalizzale. L’ultima riga rende i valori singolari distinti.',
        t`Le colonne hanno prodotto scalare $-${a*b}+${a*b}=0$. $A^TA=\operatorname{diag}(${c+1},${c})$, dunque $\sigma_1=\sqrt{${c+1}}$, $\sigma_2=\sqrt{${c}}$. Si prende $V=I_2$ e $U$ con le colonne originali divise rispettivamente per $\sigma_1$ e $\sigma_2$.`,
        t`Le colonne di U sono ortonormali per costruzione e $U\Sigma$ restituisce esattamente le colonne date. Il prodotto dei quadrati singolari vale $${c*(c+1)}=\det(A^TA)$.`);
    }),
  family('autospazi-molteplicita', 'blocco-ripetuto-non-diagonalizzabile', 'Autovalore ripetuto e difetto di direzioni', 'Intermedio',
    'La molteplicità algebrica conta la radice nel caratteristico. Quella geometrica è la dimensione dello spazio proprio.',
    (i) => {
      const [a,b]=pair(i);
      return task(t`Calcola entrambe le molteplicità dell’autovalore di $A=\begin{pmatrix}${a}&${b}\\0&${a}\end{pmatrix}$ e decidi se A è diagonalizzabile.`,
        'Come primo passo sottrai l’autovalore dalla diagonale e risolvi il sistema omogeneo risultante.',
        t`$p_A(\lambda)=(\lambda-${a})^2$. Il sistema $(A-${a}I)v=0$ impone $${b}v_2=0$, perciò ha come base $(1,0)^T$. Le molteplicità sono $2$ e $1$. Non esiste una base di autovettori.`,
        t`Se fosse simile a una diagonale con entrambi gli elementi $${a}$, sarebbe simile a $${a}I$. Ma $P(${a}I)P^{-1}=${a}I$ per qualunque P, mentre l’elemento in alto a destra di A è $${b}\ne0$.`);
    }),
  family('autospazi-molteplicita', 'triangolare-ripetuto-base-completa', 'Un autovalore ripetuto con due direzioni', 'Avanzato',
    'Per diagonalizzare una matrice occorre trovare, nell’insieme degli spazi propri, tanti vettori indipendenti quante sono le dimensioni.',
    (i) => {
      const [a,b]=pair(i), c=a+b;
      return task(t`Trova una base di autovettori di $A=\begin{pmatrix}${a}&0&${b}\\0&${a}&${2*b}\\0&0&${c}\end{pmatrix}$ e indica le molteplicità geometriche.`,
        'Per l’autovalore minore decidi quale coordinata si annulla. Per quello maggiore poni uguale a 1 l’ultima coordinata.',
        t`Il caratteristico è $(\lambda-${a})^2(\lambda-${c})$. Per $${a}$ l’ultima coordinata è zero, quindi valgono $e_1,e_2$. Per $${c}$ le equazioni sono $x=z$, $y=2z$; prendo $(1,2,1)^T$. Le molteplicità geometriche sono $2$ e $1$.`,
        t`La matrice di queste colonne è triangolare con diagonale unitaria, quindi ha determinante 1. Applicando A all’ultima colonna si ottiene $(${c},${2*c},${c})^T$ e le prime due sono immediatamente scalate di $${a}$.`);
    }),
  family('determinanti-inverse', 'determinante-con-riga-sottratta', 'Determinante per triangolarizzazione', 'Base',
    'Sommare a una riga un multiplo di un’altra lascia invariato il determinante. Una volta triangolare, basta il prodotto della diagonale.',
    (i) => {
      const [a,b]=pair(i), m=b-a;
      return task(t`Calcola $\det A$ per $A=\begin{pmatrix}1&1&2\\${a}&${a+b}&${2*a}\\0&1&${m}\end{pmatrix}$.`,
        'Usa la prima riga come pivot e poi osserva il blocco in basso a destra.',
        t`$R_2\gets R_2-${a}R_1$ dà $R_2=(0,${b},0)$. Sviluppando lungo la prima colonna rimane il determinante del blocco $\begin{pmatrix}${b}&0\\1&${m}\end{pmatrix}$, quindi $\det A=${b}(${m})=${b*m}$.`,
        t`Sviluppando direttamente lungo la terza riga risultano $-[(1)(${2*a})-2(${a})]${signed(m)}[${a+b}-${a}]=${b*m}$.`,
        numeric(b*m,'Controlla il segno del minore della voce in terza riga e seconda colonna.','Determinante'));
    }),
  family('determinanti-inverse', 'inversa-due-per-due-verifica', 'Inversione e controllo per prodotto', 'Base',
    'La formula dell’aggiunta in dimensione due richiede determinante non nullo. Il prodotto con la candidata deve essere l’identità.',
    (i) => {
      const [a,b]=pair(i), d=a*b-1;
      return task(t`Calcola l’inversa di $A=\begin{pmatrix}${a}&1\\1&${b}\end{pmatrix}$ e applicala a $(1,0)^T$.`,
        'Scambia gli elementi diagonali, cambia segno a quelli fuori diagonale e dividi per il determinante.',
        t`$\det A=${a}\cdot${b}-1=${d}$. Pertanto $A^{-1}=\frac1{${d}}\begin{pmatrix}${b}&-1\\-1&${a}\end{pmatrix}$. La prima colonna è $(${b},-1)^T/${d}$.`,
        t`Moltiplicando A per l’aggiunta, la diagonale è $${a*b}-1=${d}$ e gli elementi fuori diagonale si cancellano. Per il vettore trovato si ottiene proprio $(1,0)^T$.`);
    }),
  family('mappe-cambi-base', 'coordinate-base-obliqua', 'Coordinate in una base obliqua', 'Base',
    'Le colonne della matrice di base sono i vettori della base scritti in coordinate standard. Le nuove coordinate si ricavano risolvendo il sistema.',
    (i) => {
      const [a,b]=pair(i), u=a+b, v=b*b;
      return task(t`Nella base $B=((1,0),(${a},${b}))$, trova le coordinate del vettore in coordinate standard $w=(${u},${v})$.`,
        'La seconda coordinata standard determina subito il coefficiente del secondo vettore di base.',
        t`Scrivo $\alpha+${a}\beta=${u}$, $${b}\beta=${v}$. Quindi $\beta=${b}$ e $\alpha=${u}-${a*b}=${u-a*b}$. In B il vettore è $(${u-a*b},${b})$.`,
        t`Ricostruendo ${' '} $(${u-a*b})(1,0)+${b}(${a},${b})=(${u},${v})$. Il determinante della base vale $${b}$, quindi la ricostruzione è unica.`);
    }),
  family('mappe-cambi-base', 'coniugazione-shear-base', 'La stessa mappa in due basi', 'Avanzato',
    'Le colonne della matrice in una base sono le immagini dei vettori di base espresse in quella stessa base. Vale AP=PB se P porta alle coordinate standard.',
    (i) => {
      const [a,b]=pair(i);
      return task(t`La mappa $T(x,y)=(${a}x,(${a}+1)y)$ è data in coordinate standard. Trova la matrice nella base $((1,0),(${b},1))$.`,
        'Esprimi le due immagini in funzione dei vettori di base. La seconda immagine non è un multiplo del secondo vettore.',
        t`$T(1,0)=${a}(1,0)$. Inoltre $T(${b},1)=(${a*b},${a+1})=-${b}(1,0)+${a+1}(${b},1)$. La nuova matrice è $B=\begin{pmatrix}${a}&-${b}\\0&${a+1}\end{pmatrix}$.`,
        t`Con $P=\begin{pmatrix}1&${b}\\0&1\end{pmatrix}$, il prodotto $PB$ ha colonna destra $(${a*b},${a+1})^T$, proprio come $AP$. Le colonne sinistre valgono entrambe $(${a},0)^T$.`);
    }),
  family('forme-quadratiche', 'quadratica-completamento-indefinita', 'Segno della forma tramite un quadrato', 'Intermedio',
    'Il completamento del quadrato permette di trovare vettori test per il segno. Una forma indefinita assume valori di entrambi i segni.',
    (i) => {
      const [a,b]=pair(i), p=polynomial([[1,'x^2'],[-2*a,'xy'],[a*a-b*b,'y^2']]);
      return task(t`Classifica il segno di $Q(x,y)=${p}$ e individua tutte le direzioni non nulle su cui si annulla.`,
        'Completa il quadrato in x, poi usa la differenza di quadrati.',
        t`$Q=(x-${a}y)^2-${b*b}y^2$. Vale $1$ su $(1,0)$ e $-${b*b}$ su $(${a},1)$, quindi è indefinita. Si annulla su $x=(${a}+${b})y$ e $x=(${a}-${b})y$, escludendo l’origine se si chiedono direzioni non nulle.`,
        t`La matrice associata è $\begin{pmatrix}1&-${a}\\-${a}&${a*a-b*b}\end{pmatrix}$ e ha determinante $-${b*b}<0$, quindi i due autovalori sono di segno opposto. Sostituendo i due rapporti in Q si ottengono i due zeri.`);
    }),
  family('forme-quadratiche', 'quadratica-assi-ellisse-ruotata', 'Assi principali di un’ellisse ruotata', 'Avanzato',
    'La base ortonormale di autovettori elimina il termine misto. Ogni semiasse è la radice del rapporto fra livello e autovalore corrispondente.',
    (i) => {
      const [a,b]=pair(i), d=a+b, L=2*a*b;
      return task(t`Determina direzioni e semiassi dell’ellisse $${d}x^2+${2*b}xy+${d}y^2=${L}$.`,
        'Prova le direzioni in cui le coordinate sono uguali oppure opposte. Normalizzale prima del cambio di coordinate.',
        t`Per $(1,1)/\sqrt2$ l’autovalore è $${d+b}$. Per $(1,-1)/\sqrt2$ è $${a}$. In queste coordinate l’equazione è $${d+b}u^2+${a}v^2=${L}$ e i semiassi sono $\sqrt{${fraction(L,d+b)}}$ e $\sqrt{${fraction(L,a)}}$.`,
        t`Sulla retta $y=x$ si ottiene $2\cdot${d+b}x^2=${L}$ e la distanza dall’origine è $\sqrt{2x^2}=\sqrt{${fraction(L,d+b)}}$. Su $y=-x$ il coefficiente è $2\cdot${a}$ e dà il secondo semiasse.`);
    }),
  family('ortogonalita-gram-schmidt', 'gram-schmidt-obliquo-qr', 'Gram–Schmidt e matrice R', 'Intermedio',
    'Gram–Schmidt conserva il sottospazio generato. In QR l’elemento R_ij è il prodotto scalare del vettore q_i con la colonna j di A.',
    (i) => {
      const [a,b]=pair(i), n=1+a*a;
      return task(t`Calcola QR con diagonale di R positiva per $A=\begin{pmatrix}1&0\\${a}&${b}\end{pmatrix}$.`,
        'Normalizza la prima colonna e sottrai la proiezione della seconda su questa direzione.',
        t`$q_1=(1,${a})^T/\sqrt{${n}}$ e $r_{12}=${a*b}/\sqrt{${n}}$. Il residuo della seconda colonna è $\frac{${b}}{${n}}(-${a},1)^T$, da cui $q_2=(-${a},1)^T/\sqrt{${n}}$, $r_{22}=${b}/\sqrt{${n}}$. Infine $r_{11}=\sqrt{${n}}$.`,
        t`Le direzioni hanno prodotto scalare zero e norma unitaria. La combinazione $q_1r_{12}+q_2r_{22}$ ha prima componente zero e seconda $(${a*a*b}+${b})/${n}=${b}$.`);
    }),
  family('ortogonalita-gram-schmidt', 'complemento-ortogonale-due-direzioni', 'Complemento di un piano per l’origine', 'Intermedio',
    'Il complemento ortogonale di un piano generato da due vettori indipendenti nello spazio ha dimensione uno e una base normale a entrambi.',
    (i) => {
      const [a,b]=pair(i);
      return task(t`Trova una base di $W^\perp$ per $W=\operatorname{span}\{(1,0,${a}),(0,1,${b})\}$. Scrivi un’equazione del piano $W$.`,
        'Risolvi contemporaneamente i due prodotti scalari uguali a zero.',
        t`Se $n=(p,q,r)$ è ortogonale occorre $p+${a}r=0$ e $q+${b}r=0$. Con $r=1$ una base è $(${-a},${-b},1)$ e l’equazione di W è $z=${a}x+${b}y$.`,
        t`Il prodotto vettoriale dei due generatori dà proprio $(${-a},${-b},1)$. Inoltre ogni soluzione dell’equazione è $(x,y,${a}x+${b}y)=x(1,0,${a})+y(0,1,${b})$.`);
    }),
  family('minimi-quadrati-residui', 'regressione-simmetrica-residuo', 'Retta ai minimi quadrati con residuo visibile', 'Intermedio',
    'Il residuo della regressione affine è ortogonale sia alla colonna costante sia alla colonna delle ascisse.',
    (i) => {
      const [a,b]=pair(i), middle=a+b+3, right=a+2*b, intercept=a+b+1;
      return task(t`Adatta una retta $y=mx+q$ ai dati $(-1,${a}), (0,${middle}), (1,${right})$. Calcola il residuo nell’ordine dei punti.`,
        'Le ascisse sommano a zero. Le due equazioni normali sono indipendenti. La pendenza è determinata dai valori agli estremi e l’intercetta dalla media di tutte le ordinate.',
        t`Poiché $\sum x_i=0$ e $\sum x_i^2=2$, le equazioni normali danno $m=(${right}-${a})/2=${b}$ e $q=(${a}+${middle}+${right})/3=${intercept}$. Le previsioni sono $(${a+1},${intercept},${right+1})$ e il residuo misurato meno previsto è $(-1,2,-1)$.`,
        t`I prodotti del residuo con $(1,1,1)$ e $(-1,0,1)$ valgono entrambi zero. Se si cambia la previsione di un vettore $h$ generato da queste colonne, la somma dei quadrati diventa $6+\|h\|^2$ per Pitagora.`,
        { ...numeric(b,'Usa la differenza di ordinata fra gli estremi e la differenza di ascissa 2.','Pendenza della retta'), plot:{title:'Retta e residui nelle tre ascisse',xLabel:'x',yLabel:'y',series:[{label:'Retta stimata',points:[[-1.2,intercept-1.2*b],[1.2,intercept+1.2*b]]},{label:'Residuo in −1',points:[[-1,a+1],[-1,a]]},{label:'Residuo in 0',points:[[0,intercept],[0,middle]]},{label:'Residuo in 1',points:[[1,right+1],[1,right]]}]}});
    }),
  family('minimi-quadrati-residui', 'minimi-quadrati-vettore-norma-minima', 'Minimo residuo e scelta di norma minima', 'Avanzato',
    'Con colonne dipendenti, il minimo residuo determina il vettore previsto ma può lasciare liberi i coefficienti. Il vincolo di norma minima elimina la libertà.',
    (i) => {
      const [a,b]=pair(i), c=a+b;
      return task(t`Per $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ e $y=(${a},${c})^T$, trova il minimizzatore di $\|Ax-y\|$ che ha norma minima.`,
        'Ragiona prima sulla somma dei due coefficienti, poi minimizza la norma a somma fissata.',
        t`Posto $s=x_1+x_2$, il quadrato del residuo è $(s-${a})^2+(s-${c})^2$. Si minimizza in $s=${fraction(a+c,2)}$. Tra le coppie con tale somma, $\|x\|^2=s^2/2+(x_1-x_2)^2/2$ è minimo per coefficienti uguali a $${fraction(a+c,4)}$.`,
        t`Il residuo verificato ha componenti opposte $(-${fraction(b,2)},${fraction(b,2)})$ ed è ortogonale a entrambe le colonne. Il vettore dei coefficienti è ortogonale a $(1,-1)$, che genera il nucleo, quindi aggiungere una componente del nucleo aumenta la norma.`,
        numeric((a+c)/4,'Calcola il punto medio delle misure e poi dividilo a metà.','Primo coefficiente'));
    }),
];
