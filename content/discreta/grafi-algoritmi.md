---
id: grafi-algoritmi
area: discreta
title: "Grafi, alberi e complessità"
summary: "Modella connessioni e confronta BFS, DFS e Dijkstra osservando frontiera, predecessori e distanza."
order: 3
prerequisites: ["induzione-combinatoria"]
aliases: ["grafo", "albero", "cammino", "BFS", "DFS", "Dijkstra", "big O", "Theta", "ricorrenza", "automa", "rilassamento", "frontiera"]
objectives: ["Modellare uno scenario con un grafo pesato o non pesato", "Ricostruire un cammino usando i predecessori", "Spiegare perché BFS e Dijkstra misurano cose diverse", "Derivare il costo asintotico di un procedimento semplice"]
sources:
  - title: "MIT OpenCourseWare, Introduction to Algorithms, lezioni 9–13"
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/"
  - title: "Cormen, Leiserson, Rivest e Stein, Introduction to Algorithms, quarta edizione"
    url: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
lab: algorithms
preset: cammini
---

## Un grafo è un modello

Un grafo $G=(V,E)$ specifica vertici $V$ e collegamenti $E$. In un grafo orientato, poter seguire $A\to B$ non implica poter tornare da $B$ ad $A$. In uno non orientato, lo stesso collegamento può essere percorso in entrambi i sensi. I pesi misurano una quantità come la distanza, il tempo o il costo. Il peso di un cammino è la somma dei pesi sui suoi archi. Il numero di archi è una misura separata.

Un albero non orientato è connesso e aciclico. Fra due suoi vertici c'è un unico cammino semplice. Se ci fossero due cammini distinti, una prima separazione e un successivo ricongiungimento formerebbero un ciclo. Un albero di visita conserva il primo predecessore scelto per ogni vertice raggiunto. Non contiene necessariamente tutti gli archi del grafo. Per ricostruire il percorso si segue la catena dei predecessori dalla destinazione alla partenza e poi si inverte l'ordine.

