import type { Family } from './types';
import { family, numeric, pair, polynomial, t, task } from './foundationsCommon';

export const foundationsBasicsAlgebra: Family[] = [
  family('potenze-polinomi','potenze-rapporti-con-esponente','Ridurre un rapporto di potenze','Base',
    'Con la stessa base si sottraggono gli esponenti nel rapporto. L’esponente esterno di una potenza di potenza moltiplica quello interno.',i=>{
    const [a,b]=pair(i), k=b+2, power=a**(k-1);
    return task(t`Riduci $\dfrac{${a}^{${k+1}}}{(${a}^{${k}})^2}$ a una potenza della stessa base e poi a una frazione.`,
      'Semplifica il denominatore prima di sottrarre gli esponenti.',
      t`Il denominatore è $${a}^{${2*k}}$. L’esponente del rapporto è $(${k}+1)-2\cdot${k}=${1-k}$, quindi il rapporto vale $\frac1{${power}}$.`,
      t`Moltiplicando il risultato per il denominatore resta $${a}^{${2*k}-${k-1}}=${a}^{${k+1}}$, il numeratore iniziale.`);
  }),
  family('potenze-polinomi','trinomio-prodotto-somma','Fattorizzare controllando due coefficienti','Base',
    'In un trinomio monico i termini noti dei fattori lineari danno con somma e prodotto gli altri coefficienti.',i=>{
    const [a,short]=pair(i), b=short+9, middle=a+b, constant=a*b;
    return task(t`Scomponi $x^2+${middle}x+${constant}$ in fattori monici e leggi le radici.`,
      'Cerca due divisori del termine noto e usa il coefficiente centrale per scegliere la coppia.',
      t`$${a}+${b}=${middle}$ e $${a}\cdot${b}=${constant}$. Il trinomio è $(x+${a})(x+${b})$ e le radici sono $-${a}$ e $-${b}$.`,
      t`Il discriminante è $${middle}^2-4\cdot${constant}=${(b-a)**2}$. La formula quadratica dà $(-${middle}\pm${b-a})/2$, cioè gli stessi zeri.`);
  }),
  family('divisione-ruffini','ruffini-quoziente-cubico','Ricostruire quoziente e resto','Intermedio',
    'Nella divisione per x meno a, la riga finale di Ruffini contiene i coefficienti del quoziente e il resto.',i=>{
      const [a,b]=pair(i), c=a+b+1, rest=i+3, middle=b-a, linear=c-a*b, constant=rest-a*c;
      const p=polynomial([[1,'x^3'],[middle,'x^2'],[linear,'x'],[constant,'']]);
      return task(t`Dividi $${p}$ per $x-${a}$. Indica quoziente e resto.`,
        'Scrivi uno zero per ogni grado mancante. Moltiplica ogni somma per il numero del divisore per passare alla colonna seguente.',
        t`I coefficienti iniziali sono $1,${middle},${linear},${constant}$. Le somme di Ruffini sono $1$, $(${middle})+${a}=${b}$, $(${linear})+${a}\cdot${b}=${c}$, $(${constant})+${a}\cdot${c}=${rest}$. Il quoziente è $x^2+${b}x+${c}$ e il resto è $${rest}$.`,
        t`Il prodotto del quoziente per $x-${a}$ ha coefficienti $1,${middle},${linear},${-a*c}$. Aggiungendo il resto $${rest}$, il termine noto torna $${constant}$.`,
        numeric(rest,'L’ultima somma nella tabella dà il resto.','Indica il resto.'));
  }),
  family('divisione-ruffini','ruffini-parametro-del-resto','Progettare un polinomio dal resto','Intermedio',
    'Il resto con divisore lineare impone il valore del polinomio in un punto e può determinare un coefficiente mancante.',i=>{
      const [a,b]=pair(i), k=i-11, rest=2*a*a+k*a+b, q=polynomial([[2,'x'],[k+2*a,'']]);
      return task(t`Il resto di $2x^2+kx+${b}$ diviso per $x-${a}$ deve valere $${rest}$. Determina $k$.`,
        'Valuta il polinomio nel punto che annulla il divisore.',
        t`$2\cdot${a}^2+${a}k+${b}=${rest}$ implica $${a}k=${a*k}$, quindi $k=${k}$.`,
        t`Il prodotto di $${q}$ per $x-${a}$ ha coefficiente lineare $${k}$. Aggiungendo il resto $${rest}$, il termine noto ritorna $${b}$.`,
        numeric(k,'Fissa prima l’ingresso che annulla il divisore.'));
  }),
  family('equazioni-disequazioni','lineare-coefficienti-su-due-lati','Spostare termini in entrambi i membri','Base',
    'Sottrarre la stessa espressione ai due membri preserva l’uguaglianza. Riunire le incognite semplifica il calcolo.',i=>{
      const [a,b]=pair(i), c=i+2, x=b+c;
      return task(t`Risolvi $${a}x+${b}=${a+1}x-${c}$.`,
        'Sottrai a entrambi i membri il termine in x con coefficiente più piccolo.',
        t`Sottraiamo $${a}x$ e resta $${b}=x-${c}$. Aggiungendo $${c}$ troviamo $x=${x}$.`,
        t`A $x=${x}$ i membri valgono entrambi $${a*x+b}$. Il coefficiente ridotto di $x$ è uno, quindi nessun altro valore funziona.`,
        numeric(x,'Trasforma entrambi i membri allo stesso modo.'));
  }),
  family('equazioni-disequazioni','radicale-candidato-da-scartare','Riconoscere una radice spuria','Intermedio',
    'La quadratura è reversibile tra quantità non negative. Se si trascura il segno possono comparire candidati estranei.',i=>{
      const a=i+2, c=a*a-a;
      return task(t`Risolvi $\sqrt{x+${c}}=x$ e spiega quale candidato ottenuto per quadratura va scartato.`,
        'Il membro destro deve avere il segno consentito dalla radice quadrata principale.',
        t`Serve $x\ge0$. La quadratura dà $x^2-x-${c}=0$, ossia $(x-${a})(x+${a-1})=0$. Solo $${a}$ fra i candidati $${a}$ e $${1-a}$ è non negativo.`,
        t`Al candidato positivo la radice vale $\sqrt{${a*a}}=${a}$. Nell’altro vale $\sqrt{${(a-1)**2}}=${a-1}$, l’opposto del membro destro $x=${1-a}$.`,
        numeric(a,'Controlla i candidati nell’equazione prima della quadratura.'));
  }),
  family('disequazioni-razionali','rapporto-foro-e-polo-variabili','Un fattore cancellato resta un foro','Intermedio',
    'Gli zeri del denominatore originario rimangono esclusi dopo ogni semplificazione.',i=>{
      const [a,width]=pair(i), b=a+width, c=b+i+1;
      return task(t`Risolvi $\dfrac{(x-${a})(x-${b})}{(x-${a})(x-${c})}\ge0$. Distingui zero, foro e polo.`,
        'Annota entrambi i punti vietati, poi studia il segno dei fattori rimasti.',
        t`Escludiamo $${a}$ e $${c}$. Il rapporto ridotto è non negativo per $x\le${b}$ oppure $x>${c}$. Restano $(-\infty,${a})\cup(${a},${b}]\cup(${c},+\infty)$. Lo zero è $${b}$, il foro $${a}$ e il polo $${c}$.`,
        t`A metà fra $${b}$ e $${c}$ il rapporto vale $-1$. In $x=${c+1}$ vale $${c+1-b}>0$. In $x=${a}$ la forma iniziale è ancora $0/0$.`);
  }),
  family('disequazioni-razionali','segno-rapporto-zero-pari','Separare il segno dagli zeri doppi','Intermedio',
    'Un quadrato è positivo fuori dal proprio zero. Una disuguaglianza stretta esclude quello zero anche se il segno non cambia.',i=>{
      const [b,width]=pair(i), a=b+width+i;
      return task(t`Risolvi $\dfrac{(x-${a})^2}{x-${b}}>0$. Il segno cambia attraversando $${a}$?`,
        'Usa il segno del denominatore nei punti in cui il numeratore è strettamente positivo.',
        t`Il dominio esclude $${b}$. Fuori da $${a}$ il numeratore è positivo. Restano $(${b},${a})\cup(${a},+\infty)$. Vicino allo zero doppio il segno resta positivo sui due lati.`,
        t`In $${a-1}$ e $${a+1}$ il numeratore vale uno e i denominatori sono positivi. In $${a}$ il rapporto è zero. È presso il valore vietato $${b}$ che il denominatore cambia segno.`);
  }),
];
