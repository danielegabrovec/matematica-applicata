---
id: studio-funzione-razionale
area: analisi-1
title: "Uno studio di funzione dall'inizio al grafico"
summary: "Integrare dominio, segno, limiti, derivate e concavità in un grafico motivato."
order: 5.5
prerequisites: ["disequazioni-razionali","limiti-metodi","teoremi-derivate"]
aliases: ["studio di funzione","funzione razionale","asintoto","concavità","estremo relativo","flesso","grafico qualitativo"]
objectives: ["Costruire uno studio completo in un ordine che rispetta il dominio","Distinguere un estremo locale da un estremo globale","Controllare il grafico con identità algebriche e punti campione"]
sources:
  - title: "OpenStax, Calculus I, §4.5"
    url: "https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: graph
---

## La sequenza dei controlli

Comincia dal dominio. Se salti un punto escluso puoi tracciare un raccordo che la funzione non possiede, oppure qualificare come flesso un cambio di concavità al di fuori del dominio. Cerca poi intersezioni e segno. Limiti e asintoti fissano il comportamento ai bordi. Usa $f'$ per monotonia ed estremi e $f''$ per concavità. Infine confronta questi risultati con punti campione.

Studiamo $f(x)=(x^2-2x+2)/(x-1)$. Il dominio esclude $1$. Al numeratore, $(x-1)^2+1>0$, quindi il segno è quello di $x-1$ e non ci sono zeri. L'asse verticale è intersecato in $(0,-2)$.

## Limiti e comportamento vicino al polo

La divisione restituisce $f(x)=x-1+1/(x-1)$, per $x\ne1$. Il termine reciproco tende a zero per $x\to\pm\infty$, quindi $y=x-1$ è asintoto obliquo. Nel polo $x=1$ il limite sinistro è $-\infty$ e quello destro $+\infty$. Il ramo sinistro sta sotto l'asintoto obliquo e il destro sta sopra, perché $f(x)-(x-1)=1/(x-1)$.

## Derivate, estremi e concavità

Da $f'=1-1/(x-1)^2=x(x-2)/(x-1)^2$ otteniamo intervalli di crescita $(-\infty,0)$ e $(2,+\infty)$, e intervalli di decrescita $(0,1)$ e $(1,2)$. Cambiando segno da positivo a negativo, $x=0$ dà un massimo locale. Cambiando da negativo a positivo, $x=2$ dà un minimo locale. Nessuno è un estremo globale sull'unione dei rami, perché la funzione è illimitata in entrambi i versi.

La derivata seconda $f''=2/(x-1)^3$ è negativa sul ramo sinistro e positiva sul destro. Il punto $x=1$ è escluso, quindi non è un flesso. Poiché i due rami sono continui, i loro valori riempiono $(-\infty,-2]\cup[2,+\infty)$. Nel laboratorio, inserisci la formula ridotta e aggiungi $x-1$ come seconda curva per vedere la distanza dall'asintoto.

## Esercizi

### Esercizio 1. Dalla teoria al disegno

Riporta su un grafico gli estremi e gli asintoti della funzione studiata.

#### Suggerimento

Per ogni lato del polo indica prima il valore limite e poi il verso di percorrenza determinato da $f'$.

#### Soluzione

A sinistra il ramo sale da quote molto negative al massimo $(0,-2)$ e poi ricade verso $-\infty$ avvicinandosi al polo da sinistra. A destra il ramo scende da $+\infty$ al minimo $(2,2)$ e poi risale. Lo scarto dalla retta $y=x-1$ è negativo a sinistra e positivo a destra.

![Rami separati dall'asintoto verticale x uguale uno. Il massimo locale è in zero meno due e il minimo locale in due due. L'asintoto obliquo è y uguale x meno uno.](/figures/rev-fond-studio-funzione-razionale.svg)

#### Verifica

Poni $t=x-1$. Per $t>0$, $t+1/t-2=(t-1)^2/t\ge0$ e l'uguaglianza vale solo in $t=1$. Per $t<0$ vale la simmetria $f(1-t)=-f(1+t)$. Ritroviamo per via algebrica le quote estreme dei due rami.

### Esercizio 2. Quante intersezioni a una quota positiva

Trova le intersezioni di $f$ con $y=5/2$.

#### Suggerimento

Chiama $t=x-1$ e moltiplica l'equazione per $t$ nel dominio.

#### Soluzione

Da $t+1/t=5/2$ ricaviamo $2t^2-5t+2=0$, cioè $(2t-1)(t-2)=0$. Quindi $t=1/2$ oppure $t=2$, che corrispondono a $x=3/2$ e $x=3$.

#### Verifica

I due $t$ sono reciproci e danno lo stesso valore a $t+1/t$. Per il grafico, la quota $5/2$ è sopra il minimo del ramo destro e lo incontra una volta per ciascun lato di $x=2$.

### Esercizio 3. Una derivata nulla senza estremo

Studia la monotonia e l'asintoto obliquo di $g(x)=x^3/(1+x^2)$.

#### Suggerimento

Usa la divisione per leggere l'infinito e cerca il segno della derivata prima, compresi i due lati di zero.

#### Soluzione

Il dominio è $\mathbb R$. Scrivendo $g(x)=x-x/(1+x^2)$ vediamo che l'asintoto obliquo è $y=x$. La derivata è $g'=x^2(x^2+3)/(1+x^2)^2$. È positiva salvo in zero, dove vale zero. La funzione è strettamente crescente su entrambi gli intervalli separati da zero e, per continuità, su tutta la retta.

#### Verifica

Per $h>0$ si ha $g(-h)<g(0)<g(h)$. La tangente orizzontale in zero non crea né un massimo né un minimo.
