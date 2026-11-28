---
id: pca-dimensioni
area: ai
title: "Dati, covarianza e PCA"
summary: "Centrare dati, misurare la varianza lungo una direzione e ridurre le dimensioni."
order: 2
prerequisites: ["autovalori-svd","variabili-distribuzioni"]
aliases: ["PCA","componenti principali","covarianza","centratura","standardizzazione","SVD","varianza spiegata"]
objectives: ["Costruire e interpretare una matrice di covarianza","Calcolare componenti principali in due dimensioni","Spiegare l'effetto delle unità sulle componenti"]
sources:
  - title: "Stanford, CS229 Machine Learning"
    url: "https://cs229.stanford.edu/summer2022/syllabus.html"
  - title: "Deisenroth, Faisal e Ong, Mathematics for Machine Learning"
    url: "https://mml-book.github.io/book/mml-book.pdf"
lab: calculator
preset: decomposizione-svd
---

## Descrivere una nuvola di punti

Scriviamo le osservazioni come righe di $X$. Per ogni colonna sottraiamo la media ottenendo $X_c$. Con $n>1$, $C=X_c^\top X_c/(n-1)$ è la covarianza campionaria. In diagonale compaiono varianze e altrove covarianze. Per la direzione unitaria $v$, le coordinate proiettate $X_c v$ hanno varianza $v^\top C v$.

## Massimizzare varianza e comprimere

In una base ortonormale di autovettori di $C$, l'espressione $v^\top C v$ è una media degli autovalori pesata con i quadrati delle coordinate di $v$. Il massimo è l'autovalore maggiore. Le direzioni successive massimizzano la varianza fra quelle ortogonali alle componenti scelte. In presenza di autovalori ripetuti, le direzioni dentro il loro sottospazio possono essere scelte in più modi equivalenti.

Si possono calcolare le direzioni anche con i vettori singolari destri di $X_c$. La quota di varianza spiegata da una componente è il suo autovalore diviso per il totale degli autovalori, quando questo è positivo. Cambiare l'unità di una colonna cambia la covarianza. Standardizzare le colonne di varianza non nulla assegna loro uguale varianza iniziale.

## Esercizi

### Esercizio 1. Dati su una retta

Applica la PCA ai punti $(-1,-1),(0,0),(1,1)$.

#### Soluzione

Le medie sono zero. Dividendo $X_c^\top X_c$ per $n-1=2$ si ottiene $C=\begin{pmatrix}1&1\\1&1\end{pmatrix}$. La direzione $(1,1)/\sqrt2$ ha autovalore $2$. Alla direzione ortogonale corrisponde l'autovalore zero. Una componente cattura tutta la varianza e dà coordinate $-\sqrt2,0,\sqrt2$.

### Esercizio 2. Ricostruire una proiezione

Conserva solo la direzione $v=(1,1)/\sqrt2$. Proietta e ricostruisci il punto centrato $p=(3,1)$.

#### Soluzione

La coordinata proiettata è $v\cdot p=4/\sqrt2=2\sqrt2$. La ricostruzione è $(2\sqrt2)v=(2,2)$. Il residuo $(1,-1)$ è ortogonale a $v$ e ha norma $\sqrt2$.

![La ricostruzione cade sulla diagonale. Il segmento tratteggiato identifica lo scarto ortogonale.](/figures/lettura-pca.svg)
