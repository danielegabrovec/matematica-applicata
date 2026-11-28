import type { Family } from './types';
import { family, fraction, numeric, pair, scan, t, task } from './foundationsCommon';

export const foundationsGeometry: Family[] = [
  family('figure-costruzioni','circonferenze-conteggio-intersezioni','Prevedere il numero di costruzioni','Intermedio',
    'Per due circonferenze i punti comuni dipendono da distanza dei centri, somma dei raggi e differenza dei raggi.',i=>{
      const [a,b]=pair(i), r=a+i, d=r+b+(i%5)-2;
      const count=d>r+b?0:d===r+b?1:2, offset=d*d+r*r-b*b;
      return task(t`Due circonferenze hanno raggi $${r}$ e $${b}$ e centri distanti $${d}$. Quanti punti comuni hanno? Giustifica.`,
        'Confronta la distanza con la somma e con la differenza assoluta dei raggi.',
        t`La somma vale $${r+b}$ e la differenza assoluta $${Math.abs(r-b)}$. La distanza $${d}$ supera la differenza. ${count===0?'Supera anche la somma, perciò le circonferenze sono separate.':count===1?'Coincide con la somma, quindi c’è una tangenza esterna.':'È minore della somma, quindi esistono due punti comuni.'}`,
        t`Con centri $(0,0)$ e $(${d},0)$, sottrarre le equazioni dà l’ascissa $${fraction(offset,2*d)}$. La quantità $y^2$ ha lo stesso segno di $${(2*d*r)**2-offset**2}$, che conferma il numero di intersezioni.`,
        numeric(count,'Confronta entrambe le soglie geometriche.','Numero di punti comuni.'));
  }),
  family('figure-costruzioni','cilindro-omotetia-area-volume','Prevedere l’effetto di una scala tridimensionale','Base',
    'In una similitudine tutti i raggi e tutte le altezze vengono moltiplicati per lo stesso fattore. Le superfici vanno al quadrato, i volumi al cubo.',i=>{
      const [r,b]=pair(i), h=b+i+1, k=2+i%3, base=r*r, vol=base*h;
      return task(t`Un cilindro ha raggio $${r}$ cm e altezza $${h}$ cm. Per una copia con scala lineare $${k}:1$, calcola area di base e volume della copia.`,
        'Distingui il fattore che agisce sui raggi da quello che agisce sulle aree.',
        t`La base originaria misura $${base}\pi$ cm² e il volume $${vol}\pi$ cm³. La copia ha area $${base*k*k}\pi$ cm² e volume $${vol*k**3}\pi$ cm³.`,
        t`I lati effettivi diventano $${k*r}$ cm e $${k*h}$ cm. Calcolare direttamente $\pi(${k*r})^2$ e $\pi(${k*r})^2\cdot${k*h}$ dà gli stessi valori.`);
  }),
  family('prove-triangoli-simili','euclide-proiezioni-ricostruzione','Ricostruire un triangolo dalle proiezioni','Intermedio',
    'Nel triangolo rettangolo, l’altezza sull’ipotenusa genera due triangoli simili. Il suo quadrato è il prodotto dei due tratti.',i=>{
      const [a,b]=pair(i), m=a+i,n=b+1, sum=m+n, h2=m*n;
      return task(t`L’altezza da $A$ in un triangolo rettangolo divide l’ipotenusa in tratti $BH=${m}$ e $HC=${n}$. Ricava $AH$, $AB$ e $AC$.`,
        'Usa la similitudine dei triangoli piccoli per AH e quella con il triangolo intero per ciascun cateto.',
        t`L’ipotenusa vale $${sum}$. Le relazioni metriche danno $AH^2=${m}\cdot${n}=${h2}$, $AB^2=${m}\cdot${sum}=${m*sum}$ e $AC^2=${n}\cdot${sum}=${n*sum}$. Le lunghezze sono le radici positive.`,
        t`La somma dei due quadrati dei cateti è $${m*sum}+${n*sum}=${sum*sum}$. Inoltre il prodotto dei cateti è $${sum}\sqrt{${h2}}$, uguale a ipotenusa per altezza. Le due formule dell’area concordano.`);
  }),
  family('prove-triangoli-simili','simili-rapporto-aree-affine','Passare da un rapporto lineare a un’area','Intermedio',
    'Una parallela a un lato crea due triangoli simili tramite gli angoli corrispondenti. Base e altezza si riducono entrambi.',i=>{
      const [a,b]=pair(i), p=a+i, d=p+b, base=2*d, h=d;
      return task(t`In un triangolo di base $BC=${base}$ e altezza $${h}$, i punti $P$ e $Q$ stanno su $AB,AC$ con $PQ\parallel BC$ e $AP/AB=${p}/${d}$. Trova l’area di $APQ$.`,
        'Usa il parallelismo per giustificare la similitudine, poi applica il quadrato del rapporto.',
        t`Poiché gli angoli corrispondenti coincidono, il rapporto lineare è $${p}/${d}$. L’area originaria è $${base}\cdot${h}/2=${d*d}$. Moltiplicando per $(${p}/${d})^2$ otteniamo $${p*p}$.`,
        t`La base piccola è $${2*p}$ e la sua altezza è $${p}$. Il prodotto diviso per due dà ancora $${p*p}$.`,
        { ...numeric(p*p,'Applica il fattore lineare sia alla base sia all’altezza.'), plot: { equalScale:true, title:'Sezione parallela alla base', xLabel:'x',yLabel:'y',series:[{label:'Triangolo intero',points:[[0,0],[d,h],[2*d,0],[0,0]]},{label:'Lato PQ',points:[[d-p,h-p],[d+p,h-p]]}]} });
  }),
  family('rette-luoghi-piano','corda-circonferenza-traslata','Ricavare una corda a quota fissata','Base',
    'Intersecare una circonferenza con una retta orizzontale equivale a fissare un cateto e ricavare l’altro.',i=>{
      const [h,k]=pair(i), radius=h+k+i+1, y=k+h, square=radius*radius-h*h;
      return task(t`Interseca $(x-${h})^2+(y-${k})^2=${radius*radius}$ con la retta $y=${y}$. Trova anche la lunghezza della corda.`,
        'Sostituisci la quota nella circonferenza, poi conserva entrambi i segni della radice.',
        t`La distanza verticale dal centro è $${h}$. Resta $(x-${h})^2=${square}$, quindi i punti sono $(${h}\pm\sqrt{${square}},${y})$. La corda misura $2\sqrt{${square}}$.`,
        t`Il punto medio è $(${h},${y})$ e il quadrato della distanza di ciascun estremo dal centro è $${square}+${h*h}=${radius*radius}$.`,
        {plot:{equalScale:true,title:'Circonferenza e corda orizzontale',xLabel:'x',yLabel:'y',series:[{label:'Circonferenza',points: Array.from({length:73},(_,j)=>[h+radius*Math.cos(j*Math.PI/36), k+radius*Math.sin(j*Math.PI/36)])},{label:'Corda',points:[[h-Math.sqrt(square),y],[h+Math.sqrt(square),y]]},{label:'Distanza dal centro',points:[[h,k],[h,y]]}]}});
  }),
  family('rette-luoghi-piano','parabola-traslata-fuoco-direttrice','Verificare la definizione di una parabola','Intermedio',
    'Una parabola è il luogo equidistante da un fuoco e una direttrice. Traslare il vertice sposta entrambi senza cambiare quelle distanze.',i=>{
      const [h,k]=pair(i), p=i+1, x=h+2*p;
      return task(t`Per la parabola $(x-${h})^2=${4*p}(y-${k})$, trova fuoco e direttrice e controlla il punto con ascissa $${x}$.`,
        'Leggi la distanza tra vertice e fuoco dividendo per quattro il coefficiente di y meno k.',
        t`Il parametro è $${p}>0$. Il fuoco è $(${h},${k+p})$ e la direttrice $y=${k-p}$. In $x=${x}$, l’equazione dà $y-${k}=${(2*p)**2}/${4*p}=${p}$.`,
        t`Il punto ottenuto ha la stessa ordinata del fuoco e ne dista $${2*p}$. La sua distanza verticale dalla direttrice è $(${k+p})-(${k-p})=${2*p}$.`,
        {plot:{equalScale:true,title:'Parabola e distanze dal fuoco e dalla direttrice',xLabel:'x',yLabel:'y',series:[{label:'Parabola',points:scan(h-3*p,h+3*p,x=>k+(x-h)**2/(4*p))},{label:'Direttrice',points:[[h-3*p,k-p],[h+3*p,k-p]]},{label:'Distanze uguali',points:[[h,k+p],[x,k+p],[x,k-p]]}]}});
  }),
  family('vettori-rette-piani','intersezione-retta-piano-in-variabile','Ridurre un incrocio spaziale a un parametro','Intermedio',
    'Sostituire una retta parametrica nell’equazione di un piano dà un’equazione in una sola variabile.',i=>{
      const [a,b]=pair(i), k=i+2, d=a+b+2*k;
      return task(t`Interseca $r(t)=(${a}+t,${b}+2t,-t)$ con $x+y+z=${d}$. Stabilisci se il punto è unico.`,
        'Somma le tre coordinate della retta mantenendo t come incognita.',
        t`Sostituendo, $${a+b}+2t=${d}$. Quindi $t=${k}$ e il punto è $(${a+k},${b+2*k},${-k})$.`,
        t`Le componenti del punto sommano a $${d}$. Il prodotto fra normale $(1,1,1)$ e direzione $(1,2,-1)$ è due, quindi la retta non è parallela al piano e il punto è unico.`);
  }),
  family('vettori-rette-piani','proiezione-reale-sul-piano','Proiettare lungo la normale','Avanzato',
    'La proiezione ortogonale di un punto sul piano sottrae un multiplo della normale. La distanza è lo scarto dall’equazione diviso per la norma della normale.',i=>{
      const [a,b]=pair(i), x=a+i, d=a+2*b-1, residual=i+3;
      const coordinates=[fraction(9*x-residual,9),fraction(9*b-2*residual,9),fraction(9-2*residual,9)];
      return task(t`Trova la distanza di $P=(${x},${b},1)$ dal piano $x+2y+2z=${d}$ e il punto proiettato.`,
        'Calcola lo scarto dalla costante del piano e dividi per il quadrato della norma per trovare il multiplo della normale.',
        t`Lo scarto è $${residual}$ e $\|(1,2,2)\|=3$. La distanza è $${fraction(residual,3)}$. Sottraendo $${fraction(residual,9)}(1,2,2)$ otteniamo $(${coordinates.join(',')})$.`,
        t`La correzione è parallela alla normale. Il suo prodotto scalare con la normale vale $${residual}$, esattamente quanto serve per riportare il membro sinistro a $${d}$.`);
  }),
  family('trigonometria-triangoli','triangolo-due-lati-e-angolo','Misurare la distanza fra due direzioni','Intermedio',
    'Il teorema del coseno ricava il lato opposto all’angolo compreso fra i due lati noti.',i=>{
      const [a,m]=pair(i), b=m+10+i, q=a*a+b*b-a*b;
      return task(t`Due lati di un triangolo misurano $${a}$ e $${b}$ e formano $60^\circ$. Quanto misura il lato opposto?`,
        'Il coseno di sessanta gradi vale un mezzo. Applica la formula al quadrato del lato cercato.',
        t`$c^2=${a}^2+${b}^2-2\cdot${a}\cdot${b}\cdot(1/2)=${q}$. Quindi $c=\sqrt{${q}}$.`,
        t`I due estremi si possono collocare in $(${a},0)$ e $(${fraction(b,2)},${fraction(b,2)}\sqrt3)$. La distanza al quadrato è $(${a}-${fraction(b,2)})^2+3(${fraction(b,2)})^2=${q}$.`);
  }),
  family('trigonometria-triangoli','coordinate-polari-quadrante','Leggere i segni da un angolo polare','Base',
    'Per passare dal raggio e dall’angolo alle coordinate, moltiplica per coseno e seno e conserva i segni del quadrante.',i=>{
      const angle=[1,2,4,5,7,8,10,11][i%8], r=3+Math.floor(i/8);
      const xr=[1,5,7,11].includes(angle);
      const sx=[1,2,10,11].includes(angle)?1:-1, sy=angle<6?1:-1;
      const x=xr?t`${sx<0?'-':''}\frac{${r}\sqrt3}{2}`:fraction(r*sx,2);
      const y=xr?fraction(r*sy,2):t`${sy<0?'-':''}\frac{${r}\sqrt3}{2}`;
      return task(t`Converti in coordinate cartesiane il punto polare $(r,\theta)=(${r},${fraction(angle,6)}\pi)$.`,
        'Usa l’angolo acuto di riferimento per i valori assoluti, poi controlla il quadrante.',
        t`Con $x=r\cos\theta$ e $y=r\sin\theta$ otteniamo $(${x},${y})$. Il seno è ${sy>0?'positivo':'negativo'} e il coseno ${sx>0?'positivo':'negativo'} nel quadrante dato.`,
        t`Il quadrato della distanza è $${r}^2(3/4+1/4)=${r*r}$. I segni delle coordinate e il rapporto fra i loro moduli riconducono al quadrante e all’angolo di riferimento.`);
  }),
  family('trasformazioni-quadriche','turno-rotazione-intorno-perno','Ruotare in un riferimento traslato','Base',
    'Per ruotare attorno a un perno, prima misura lo spostamento dal perno e alla fine aggiungi di nuovo il perno.',i=>{
      const [a,b]=pair(i), u=i+1, v=a+b, sign=i%2===0?1:-1;
      return task(t`Ruota $P=(${a+u},${b+v})$ di $90^\circ$ in senso ${sign>0?'antiorario':'orario'} attorno a $C=(${a},${b})$.`,
        'Sottrai C, poi usa il quarto di giro che scambia le componenti e cambia uno dei segni.',
        t`Lo spostamento è $(${u},${v})$. Dopo la rotazione è $(${-sign*v},${sign*u})$, quindi il nuovo punto è $(${a-sign*v},${b+sign*u})$.`,
        t`Gli spostamenti iniziale e finale hanno la stessa norma e prodotto scalare zero. Il loro determinante vale $${sign*(u*u+v*v)}$, con segno coerente con il verso prescritto.`,
        {plot:{equalScale:true,title:'Quarto di giro attorno a un perno',xLabel:'x',yLabel:'y',series:[{label:'Raggi prima e dopo',points:[[a+u,b+v],[a,b],[a-sign*v,b+sign*u]]},{label:'Traiettoria',points:Array.from({length:25},(_,j)=>{const angle=sign*j*Math.PI/48; return [a+u*Math.cos(angle)-v*Math.sin(angle),b+u*Math.sin(angle)+v*Math.cos(angle)];})}]}});
  }),
  family('trasformazioni-quadriche','ellissoide-sezione-parametrica','Misurare una sezione fuori dal centro','Intermedio',
    'Una sezione orizzontale interna all’ellissoide scala entrambi i semiassi con la radice dello stesso fattore positivo.',i=>{
      const [a,b]=pair(i), h=i+1, c=h+b+1, n=c*c-h*h;
      return task(t`Per l’ellissoide $x^2/${a*a}+y^2/${b*b}+z^2/${c*c}=1$, trova i semiassi della sezione $z=${h}$.`,
        'Porta il termine della quota a destra e poi riscrivi la sezione con membro destro uguale a uno.',
        t`Fissando la quota, il membro destro residuo è $1-${h*h}/${c*c}=${n}/${c*c}$. I semiassi sono $${a}\sqrt{${n}}/${c}$ e $${b}\sqrt{${n}}/${c}$.`,
        t`Con gli altri assi nulli, ciascuno dei due estremi produce un addendo nel piano uguale a $${n}/${c*c}$. Aggiungendo $${h*h}/${c*c}$ si ritrova uno.`);
  }),
];
