---
id: relazioni-ordini-reticoli
area: discreta
title: "Relazioni, ordini e reticoli"
summary: "Usa relazioni e chiusure per raggruppare elementi, descrivere dipendenze e leggere diagrammi di Hasse."
order: 1.5
prerequisites: ["logica-dimostrazioni"]
aliases: ["equivalenza", "partizione", "quoziente", "ordine parziale", "Hasse", "reticolo", "chiusura transitiva", "classi"]
objectives: ["Riconoscere equivalenze e ordini parziali", "Calcolare classi e chiusure transitive", "Ricavare incontro e giunzione da un ordine finito"]
sources:
  - title: "Piacentini Cattaneo, Matematica discreta e applicazioni, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC3.9788808068132.pdf"
  - title: "Rosen, Discrete Mathematics and Its Applications, indice McGraw Hill"
    url: "https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html"
---

## Dalle coppie alle proprietà di una relazione

Una relazione binaria su $A$ è un sottoinsieme di $A\times A$. Scrivere $xRy$ significa che la coppia ordinata $(x,y)$ appartiene a quel sottoinsieme. Per un insieme finito la stessa informazione si può rappresentare con una matrice di zeri e uno, con gli stessi elementi sulle righe e sulle colonne, oppure con un grafo orientato nel quale $x\to y$ indica $xRy$.

| Proprietà | Condizione da verificare per tutti gli elementi coinvolti |
| --- | --- |
| Riflessiva | $xRx$ |
| Simmetrica | Da $xRy$ segue $yRx$ |
| Antisimmetrica | Se $xRy$ e $yRx$, allora $x=y$ |
| Transitiva | Da $xRy$ e $yRz$ segue $xRz$ |

Simmetria e antisimmetria rispondono a domande diverse. L'uguaglianza le soddisfa entrambe. Su $\{1,2,3\}$ la relazione «minore o uguale» è riflessiva, antisimmetrica e transitiva. La relazione «minore» è transitiva ma neppure un elemento è minore di sé stesso.

## Equivalenza, partizione e funzione

Una relazione di equivalenza è riflessiva, simmetrica e transitiva. La classe $[x]=\{y:yRx\}$ raccoglie gli elementi equivalenti a $x$. Due classi che condividono un elemento $z$ coincidono. Infatti, se $xRz$ e $yRz$, la simmetria dà $zRy$ e la transitività dà $xRy$. Ripetendo lo stesso ragionamento, ogni elemento equivalente a uno dei due è equivalente anche all'altro. Le classi sono quindi disgiunte a due a due e la loro unione è $A$. Inversamente, una partizione induce un'equivalenza facendo appartenere alla relazione gli elementi dello stesso blocco.

Una funzione $f:A\to B$ assegna un solo valore a ogni elemento di $A$. La proprietà $f(x)=f(y)$ induce un'equivalenza. Per esempio, raggruppare file per estensione normalizzata rende equivalenti `app.TS` e `test.ts` se prima si trasforma ogni estensione in minuscolo. Lo stesso criterio cambia se si include anche la dimensione nella chiave. Specificare la funzione chiarisce quale informazione si perde nel raggruppamento.

## Ordini parziali e diagrammi di Hasse

Una relazione riflessiva, antisimmetrica e transitiva è un ordine parziale. Due elementi possono essere incomparabili. In un diagramma di Hasse si omettono autoriferimenti e archi deducibili per transitività. Si sale da un elemento al successivo solo se non esiste un elemento intermedio. Per sapere se $x\le y$, si cerca un cammino interamente crescente da $x$ a $y$.

In un insieme parzialmente ordinato, il massimo è maggiore o uguale a tutti gli elementi. Un elemento è massimale se sopra di sé non ha elementi strettamente maggiori. Un insieme può avere più massimali e nessun massimo. Per esempio, le dipendenze di un progetto possono lasciare due attività finali, entrambe massimali, senza dare priorità a nessuna delle due.

Un reticolo ammette per ogni coppia l'**incontro**, cioè il massimo dei minoranti comuni, e la **giunzione**, cioè il minimo dei maggioranti comuni. Con l'inclusione tra sottoinsiemi questi elementi sono intersezione e unione. Con la divisibilità tra i divisori positivi di uno stesso intero corrispondono a MCD e mcm. In quest'ultimo caso l'ordine è «divide», quindi leggere le etichette come normali disuguaglianze numeriche può portare a confronti sbagliati.

## Esempio svolto. Chiusura delle dipendenze

