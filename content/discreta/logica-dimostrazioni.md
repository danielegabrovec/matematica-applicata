---
id: logica-dimostrazioni
area: discreta
title: "Logica, insiemi e dimostrazioni"
summary: "Quantificatori, implicazioni e modi per dimostrare o confutare un'affermazione."
order: 1
prerequisites: ["numeri-proporzioni"]
aliases: ["logic","∀","∃","∧","∨","¬","implica","contrapposizione","insieme","relazione","controesempio"]
objectives: ["Valutare un enunciato composto e negare quantificatori","Distinguere implicazione, conversa ed equivalenza","Usare dimostrazione diretta, contrapposizione e controesempio"]
sources:
  - title: "MIT OpenCourseWare, Mathematics for Computer Science"
    url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/"
  - title: "ACM, IEEE-CS e AAAI, CS2023"
    url: "https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm"
---

## Enunciati e quantificatori

Una proposizione ha un valore di verità. La congiunzione $P\land Q$ è vera quando lo sono entrambe le parti, la disgiunzione inclusiva $P\lor Q$ quando almeno una è vera. L'implicazione $P\Rightarrow Q$ è falsa solo con $P$ vero e $Q$ falso. La sua contrapposta $\neg Q\Rightarrow\neg P$ è equivalente. La conversa $Q\Rightarrow P$ richiede una dimostrazione propria.

Per negare un universale si cerca un controesempio. La negazione di $\forall x\in A,\ P(x)$ è $\exists x\in A$ tale che $\neg P(x)$. Analogamente negare un esistenziale produce un universale. Per ogni intero esiste un intero maggiore. Invertendo i quantificatori, un intero maggiore di tutti gli interi è impossibile.

## Verità di un enunciato composto

Una tabella di verità ha una riga per ogni assegnazione alle variabili proposizionali. Una formula con due variabili ha quattro righe. L'implicazione $P\Rightarrow Q$ e la disgiunzione $\neg P\lor Q$ risultano vere nelle stesse righe.

| $P$ | $Q$ | $P\Rightarrow Q$ | $\neg P\lor Q$ |
| --- | --- | --- | --- |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 |

Una formula sempre vera è una **tautologia**. Una formula che ammette almeno una riga vera è **soddisfacibile**. Per esempio, $P\lor\neg P$ è una tautologia, $P\land Q$ è soddisfacibile nella riga $11$, e $P\land\neg P$ è insoddisfacibile. Le leggi di De Morgan permettono di spostare una negazione dentro una congiunzione o una disgiunzione. Per esempio, negare «tutti i parametri sono validi e la connessione è pronta» produce «almeno una delle due condizioni fallisce».

### Esempio svolto. Condizione necessaria e sufficiente

Con $P$ uguale a «$n$ è multiplo di quattro» e $Q$ uguale a «$n$ è pari», vale $P\Rightarrow Q$ perché $n=4k$ implica $n=2(2k)$. Dire che $Q$ è necessaria per $P$ significa che ogni caso con $P$ deve rispettare $Q$. Dire che $P$ è sufficiente per $Q$ esprime la stessa implicazione. La conversa $Q\Rightarrow P$ fallisce per $n=6$. Quindi parità e divisibilità per quattro non sono equivalenti.

## Insiemi e relazioni

L'intersezione $A\cap B$ contiene gli elementi comuni, l'unione $A\cup B$ quelli in almeno uno. Una relazione da $A$ a $B$ è un sottoinsieme delle coppie $A\times B$. Una relazione di equivalenza è riflessiva, simmetrica e transitiva. Divide l'insieme in classi disgiunte, come i resti pari e dispari tra gli interi modulo $2$. Un ordine parziale è riflessivo, antisimmetrico e transitivo. L'inclusione tra insiemi è un ordine parziale perché alcune coppie sono incomparabili.

## Dimostrare

In una dimostrazione diretta si usano ipotesi e definizioni per arrivare alla tesi. Per assurdo si assume la negazione della tesi e si trova una contraddizione. In contrapposizione si dimostra direttamente $\neg Q\Rightarrow\neg P$. Per smentire un'affermazione universale basta un solo caso valido in cui la tesi fallisce.

## Esercizi

### Esercizio 1. Negare un enunciato

Nega «per ogni reale $x$ esiste un reale $y$ tale che $y^2=x$» e fornisci un testimone.

#### Suggerimento

Sostituisci «per ogni» con «esiste» e «esiste» con «per ogni» passando dall’esterno verso l'interno. Lascia la negazione sull'uguaglianza.

#### Soluzione

Scambiamo i quantificatori e neghiamo l'uguaglianza. Otteniamo «esiste un reale $x$ per cui ogni reale $y$ soddisfa $y^2\ne x$». Prendiamo $x=-1$: per ogni $y$ reale il quadrato è non negativo.

#### Verifica

Il valore $x=0$ non è un testimone: scegliendo $y=0$ si ha $y^2=x$. Al contrario, ogni $x<0$ fornisce un testimone.

### Esercizio 2. Quadrati e parità

Dimostra che se $n^2$ è pari allora $n$ è pari.

#### Suggerimento

Per la contrapposta parti da $n=2k+1$ e raccogli un fattore $2$ in tutti i termini del quadrato tranne la costante.

#### Soluzione

Proviamo la contrapposta. Se $n$ è dispari, scriviamo $n=2k+1$. Allora $n^2=4k^2+4k+1=2(2k^2+2k)+1$ è dispari. Quindi l'implicazione iniziale è vera.

#### Verifica

Con $n=5$ ottieni $25=2\cdot12+1$. Il resto $1$ coincide con quello dedotto dalla formula generale. L'esempio controlla l'algebra, mentre la formula vale per ogni $k$ intero.

### Esercizio 3. Verificare la conversa e negare il vincolo

Per gli interi $n$, considera «se $12$ divide $n$, allora $6$ divide $n$». Dimostra l'implicazione. Trova un controesempio alla conversa e scrivi la negazione dell'implicazione come congiunzione.

#### Suggerimento

Scrivi $n=12k$ per l'implicazione, poi cerca un multiplo di $6$ che non sia multiplo di $12$. Nella tabella, l'implicazione è falsa in una sola riga.

#### Soluzione

Da $n=12k=6(2k)$ segue che $6$ divide $n$. Il valore $n=18$ verifica la premessa della conversa perché $18=6\cdot3$, e la sua conclusione è falsa poiché $12$ non divide $18$. Negare l'implicazione per un valore fissato significa affermare che $12$ divide $n$ e $6$ non divide $n$. Dai primi due passaggi sappiamo che nessun intero realizza questa congiunzione.

#### Verifica

Con $n=18$ la riga della tabella originaria è $P=0,Q=1$. L'implicazione è vera e la conversa è falsa. Con $n=24$ entrambe le proposizioni sono vere.
