---
id: grafi-algoritmi
area: discreta
title: "Grafi, alberi e complessità"
summary: "Modellare connessioni e cammini. Collegare ricorrenze, esplorazione e costo degli algoritmi."
order: 3
prerequisites: ["induzione-combinatoria"]
aliases: ["grafo","albero","cammino","BFS","DFS","Dijkstra","big O","O","Θ","ricorrenza","automa"]
objectives: ["Modellare uno scenario con un grafo pesato o non pesato","Spiegare quando BFS trova i cammini minimi","Derivare il costo asintotico di un procedimento semplice"]
sources:
  - title: "MIT OpenCourseWare, Mathematics for Computer Science"
    url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/"
  - title: "ACM, IEEE-CS e AAAI, CS2023"
    url: "https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm"
---

## Un grafo è un modello

Un grafo $G=(V,E)$ specifica vertici $V$ e collegamenti $E$. In un grafo orientato gli archi hanno verso. I pesi misurano una quantità come la distanza o il costo. Un cammino è una sequenza di vertici collegati da archi. Un albero non orientato è connesso e aciclico: fra due suoi vertici c'è un unico cammino semplice. Se ci fossero due cammini distinti, una prima separazione e un successivo ricongiungimento formerebbero un ciclo.

Un automa a stati finiti è un grafo orientato con transizioni etichettate da ingressi. Per esempio, due stati «pari» e «dispari» si scambiano quando si legge un bit $1$ e rimangono invariati con $0$. A partire da «pari», lo stato finale riconosce la parità del numero di uno.

## Esplorazione e costi

La ricerca in ampiezza (BFS) usa una coda e visita prima i vertici a distanza zero, poi uno, poi due. Il primo arrivo determina un cammino con il minor numero di archi. Con pesi non negativi, Dijkstra estrae il vertice con distanza provvisoria minore e aggiorna le distanze dei suoi vicini. Una visita in profondità (DFS) segue un ramo prima di tornare indietro. Con liste di adiacenza una visita completa costa $O(|V|+|E|)$ perché ogni lista viene esaminata una volta.

Scriviamo $T(n)=O(g(n))$ quando esistono $C>0$ e $n_0$ con $T(n)\le Cg(n)$ per tutti $n\ge n_0$. La stima $\Theta(g(n))$ aggiunge anche un limite inferiore dello stesso ordine. Per esempio, dimezzare $n$ a ogni iterazione richiede circa $\log_2 n$ passi, poiché dopo $k$ dimezzamenti restano circa $n/2^k$ candidati.

## Esercizi

### Esercizio 1. Cammino più breve in quale senso

Nel grafo con archi $A\to B$ di peso $8$, $A\to C$ di peso $2$ e $C\to B$ di peso $3$, confronta il cammino più corto per numero di archi e per peso.

#### Soluzione

L'arco diretto ha lunghezza uno in numero di archi e peso $8$. Il cammino $A\to C\to B$ ha due archi e peso $2+3=5$. È ottimo per il peso, mentre il diretto è ottimo per il numero di archi.

![La strada diretta usa meno archi. Passando per C si ottiene il peso totale minore.](/figures/lettura-cammini.svg)

### Esercizio 2. Coppie di indici

Quante volte viene eseguita un'operazione che considera tutti gli indici $1\le i<j\le n$? Qual è l'ordine di crescita?

#### Soluzione

Ogni coppia non ordinata di indici corrisponde a un solo ordine con $i<j$. Il numero è $\binom n2=n(n-1)/2$. Per $n\ge2$ è al più $n^2/2$ e almeno $n^2/4$, dunque è $\Theta(n^2)$.
