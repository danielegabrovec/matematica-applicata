---
id: reti-alberi-colorazione
area: discreta
title: "Connessioni, alberi ricoprenti e colorazione"
summary: "Usa strutture diverse per visitare tutti gli archi, collegare vertici al minor costo e assegnare risorse senza conflitti."
order: 3.3
prerequisites: ["grafi-algoritmi","ricorrenze-progettazione-algoritmi"]
aliases: ["Kruskal", "albero ricoprente minimo", "MST", "Euler", "Hamilton", "bipartito", "colorazione", "taglio", "union-find"]
objectives: ["Distinguere cammini euleriani e hamiltoniani da alberi ricoprenti", "Applicare Kruskal e giustificare la scelta del prossimo arco", "Riconoscere grafi bipartiti e conflitti di colorazione"]
sources:
  - title: "Piacentini Cattaneo, Matematica discreta e applicazioni, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC3.9788808068132.pdf"
  - title: "Rosen, Discrete Mathematics and Its Applications, indice McGraw Hill"
    url: "https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html"
---

## Archi, vertici e componenti

In un grafo non orientato, la coppia di estremi di ogni arco contribuisce due unità alla somma dei gradi. Perciò $\sum_v\deg v=2|E|$, e il numero di gradi dispari è pari. Un percorso euleriano usa ciascun arco esattamente una volta. Un percorso hamiltoniano passa invece da ciascun vertice esattamente una volta. Il primo serve per pianificare l'ispezione di tutte le strade di un settore. Il secondo descrive la visita di tutte le fermate. Il grado locale risolve il problema euleriano, mentre da solo non decide quello hamiltoniano.

In un grafo non orientato con tutti i vertici non isolati nella stessa componente, un circuito euleriano esiste se tutti i gradi sono pari. Un percorso euleriano aperto esiste se ci sono esattamente due gradi dispari, che saranno il punto di partenza e quello di arrivo. L'idea è che ogni arrivo a un vertice intermedio richiede una partenza tramite un altro arco. Nel caso pari si può seguire un circuito fino al ritorno alla partenza. Se restano archi inutilizzati, la connessione permette di trovare un vertice del circuito da cui inserire un altro circuito. Nel caso con due gradi dispari, si aggiunge temporaneamente un arco fra i due, si trova un circuito e si rimuove l'arco aggiunto.

## Esempio svolto. Collegare stazioni con costo minimo

Un **albero ricoprente** contiene tutti i vertici del grafo, è connesso e non ha cicli. Con $n$ vertici ha $n-1$ archi. In un grafo pesato connesso vogliamo un albero che minimizzi la somma dei pesi. Kruskal ordina gli archi per costo e li considera in ordine crescente. Aggiunge un arco solo se i suoi estremi appartengono a componenti diverse della foresta già costruita. Una struttura *union-find* consente di cercare la componente di un vertice e unire due componenti.

Perché la scelta è sicura? Sia $C$ una componente della foresta corrente e sia $e$ un arco di costo minimo che attraversa il taglio fra $C$ e il resto. Considera un albero ottimo che contiene già la foresta. Se non contiene $e$, aggiungendo $e$ si crea un ciclo. Il percorso del ciclo torna oltre il taglio attraverso un altro arco $f$. Questo arco non fa parte della foresta e pesa almeno quanto $e$. Sostituire $f$ con $e$ mantiene la connessione e non aumenta il costo. Il ragionamento giustifica la scelta anche quando i pesi sono uguali.

Per esempio, se $AB=1$, $BC=3$, $AC=4$ e $CD=4$, gli archi $AB$, $BC$, $CD$ costano complessivamente $8$. L'arco $AC$ chiuderebbe il ciclo $A$–$B$–$C$ e non serve. Si noti che un albero di peso minimo non è necessariamente un albero dei cammini minimi da un'origine. In questo esempio da $A$ a $C$ la via dell'albero costa $4$, esattamente quanto l'arco diretto, ma cambiando $AC$ a $3.5$ l'albero resterebbe lo stesso mentre il cammino migliore diventerebbe diretto.

## Risorse incompatibili e due colori

