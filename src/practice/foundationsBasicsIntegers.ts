import type { Family } from './types';
import { decimal, family, fraction, pair, t, task } from './foundationsCommon';

export const foundationsBasicsIntegers: Family[] = [
  family('insiemi-intervalli','intersezione-estremi-diversi','Due condizioni sulla stessa retta','Base',
    'L’intersezione richiede entrambe le condizioni. A ogni estremo verifica separatamente le inclusioni.',i=>{
    const [a,b]=pair(i), l=a+b, r=a+2*b, e=a+3*b;
    return task(t`Determina intersezione e unione di $A=[${a},${r})$ e $B=(${l},${e}]$.`,
      'Controlla tutti gli estremi. L’unione ha un tratto vuoto fra i due intervalli?',
      t`Per l’intersezione servono $x>${l}$ e $x<${r}$, quindi otteniamo $(${l},${r})$. I tratti si sovrappongono e l’unione è $[${a},${e}]$.`,
      t`$${l}$ appartiene solo ad $A$, $${r}$ solo a $B$. Il punto medio $${fraction(l+r,2)}$ appartiene a entrambi.`);
  }),
  family('insiemi-intervalli','insiemi-appartenenza-esclusiva','Appartenere a uno solo dei due insiemi','Intermedio',
    'La differenza simmetrica conserva i punti che appartengono a un insieme solo. Si sottrae l’intersezione dall’unione.',i=>{
    const [a,b]=pair(i), l=a-b, h=a+b, e=a+2*b;
    return task(t`Trova i punti che appartengono a uno solo fra $A=[${l},${h})$ e $B=(${a},${e}]$.`,
      'Il tratto in cui entrambe le condizioni sono vere va tolto. Controlla i suoi estremi a parte.',
      t`L’unione è $[${l},${e}]$. La parte comune ha $${a}<x<${h}$. Restano $[${l},${a}]\cup[${h},${e}]$.`,
      t`A $x=${a}$ vale solo la condizione di $A$, a $x=${h}$ solo quella di $B$. Il punto medio fra essi è in entrambi ed è escluso.`);
  }),
  family('numeri-proporzioni','frazioni-da-denominatori-diversi','Sommare senza arrotondare','Base',
    'Per sommare frazioni esprimi entrambi gli addendi con la stessa unità frazionaria.',i=>{
    const [a,b]=pair(i), n=i+2, d=n+a, num=n*b+d, den=d*b;
    return task(t`Calcola esattamente $\frac{${n}}{${d}}+\frac1{${b}}$ e riduci il risultato.`,
      'Usa il prodotto dei denominatori come denominatore comune, poi semplifica.',
      t`Il denominatore comune è $${d}\cdot${b}=${den}$. I nuovi numeratori sono $${n*b}$ e $${d}$. Risulta $\frac{${num}}{${den}}=${fraction(num,den)}$.`,
      t`Sottraendo $\frac1{${b}}$ dal risultato rimane $\frac{${num}-${d}}{${den}}=\frac{${n*b}}{${den}}=\frac{${n}}{${d}}$.`);
  }),
  family('numeri-proporzioni','percentuali-basi-successive','Due variazioni sullo stesso prezzo','Base',
    'Una percentuale si riferisce al valore corrente. In due cambi successivi si moltiplicano i fattori.',i=>{
    const [a,b]=pair(i), price=100*(i+2), d=5*a, u=2*b, mid=price*(100-d)/100, final=mid*(100+u)/100;
    return task(t`Un importo di $${price}$ euro scende del $${d}\%$ e poi aumenta del $${u}\%$. Determina l’importo finale.`,
      'Calcola il valore intermedio. È la base della seconda variazione.',
      t`Il fattore $${fraction(100-d,100)}$ porta a ${decimal(mid)} euro. Moltiplicando questo importo per $${fraction(100+u,100)}$ si ottengono **${decimal(final)} euro**.`,
      t`Lo sconto vale ${decimal(price-mid)} euro e l’aumento ${decimal(final-mid)} euro. Sottraendo e poi aggiungendo questi importi alla base ${price} si ritrova ${decimal(final)}.`);
  }),
  family('decimali-scale','periodo-con-antiperiodo','Dal decimale periodico alla frazione','Base',
    'Sposta la virgola fino a ottenere due numeri con la stessa coda periodica. Sottraendoli la coda si annulla.',i=>{
    const [a,b]=pair(i), d=a-1, n=9*d+b;
    return task(t`Scrivi $0{,}${d}\overline{${b}}$ come frazione ridotta.`,
      'Confronta le parti dopo la virgola in dieci e cento volte il numero.',
      t`Posto $x=0{,}${d}\overline{${b}}$, otteniamo $10x=${d}{,}\overline{${b}}$ e $100x=${10*d+b}{,}\overline{${b}}$. Sottraendo troviamo $90x=${n}$, perciò $x=${fraction(n,90)}$.`,
      t`Il contributo iniziale è $\frac{${d}}{10}$. Quello periodico vale $\frac{${b}}{100}(1+1/10+\cdots)=\frac{${b}}{90}$. La loro somma è $\frac{${n}}{90}$.`);
  }),
  family('decimali-scale','superficie-da-planimetria','Convertire una scala di area','Base',
    'La scala lineare si applica a ciascun lato. Una superficie si scala con il quadrato di quel fattore.',i=>{
    const [a,b]=pair(i), cm=i+6, scale=50*b, area=a*cm*scale**2/10000;
    return task(t`In una pianta in scala $1:${scale}$ un locale ha lati lunghi $${a}$ cm e $${cm}$ cm. Trova l’area rettangolare reale in metri quadrati.`,
      'Converti ciascun lato in metri reali prima di moltiplicare.',
      t`I lati reali sono $${a}\cdot${scale}=${a*scale}$ cm e $${cm}\cdot${scale}=${cm*scale}$ cm. In metri sono ${decimal(a*scale/100)} e ${decimal(cm*scale/100)}, con prodotto **${decimal(area)} m²**.`,
      t`La pianta occupa $${a*cm}$ cm². Con il fattore quadratico $${scale}^{2}$ otteniamo $${a*cm*scale**2}$ cm² reali. Dividere per $10\,000$ dà la stessa area in m².`);
  }),
];