Un automa a stati finiti è un grafo orientato con transizioni comandate dagli ingressi. Per esempio, due stati «pari» e «dispari» si scambiano quando si legge un bit $1$ e rimangono invariati con $0$. Il [capitolo sugli automi](#/capitolo/automi-linguaggi) collega questa rappresentazione alla nozione di linguaggio.

## Esplorazione e costi

Per rappresentare un grafo si può scrivere una lista di vicini per ogni vertice oppure una matrice di adiacenza. Le liste richiedono spazio proporzionale a vertici e archi. In un grafo non orientato, ogni arco fra estremi distinti compare due volte. La matrice usa $|V|^2$ celle, ma permette di verificare direttamente la presenza di un arco dando gli indici dei due estremi.

La visita in ampiezza (BFS) usa una coda FIFO. Inserisce la partenza con distanza $0$. Quando estrae un vertice a distanza $k$, marca immediatamente ogni nuovo vicino e lo inserisce con distanza $k+1$. Marcare al momento dell'inserimento impedisce che due vertici inseriscano due volte lo stesso vicino. La coda estrae i vertici per livelli non decrescenti. Un ipotetico cammino più corto verso un vertice già scoperto avrebbe dovuto passare attraverso un livello elaborato prima, che lo avrebbe già scoperto.

La visita in profondità (DFS) segue un vicino non scoperto prima di esaminare il successivo. La pila delle chiamate ricorda il ramo corrente. Quando una lista di vicini finisce, si risale di un livello. Si ottengono componenti raggiungibili e un albero di visita, la cui profondità può superare la minima distanza in archi. In una rete con cicli, marcare ogni vertice prima di scendere evita di ripetere all'infinito lo stesso ramo.

Con liste di adiacenza, BFS e DFS costano $O(|V|+|E|)$ per una visita completa perché ciascun vertice viene scoperto al più una volta e ogni lista viene scandita una volta. Scriviamo $T(n)=O(g(n))$ se esistono $C>0$ e $n_0$ con $T(n)\le Cg(n)$ per ogni $n\ge n_0$. La stima $T(n)=\Theta(g(n))$ aggiunge anche un limite inferiore dello stesso ordine.

## Pesi e rilassamento

Dijkstra usa una frontiera ordinata per distanza provvisoria. Inizializza la partenza con $0$ e gli altri vertici con $\infty$. Estrae il vertice $u$ con distanza minima. Per ogni arco da $u$ a $v$, valuta il candidato $d(u)+w(u,v)$ e, se è minore di $d(v)$, aggiorna sia la distanza sia il predecessore. Questo aggiornamento si chiama **rilassamento**.

Perché l'estrazione rende la distanza definitiva? Se ci fosse un cammino migliore verso $u$, guarda il primo vertice di quel cammino ancora fuori dall'insieme già estratto. Il suo predecessore è stato elaborato, quindi il rilassamento ha registrato una distanza provvisoria al più pari al costo di quel prefisso. I pesi sono non negativi e il prefisso costa al più quanto il cammino intero. Ne seguirebbe che esiste nella frontiera una distanza minore di quella di $u$, in contraddizione con la scelta di $u$. Una coda di priorità binaria consente di svolgere le estrazioni e gli aggiornamenti in $O((|V|+|E|)\log |V|)$. Il laboratorio ordina esplicitamente i candidati per mostrarne lo stato a ogni passo.

## Esempio svolto. Due obiettivi sullo stesso grafo

Considera $A\to B$ di peso $8$, $A\to C$ di peso $2$, $C\to B$ di peso $3$. Si parte da $A$ e si vuole raggiungere $B$. BFS scopre sia $B$ sia $C$ a distanza $1$. Memorizza $A$ come predecessore di $B$ perché è un vicino diretto. Dijkstra trova prima due candidati, poi estrae $C$ con costo $2$ e migliora il costo verso $B$.

| Momento della visita Dijkstra | Frontiera in ordine | Predecessore di B |
| --- | --- | --- |
| Partenza inizializzata | A(0) | — |
| Elaborato A | C(2), B(8) | A |
| Elaborato C | B(5) | C |
| Estratto B | vuota | C |

![Lo stesso grafo con gli archi A verso B peso 8, A verso C peso 2 e C verso B peso 3, e i due cammini evidenziati separatamente](/figures/rev-disc-cammini.svg)

## Laboratorio

Esegui l'esempio «Pochi archi o poco peso» in BFS. Porta la traccia al risultato e annota l'ordine di visita, il predecessore di $B$ e il peso del cammino mostrato. Passa a Dijkstra e avanza fino al rilassamento di $C\to B$. Guarda il costo provvisorio diminuire da $8$ a $5$. Ripeti con $A\to B$ di peso $4$ per verificare quando la scelta dei due algoritmi coincide. Il modello «Visita e vertice isolato» permette di confrontare la coda BFS con la pila DFS e di scegliere una destinazione irraggiungibile.

## Prova di sintesi

Il grafo conserva relazioni, mentre un algoritmo risponde a una domanda precisa su quelle relazioni. In questa prova devi scegliere cosa rappresentare con i vertici e gli archi e motivare quando il risultato è garantito.

## Esercizi


### Esercizio 1. Cammino più breve in quale senso

Nel grafo con archi $A\to B$ di peso $8$, $A\to C$ di peso $2$ e $C\to B$ di peso $3$, confronta il cammino più corto per numero di archi e per peso.

#### Suggerimento

Compila due colonne separate. In una conta gli archi, nell'altra somma i pesi.

#### Soluzione

L'arco diretto ha lunghezza uno in numero di archi e peso $8$. Il cammino $A\to C\to B$ ha due archi e peso $2+3=5$. È ottimo per il peso, mentre il diretto è ottimo per il numero di archi.

#### Verifica

Con partenza $A$ e arrivo $B$, la tabella finale del laboratorio deve mostrare predecessore $A$ e distanza $1$ in BFS, e predecessore $C$ e costo $5$ in Dijkstra. La somma dei pesi dei due archi della seconda soluzione è inferiore a $8$.

### Esercizio 2. Coppie di indici

Quante volte viene eseguita un'operazione che considera tutti gli indici $1\le i<j\le n$? Qual è l'ordine di crescita?

#### Suggerimento

Fissa prima $j$. Con $j=4$, gli $i$ possibili sono $1,2,3$. Estendi il conteggio a tutti i valori di $j$.

#### Soluzione

Ogni coppia non ordinata di indici corrisponde a un solo ordine con $i<j$. Il numero è $\binom n2=n(n-1)/2$. Per $n\ge2$ è al più $n^2/2$ e almeno $n^2/4$, dunque è $\Theta(n^2)$.

#### Verifica

Per $n=4$ le coppie sono $12,13,14,23,24,34$. Sono sei, lo stesso numero ottenuto sostituendo $4$ nella formula.

### Esercizio 3. Profondità e distanza sul ciclo

Nel grafo non orientato con liste nell'ordine alfabetico e archi $AB,AC,BD,DE,CE$, confronta BFS e DFS da $A$ fino a $E$. Un vertice aggiuntivo $F$ è isolato.

#### Suggerimento

Dopo avere aperto $B$, BFS ha ancora $C$ in coda. DFS può seguire subito il vicino $D$.

#### Soluzione

L'ordine BFS è $A,B,C,D,E$. $C$ raggiunge $E$ prima che venga elaborato $D$, quindi il cammino dell'albero è $A,C,E$ e la distanza è $2$. DFS entra in $A,B,D,E,C$. Quando entra in $E$, la pila contiene $A,B,D,E$ e il cammino DFS ha lunghezza $3$. $F$ resta irraggiungibile in entrambe le tracce perché nessun arco lo collega alla componente di $A$.

#### Verifica

Carica «Visita e vertice isolato» e controlla il predecessore di $E$. Deve essere $C$ in BFS e $D$ in DFS. Cambiando destinazione in $F$, il laboratorio deve mostrare l'irraggiungibilità dopo l'ultimo passo.

### Esercizio 4. Prova di sintesi · La visita in ampiezza e i costi

Confuta «la visita in ampiezza restituisce sempre un cammino di costo minimo se tutti i costi sono positivi». Costruisci un grafo orientato con tre vertici e dimostra perché pesi tutti uguali e positivi sono una condizione sufficiente.

#### Suggerimento

Metti in competizione un arco diretto costoso e due archi economici. Con peso comune riscrivi il costo in funzione del numero di archi.

#### Soluzione

Prendi $s\to t$ di costo 4 e $s\to u\to t$ con ciascun arco di costo 1. La visita in ampiezza scopre $t$ al livello 1, mentre il cammino di costo minimo ne ha due e costa 2. Con peso comune $w>0$, qualunque cammino di $k$ archi ha costo $wk$. L'ampiezza esplora tutti i vertici raggiungibili per livelli, e il primo livello che contiene $t$ ha il minimo $k$. La moltiplicazione per $w>0$ conserva l'ordinamento, quindi minimizza anche il costo.

#### Verifica

Nel controesempio tutti i pesi devono essere positivi e il cammino trovato deve avere meno archi e più costo. Nel secondo caso giustifica il ruolo del peso comune.

### Esercizio 5. Prova di sintesi · Il percorso critico di una consegna

Ogni attività dura il tempo indicato. Un'attività parte dopo il completamento di tutti i predecessori e risorse illimitate consentono lavoro parallelo.

| Attività | Durata | Predecessori |
| --- | --- | --- |
| A | 3 | nessuno |
| B | 2 | nessuno |
| C | 4 | A, B |
| D | 6 | B |
| E | 1 | C, D |

Trova il tempo minimo di completamento e interpreta quali attività ritardano la consegna se durano un'unità in più. Spiega perché non basta sommare tutte le durate.

#### Suggerimento

L'inizio più presto è il massimo dei tempi di fine dei predecessori. Cerca il ramo più lento fino a E.

#### Soluzione

I tempi di fine più presto sono $F_A=3,F_B=2,F_C=7,F_D=8,F_E=9$. Il ramo critico $B\to D\to E$ dura 9 e un'unità aggiuntiva su B, D o E sposta la fine a 10. Una unità in più su A o su C porta il ramo $A\to C$ a fine 8, dove raggiunge D senza allungare il progetto. Sommare 16 ignora il lavoro in parallelo. Un'ordinazione topologica permette di calcolare i massimi via via perché tutti i predecessori precedono l'attività.

#### Verifica

Costruisci una tabella inizio/fine, giustifica il massimo fra le attese di E e prova una perturbazione su ogni ramo.

### Esercizio 6. Prova di sintesi · Diagnosticare prerequisiti impossibili

Un portale deve proporre un ordine per moduli e spiegare eventuali dipendenze incompatibili. Ogni modulo può avere più prerequisiti, alcuni possono essere isolati e alcuni possono apparire due volte nei dati. Progetta il modello e l'algoritmo, compreso un certificato leggibile quando l'ordine non esiste.

#### Suggerimento

Orienta un arco dal prerequisito al modulo. Dopo avere rimosso un vertice senza prerequisiti, aggiorna solo i suoi successori.

#### Soluzione

Registro tutti i moduli come vertici e deduplico gli archi per ciascuna relazione. Uso l'algoritmo di Kahn, mantenendo il grado entrante residuo e una coda dei vertici di grado zero. Gli isolati sono ammissibili all'inizio. Ogni rimozione produce un modulo i cui prerequisiti sono già usciti. Se la coda è vuota con vertici residui, ogni vertice residuo ha almeno un predecessore residuo. Seguendoli a ritroso, prima o poi incontro di nuovo un vertice. Invertire l'ordine del tratto ripetuto produce un ciclo orientato da mostrare con i nomi dei moduli. Un ciclo è incompatibile con qualunque ordine perché richiederebbe che un modulo preceda se stesso.

#### Verifica

Esegui mentalmente il caso $A\to B$, $B\to A$ e C isolato. C deve risultare disponibile, mentre la giustificazione del blocco deve citare il ciclo di A e B.
