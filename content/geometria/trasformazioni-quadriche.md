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

## Esercizi

### Esercizio 1. Ruotare attorno a un perno

Applica al punto $(4,2)$ una rotazione antioraria di $90^\circ$ attorno a $(1,2)$.

#### Soluzione

Dal perno al punto va il vettore $(3,0)$. Ruotandolo otteniamo $(0,3)$. Aggiungiamo il perno e troviamo $(1,5)$. La distanza dal perno resta $3$ prima e dopo.

### Esercizio 2. Ellissoide affettato

Trova la sezione a quota $z=2$ dell'ellissoide $x^2/9+y^2/4+z^2/16=1$. Quali sono i semiassi? Che cosa accade a quota quattro?

#### Soluzione

Sostituendo $z=2$ resta $x^2/9+y^2/4=3/4$. Dividendo per $3/4$ si ottengono i denominatori $27/4$ e $3$. I semiassi sono $3\sqrt3/2$ e $\sqrt3$, più corti di $3$ e $2$ al centro. A quota quattro il membro di destra diventa zero, quindi resta il solo punto $(0,0,4)$.

![Le ellissi a quota zero e due, proiettate sullo stesso piano, mostrano che entrambi i semiassi si accorciano.](/figures/fond-trasformazioni-quadriche.svg)

### Esercizio 3. Tagliare una sella

Trova le sezioni di $z=x^2-y^2$ con $y=0$, con $x=0$ e con $z=1$.

#### Soluzione

Ponendo $y=0$ troviamo $z=x^2$, una parabola che cresce ai due lati dell'origine. Con $x=0$ abbiamo $z=-y^2$, che apre verso il basso. Con $z=1$ otteniamo $x^2-y^2=1$, un'iperbole orizzontale. Le due parabole verticali hanno concavità opposte, caratteristica della sella.
