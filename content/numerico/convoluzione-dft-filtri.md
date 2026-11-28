---
id: convoluzione-dft-filtri
area: numerico
title: "Convoluzione discreta, DFT e filtri"
summary: "Collega la risposta all’impulso a ciò che appare nello spettro di un segnale campionato."
order: 8
prerequisites: ["segnali-fourier","trigonometria-esponenziali"]
aliases: ["convoluzione","DFT","FFT","filtro FIR","aliasing","spettro","media mobile","zero-padding"]
objectives: ["Calcolare una convoluzione lineare a mano","Interpretare i coefficienti DFT con le loro unità","Prevedere quali componenti un filtro attenua"]
sources:
  - title: "Pearson, Timothy Sauer, Numerical Analysis, indice su FFT e segnali"
    url: "https://www.pearson.com/en-us/subject-catalog/p/Sauer-Numerical-Analysis-3rd-Edition/P200000006340?view=educator"
  - title: "MIT OpenCourseWare, Discrete-Time Signal Processing"
    url: "https://ocw.mit.edu/courses/6-341-discrete-time-signal-processing-fall-2005/pages/syllabus/"
---

Una serie campionata permette due letture complementari. Nel tempo possiamo seguire quando succede un evento. Nello spettro possiamo separare componenti oscillanti e confrontarle con la risposta di un filtro.

## Il filtro come somma di impulsi

Un sistema discreto lineare e tempo-invariante è caratterizzato dalla risposta $h[n]$ all’impulso unitario. Scriviamo l’ingresso come somma di impulsi traslati, pesati da $x[k]$. Linearità e invarianza per traslazione danno

$$
y[n]=(x*h)[n]=\sum_{k\in\mathbb Z}x[k]h[n-k].
$$

Con due sequenze di lunghezza $L$ e $M$ e zeri fuori supporto, il risultato ha al più $L+M-1$ termini. Con $x=[1,2,1]$ e $h=[1,-1]$ si ricava $y[n]=x[n]-x[n-1]$. Ai quattro indici $0,1,2,3$ i valori sono $1,1,-1,-1$. Questo filtro annulla un tratto costante e reagisce ai salti.

## Rappresentazione discreta in frequenza

Con la convenzione che lascia il fattore $1/N$ all’inversa, la DFT di $N$ campioni è

$$
X[k]=\sum_{n=0}^{N-1}x[n]e^{-2\pi i kn/N},\qquad
x[n]=\frac1N\sum_{k=0}^{N-1}X[k]e^{2\pi i kn/N}.
$$

Se la frequenza di campionamento è $f_s$, la distanza fra bin è $f_s/N$. Per $k>N/2$ si usa la lettura di frequenza negativa $(k-N)f_s/N$. Con $N=4$ il coseno di un ciclo esatto produce $x=[1,0,-1,0]$. La DFT è $[0,2,0,2]$. L’ampiezza unitaria del coseno viene ricostruita da due componenti complesse di peso $2/4$.

L’algoritmo FFT calcola la DFT più efficientemente. Moltiplicare spettri di lunghezza $N$ corrisponde a una convoluzione circolare di periodo $N$. Per ottenere la convoluzione lineare da due sequenze finite, riempi entrambe di zeri fino a $N\ge L+M-1$. Questo evita il ripiegamento dei campioni al confine.

## Risposta in frequenza e limiti del campionamento

Per l’ingresso $e^{i\Omega n}$, la convoluzione restituisce $H(\Omega)e^{i\Omega n}$, con $H(\Omega)=\sum_m h[m]e^{-i\Omega m}$. Il modulo è il guadagno, l’argomento è lo sfasamento. La media mobile a tre campioni ha coefficienti $(1/3,1/3,1/3)$. Mantiene il valore costante perché $H(0)=1$. Annulla la frequenza $\Omega=2\pi/3$ perché le tre radici cubiche dell’unità sommano a zero.

Prima del campionamento, due frequenze separate da un multiplo di $f_s$ possono produrre gli stessi campioni, fenomeno chiamato aliasing. Dopo la conversione non possiamo distinguerle dai soli campioni. Un filtro analogico prima del convertitore riduce il contenuto oltre la banda digitale desiderata. La scelta della finestra è un problema separato: una sinusoide con un numero non intero di cicli nella finestra distribuisce energia su più bin.

![Segnale e spettro. Quattro campioni 1, 0, meno 1, 0 corrispondono a due coefficienti DFT di modulo 2 nei bin 1 e 3.](/figures/app-dft.svg)

## Esercizi

### Esercizio 1. Media mobile di un impulso

Per $x=[0,3,0]$ e $h=[1/3,1/3,1/3]$, calcola la convoluzione lineare e l’estensione minima necessaria per ottenerla con DFT.

#### Suggerimento

Scrivi $x$ come un solo impulso traslato e applica linearità e invarianza temporale. Per l'estensione conta anche gli zeri ai due estremi convenzionali.

#### Soluzione

$x$ è un impulso di ampiezza $3$ traslato di un campione. L’uscita è $3h$ ritardata di un indice, cioè $[0,1,1,1,0]$ con la lunghezza convenzionale $L+M-1=5$. Riempire entrambe di zeri fino ad almeno cinque campioni evita il ripiegamento. Otto campioni sono un’altra scelta valida se l’implementazione FFT preferisce potenze di due.

#### Verifica

La somma dell'uscita vale $3$, uguale al prodotto $\left(\sum x[n]\right)\left(\sum h[n]\right)=3\cdot1$. Con soli tre punti la coda della convoluzione si ripiegherebbe sul primo indice.

### Esercizio 2. Una componente costante

Trova la DFT a quattro punti di $[2,2,2,2]$ e spiega il significato di $X[0]$.

#### Suggerimento

Considera prima $k=0$. Per ogni altro bin, raggruppa i quattro fattori complessi in una serie geometrica.

#### Soluzione

A $k=0$ tutti gli esponenziali valgono uno e la somma è $8$. Per $k=1,2,3$ gli esponenziali del rispettivo bin sommano a zero. Si ottiene $[8,0,0,0]$. Con la convenzione scelta la media del segnale è $X[0]/N=8/4=2$. La scala dipende dalla normalizzazione esplicitata nella definizione.

#### Verifica

La DFT inversa di $[8,0,0,0]$ dà $8/4=2$ a ogni indice. Anche le energie coincidono con la normalizzazione scelta: $4\cdot2^2=8^2/4$.

### Esercizio 3. Un tono che si ripiega

Un convertitore campiona a $1000$ Hz un coseno a $900$ Hz. Quale altro coseno non negativo sotto $500$ Hz produce esattamente gli stessi campioni?

#### Suggerimento

Sottrai alla frequenza analogica un multiplo di $1000$ Hz, quindi usa una proprietà di simmetria del coseno.

#### Soluzione

Gli argomenti discreti sono $2\pi(900/1000)n=2\pi n-2\pi(100/1000)n$. Per periodicità e parità del coseno, $\cos(2\pi n-\theta)=\cos\theta$ per $n$ intero. L’alias è dunque $100$ Hz. La distinzione fra le due frequenze richiede un’acquisizione con banda e frequenza di campionamento adeguate.

#### Verifica

Al quinto campione le due fasi sono $9\pi$ e $\pi$, entrambe di coseno $-1$. La differenza è un multiplo di $2\pi$ dopo aver invertito il segno di una fase.
