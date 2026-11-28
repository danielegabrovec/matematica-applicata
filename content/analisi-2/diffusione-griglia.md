---
id: "diffusione-griglia"
area: "analisi-2"
order: 9
title: "Equazione del calore e diffusione su una griglia"
summary: "Dal bilancio locale al primo schema per una PDE, con condizioni al bordo, stabilità ed errore di troncamento."
prerequisites: ["equazioni-dinamica","differenze-quadratura-adattiva"]
aliases: ["PDE","equazione alle derivate parziali","calore","diffusione","stencil","FTCS"]
objectives: ["Discretizzare una derivata temporale e una spaziale seconda","Verificare il principio del massimo discreto","Scegliere il passo temporale al raffinarsi della griglia"]
sources: [{"title":"MIT OpenCourseWare, Numerical Fluid Mechanics, lezione 14","url":"https://ocw.mit.edu/courses/2-29-numerical-fluid-mechanics-spring-2015/b9ada91abb3ab7910c87f8193c6c6611_MIT2_29S15_Lecture14.pdf"}]
---

## Dal flusso alla temperatura

In una barra omogenea di sezione costante la temperatura $u(x,t)$ varia sia nello spazio sia nel tempo. La legge di Fourier lega il flusso di calore al gradiente con $q=-k u_x$, con conducibilità $k>0$. Il calore che entra da un’estremità di un piccolo tratto, meno quello che ne esce dall’altra, cambia l’energia accumulata. Dividendo il bilancio per la lunghezza del tratto e passando al limite si ottiene $\rho c\,u_t=-q_x$, dove $\rho c$ è la capacità termica per unità di volume. Se i coefficienti sono costanti e mancano sorgenti segue $u_t=\alpha u_{xx}$, con $\alpha=k/(\rho c)>0$.

Occorrono un profilo iniziale $u(x,0)$ e condizioni ai due estremi. Mantenere le estremità a temperature assegnate significa imporre condizioni di Dirichlet. Isolarle significa imporre flusso nullo, ossia condizioni di Neumann omogenee. Una barra con estremi freddi può cedere energia all’esterno, mentre una barra isolata conserva il calore totale nel modello.

## Un aggiornamento locale

Siano $\Delta x$ la distanza fra nodi e $\Delta t$ il passo temporale. Scriviamo $u_j^n$ per il valore al nodo $j$ e al tempo $n\Delta t$. Approssimiamo $u_t$ con una differenza in avanti e $u_{xx}$ con una differenza centrata. Risolvendo per il valore futuro si ottiene

$$u_j^{n+1}=r u_{j-1}^n+(1-2r)u_j^n+r u_{j+1}^n,\qquad r=\frac{\alpha\Delta t}{\Delta x^2}.$$

Tutti i termini a destra appartengono allo **stesso** istante. Un programma usa due vettori o salva i valori precedenti. Aggiornare in sequenza nello stesso vettore, leggendo subito un vicino già modificato, realizza un’equazione diversa. Per soluzioni sufficientemente regolari, la differenza temporale approssima la derivata con errore di ordine $\Delta t$ e la differenza spaziale con errore di ordine $\Delta x^2$.

## Perché il passo incontra un limite

Se $0\le r\le1/2$, i tre pesi sono non negativi e sommano uno. Il nuovo valore è una combinazione convessa dei tre precedenti e appartiene al loro intervallo minimo–massimo. Con bordi fissati tra gli stessi estremi, iterando la proprietà nessun nodo supera il massimo iniziale o scende sotto il minimo. È un controllo forte sia per il modello sia per un programma.

Quando $r>1/2$, il coefficiente centrale diventa negativo. Su una griglia periodica con un numero pari di nodi, il profilo alternato $u_j=(-1)^j$ viene moltiplicato a ogni passo per $1-4r$. Se il modulo supera uno, quella componente cresce. L’analisi spiega perché un profilo inizialmente liscio può nascondere per qualche tempo un’instabilità che l’arrotondamento finisce per eccitare.

Con cinque nodi iniziali $(0,0,8,0,0)$, estremi mantenuti a zero e $r=1/4$, il primo passo dà $(0,2,4,2,0)$. Il picco diminuisce e i vicini si scaldano. Al passo seguente compare $(0,2,3,2,0)$. La somma dei nodi interni cala perché gli estremi sono bloccati a zero.

## Esercizi

### Esercizio 1. Raffreddare un picco

Con estremità fissate a zero, parti da (0,0,12,0,0) e r=1/4. Trova tutti i valori dopo un passo e il massimo interno dopo due.

#### Suggerimento

Nel secondo passo usa per ogni nodo i dati della prima riga completa.

#### Soluzione

I pesi sono un quarto, un mezzo, un quarto. Dopo un passo ottieni (0,3,6,3,0). Nel secondo passo il centro vale 3/4 + 3 + 3/4 = 4,5 e i suoi vicini valgono 3. Il massimo interno è quindi 4,5.

![Tre profili sui cinque nodi. Il massimo interno passa da 12 a 6 e poi a 4,5 mentre i bordi sono mantenuti a zero.](/figures/opera-calore.svg)

#### Verifica

Simmetria e principio del massimo impongono valori speculari e un massimo non crescente. La sequenza dei massimi 12, 6, 4,5 soddisfa entrambi i controlli.

### Esercizio 2. Raffinare lo spazio

La diffusività è $0.02\ \mathrm{m^2/s}$ e la distanza tra nodi $0.1\ \mathrm m$. Qual è il massimo passo con pesi non negativi? Ripeti con distanza dimezzata.

#### Suggerimento

Isola il passo temporale nella condizione r≤1/2 e conserva le unità.

#### Soluzione

Il limite è $\Delta t\le \Delta x^2/(2\alpha)$. Dapprima vale $0.01/0.04=0.25$ s. Con passo spaziale 0,05 m il limite diventa $0.0025/0.04=0.0625$ s.

#### Verifica

Dimezzando lo spazio il limite temporale è diventato un quarto. Con entrambi i valori massimi il parametro r torna uguale a 1/2.

### Esercizio 3. Trovare il modo instabile

In una griglia periodica con numero pari di nodi scegli r=0,6. Parti da valori alternati +1 e −1. Calcola l’ampiezza dopo due passi.

#### Suggerimento

Per il nodo +1 i due vicini sono −1. Per linearità basta seguire un singolo fattore.

#### Soluzione

Il fattore per un passo è $1-4r=-1.4$. Il profilo cambia segno e la sua ampiezza diventa 1,4. Dopo due passi il profilo torna col segno originario e l’ampiezza è $1.4^2=1.96$.

#### Verifica

Il valore supera il massimo iniziale di modulo uno. Questo fornisce un controesempio diretto al principio del massimo per quel passo.
