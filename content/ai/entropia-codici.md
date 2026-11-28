---
id: entropia-codici
area: ai
order: 7
title: Entropia, codici e perdita logaritmica
summary: Collegare il costo di trasmettere un messaggio alla qualità delle probabilità assegnate da un modello.
prerequisites: [eventi-bayes, trigonometria-esponenziali]
objectives: [Calcolare informazione ed entropia in bit, Costruire e decodificare un codice prefisso, Interpretare cross-entropia e divergenza tra distribuzioni]
aliases: [Shannon, Huffman, entropia, codice prefisso, compressione, KL, Kullback-Leibler, cross entropy, log loss]
sources:
  - title: David MacKay, Information Theory, Inference, and Learning Algorithms, indice Cambridge
    url: https://assets.cambridge.org/97805216/42989/toc/9780521642989_toc.pdf
  - title: David MacKay, testo e risorse dell'autore
    url: https://www.inference.org.uk/itila/book.html
---

## Dalla sorpresa ai bit

Un sensore può inviare «stabile», «in salita» e «in discesa». Il primo messaggio arriva più spesso. Trasmettere parole della stessa lunghezza semplifica il formato, ma assegnare la parola più corta al messaggio frequente può ridurre il numero medio di bit.

Per un esito di probabilità $p>0$ definiamo l'informazione $I(p)=-\log_2 p$. Un evento certo porta $0$ bit, uno di probabilità $1/2$ porta $1$ bit, uno di probabilità $1/8$ ne porta $3$. La definizione rispetta la composizione di esiti indipendenti: poiché le probabilità si moltiplicano, le informazioni si sommano. La base del logaritmo fissa l'unità. Il logaritmo naturale produce nat.

L'entropia discreta è la media di questa sorpresa sotto la distribuzione vera $p$:

$$H(p)=-\sum_i p_i\log_2 p_i.$$

Un simbolo a probabilità nulla contribuisce zero per il limite di $t\log t$ quando $t$ tende a zero da destra. Per $p=(1/2,1/4,1/4)$ l'entropia vale $(1/2)\cdot1+(1/4)\cdot2+(1/4)\cdot2=1{,}5$ bit per messaggio.

## Dall'albero al messaggio

Assegniamo «stabile» a $0$, «in salita» a $10$ e «in discesa» a $11$. Nessuna parola è il prefisso di un'altra. Per decodificare una concatenazione percorriamo l'albero dal nodo iniziale. Quando arriviamo a una foglia emettiamo il simbolo e ripartiamo dalla radice. Per esempio $10011$ si separa in $10$, $0$, $11$. Con le probabilità precedenti la lunghezza media è $1{,}5$ bit. Un messaggio individuale occupa sempre un numero intero di bit.

Quando i pesi sono diversi, l'algoritmo di Huffman fonde ripetutamente i due pesi minori e poi assegna un bit a ciascuno dei due rami. A ogni fusione tutti i simboli del gruppo guadagnano un livello. Il loro peso complessivo è dunque proprio l'incremento della lunghezza media. Gli scambi tra rami di pari peso possono produrre più alberi ugualmente efficienti.

## Valutare le probabilità di un modello

Se il modello assegna probabilità $q_i$ a un esito e quell'esito si verifica, gli addebitiamo $-\log_2 q_i$. Il costo medio rispetto a $p$ è la **cross-entropia** $H(p,q)=-\sum_i p_i\log_2 q_i$. Se un modello dichiara impossibile un esito che accade con probabilità positiva, il costo teorico diverge. I calcoli finiti richiedono un trattamento esplicito di questa situazione.

Sottraendo il costo medio del modello vero, si ottiene la divergenza di Kullback–Leibler:

$$D_{\rm KL}(p\Vert q)=H(p,q)-H(p)=\sum_{i:p_i>0}p_i\log_2\frac{p_i}{q_i}.$$

Per comprendere il segno, usa $\ln t\le t-1$ con $t=q_i/p_i$. Moltiplicando per $p_i$ e sommando sui simboli con $p_i>0$, otteniamo $\sum p_i\ln(q_i/p_i)\le\sum(q_i-p_i)\le0$. Cambiare segno e dividere per $\ln 2$ dà $D_{\rm KL}\ge0$. L'uguaglianza richiede $p=q$. Un classificatore che migliori le sue probabilità può pertanto ridurre la perdita logaritmica anche lasciando invariate le classi predette.

## Esercizi

### Esercizio 1. Dal registro al flusso di bit

