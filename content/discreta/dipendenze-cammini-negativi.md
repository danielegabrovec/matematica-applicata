---
id: dipendenze-cammini-negativi
area: discreta
title: "Dipendenze, ordinamento topologico e cammini con costi negativi"
summary: "Ordina attività vincolate, risolvi cammini in un DAG e usa Bellman–Ford per distinguere pesi negativi da cicli negativi."
order: 3.25
prerequisites: ["grafi-algoritmi","relazioni-ordini-reticoli"]
aliases: ["DAG", "ordinamento topologico", "Kahn", "Bellman-Ford", "ciclo negativo", "cammini minimi", "dipendenze", "componenti fortemente connesse", "Kosaraju", "grafo condensato", "SCC"]
objectives: ["Calcolare un ordinamento topologico e riconoscere un ciclo", "Rilassare vincoli e pesi una sola volta in ordine topologico", "Derivare i passaggi di Bellman–Ford e interpretare un ciclo di peso negativo", "Comprimere le dipendenze cicliche in componenti fortemente connesse"]
sources:
  - title: "Cormen, Leiserson, Rivest e Stein, Introduction to Algorithms, indice MIT Press, §§ 20.4–20.5, 22.1–22.3"
    url: "https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/4e_toc.pdf"
  - title: "MIT OpenCourseWare, Introduction to Algorithms, lezioni 10–13"
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/"
---

## Ordinare le attività dipendenti

In un DAG, cioè un grafo orientato aciclico, un ordinamento topologico elenca tutti i vertici in modo che ogni arco $u\to v$ vada da un vertice elencato prima a uno elencato dopo. Per esempio, se $u$ è una libreria e $v$ un'applicazione che la usa, $u$ deve comparire prima di $v$. L'ordine può essere non unico. Due attività indipendenti possono scambiarsi posto se tutti gli archi continuano a essere rispettati.

L'algoritmo di Kahn parte dal grado entrante di ciascun vertice. Inserisce nella frontiera i vertici con grado entrante zero. Ne estrae uno, lo aggiunge all'ordine e rimuove i suoi archi uscenti, aggiornando il conteggio dei vicini. Ogni vicino che scende a zero diventa disponibile. Se la frontiera si svuota con vertici ancora da elaborare, ciascun vertice rimasto ha almeno un predecessore rimasto. Seguendo a ritroso questi predecessori in un insieme finito si incontra di nuovo un vertice e si chiude un ciclo. Quindi nessun ordinamento topologico completo è possibile.

## Distanze in ordine topologico

Se il grafo è un DAG, fissato un ordine topologico, inizializza $d(s)=0$ e gli altri valori a $\infty$. Scorri i vertici in quell'ordine e rilassa tutti gli archi uscenti dai vertici raggiungibili. Quando elabori $u$, tutti i possibili archi entranti da altri vertici sono già stati esaminati. Perciò la distanza di $u$ è definitiva. Questo vale anche quando un arco ha peso negativo, perché i percorsi seguono comunque l'ordine topologico e non possono tornare indietro. Con liste di adiacenza il tempo è $O(|V|+|E|)$.

**Esempio svolto.** Sul grafo con $A\to B$ di peso $2$, $A\to C$ di peso $5$ e $C\to B$ di peso $-4$, un ordine topologico è $A,C,B$. Dopo $A$ le distanze sono $d(B)=2$ e $d(C)=5$. Dopo $C$, la proposta verso $B$ è $5-4=1$, migliore di $2$. In Dijkstra, invece, $B$ verrebbe estratto con valore $2$ prima di $C$. Il peso negativo viola precisamente l'ipotesi che consente di rendere definitiva quella prima estrazione.

![Un cammino diretto verso B costa 2, un cammino attraverso C costa 1 a causa dell’arco negativo](/figures/rev-disc-negativo.svg)

## Componenti fortemente connesse e grafo condensato

In un grafo diretto due vertici appartengono alla stessa **componente fortemente connessa** quando ciascuno è raggiungibile dall’altro. Questa condizione è una relazione di equivalenza. Il cammino vuoto garantisce la riflessività, la richiesta in entrambe le direzioni garantisce la simmetria e la concatenazione dei cammini garantisce la transitività. Le classi così ottenute separano i gruppi di vertici mutuamente dipendenti.

