---
id: superfici-gradiente
area: analisi-2
title: "Superfici, gradiente e ottimi"
summary: "Curve di livello, piani tangenti, Jacobiano e Hessiana, con un laboratorio di sezioni in 3D."
order: 1
prerequisites: ["derivate-taylor","vettori-rette-piani","spazi-map-proiezioni"]
aliases: ["gradiente","∇","\\nabla","Jacobiano","Hessiana","derivata parziale","piano tangente","Lagrange","curva di livello"]
objectives: ["Collegare superfici, sezioni e curve di livello","Calcolare gradiente, Jacobiano e approssimazione lineare","Verificare minimi liberi e candidati vincolati"]
sources:
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
  - title: "MIT OpenCourseWare, Multivariable Calculus"
    url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/syllabus/"
lab: graph
preset: superficie
---

## Da due coordinate a una superficie

Per una funzione $f(x,y)$, il grafico è l'insieme dei punti $(x,y,f(x,y))$ nello spazio. Fissare $y=c$ produce la sezione $x\mapsto f(x,c)$. Fissare l'altezza $h$ produce sul piano $xy$ la curva di livello $f(x,y)=h$. Per $f(x,y)=x^2+y^2$, le sezioni verticali parallele agli assi sono parabole e le curve di livello a quota $h>0$ sono circonferenze di raggio $\sqrt h$.

## Differenziare in più direzioni

Una derivata parziale cambia una coordinata alla volta. Se $f$ è differenziabile, il gradiente $(f_x,f_y)$ rappresenta la sua approssimazione lineare: vicino a $(a,b)$ il valore è circa $f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$. La derivata nella direzione unitaria $u$ vale $\nabla f\cdot u$. Se $\nabla f\ne0$, il prodotto scalare è massimo scegliendo $u$ nel verso del gradiente, e lungo una curva di livello regolare è zero.

Per una funzione vettoriale $F$ il Jacobiano $J_F$ ha come righe i gradienti delle componenti. La composizione differenzia con un prodotto di Jacobiani. La matrice delle derivate seconde di una funzione scalare è l'Hessiana. In un punto critico interno, con continuità delle derivate seconde, una Hessiana definita positiva dà un minimo locale stretto e una indefinita un punto di sella.

## Laboratorio

Traccia $z=x^2+y^2$. Usa il controllo della sezione per fissare $y=1$. Per confrontare con il livello $z=4$, aggiungi una superficie con formula costante $4$. Sul piano $xy$, il primo dà $x^2+y^2=4$ e la seconda un taglio che ha quota $x^2+1$. Trova i punti comuni risolvendo $x^2+1=4$ e verifica sul grafico $x=\pm\sqrt3$.

## Esercizi

### Esercizio 1. Piano tangente

Trova il piano tangente a $f(x,y)=x^2+y^2$ sopra $(1,2)$.

#### Soluzione

Il punto sulla superficie ha quota $5$. Le derivate parziali sono $2x$ e $2y$, che nel punto valgono $2$ e $4$. Il piano è $z=5+2(x-1)+4(y-2)=2x+4y-5$. Sostituendo $(1,2)$ si ritrova $z=5$.

### Esercizio 2. Ottimo lungo una retta

Minimizza $f(x,y)=x^2+y^2$ con il vincolo $x+y=4$.

#### Soluzione

Sostituiamo $y=4-x$: otteniamo $x^2+(4-x)^2=2(x-2)^2+8$, che è minimo in $(2,2)$ e vale $8$. Con i moltiplicatori di Lagrange, il gradiente della funzione $(2x,2y)$ deve essere parallelo al gradiente del vincolo $(1,1)$. Segue $x=y$, in accordo con la soluzione.

![La prima circonferenza che tocca la retta la incontra in (2, 2). Il valore della funzione è il quadrato della distanza.](/figures/lettura-vincolo.svg)
