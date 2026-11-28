---
id: funzioni-parabola
area: basi
title: "Funzioni e parabole"
summary: "Leggere dominio, immagine e grafico. Collegare forma canonica, vertice, radici e discriminante."
order: 4
prerequisites: ["equazioni-disequazioni"]
aliases: ["funzione","dominio","immagine","parabola","vertice","asse di simmetria","inversa","composizione","quadratica"]
objectives: ["Descrivere una funzione tramite legge, dominio e grafico","Distinguere composizione e funzione inversa","Usare il grafico di una parabola per spiegare le sue radici"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Tommei, Matematica di base, indice Apogeo"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: graph
preset: parabola
---

## Legge, dominio e grafico

Una funzione $f:A\to B$ assegna a ogni elemento del dominio $A$ un solo valore in $B$. L'insieme dei valori assunti è l'immagine $f(A)$, che può essere più piccola del codominio $B$. Il grafico di una funzione reale è l'insieme delle coppie $(x,f(x))$ con $x$ nel dominio. Un'intersezione con l'asse orizzontale corrisponde a una soluzione di $f(x)=0$.

Se $f(x)=x^2$ ha dominio $\mathbb R$, per ogni valore positivo ci sono due controimmagini, e l'inversa, come funzione, si ottiene restringendo il dominio. Su $[0,+\infty)$ l'inversa è $\sqrt x$. Comporre $g$ con $f$ significa invece inserire $f(x)$ come ingresso di $g$. Se $f(x)=x^2$ e $g(x)=x+1$, si ha $(g\circ f)(x)=x^2+1$ e $(f\circ g)(x)=(x+1)^2$.

## Trasformare una parabola

Nella forma $f(x)=a(x-h)^2+k$ con $a\ne0$, il vertice è $(h,k)$ e l'asse di simmetria è $x=h$. Il contributo quadratico si annulla nel vertice. Se $a>0$ è non negativo ovunque e il vertice è un minimo. Se $a<0$ il vertice è un massimo. Il modulo di $a$ scala verticalmente il grafico, mentre $h$ e $k$ lo traslano.

Consideriamo la famiglia $f_p(x)=x^2-2x+p$. Completare il quadrato mostra che il grafico ha vertice $(1,p-1)$:

$$
f_p(x)=(x-1)^2+p-1.
$$

Le intersezioni con l'asse orizzontale soddisfano $(x-1)^2=1-p$. Per $p<1$ ci sono due radici, per $p=1$ le radici coincidono, per $p>1$ il grafico resta sopra l'asse. Il discriminante $\Delta=4-4p$ ha lo stesso segno di $1-p$.

## Laboratorio

Nel laboratorio la formula usa il parametro `a` per indicare $p$. Prova $p=-3$, $p=1$, $p=2$. Prima di muovere il parametro, prevedi vertice e numero di radici. In $p=-3$ le radici sono $-1$ e $3$: i punti sono simmetrici rispetto a $x=1$. Annota cosa cambia nelle coordinate ed esplicita perché l'asse di simmetria resta fisso.

## Costruire l'inversa e controllarla

Per trovare l'inversa di $f(x)=2x-6$, chiamiamo $y$ l'uscita e risolviamo $y=2x-6$ rispetto all'ingresso. Otteniamo $x=(y+6)/2$. Scriviamo dunque $f^{-1}(t)=(t+6)/2$ per un ingresso $t$ dell'inversa. Verifichiamo $f(f^{-1}(t))=2(t+6)/2-6=t$ e $f^{-1}(f(x))=((2x-6)+6)/2=x$. Il reciproco, scritto $1/f(x)$, si ottiene dividendo uno per il valore della funzione dove è diverso da zero.

In una composizione, l'uscita della prima funzione deve essere un ingresso valido per la seconda. Con $g(x)=x-1$ e $h(x)=\sqrt{x}$, $h(g(x))=\sqrt{x-1}$ richiede $x\ge1$. Nell'ordine inverso $g(h(x))=\sqrt{x}-1$ richiede $x\ge0$. Se disegni il grafico di una funzione invertibile, il grafico della sua inversa si ottiene riflettendo i punti rispetto alla bisettrice $y=x$, perché scambia ascisse e ordinate.

## Esercizi

### Esercizio 1. Costruire da un punto

Determina $p$ affinché $f_p(4)=0$ e trova l'altra radice.

#### Soluzione

Sostituiamo $x=4$: $16-8+p=0$, dunque $p=-8$. Riscrivendo $f_{-8}(x)=(x-1)^2-9$, gli zeri sono $1\pm3$, cioè $4$ e $-2$.

![Le intersezioni si trovano a tre unità dall’asse verticale passante per il vertice.](/figures/lettura-radici.svg)

#### Verifica

La media delle radici è l'ascissa $1$ del vertice. Nel grafico porta il parametro a $-8$ e controlla entrambe le intersezioni con l'asse.

### Esercizio 2. Dominio e valori raggiunti

Trova dominio e immagine di $g(x)=\sqrt{4-x}$.

#### Soluzione

La radice reale impone $4-x\ge0$, quindi $x\le4$. Ogni valore assunto è non negativo. Per un qualunque $t\ge0$, scegliamo $x=4-t^2$, che è nel dominio. Allora $g(x)=\sqrt{t^2}=t$. L'immagine è esattamente $[0,+\infty)$.

### Esercizio 3. Parabola su intervallo

Trova minimo e massimo di $f_{-3}$ su $[0,4]$.

#### Soluzione

La forma canonica è $(x-1)^2-4$. La distanza da $1$ è minima nel vertice $x=1$, quindi il minimo vale $-4$. Nell'intervallo la distanza maggiore da $1$ si ottiene in $x=4$, dove vale $3$. Il massimo è $3^2-4=5$.

### Esercizio 4. Scegliere il ramo della parabola

Trova l'inversa di $f(x)=(x-1)^2$ sul dominio $[1,+\infty)$ e calcolala in $9$.

#### Soluzione

Scriviamo $y=(x-1)^2$. Poiché $x-1\ge0$, possiamo prendere la radice ottenendo $x-1=\sqrt y$. Ogni $y\ge0$ produce esattamente un valore $x\ge1$, quindi $f^{-1}(y)=1+\sqrt y$ su $[0,+\infty)$. In $y=9$ otteniamo $4$ e verifichiamo $(4-1)^2=9$.