In una colorazione propria due vertici adiacenti ricevono colori diversi. Per assegnare lezioni a due fasce orarie si rappresenta ogni lezione come vertice e si collega ogni coppia che condivide almeno un partecipante. L'esistenza di una colorazione a due colori coincide con l'essere **bipartito**. Si usa BFS da un vertice di ogni componente, assegnando al vicino il colore opposto. Un conflitto appare quando un arco congiunge vertici di uguale colore. Un ciclo di lunghezza dispari impedisce sempre due colori, perché alternarli lungo il ciclo lascia gli ultimi due vertici adiacenti con lo stesso colore. Viceversa, il controllo BFS trova una colorazione oppure un conflitto da cui si può ricavare un ciclo dispari.

## Esercizi

### Esercizio 1. Collegare quattro stazioni

Siano $AB=1$, $BC=2$, $AC=3$, $BD=4$, $CD=5$ e $AD=8$. Applica Kruskal. Indica l'arco scartato prima di ottenere l'albero e confronta il cammino da $A$ a $C$ nell'albero con quello del grafo.

#### Suggerimento

Ordina gli archi per peso. Prima di scegliere ciascun arco, verifica se i suoi estremi sono in componenti distinte.

#### Soluzione

Si aggiungono $AB$ e $BC$. A quel punto $A,B,C$ sono nella stessa componente. $AC$ produrrebbe un ciclo e si scarta. $BD$ collega $D$, finora isolato, perciò si aggiunge. Il costo è $1+2+4=7$. Nell'albero da $A$ a $C$ si percorre $A$–$B$–$C$ con costo $3$. Nel grafo l'arco diretto costa anch'esso $3$. Le due scelte ottimizzano criteri diversi, benché il costo del cammino coincida in questo caso.

![Quattro stazioni con archi AB 1, BC 2 e BD 4 selezionati e AC 3 scartato perché forma un ciclo](/figures/dig-kruskal-rete.svg)

#### Verifica

Tre archi su quattro nodi bastano perché gli archi scelti connettono tutti i vertici. $A,B,C$ formano già una componente al momento di esaminare $AC$.

### Esercizio 2. Disegnare senza ripassare gli archi

Un grafo consiste nel quadrato $ABCD$ con diagonale $AC$. Esiste un circuito euleriano? Se esiste un percorso aperto, indicane uno.

#### Suggerimento

Conta quante volte ciascun vertice compare come estremo. In un percorso euleriano aperto solo i due estremi possono avere grado dispari.

#### Soluzione

I vertici $A$ e $C$ hanno grado $3$, mentre $B$ e $D$ hanno grado $2$. Non esiste un circuito euleriano. Esiste un percorso che parte in uno dei due vertici dispari e finisce nell'altro. Per esempio $A$–$B$–$C$–$D$–$A$–$C$ percorre i quattro lati e la diagonale una volta ciascuno.

#### Verifica

Spunta i cinque archi lungo $A,B,C,D,A,C$. Si usano i quattro lati una volta e la diagonale una volta. Inizio e fine sono precisamente i due vertici dispari.

### Esercizio 3. Due fasce orarie

I conflitti fra attività sono $AB$, $BC$, $CD$, $DA$, $CE$. Assegna due fasce a tutte le attività. Che cosa cambia aggiungendo il vincolo $AC$?

#### Suggerimento

Assegna il secondo orario ai vicini di $A$ e propaga i vincoli. Con l'arco extra controlla se si forma un ciclo dispari.

#### Soluzione

Metti $A$ nella prima fascia. I vicini $B$ e $D$ vanno nella seconda. Da $B$ e $D$ si deduce che $C$ va nella prima. Da $C$ si deduce che $E$ va nella seconda. I cinque archi iniziali sono rispettati. Il nuovo arco $AC$ unisce i due elementi della prima fascia e crea il triangolo $ABC$. Un ciclo di tre vertici richiede tre fasce. Lasciare $C$ nella terza e mantenere le altre assegnazioni rispetta tutti i vincoli.

#### Verifica

Nella prima assegnazione, i lati $AB,BC,CD,DA$ alternano le due fasce e anche $CE$ le distingue. Dopo l'aggiunta, nel triangolo $ABC$ tutte le coppie sono in conflitto.