Il **grafo condensato** ha un vertice per componente e un arco $X\to Y$ quando un arco originale collega un vertice di $X$ a un vertice di $Y$, con $X\ne Y$. Gli archi interni scompaiono e più archi fra le stesse due componenti possono diventare un solo arco. Se il condensato contenesse un ciclo di due o più componenti, sarebbe possibile partire da un vertice di una di esse, raggiungere un vertice di qualunque altra e tornare indietro andando avanti lungo il resto del ciclo. Le componenti del ciclo sarebbero dunque una sola classe. Il condensato è sempre un DAG e si può ordinare con Kahn.

L’**algoritmo di Kosaraju** trova le componenti con due passaggi DFS. Esegui una DFS sul grafo originale, ripartendo dai vertici ancora non visitati fino a coprirli tutti. Salva ogni vertice quando termina la visita dei suoi discendenti. Poi inverti tutti gli archi e azzera i segni di visita. In questo grafo trasposto avvia una DFS dai vertici nell’ordine inverso di conclusione. Ogni nuova DFS assegna una sola componente.

Per capire l’ordine del secondo passaggio, considera un arco $X\to Y$ tra componenti diverse. Se il primo passaggio scopre prima $X$, da lì raggiunge $Y$ e ne termina la visita prima di chiudere l’invocazione sul primo vertice di $X$. Se invece scopre prima $Y$, quella visita non può raggiungere $X$ e termina prima che $X$ venga scoperta. In entrambi i casi l’ultimo tempo di fine in $X$ è maggiore dell’ultimo tempo di fine in $Y$. Nel trasposto si esaminano quindi per prime le componenti che, tra quelle ancora da assegnare, non hanno archi uscenti verso altre non assegnate. Usando liste di adiacenza, i due passaggi e la costruzione del trasposto richiedono tempo $O(|V|+|E|)$.

### Esempio svolto. Ordinare gruppi di dipendenze

Prendi gli archi $A\to B$, $B\to C$, $C\to A$, $C\to D$, $D\to E$, $E\to D$, $E\to F$. La DFS da $A$ raggiunge $F$ attraverso la sequenza $A,B,C,D,E,F$. Il primo vertice a terminare è $F$, seguito da $E,D,C,B,A$ mentre la ricorsione risale.

| Avvio sul trasposto | Nuovi vertici scoperti | Motivo per cui la visita si arresta |
| --- | --- | --- |
| $A$ | $A,C,B$ | Il collegamento fra i primi due gruppi ora va da $D$ verso $C$. |
| $D$ | $D,E$ | Il ritorno a $C$ trova un vertice già assegnato. |
| $F$ | $F$ | Il solo vicino $E$ è già assegnato. |

![A, B e C formano la prima componente, D ed E la seconda e F la terza. Gli archi fra gruppi producono un DAG con due frecce orientate nello stesso verso.](/figures/rev-practice-disc-condensazione.svg)

Sul grafo originale puoi verificare le classi direttamente. $A,B,C$ si raggiungono lungo il loro ciclo e $D,E$ lungo i due archi reciproci. $F$ non ha archi uscenti. I soli passaggi tra classi sono da $\{A,B,C\}$ a $\{D,E\}$ e da $\{D,E\}$ a $\{F\}$. Un ordinamento del condensato mette quei gruppi in quest’ordine. Dentro i primi due gruppi le dipendenze sono ancora cicliche, quindi per imporre un ordine a ogni singola attività serve modificare almeno un vincolo di ciascun ciclo.

## Bellman–Ford e il limite dei cammini semplici

Con pesi arbitrari si può limitare prima il numero di archi. Indichiamo con $d_k(v)$ il costo migliore dalla partenza a $v$ usando **al più** $k$ archi. Al livello zero, solo la partenza ha distanza finita. Al livello successivo possiamo mantenere il cammino precedente oppure aggiungere un ultimo arco:
$$
d_k(v)=\min\!\left(d_{k-1}(v),\min_{(u,v)\in E}\{d_{k-1}(u)+w(u,v)\}\right).
$$
Si può implementare la ricorrenza con due vettori, uno per lo strato precedente e uno per il nuovo. Una versione comune aggiorna lo stesso vettore durante una scansione degli archi. In quel caso l'ordine degli archi può anticipare miglioramenti nello stesso passaggio. Dopo $|V|-1$ scansioni, entrambe le versioni hanno distanze minime finite per i vertici raggiungibili se nessun ciclo di peso negativo è raggiungibile.

