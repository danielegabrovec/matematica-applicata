---
id: ricorrenze-progettazione-algoritmi
area: discreta
title: "Ricorrenze e progettazione di algoritmi"
summary: "Analizza il costo di un algoritmo dai sottoproblemi e costruisci soluzioni con invarianti, scelta greedy e programmazione dinamica."
order: 3.2
prerequisites: ["induzione-combinatoria","grafi-algoritmi"]
aliases: ["divide et impera", "albero di ricorsione", "master theorem", "programmazione dinamica", "greedy", "invariante", "memorizzazione", "algoritmi di ricerca"]
objectives: ["Impostare e risolvere ricorrenze di costo semplici", "Distinguere il conteggio delle operazioni dalla correttezza", "Costruire stato e transizioni di un problema di ottimizzazione discreta"]
sources:
  - title: "Rosen, Discrete Mathematics and Its Applications, indice McGraw Hill"
    url: "https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html"
  - title: "MIT OpenCourseWare, Introduction to Algorithms"
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/syllabus/"
---

## Separare costo e correttezza

Prima di stimare il costo di un algoritmo, descrivi lo stato, l'operazione che lo aggiorna e ciò che deve rimanere vero dopo ogni aggiornamento. In una ricerca binaria su una lista ordinata, l'invariante è che, se il valore cercato compare nell'intervallo iniziale e non è stato ancora trovato, allora compare nell'intervallo corrente. Se il valore centrale è minore del bersaglio, gli elementi alla sua sinistra sono tutti troppo piccoli, quindi si possono scartare insieme al centrale. L'altro caso è simmetrico. La riduzione dell'intervallo garantisce che il procedimento termini.

Per la stessa ricerca, un modello di costo è $T(n)=T(\lfloor n/2\rfloor)+1$ con $T(1)=1$. Per $n=2^k$, ogni livello aggiunge un confronto nel modello e ci sono $k$ dimezzamenti. Perciò $T(2^k)=k+1$. La correttezza usa l'ordinamento. La stima usa la dimensione residua, mentre l'ordinamento è un'ipotesi dell'algoritmo.

## Alberi di ricorsione

Per $T(n)=aT(n/b)+f(n)$, con $n=b^k$, il livello $j$ contiene $a^j$ sottoproblemi di dimensione $n/b^j$. Il costo di quel livello è $a^j f(n/b^j)$. L'albero ha altezza $k=\log_b n$. Le $a^k$ foglie hanno costo di base, che va incluso. Se ogni livello interno costa circa lo stesso, si moltiplica quel costo per il numero di livelli. Se i costi crescono o decrescono geometricamente, la loro somma è dello stesso ordine del termine maggiore.

Per il merge sort ideale, fondere due liste di lunghezza totale $n$ costa $\Theta(n)$ e il problema si divide in due metà. Prendendo $f(n)=n$, il costo per livello è $2^j(n/2^j)=n$. I livelli interni sono $\log_2 n$ e le foglie costano complessivamente $n$. Il costo totale è $\Theta(n\log n)$. Per dimensioni intere generiche si può ragionare per arrotondamento alle due potenze di due adiacenti, oppure tenere esplicite le due chiamate con parte intera inferiore e superiore.

## Esempio svolto. Saltare passi oppure memorizzarli

Vuoi comporre la somma $s$ con il minor numero di gettoni di valori $1,3,4$. La scelta «prendi il taglio più grande possibile» dà $4+1+1$ per $s=6$. Esiste una soluzione migliore, $3+3$. Il controesempio mostra che la scelta locale non è sempre giustificata da una proprietà di scambio.

Definiamo $D[0]=0$ e, per $s>0$,
$$
D[s]=1+\min_{\substack{c\in\{1,3,4\}\\c\le s}} D[s-c].
$$
Ogni soluzione ottima contiene un ultimo gettone $c$. Tolto quel gettone, il resto dev'essere ottimo per $s-c$, altrimenti si potrebbe migliorare la soluzione originale. Questo prova una disuguaglianza. Aggiungendo $c$ a una soluzione ottima già nota per $s-c$, otteniamo l'altra. Calcoliamo in ordine crescente $D[0],\dots,D[6]=0,1,2,1,1,2,2$. Per $s=6$ il minimo è raggiunto scegliendo $c=3$ e si risale a $D[3]$, quindi a $D[0]$. Con $m$ tagli e somme fino a $s$, si usano $O(ms)$ operazioni e $O(s)$ celle, più un eventuale predecessore per stato. Il costo dipende dal valore di $s$, che in input binario si rappresenta con circa $\log_2(s)$ bit.

