---
id: rette-luoghi-piano
area: geometria
title: "Coordinate, rette e coniche"
summary: "Tradurre appartenenza, distanza e intersezione in equazioni sul piano cartesiano."
order: 2
prerequisites: ["figure-costruzioni","funzioni-parabola"]
aliases: ["pendenza","circonferenza","ellisse","iperbole","parabola","luogo geometrico","focus","direttrice","coordinate polari"]
objectives: ["Determinare e intersecare rette tramite equazioni","Ricavare l'equazione della circonferenza e della parabola","Riconoscere le forme canoniche delle coniche"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: geometry
preset: intersezioni
---

## Retta e distanza

Tra $P=(x_1,y_1)$ e $Q=(x_2,y_2)$ la distanza è $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$, per Pitagora. Una retta ha forma implicita $ax+by+c=0$ con $(a,b)\ne(0,0)$. Se $b\ne0$, isolando $y$ si legge la pendenza $-a/b$. La forma implicita include anche le rette verticali.

Un punto appartiene a una curva se le sue coordinate soddisfano l'equazione. L'intersezione si ottiene imponendo entrambe le equazioni. La distanza di $(u,v)$ dalla retta è $|au+bv+c|/\sqrt{a^2+b^2}$, cioè il valore assoluto dello scarto nella direzione della normale unitaria.

## Coniche come luoghi geometrici

Una circonferenza di centro $(h,k)$ e raggio $r>0$ è il luogo dei punti a distanza $r$, quindi $(x-h)^2+(y-k)^2=r^2$. Un'ellisse con assi paralleli a quelli cartesiani ha forma $(x-h)^2/a^2+(y-k)^2/b^2=1$ con $a,b>0$. Un'iperbole orizzontale sostituisce il secondo più con un meno. Nella forma centrata, i suoi asintoti sono $y=\pm(b/a)x$.

Una parabola è il luogo dei punti equidistanti da un fuoco e da una direttrice. Con fuoco $(0,p)$ e direttrice $y=-p$, $p>0$, confrontiamo $\sqrt{x^2+(y-p)^2}$ e $|y+p|$. Due valori non negativi sono uguali quando lo sono i quadrati. Sviluppando rimane $x^2=4py$.

## Esercizi

### Esercizio 1. Intersezioni a mano e nel laboratorio

Interseca la circonferenza $x^2+y^2=25$ con la retta $y=3$.

#### Soluzione

Sostituendo $y=3$ rimane $x^2=16$, con due radici $x=\pm4$. I punti sono $(-4,3)$ e $(4,3)$. Ognuno dista $5$ dall'origine. Nel laboratorio imposta il centro $A=(0,0)$, il punto $B=(5,0)$ sulla circonferenza e i punti $C=(-5,3)$ e $D=(5,3)$ sulla retta. Poi porta le due ordinate di $C,D$ prima a $5$ e poi a $6$: si passa da una tangenza in $(0,5)$ a nessuna intersezione.

![La corda a quota tre individua due triangoli rettangoli con cateti tre e quattro.](/figures/lettura-corda.svg)

### Esercizio 2. Identità di distanze

Trova il fuoco e la direttrice di $y=x^2/8$.

#### Soluzione

La forma è $x^2=8y=4py$, quindi $p=2$. Il fuoco è $(0,2)$ e la direttrice è $y=-2$. Per esempio $(4,2)$ appartiene alla curva e ha distanza $4$ sia dal fuoco sia dalla retta.