Un registro contiene quattro tipi di eventi $A,B,C,D$ con probabilità $1/2,1/4,1/8,1/8$. Costruisci un albero di Huffman, codifica $ACDB$ e calcola la lunghezza media.

#### Suggerimento

Fondi $C,D$ in un gruppo di peso $1/4$. Un gruppo intermedio si tratta come un singolo nodo.

#### Soluzione

Fondi $C,D$, poi unisci il gruppo a $B$ ottenendo un peso $1/2$. Unisci infine questo ramo ad $A$. Una scelta dei rami produce $A=0$, $B=10$, $C=110$, $D=111$. Il flusso per $ACDB$ è $0\,110\,111\,10$, cioè $011011110$. Le lunghezze sono $1,2,3,3$. La media pesata è $1/2+2/4+3/8+3/8=1{,}75$ bit per evento.

![Percorrendo i rami dalla radice si ottengono le parole 0, 10, 110 e 111. Il simbolo più frequente è alla profondità minima.](/figures/lettura-huffman.svg)

#### Verifica

Ogni simbolo termina in una foglia: leggendo i nove bit in ordine si ritrovano $A,C,D,B$. Il costo di questa sequenza di quattro simboli è nove bit; $1{,}75$ è la media sulla distribuzione indicata.

### Esercizio 2. Confronto con un modello uniforme

Per la sorgente dell'esercizio precedente, calcola la cross-entropia rispetto a $q_i=1/4$ e la divergenza corrispondente.

#### Suggerimento

Tutti i simboli del modello uniforme hanno lo stesso costo. Usa le probabilità vere come pesi e confronta la media con l'entropia della sorgente.

#### Soluzione

Il modello uniforme assegna costo $-\log_2(1/4)=2$ a ogni simbolo. Poiché le probabilità vere sommano a uno, il costo medio vale $2$. Le probabilità vere sono potenze di due e i costi ideali coincidono con le profondità ottenute nell'albero. Si ha $H(p)=1{,}75$. La differenza è $0{,}25$ bit per simbolo. Su una sequenza di $400$ simboli estratti con queste probabilità l'eccesso di lunghezza **atteso** è $100$ bit.

#### Verifica

Calcola $D(p\Vert q)$ direttamente: il rapporto $p_i/q_i$ è $2,1,1/2,1/2$ e i logaritmi pesati sommano a $1/2-1/8-1/8=1/4$ bit.

### Esercizio 3. Due previsioni ugualmente accurate

Su due osservazioni le classi vere sono prima $1$ e poi $0$. Il modello M assegna alla classe $1$ probabilità $0{,}8$ e $0{,}4$. Il modello N assegna $0{,}6$ e $0{,}1$. Con soglia $0{,}5$ confronta accuratezza e perdita logaritmica media.

#### Suggerimento

Per l'etichetta zero la probabilità della classe vera è il complemento di quella assegnata all'uno. Somma poi i due costi di ogni modello.

#### Soluzione

Entrambi predicono correttamente entrambe le classi. Per la perdita si prende la probabilità della classe che si è verificata. M assegna alle classi vere $0{,}8$ e $0{,}6$, N assegna $0{,}6$ e $0{,}9$. Le perdite sono $-\log_2(0{,}48)/2\approx0{,}529$ e $-\log_2(0{,}54)/2\approx0{,}444$ bit. N paga meno in media. Il miglioramento sulla seconda osservazione compensa il peggioramento sulla prima.

#### Verifica

Per un campione di due osservazioni la perdita è $-\log_2$ della media geometrica delle due probabilità corrette. Poiché $0{,}54>0{,}48$, N ha perdita minore.

### Esercizio 4. Un codice ambiguo

Un progettista propone $A=0$, $B=01$, $C=1$. Trova una stringa ambigua e spiega perché la sola distinzione fra le tre parole non garantisce una decodifica unica.

#### Suggerimento

Cerca una parola che inizi con una parola più corta. Verifica se ciò che resta è a sua volta una parola del codice.

#### Soluzione

La stringa $01$ può rappresentare il singolo simbolo $B$ oppure la coppia $AC$. Quando si incontra il primo zero, fermarsi o continuare porta a due interpretazioni entrambe valide. Nel codice prefisso dell'esempio guidato il decodificatore si ferma soltanto in una foglia e nessuna foglia si trova sul cammino verso un'altra.

#### Verifica

Anche la stringa $0101$ ammette due decodifiche: $BB$ e $ACAC$. Scrivendo entrambe le codifiche si ottengono gli stessi quattro bit.