## Esercizi

### Esercizio 1. Due chiamate e lavoro costante

Sia $T(1)=1$ e $T(n)=2T(n/2)+1$ per potenze di due $n$. Trova la formula esatta e giustificala contando i nodi dell'albero.

#### Suggerimento

Conta nodi interni e foglie separatamente. Con $n=8$, dividi finché raggiungi sottoproblemi di dimensione $1$.

#### Soluzione

Alla profondità $j$ ci sono $2^j$ nodi. Con $n=2^k$, le foglie sono $n$ e i nodi interni sono $1+2+\cdots+2^{k-1}=2^k-1=n-1$. Ogni nodo interno contribuisce un'unità e ogni foglia contribuisce $T(1)=1$. Quindi $T(n)=2n-1$. Per $n=8$ la somma è $1+2+4+8=15$, come mostra la figura.

![Albero di ricorsione per n uguale a otto con uno, due, quattro e otto contributi nei quattro livelli](/figures/dig-albero-costi.svg)

#### Verifica

Sostituendo la formula nella ricorrenza ottieni $2(2(n/2)-1)+1=2n-1$. Il caso base dà $2\cdot1-1=1$.

### Esercizio 2. Una moneta in più

Per i gettoni da $1,4,5$, trova il minimo numero di gettoni per sommare $8$ e scrivi i valori intermedi da $D[0]$ a $D[8]$.

#### Suggerimento

Per ogni somma calcola il minimo fra gli stati ottenuti togliendo $1$, $4$ oppure $5$ quando possibile.

#### Soluzione

Applichiamo la ricorrenza con i nuovi tagli. Per le somme $0,1,2,3,4,5$ i valori sono $0,1,2,3,1,1$. Per $6$ scegliamo per esempio $5+1$, quindi il valore è $2$. Per $7$ qualunque coppia di tagli vale $2$, $5$, $6$, $8$, $9$ o $10$. Tre gettoni bastano con $5+1+1$. Infine per $8$ si possono usare $4+4$, e un solo gettone non può bastare. La tabella termina con $D[6]=2$, $D[7]=3$, $D[8]=2$.

#### Verifica

La ricostruzione da $8$ passa per $D[4]=1$ usando una moneta da $4$. Una coppia non può produrre $7$: le somme delle coppie sono $2,5,6,8,9,10$.

### Esercizio 3. Ricerca in una lista con duplicati

Vuoi trovare l'indice della prima occorrenza di un numero $x$ in una lista ordinata. Se l'elemento centrale vale $x$, è corretto terminare subito? Costruisci un invariante che permetta di trovare l'indice richiesto.

#### Suggerimento

Mantieni un candidato a sinistra anche quando hai già trovato il valore esatto. Prova a cercare il primo indice con valore almeno $x$.

#### Soluzione

Con la lista $[1,3,3,3,8]$, il centro è in indice $2$ usando indici da zero, ma la prima occorrenza è in indice $1$. Si può cercare il primo indice con valore maggiore o uguale a $x$. In un intervallo semiaperto $[l,r)$ tutti gli indici prima di $l$ hanno un valore minore di $x$, e tutti quelli da $r$ in poi hanno un valore almeno $x$. Se il centro è minore di $x$, aggiorna $l$ al centro più uno. In caso contrario, aggiorna $r$ al centro. Quando $l=r$, tale indice è il primo candidato. Se coincide con la lunghezza della lista o il valore è diverso da $x$, il numero è assente. L'intervallo si dimezza e il costo resta $O(\log n)$.

#### Verifica

Per $x=3$ nella lista dell'esempio, confronta prima l'indice $2$, poi $1$ e infine $0$. Si chiude l'intervallo con $l=r=1$. Per $x=9$, si arriva invece all'indice $5$, oltre gli elementi presenti.
