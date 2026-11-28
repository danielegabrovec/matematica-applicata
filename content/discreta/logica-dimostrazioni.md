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

## Insiemi e relazioni

L'intersezione $A\cap B$ contiene gli elementi comuni, l'unione $A\cup B$ quelli in almeno uno. Una relazione da $A$ a $B$ è un sottoinsieme delle coppie $A\times B$. Una relazione di equivalenza è riflessiva, simmetrica e transitiva. Divide l'insieme in classi disgiunte, come i resti pari e dispari tra gli interi modulo $2$. Un ordine parziale è riflessivo, antisimmetrico e transitivo. L'inclusione tra insiemi è un ordine parziale perché alcune coppie sono incomparabili.

## Dimostrare

In una dimostrazione diretta si usano ipotesi e definizioni per arrivare alla tesi. Per assurdo si assume la negazione della tesi e si trova una contraddizione. In contrapposizione si dimostra direttamente $\neg Q\Rightarrow\neg P$. Per smentire un'affermazione universale basta un solo caso valido in cui la tesi fallisce.

## Esercizi

### Esercizio 1. Negare un enunciato

Nega «per ogni reale $x$ esiste un reale $y$ tale che $y^2=x$» e fornisci un testimone.

#### Soluzione

Scambiamo i quantificatori e neghiamo l'uguaglianza. Otteniamo «esiste un reale $x$ per cui ogni reale $y$ soddisfa $y^2\ne x$». Prendiamo $x=-1$: per ogni $y$ reale il quadrato è non negativo.

### Esercizio 2. Quadrati e parità

Dimostra che se $n^2$ è pari allora $n$ è pari.

#### Soluzione

Proviamo la contrapposta. Se $n$ è dispari, scriviamo $n=2k+1$. Allora $n^2=4k^2+4k+1=2(2k^2+2k)+1$ è dispari. Quindi l'implicazione iniziale è vera.
