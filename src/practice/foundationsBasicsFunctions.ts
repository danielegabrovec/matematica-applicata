import type { Family } from './types';
import { decimal, family, fraction, numeric, pair, polynomial, scan, t, task } from './foundationsCommon';

export const foundationsBasicsFunctions: Family[] = [
  family('funzioni-parabola','parabola-da-forma-canonica','Leggere un vertice e due radici','Base',
    'La forma canonica separa la traslazione dal quadrato. Il valore al vertice si legge quando il quadrato si annulla.',i=>{
      const [h,width]=pair(i), r=width+i+1, left=h-r,right=h+r;
      return task(t`Trova vertice e radici di $f(x)=(x-${h})^2-${r*r}$.`,
        'Il quadrato si annulla sull’asse di simmetria. Per le radici isola prima il quadrato.',
        t`Il vertice è $(${h},${-r*r})$. Da $(x-${h})^2=${r*r}$ otteniamo $x-${h}=\pm${r}$. Le radici sono $${left}$ e $${right}$.`,
        t`La loro media è $${h}$ e la distanza da quell’asse è $${r}$ per entrambe. Inserire una delle due distanze nel quadrato restituisce $${r*r}$ e annulla la funzione.`,
        {plot:{title:'Radici speculari rispetto al vertice',xLabel:'x',yLabel:'f(x)',series:[
          {label:'Parabola',points:scan(left-r/4,right+r/4,x=>(x-h)**2-r*r)},
          {label:'Asse orizzontale',points:[[left-r/4,0],[right+r/4,0]]},
        ]}});
  }),
  family('funzioni-parabola','inversa-affine-decrescente','Invertire una legge decrescente','Base',
    'Si inverte una funzione affine di pendenza non nulla risolvendo rispetto all’ingresso, poi si controllano le due composizioni.',i=>{
      const [a,b]=pair(i), c=i+3, y=c-a*b;
      return task(t`Scrivi l’inversa di $f(x)=${c}-${a}x$ e calcolala in $y=${y}$.`,
        'Chiama y l’uscita. Isola x invece di calcolare il reciproco di f.',
        t`Da $y=${c}-${a}x$ segue $${a}x=${c}-y$. L’inversa è $f^{-1}(y)=(${c}-y)/${a}$. Per l’uscita data il numeratore è $${a*b}$ e l’ingresso è $${b}$.`,
        t`Componendo prima $f^{-1}$ e poi $f$, otteniamo $${c}-(${c}-y)=y$. In particolare $f(${b})=${y}$.`,
        numeric(b,'L’inversa restituisce l’ingresso, non il reciproco dell’uscita.'));
  }),
  family('trigonometria-esponenziali','logaritmi-prodotto-dominio','Due logaritmi e una condizione comune','Intermedio',
    'La regola della somma di logaritmi vale quando ciascun argomento è positivo, prima della semplificazione.',i=>{
      const [a,gap]=pair(i), x=a+gap+i, p=x*x-a*a;
      return task(t`Risolvi $\ln(x-${a})+\ln(x+${a})=\ln ${p}$ nei reali.`,
        'Registra il dominio dei due addendi prima di trasformare la somma nel logaritmo di un prodotto.',
        t`I due argomenti sono positivi solo se $x>${a}$. Nel dominio, l’iniettività del logaritmo dà $x^2-${a*a}=${p}$, quindi $x=\pm${x}$. Rimane $x=${x}$.`,
        t`All’ingresso valido gli argomenti sono $${x-a}$ e $${x+a}$, con prodotto $${p}$. L’ingresso negativo avrebbe lo stesso prodotto, ma almeno un argomento negativo.`,
        numeric(x,'Il prodotto positivo da solo non garantisce che entrambi i logaritmi esistano.'));
  }),
  family('trigonometria-esponenziali','sinusoide-primo-minimo-ritardo','Leggere fase e periodo da un modello','Intermedio',
    'L’argomento di un coseno aumenta di un giro in un periodo. Un minimo si verifica quando l’argomento vale pi greco modulo un giro.',i=>{
      const [amplitude,cycle]=pair(i), T=2*cycle+2, shift=i+1, center=amplitude+3;
      const first=(shift+T/2)%T;
      const f=(x:number)=>center+amplitude*Math.cos(2*Math.PI*(x-shift)/T);
      return task(t`Il segnale è $s(t)=${center}+${amplitude}\cos\left(\frac{2\pi(t-${shift})}{${T}}\right)$, con $t$ in secondi. Trova il periodo, il valore minimo e il primo istante $t\ge0$ in cui compare.`,
        'Risolvi la condizione sul coseno, poi riduci l’istante trovato al primo periodo che comincia in zero.',
        t`Il periodo è $${T}$ s. Il minimo vale $${center-amplitude}$. La condizione di fase dà $t=${shift}+${T}/2+k\cdot${T}$. Il suo rappresentante nell’intervallo $[0,${T})$ è $${first}$ s.`,
        t`$${first}$ e il candidato iniziale $${shift+T/2}$ differiscono di un multiplo del periodo. In entrambi i casi il coseno vale meno uno. Il precedente minimo è in $${first-T}$ s ed è fuori dall’intervallo richiesto.`,
        {...numeric(first,'Riduci l’istante al primo periodo non negativo.','Primo minimo in secondi.'),plot:{
          title:'Primo periodo e minimo',xLabel:'t (s)',yLabel:'Segnale',series:[{label:'s(t)',points:scan(0,T,f)}],
        }});
  }),
  family('equazioni-parametriche','parametro-fattore-annullato','Separare il caso degenere','Intermedio',
    'Se un coefficiente può essere zero, dividere per esso senza un caso separato può far perdere infinite soluzioni.',i=>{
      const a=i+2;
      return task(t`Per quali $k$ l’equazione $(k-${a})x=k^2-${a*a}$ ha una soluzione unica? Esprimi tutte le soluzioni.`,
        'Fattorizza il secondo membro. Studia prima il parametro che annulla il fattore di x.',
        t`Il membro destro è $(k-${a})(k+${a})$. Se $k\ne${a}$, dividendo troviamo $x=k+${a}$. Per $k=${a}$ l’equazione è $0=0$ e ogni reale è soluzione.`,
        t`La differenza fra i due membri è $(k-${a})(x-k-${a})$. Il prodotto è zero per ogni $x$ nel caso singolare e per un solo $x$ negli altri.`);
  }),
  family('equazioni-parametriche','modulo-ineguaglianza-con-scala','Una fascia con distanza scalata','Base',
    'Il modulo di una differenza limita la distanza da un centro. Con coefficiente positivo, dividere non inverte gli estremi.',i=>{
      const [scale,r]=pair(i), h=i+3, l=fraction(h-r,scale), u=fraction(h+r,scale);
      return task(t`Risolvi $|${scale}x-${h}|\le${r}$, esprimendo l’insieme come intervallo.`,
        'Traduce il modulo in due condizioni e isola x nella catena.',
        t`Dalla doppia disuguaglianza $-${r}\le ${scale}x-${h}\le${r}$ segue $${h-r}\le ${scale}x\le${h+r}$. Poiché $${scale}>0$, la soluzione è $[${l},${u}]$.`,
        t`Il centro $x=${fraction(h,scale)}$ dà modulo zero. Alle due estremità, ${scale} volte x meno ${h} vale rispettivamente $-${r}$ e $${r}$, quindi entrambe sono incluse.`);
  }),
  family('complessi-forma-polare','divisione-complessa-coniugato','Un denominatore reale dopo il coniugio','Intermedio',
    'Moltiplicando un complesso per il suo coniugato si ottiene il quadrato del modulo, un valore reale positivo se il complesso è non nullo.',i=>{
      const [a,b]=pair(i), re=a-b, im=a+b;
      return task(t`Scrivi $\frac{${a}+${b}i}{1-i}$ in forma cartesiana e calcolane il modulo al quadrato.`,
        'Moltiplica sopra e sotto per il coniugato del denominatore.',
        t`Il numeratore dopo il prodotto per $1+i$ ha parte reale $${re}$ e parte immaginaria $${im}$. Il denominatore diventa $2$, quindi il risultato è $${fraction(re,2)}+${fraction(im,2)}i$. Il modulo al quadrato vale $${fraction(a*a+b*b,2)}$.`,
        t`Il prodotto per $1-i$ restituisce parte reale $(${re}+${im})/2=${a}$ e parte immaginaria $(${im}-(${re}))/2=${b}$. Inoltre il rapporto dei moduli al quadrato è $(${a*a+b*b})/2$.`);
  }),
  family('complessi-forma-polare','radici-quadrate-con-modulo','Ricavare le due radici di un complesso','Intermedio',
    'Per un quadrato complesso, il modulo dà la somma dei quadrati delle componenti. La parte reale ne dà la differenza.',i=>{
      const [a,b]=pair(i), m=a*a+b*b, re=a*a-b*b, im=2*a*b;
      const z=polynomial([[re,''],[im,'i']]);
      return task(t`Trova tutte le soluzioni complesse di $w^2=${z}$.`,
        'Scrivi w come u+iv. Usa la parte reale e il modulo per determinare i quadrati di u e v.',
        t`Il modulo di $${z}$ è $${m}$. Da $u^2+v^2=${m}$ e $u^2-v^2=${re}$ segue $u^2=${a*a}$ e $v^2=${b*b}$. Poiché $2uv=${im}>0$, i segni coincidono. Le radici sono $\pm(${a}+${b}i)$.`,
        t`Il quadrato di $${a}+${b}i$ ha parte reale $${a*a}-${b*b}=${re}$ e immaginaria $2\cdot${a}\cdot${b}=${im}$. Cambiare entrambi i segni lascia invariato il quadrato.`);
  }),
  family('modelli-progressioni','somma-geometrica-conteggio-finito','Sommare quantità in progressione','Base',
    'Una somma geometrica finita comprende esattamente tanti esponenti quanti sono i termini. Con indice iniziale zero, l’ultimo è n meno uno.',i=>{
      const [q0,n0]=pair(i), q=2+(q0%3), n=n0+2, first=i+4, sum=first*(q**n-1)/(q-1);
      return task(t`Registra $${first}$ unità il primo giorno e moltiplica per $${q}$ ogni giorno seguente. Quanto totalizzi nei primi $${n}$ giorni?`,
        'Conta il giorno iniziale con esponente zero. Confronta la somma con la stessa somma moltiplicata per la ragione.',
        t`Gli esponenti vanno da $0$ a $${n-1}$. La somma è $${first}\frac{${q}^{${n}}-1}{${q}-1}=${sum}$.`,
        t`Sommando i contributi uno a uno, $${Array.from({length:n},(_,j)=>first*q**j).join('+')}=${sum}$. Il numero di addendi è $${n}$.`,
        numeric(sum,'Includi il valore iniziale fra i giorni osservati.'));
  }),
  family('modelli-progressioni','soglia-geometrica-primo-periodo','Raggiungere per la prima volta una soglia','Base',
    'In una crescita per raddoppi il primo istante ammesso si trova mettendo la soglia tra due termini consecutivi.',i=>{
      const [start,b]=pair(i), k=b+1, base=start+i+1, gap=(i%(2**k-1))+1, target=base*(2**k+gap);
      return task(t`Una quantità iniziale di $${base}$ unità raddoppia a ogni periodo. Trova il primo periodo intero in cui raggiunge almeno $${target}$ unità.`,
        'Dividi la soglia per la quantità iniziale e trova le potenze consecutive di due che la racchiudono.',
        t`Il rapporto richiesto è $${2**k+gap}$. Esso supera $2^{${k}}=${2**k}$ ma è minore di $2^{${k+1}}=${2**(k+1)}$. Il primo periodo è dunque $${k+1}$.`,
        t`Ai due periodi consecutivi le quantità sono $${base*2**k}$ e $${base*2**(k+1)}$. La prima è sotto $${target}$, la seconda sopra. Il modello cresce a ogni passo.`,
        numeric(k+1,'Il periodo iniziale ha indice zero. Controlla la coppia di potenze consecutive.'));
  }),
  family('verifica-fondamenti','confronto-preventivi-a-tratto','Confrontare due modelli affini','Intermedio',
    'Sottrarre due costi affini rivela in un solo passaggio il punto di pareggio e da quale lato conviene ciascun modello.',i=>{
      const [fixed,rate]=pair(i), k=i+1, x=k+rate;
      return task(t`Un costo è $A(n)=${fixed+k}+${rate}n$ e l’altro è $B(n)=${fixed}+${rate+1}n$. Trova il pareggio e il risparmio del preventivo più economico a $n=${x}$.`,
        'Considera la differenza A meno B. Il suo segno identifica il preventivo più economico.',
        t`$A(n)-B(n)=${k}-n$. Il pareggio è in $n=${k}$. In $n=${x}$ la differenza è $-${rate}$, quindi $A$ fa risparmiare $${rate}$ unità.`,
        t`A $n=${x}$, i costi calcolati separatamente sono $${fixed+k+rate*x}$ e $${fixed+(rate+1)*x}$. La loro distanza è $${rate}$ e il primo è minore.`,
        numeric(rate,'Calcola la differenza al punto richiesto.','Risparmio a quel numero di unità.'));
  }),
  family('verifica-fondamenti','errore-valore-assoluto-controesempio','Controllare il segno sotto una radice','Intermedio',
    'La radice principale di un quadrato è il valore assoluto del suo argomento. Un solo controesempio basta a confutare una formula proposta per tutti i reali.',i=>{
      const [h,b]=pair(i), gap=i+b, x=h+gap;
      return task(t`Una soluzione afferma che $\sqrt{(${h}-x)^2}=${h}-x$ per ogni $x$. Usa $x=${x}$ come controllo e correggi la formula.`,
        'Confronta il segno di h meno x con il segno che può assumere una radice principale.',
        t`Sostituendo $x=${x}$, il membro destro è $-${gap}$, mentre la radice vale $\sqrt{${gap*gap}}=${gap}$. La formula corretta è $\sqrt{(${h}-x)^2}=|${h}-x|$.`,
        t`Per $x\le${h}$ l’argomento ${h} meno x è non negativo e la formula proposta coincide con quella corretta. Per $x>${h}$ la regola cambia ramo. I due intervalli coprono tutti i reali.`);
  }),
  family('prova-esame-integrata','calibrazione-velocita-e-distanza','Dalle misure alla distanza','Avanzato',
    'Un modello polinomiale lineare nei coefficienti si determina con un sistema. Se la velocità è non negativa, il suo integrale misura la distanza.',i=>{
      const [p,q]=pair(i), a=p+i, b=q, u=a+b, v=2*a+4*b, dist=6*a+8*b;
      return task(t`Il modello $v(t)=at+bt^2$ soddisfa $v(1)=${u}$ e $v(2)=${v}$. Trova i parametri e la distanza percorsa fra 0 e 2 secondi.`,
        'Sottrai il doppio della prima osservazione dalla seconda, poi verifica il segno della velocità prima di integrare.',
        t`Il sistema è $a+b=${u}$ e $2a+4b=${v}$. La differenza dà $2b=${v-2*u}$, quindi $b=${b}$ e $a=${a}$. I coefficienti sono positivi. Integrando su $[0,2]$ troviamo $2a+8b/3=${fraction(dist,3)}$ metri.`,
        t`I coefficienti ricostruiscono entrambe le misure. La quadratura di Simpson è esatta per questo polinomio di grado due e dà $(v(0)+4v(1)+v(2))/3=(4\cdot${u}+${v})/3=${fraction(dist,3)}$.`,
        numeric(dist/3,'Distingui il sistema per i coefficienti dall’integrazione sul tempo.','Distanza in metri.',0.0001));
  }),
  family('prova-esame-integrata','risposta-satura-prima-soglia','Dominio fisico, saturazione e soglia','Avanzato',
    'Per un modello di saturazione si distingue il dominio algebrico da quello fisico. La monotonia permette di interpretare un’equazione di soglia come confine fra due fasce di ingressi.',i=>{
      const [a,b]=pair(i), tau=i+b+1, limit=a+b+2, target=fraction(limit*b,a+b), x=fraction(b*tau,a);
      return task(t`Un sensore accetta solo ingressi $x\ge0$ e risponde con $s(x)=\frac{${limit}x}{x+${tau}}$. Trova il dominio della formula, il limite per ingressi crescenti senza limite e il primo ingresso che produce almeno $${target}$.`,
        'Il denominatore è positivo negli ingressi ammessi. Prima di risolvere la soglia, confrontala con il limite di saturazione.',
        t`La formula esclude $x=-${tau}$, mentre il sensore usa $[0,+\infty)$. Dividendo sopra e sotto per $x$ si trova limite $${limit}$. Per il vincolo, $${a+b}x\ge${b}(x+${tau})$, quindi $${a}x\ge${b*tau}$ e il primo ingresso è $${x}$.`,
        t`La derivata è $${limit*tau}/(x+${tau})^2>0$. Nel punto trovato il rapporto $x/(x+${tau})$ vale $${fraction(b,a+b)}$, perciò il sensore dà esattamente la soglia. Gli ingressi ammissibili precedenti danno un valore minore.`,
        numeric((b * tau) + '/' + a,'Moltiplica la disuguaglianza per il denominatore solo nel dominio fisico.','Ingresso minimo.'));
  }),
];
