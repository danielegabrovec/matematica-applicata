---
id: segnali-fourier
area: numerico
title: "Segnali, convoluzione e Fourier"
summary: "Dalla risposta all'impulso al campionamento e alla decomposizione in frequenze."
order: 3
prerequisites: ["interpolazione-simulazione","trigonometria-esponenziali"]
aliases: ["segnale","LTI","convoluzione","Fourier","FFT","DFT","Laplace","campionamento","aliasing","Nyquist"]
objectives: ["Calcolare una breve convoluzione discreta","Leggere armoniche e spettro di un segnale","Prevedere l'aliasing a una data frequenza di campionamento"]
sources:
  - title: "MIT OpenCourseWare, Signals and Systems"
    url: "https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/pages/readings/"
  - title: "MIT OpenCourseWare, Introduction to Numerical Analysis"
    url: "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/pages/syllabus/"
lab: graph
---

## Segnali e sistemi lineari

Un segnale continuo $x(t)$ ha argomento reale. Un segnale discreto $x[n]$ è una sequenza. In un sistema lineare tempo-invariante, ogni segnale è combinazione di impulsi traslati e le risposte corrispondenti sono traslazioni della risposta all'impulso $h$. In discreto esse si sommano con la convoluzione $y[n]=\sum_k x[k]h[n-k]$. In continuo la somma diventa $\int x(\tau)h(t-\tau)\,d\tau$, quando l'integrale esiste.

## Armoniche e frequenze

Una serie di Fourier rappresenta un segnale periodico come somma di armoniche, con moltipli interi della frequenza fondamentale. Per $N$ campioni, la DFT confronta la sequenza con $N$ oscillazioni complesse:

$$
X[k]=\sum_{n=0}^{N-1}x[n]e^{-2\pi i kn/N}.
$$

La FFT è una famiglia di algoritmi che calcola la DFT rapidamente. La trasformata di Laplace usa $e^{-st}$ con $s$ complesso e può convertire un'ODE lineare in un'equazione algebrica, incorporando le condizioni iniziali. Scrivere il sistema in frequenza è utile perché nell'ambito appropriato una convoluzione nel tempo si traduce in un prodotto delle trasformate.

## Campionamento

Campionare a frequenza $f_s$ osserva $x(n/f_s)$. Sinusoidi le cui frequenze differiscono di un multiplo di $f_s$ possono generare gli stessi campioni. Per un segnale limitato in banda a frequenza massima $B$, campionare con $f_s>2B$ permette la ricostruzione ideale. In pratica un filtro antialias attenua le componenti al di sopra della banda prima del campionamento.

## Esercizi

### Esercizio 1. Sommare impulsi

Calcola la convoluzione di $x=[1,2]$ con $h=[1,-1]$, con tutti gli altri campioni nulli.

#### Suggerimento

Scrivi l'uscita come differenza tra il campione corrente e il precedente, contando anche il campione dopo la fine di $x$.

#### Soluzione

Ai tre indici utili otteniamo $1\cdot1=1$, $2\cdot1+1\cdot(-1)=1$, e $2\cdot(-1)=-2$. La risposta è $[1,1,-2]$. La somma dei valori è zero, coerente con $\sum h[n]=0$.

#### Verifica

La somma $1+1-2=0$ coincide con $\sum_n x[n]$ moltiplicata per il guadagno a frequenza zero del filtro, pari a $1-1=0$.

### Esercizio 2. Due frequenze indistinguibili

Campiona $\cos(2\pi\cdot7t)$ a $10$ Hz e trova una frequenza minore di $5$ Hz con gli stessi campioni.

#### Suggerimento

Sostituisci $t=n/10$ e cerca un argomento equivalente modulo $2\pi$ per ogni intero $n$.

#### Soluzione

Per $t=n/10$ l'argomento è $2\pi\cdot7n/10=2\pi n-2\pi\cdot3n/10$. Il coseno è periodico di $2\pi$ e pari, quindi coincide con quello di un segnale a $3$ Hz. La distanza dalla frequenza di campionamento determina l'alias.

#### Verifica

Per $n=1$ le due fasi sono $1{,}4\pi$ e $0{,}6\pi$. La loro somma è $2\pi$, dunque il coseno coincide.
