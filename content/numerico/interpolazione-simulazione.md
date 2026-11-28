---
id: interpolazione-simulazione
area: numerico
title: "Interpolazione, quadratura e simulazione"
summary: "Approssimare tra campioni, integrare da una tabella e simulare un'equazione differenziale."
order: 2
prerequisites: ["errori-zeri","equazioni-dinamica"]
aliases: ["interpolazione","Lagrange","trapezi","Simpson","Eulero","Runge-Kutta","RK4","errore globale","Monte Carlo"]
objectives: ["Calcolare un interpolante lineare da due dati","Stimare un integrale con i trapezi","Simulare un primo ordine e riconoscere il ruolo del passo"]
sources:
  - title: "MIT OpenCourseWare, Introduction to Numerical Analysis"
    url: "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/pages/syllabus/"
  - title: "MIT OpenCourseWare, Introduction to Numerical Methods"
    url: "https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/pages/syllabus/"
lab: calculator
preset: integrale
---

## Tra punti conosciuti

L'interpolazione costruisce una funzione che passa esattamente per i punti dati. Tra due campioni $(x_0,y_0)$ e $(x_1,y_1)$ con $x_0\ne x_1$, la retta è $y_0+(y_1-y_0)(x-x_0)/(x_1-x_0)$. Il polinomio interpolante per $n+1$ ascisse distinte ha grado al più $n$ ed è unico: se ne esistessero due, la loro differenza avrebbe $n+1$ zeri e grado al più $n$. Con molti dati è spesso preferibile unire polinomi locali con spline per controllare le oscillazioni.

Per calcolare il polinomio globale usa le basi di Lagrange,

$$
L_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j},\qquad p(x)=\sum_{i=0}^n y_iL_i(x).
$$

Ogni $L_i$ vale uno nel proprio nodo e zero negli altri. Con nodi $0,1,2$ e valori $0,1,4$, la formula dà $p(x)= -x(x-2)+2x(x-1)=x^2$. Con segmenti separati, nel mezzo fra $1$ e $2$ ottieni invece $2{,}5$, mentre il polinomio vale $2{,}25$. Le due costruzioni usano gli stessi dati e fanno ipotesi diverse sulla forma tra i nodi.

## Integrare con campioni

La regola dei trapezi integra l'interpolante lineare. Su $[a,b]$ con passo uniforme $h=(b-a)/n$, stima l'integrale con

$$
h\left(\frac{f(a)+f(b)}2+\sum_{i=1}^{n-1}f(a+ih)\right).
$$

Se $f''$ è continua, l'errore è di ordine $h^2$. La regola di Simpson usa archi quadratici a coppie, richiede un numero pari di sottointervalli e raggiunge ordine $h^4$ con derivate sufficienti. Il confronto tra due risoluzioni aiuta a valutare l'effetto del passo nei casi senza soluzione esatta.

## Integrare nel tempo

Per $\dot y=f(t,y)$, Eulero esplicito usa $y_{k+1}=y_k+h f(t_k,y_k)$. Il passo avanza lungo la pendenza iniziale. I metodi di Runge–Kutta combinano più pendenze nello stesso passo, così possono aumentare l'ordine con costi maggiori per passo. Un passo grande può rovinare la stabilità: per $\dot y=-ky$, Eulero moltiplica per $1-kh$ ogni volta. La soluzione numerica decade se $|1-kh|<1$ per $k>0$.

## Esercizi

### Esercizio 1. Trapezi contro valore esatto

Approssima $\int_0^2 x^2\,dx$ con due trapezi e confronta.

#### Suggerimento

Scegli i tre nodi equidistanti. Per ciascun intervallo moltiplica la base per la media delle due altezze.

#### Soluzione

Con passo uno, i valori sono $0,1,4$. La formula composita dà $(0+4)/2+1=3$. L'integrale esatto è $[x^3/3]_0^2=8/3$. La stima è maggiore di $1/3$ perché il grafico convesso sta sotto le corde degli intervalli.

![Su ciascun intervallo la corda del grafico di x al quadrato forma un trapezio. Le due aree stimate sono 0,5 e 2,5.](/figures/rev-app-trapezi.svg)

#### Verifica

La convessità di $x^2$ fa stare ogni corda sopra la curva. La somma delle aree deve quindi superare la primitiva valutata agli estremi, come accade di $1/3$.

### Esercizio 2. Un passo troppo ampio

Per $\dot y=-2y$ con $y(0)=1$, confronta Eulero con $h=1/4$ e $h=3/2$ dopo due passi.

#### Suggerimento

Riscrivi l'aggiornamento come moltiplicazione per un fattore costante e applicalo due volte per ciascun passo.

#### Soluzione

Con $h=1/4$ il fattore è $1-2(1/4)=1/2$, così $y_2=1/4$. Con $h=3/2$ il fattore è $-2$, così $y_2=4$. Il secondo metodo alterna segno e cresce in modulo, mentre la soluzione $e^{-2t}$ è positiva e decrescente. Il passo viola $|1-2h|<1$.

#### Verifica

Confronta i moduli dei due fattori con uno. Al passo ampio la soluzione numerica cresce fino a $4$ mentre il valore esatto al tempo $3$ vale circa $0{,}00248$.

### Esercizio 3. Una griglia non uniforme

Una misura è disponibile ai tempi $t=0,1,3$ con valori $2,4,10$. Integra il suo interpolante lineare a tratti e confronta con la stima ottenuta ipotizzando erroneamente passi uguali a $1{,}5$.

#### Suggerimento

Tratta le due larghezze separatamente. Ogni trapezio usa soltanto il suo intervallo e i valori ai suoi estremi.

#### Soluzione

Il primo trapezio ha base $1$ e altezze $2,4$, quindi area $3$. Il secondo ha base $2$ e altezze $4,10$, quindi area $14$. La somma corretta è $17$. Con passi uniformi inventati, la formula darebbe $1{,}5(2/2+4+10/2)=15$. Per ogni riga della tabella va usato l’intervallo di tempo effettivo. Se la misura è una portata in litri al secondo, entrambe le aree sono in litri.

#### Verifica

La pendenza è $2$ nel primo tratto e $3$ nel secondo. Integrando le due rette locali si ricavano le aree $3$ e $14$, prima di sommarle.
