---
id: trasformazioni-quadriche
area: geometria
title: "Trasformazioni geometriche e quadriche"
summary: "Comporre traslazioni e rotazioni, riconoscere superfici quadratiche e interpretarne le sezioni."
order: 5
prerequisites: ["vettori-rette-piani","rette-luoghi-piano","trigonometria-triangoli"]
aliases: ["rotazione","isometria","riflessione","ellissoide","paraboloide","iperboloide","sezione","completamento del quadrato"]
objectives: ["Calcolare rotazioni planari e riconoscere quantità invarianti","Identificare una quadrica da sezioni e segni dei termini","Ricavare le dimensioni di una sezione a quota fissata"]
sources:
  - title: "Zanichelli, Matematica di base di Bigatti e Robbiano"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
  - title: "OpenStax, Calculus Volume 3"
    url: "https://openstax.org/books/calculus-volume-3/pages/preface"
lab: graph
preset: superficie
---

## Spostare e ruotare una figura

La traslazione porta $P$ in $P+t$ e conserva le differenze di coordinate fra punti. Ruotare un vettore di angolo $\theta$ in senso antiorario dà $(x\cos\theta-y\sin\theta,x\sin\theta+y\cos\theta)$. Applicando le formule al quadrato delle lunghezze, i termini misti si cancellano e resta $x^2+y^2$. Sono quindi trasformazioni che conservano le distanze.

L'ordine delle operazioni conta. Sul punto $(1,0)$, una rotazione di $90^\circ$ e poi una traslazione di $(2,0)$ danno $(2,1)$. Invertendo l'ordine esce $(0,3)$. Per ruotare intorno a un centro $C$ diverso dall'origine, sottrai prima $C$, ruota e poi aggiungi $C$.

## Leggere le sezioni di una quadrica

Una quadrica è descritta da un'equazione polinomiale di secondo grado in tre coordinate. Le sezioni a quota fissata ne rivelano la forma. Per l'ellissoide $x^2/a^2+y^2/b^2+z^2/c^2=1$, la sezione $z=z_0$ soddisfa $x^2/a^2+y^2/b^2=1-z_0^2/c^2$. Se il lato destro è positivo, è un'ellisse. Se è zero, resta un punto. Se è negativo, la sezione è vuota.

Per $z=x^2+y^2$, le sezioni orizzontali sono circonferenze concentriche che crescono con la quota. Per $z=x^2-y^2$, le sezioni orizzontali non nulle sono iperboli. Alla quota zero, l'equazione è $x^2-y^2=0$ e lascia due rette. Disegna entrambe le superfici per confrontare anche le sezioni verticali.

## Intersezione di un piano con una sfera

Sia $C$ il centro della sfera, $R$ il raggio e $H$ la proiezione ortogonale di $C$ sul piano. Per un punto $P$ nel piano i vettori $CH$ e $HP$ sono perpendicolari. Pitagora dà $CP^2=CH^2+HP^2$. Imporre $CP=R$ equivale dunque a imporre $HP^2=R^2-d^2$ con $d=CH$.

- Se $d<R$, l’intersezione è una circonferenza di centro $H$ e raggio $\sqrt{R^2-d^2}$.
- Se $d=R$, l’unico punto comune è $H$ e il piano è tangente.
- Se $d>R$, non ci sono punti comuni perché nessuna distanza reale ha quadrato negativo.

Per trovare $H$ sul piano $n\cdot X=k$, segui la normale a partire dal centro. Il punto $H=C+tn$ appartiene al piano per $t=(k-n\cdot C)/\|n\|^2$. Il segno indica in quale verso spostarsi e la distanza è $|t|\|n\|$. In particolare, un piano tangente nel punto $P$ di una sfera ha normale $P-C$ e passa per $P$.

## Esercizi

### Esercizio 1. Ruotare attorno a un perno

Applica al punto $(4,2)$ una rotazione antioraria di $90^\circ$ attorno a $(1,2)$.

#### Suggerimento

Misura la posizione rispetto al perno. Ruota quello spostamento e riporta il risultato nelle coordinate iniziali.

