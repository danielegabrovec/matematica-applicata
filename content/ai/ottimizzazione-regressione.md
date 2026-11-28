---
id: ottimizzazione-regressione
area: ai
title: "Ottimizzazione e regressione"
summary: "Definire la perdita, riconoscere la convessità e studiare il passo di discesa del gradiente."
order: 1
prerequisites: ["superfici-gradiente","spazi-map-proiezioni","statistica-inferenza"]
aliases: ["ottimizzazione","regressione","gradient descent","discesa del gradiente","loss","convessità","ridge","regolarizzazione"]
objectives: ["Formulare una regressione ai minimi quadrati","Interpretare il passo di discesa","Collegare regolarizzazione e geometria della perdita"]
sources:
  - title: "Stanford, CS229 Machine Learning"
    url: "https://cs229.stanford.edu/summer2022/syllabus.html"
  - title: "Deisenroth, Faisal e Ong, Mathematics for Machine Learning"
    url: "https://mml-book.github.io/book/mml-book.pdf"
  - title: "Boyd e Vandenberghe, Convex Optimization"
    url: "https://web.stanford.edu/~boyd/cvxbook/"
lab: calculator
preset: regressione
---

## Formulare la perdita

Un modello lineare $\widehat y=Xw$ descrive le previsioni come combinazioni delle caratteristiche. La perdita quadratica $L(w)=\frac12\|Xw-y\|^2$ ha gradiente $X^\top(Xw-y)$ e Hessiana $X^\top X$. Poiché $u^\top X^\top Xu=\|Xu\|^2\ge0$, la perdita è convessa. Se le colonne di $X$ sono indipendenti, l'Hessiana è definita positiva e il minimo è unico.

Una funzione è convessa se il grafico lungo ogni segmento sta sotto la corda fra gli estremi. Un minimo locale di una funzione convessa su dominio convesso è globale. Se la funzione è differenziabile e il problema è senza vincoli, il gradiente nullo è sufficiente all'ottimalità.

## Aggiornamento e scala

La discesa del gradiente usa $w_{k+1}=w_k-\eta\nabla L(w_k)$ con passo $\eta>0$. Per $L(w)=a(w-w_\star)^2/2$, $a>0$, l'errore si moltiplica per $1-\eta a$. Scende in modulo se $0<\eta<2/a$. Per perdite quadratiche a più variabili con Hessiana definita positiva il vincolo si applica a ogni direzione spettrale, quindi l'autovalore maggiore fissa il passo limite.

La regressione ridge aggiunge una penalità $\lambda\|w\|^2/2$ con $\lambda>0$. L'Hessiana aumenta di $\lambda I$ e i coefficienti grandi vengono penalizzati. Se le caratteristiche hanno unità diverse, la loro scala cambia sia il gradiente sia la penalità.

## Esercizi

### Esercizio 1. Una retta per l'origine

Stima $w$ nel modello $\widehat y=wx$ dai dati $(1,2),(2,3)$.

#### Soluzione

$L(w)=((w-2)^2+(2w-3)^2)/2$, quindi $L'(w)=5w-8$. Il punto stazionario è $w=8/5$ e la derivata seconda è positiva, perciò è il minimo unico. I residui previsione meno realtà sono $-2/5$ e $1/5$. La combinazione pesata $1(-2/5)+2(1/5)$ è zero.

### Esercizio 2. Passo e aumento della perdita

Per $L(w)=2(w-3)^2$ parti da $w_0=0$. Calcola un passo con $\eta=1/4$ e con $\eta=1$.

#### Soluzione

Il gradiente in zero è $-12$. Con $\eta=1/4$ otteniamo $w_1=3$ e perdita zero. Con $\eta=1$ otteniamo $w_1=12$ e perdita $162$, superiore ai $18$ iniziali. Il fattore d'errore $1-4\eta=-3$ ha modulo maggiore di uno.