Il limite di $|V|-1$ viene dai cammini semplici. Se un percorso ripassa da un vertice, gli archi fra i due passaggi formano un ciclo. Un ciclo non negativo si può eliminare senza aumentare il costo, finché rimane un cammino con al più $|V|-1$ archi. Se la scansione ulteriore migliora una distanza finita, certifica la presenza di un ciclo negativo raggiungibile. Percorrerlo ripetutamente permette di abbassare senza limite il costo verso i vertici raggiungibili dal ciclo. Un ciclo isolato dalla partenza non ha questo effetto. Il costo di Bellman–Ford è $O(|V||E|)$.

## Esercizi

### Esercizio 1. Pianificare una dipendenza

Gli archi di dipendenza sono $A\to C$, $B\to C$, $B\to D$, $C\to E$, $D\to E$. Applica Kahn scegliendo il primo nome alfabetico fra i disponibili. Che cosa succede aggiungendo $E\to B$?

#### Suggerimento

Annota i gradi entranti di $C$, $D$ ed $E$ prima di rimuovere gli archi. Un vicino entra in frontiera solo quando il suo conteggio raggiunge zero.

#### Soluzione

All'inizio sono disponibili $A$ e $B$. Tolto $A$, resta disponibile solo $B$ perché $C$ ha ancora un arco entrante. Tolto $B$, diventano disponibili $C$ e $D$. Si estrae $C$, poi $D$. Dopo $D$ il grado entrante di $E$ è zero. L'ordine è $A,B,C,D,E$. Con $E\to B$ resta inizialmente solo $A$. Dopo averlo estratto non si può proseguire. Il ciclo $B\to D\to E\to B$ rende incompatibili le dipendenze.

#### Verifica

Nel primo ordine le posizioni aumentano lungo tutti i cinque archi. Nel secondo grafo il ciclo imporrebbe contemporaneamente che $B$ preceda $D$, $D$ preceda $E$ ed $E$ preceda $B$.

### Esercizio 2. Rilassare su un grafo aciclico

Da $S$ partono $S\to X$ di peso $3$ e $S\to Y$ di peso $5$. Si hanno anche $Y\to X$ di peso $-4$ e $X\to T$ di peso $2$. Trova un ordine topologico e il costo minimo da $S$ a $T$.

#### Suggerimento

L'ordine deve mettere $Y$ prima di $X$, anche se $Y$ inizialmente costa più di $X$.

#### Soluzione

L'ordine è $S,Y,X,T$. Da $S$ si ottengono $d(Y)=5$ e $d(X)=3$. Da $Y$ il candidato per $X$ è $5-4=1$, che sostituisce $3$ e mette $Y$ come predecessore. Da $X$ si assegna a $T$ il costo $1+2=3$. Il cammino ricostruito è $S\to Y\to X\to T$.

#### Verifica

I due cammini verso $T$ hanno pesi $3+2=5$ e $5-4+2=3$. Il calcolo in ordine topologico sceglie il secondo.

### Esercizio 3. Individuare un costo senza minimo

Sia $S\to A$ di peso $1$, $A\to B$ di peso $1$, $B\to A$ di peso $-3$ e $B\to T$ di peso $4$. Spiega se esiste un minimo da $S$ a $T$ e trova il primo livello della ricorrenza in cui $d_k(A)$ scende sotto $1$.

#### Suggerimento

Segui il ciclo da $A$ fino al ritorno ad $A$. Conta quanti archi servono per entrarvi e percorrerlo una volta.

#### Soluzione

Il ciclo $A\to B\to A$ pesa $1-3=-2$. Si raggiunge $A$ dopo un arco, con costo $1$. Dopo tre archi si è percorsa anche una volta l'andata e ritorno, con $d_3(A)=1+1-3=-1<1$. Il viaggio diretto verso $T$ attraverso $A$ e $B$ pesa $1+1+4=6$. Intercalando $j$ giri del ciclo prima di uscire verso $T$, il peso diventa $6-2j$ e può essere arbitrariamente piccolo. Quindi non esiste un minimo finito.

#### Verifica

Per $j=0,1,2$ ottieni pesi $6,4,2$ con $3,5,7$ archi. Non confondere il minimo fra i cammini con al più un dato numero di archi con il minimo su tutti i percorsi.
