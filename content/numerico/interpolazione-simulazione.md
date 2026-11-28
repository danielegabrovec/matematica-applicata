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

#### Soluzione

Con passo uno, i valori sono $0,1,4$. La formula composita dà $(0+4)/2+1=3$. L'integrale esatto è $[x^3/3]_0^2=8/3$. La stima è maggiore di $1/3$ perché il grafico convesso sta sotto le corde degli intervalli.

### Esercizio 2. Un passo troppo ampio

Per $\dot y=-2y$ con $y(0)=1$, confronta Eulero con $h=1/4$ e $h=3/2$ dopo due passi.

#### Soluzione

Con $h=1/4$ il fattore è $1-2(1/4)=1/2$, così $y_2=1/4$. Con $h=3/2$ il fattore è $-2$, così $y_2=4$. Il secondo metodo alterna segno e cresce in modulo, mentre la soluzione $e^{-2t}$ è positiva e decrescente. Il passo viola $|1-2h|<1$.