Una compilazione richiede che $A$ termini prima di $B$ e prima di $C$, e che $B$ termini prima di $D$. La relazione diretta è $\{(A,B),(A,C),(B,D)\}$. Questa relazione non contiene ancora $(A,D)$, pur essendo $D$ indirettamente condizionata da $A$. La **chiusura transitiva** aggiunge $(A,D)$, ottenendo tutte le coppie collegate da un cammino di lunghezza almeno uno. Per la chiusura riflessiva e transitiva si aggiungono anche le quattro coppie $(x,x)$.

Questo metodo funziona anche a partire da una matrice di adiacenza. Per ogni vertice $k$, si esaminano gli indici $i,j$ e si rende vera la cella $(i,j)$ se sono già vere $(i,k)$ e $(k,j)$. Dopo aver elaborato i primi $k$ vertici, le celle descrivono i cammini i cui vertici intermedi appartengono a quell'insieme. L'invariante spiega perché su $n$ vertici si possono esaminare $n^3$ triple nell'algoritmo di Warshall.

## Esercizi

### Esercizio 1. Raggruppare per classe

Su $\{0,1,2,3,4,5,6,7\}$ poni $aRb$ se $3$ divide $a-b$. Dimostra che è un'equivalenza e scrivi la partizione.

#### Suggerimento

Traduci «$3$ divide $a-b$» in $a-b=3k$. Per la transitività somma due uguaglianze.

#### Soluzione

Per riflessività, $a-a=0$ è un multiplo di $3$. Se $a-b=3k$, allora $b-a=-3k$, da cui segue la simmetria. Se $a-b=3k$ e $b-c=3h$, allora $a-c=3(k+h)$, da cui segue la transitività. Le classi corrispondono ai resti $0,1,2$. Sono $\{0,3,6\}$, $\{1,4,7\}$ e $\{2,5\}$. Gli otto elementi compaiono una volta ciascuno.

#### Verifica

Dai blocchi risultano cardinalità $3+3+2=8$. Per esempio $4$ e $7$ stanno nello stesso blocco perché differiscono di $3$, mentre $4$ e $5$ differiscono di $1$.

### Esercizio 2. Incontro e giunzione fra divisori

Ordina per divisibilità i divisori positivi di $12$. Trova l'incontro e la giunzione di $4$ e $6$. Stabilisci se $3$ e $4$ sono confrontabili.

#### Suggerimento

Elenca prima tutti i divisori di $12$. Per l'incontro cerca i divisori comuni. Per la giunzione cerca i multipli comuni dentro quella lista.

#### Soluzione

I divisori sono $1,2,3,4,6,12$. I minoranti comuni di $4$ e $6$ sono $1$ e $2$. Poiché $1$ divide $2$, l'incontro è $2$. L'unico maggiorante comune è $12$, che è quindi la giunzione. Nel disegno, verso l'alto si passa da un divisore a un multiplo immediato nella lista. Da $3$ si sale a $6$ e poi a $12$, mentre da $4$ si sale direttamente a $12$. Nessuno dei due cammini raggiunge l'altro elemento.

![Diagramma di Hasse dei divisori di 12 con 4 e 6 evidenziati, incontro 2 in basso e giunzione 12 in alto](/figures/dig-hasse-12.svg)

#### Verifica

Controlla che $2$ divida sia $4$ sia $6$ e che ogni divisore comune divida $2$. Controlla anche che entrambi dividano $12$. Nessuna divisione fra $3$ e $4$ è intera.

### Esercizio 3. Dipendenze e ridondanza

Considera $P\to Q$, $P\to R$, $Q\to S$, $R\to S$ e $P\to S$. Quale arco puoi togliere lasciando invariati i vincoli indiretti? Quali coppie distinte contiene la chiusura transitiva dopo la rimozione?

#### Suggerimento

Prova a eliminare un solo arco e chiediti se puoi raggiungere ancora il suo arrivo dalla sua partenza.

#### Soluzione

Puoi togliere $P\to S$ perché esistono già due cammini dal suo punto di partenza al suo punto di arrivo, attraverso $Q$ e attraverso $R$. La chiusura contiene $(P,Q),(P,R),(Q,S),(R,S),(P,S)$. Le prime quattro coppie sono immediate e l'ultima è recuperata per transitività. Ogni altro cammino finisce in $S$, che non ha archi uscenti.

#### Verifica

Dopo avere tolto $P\to S$, i cammini $P\to Q\to S$ e $P\to R\to S$ sopravvivono. Se invece togli $Q\to S$, da $Q$ non parte più alcun cammino verso $S$.