#### Soluzione

Dal perno al punto va il vettore $(3,0)$. Ruotandolo otteniamo $(0,3)$. Aggiungiamo il perno e troviamo $(1,5)$. La distanza dal perno resta $3$ prima e dopo.

#### Verifica

Il risultato $(1,5)$ dista tre dal perno e si trova esattamente sopra di esso. Ruotare lo spostamento $(0,3)$ di $90^\circ$ in senso orario dà $(3,0)$, che ricostruisce il punto iniziale.

### Esercizio 2. Ellissoide affettato

Trova la sezione a quota $z=2$ dell'ellissoide $x^2/9+y^2/4+z^2/16=1$. Quali sono i semiassi? Che cosa accade a quota quattro?

#### Suggerimento

Fissa la quota prima di semplificare. Per trovare ciascun semiasse puoi annullare l'altra coordinata.

#### Soluzione

Sostituendo $z=2$ resta $x^2/9+y^2/4=3/4$. Dividendo per $3/4$ si ottengono i denominatori $27/4$ e $3$. I semiassi sono $3\sqrt3/2$ e $\sqrt3$, più corti di $3$ e $2$ al centro. A quota quattro il membro di destra diventa zero, quindi resta il solo punto $(0,0,4)$.

![Le ellissi a quota zero e due, proiettate sullo stesso piano, mostrano che entrambi i semiassi si accorciano.](/figures/fond-trasformazioni-quadriche.svg)

#### Verifica

Nei due vertici $(3\sqrt3/2,0,2)$ e $(0,\sqrt3,2)$ l'addendo sul piano vale $3/4$ e quello della quota vale $1/4$. A quota quattro il termine verticale usa già tutto il valore uno, quindi le coordinate nel piano devono essere zero.

### Esercizio 3. Tagliare una sella

Trova le sezioni di $z=x^2-y^2$ con $y=0$, con $x=0$ e con $z=1$.

#### Suggerimento

In ciascun taglio sostituisci solo la coordinata fissata. Nelle prime due sezioni osserva il segno davanti al quadrato.

#### Soluzione

Ponendo $y=0$ troviamo $z=x^2$, una parabola che cresce ai due lati dell'origine. Con $x=0$ abbiamo $z=-y^2$, che apre verso il basso. Con $z=1$ otteniamo $x^2-y^2=1$, un'iperbole orizzontale. Le due parabole verticali hanno concavità opposte, caratteristica della sella.

#### Verifica

Nella sezione a quota uno, $x=\pm\sqrt{1+y^2}$ mostra due rami e $|x|\ge1$. Si interseca l'asse $x$ in $(-1,0)$ e $(1,0)$, mentre l'asse $y$ non incontra la curva. Ciò conferma che l'iperbole è aperta in orizzontale.

### Esercizio 4. Una sezione a quota fissa

Taglia la sfera di centro $C=(1,-2,0)$ e raggio $5$ con il piano $z=3$. Trova centro e raggio della sezione. Trova anche il piano tangente alla sfera in $(1,-2,5)$.

#### Suggerimento

La normale al piano di taglio è verticale. La proiezione del centro mantiene le prime due coordinate.

#### Soluzione

Il piede è $H=(1,-2,3)$, perciò $CH=3$ e il raggio della sezione è $\sqrt{25-9}=4$. Nel piano verticale che contiene $C$ e $H$, il triangolo tra centro, piede e circonferenza ha lati $3$, $4$ e $5$. Nel punto $(1,-2,5)$ la direzione radiale è verticale, quindi il piano tangente è $z=5$.

![Sezione verticale con il triangolo rettangolo dei raggi](/figures/bank-fond-sezione-sfera.svg)

#### Verifica

Sostituendo $z=3$ in $(x-1)^2+(y+2)^2+z^2=25$ resta $(x-1)^2+(y+2)^2=16$. Sostituendo $z=5$ resta una somma di quadrati uguale a zero, che impone $x=1$ e $y=-2$. Il piano ha quindi un solo punto in comune con la sfera.
