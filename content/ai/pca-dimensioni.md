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

## Perché la PCA minimizza l’errore di ricostruzione

Per rappresentare un dato centrato $x$ con una sola coordinata lungo un versore $v$, scegli lo scalare $a$ che minimizza $\|x-av\|^2$. Sviluppando il quadrato, la funzione di $a$ è $\|x\|^2-2a\,v^\top x+a^2$. La derivata si annulla in $a=v^\top x$ e la seconda derivata è positiva. La ricostruzione è quindi la proiezione ortogonale.

**Derivazione sul campione.** Il quadrato dell’errore per quel punto vale $\|x\|^2-(v^\top x)^2$. Sia $C=\sum_i x_i x_i^\top/(n-1)$ la covarianza campionaria. Sommando e dividendo per $n-1$ si ottiene

$$
\frac{1}{n-1}\sum_i\|x_i-v(v^\top x_i)\|^2
=\operatorname{tr}(C)-v^\top C v.
$$

La traccia è la somma delle varianze nelle coordinate iniziali e rimane fissa. Poiché $C$ è simmetrica, ha una base ortonormale di autovettori $u_j$ con autovalori $\lambda_j\ge0$. Se $v=\sum_j\alpha_j u_j$ e $\sum_j\alpha_j^2=1$, allora $v^\top Cv=\sum_j\alpha_j^2\lambda_j$. È una media pesata degli autovalori. Il massimo è il maggiore autovalore, ottenuto scegliendo una direzione del suo autospazio. Lo stesso versore massimizza quindi la varianza conservata e minimizza lo scarto quadratico di ricostruzione.

**Esempio guidato.** Con $C=\operatorname{diag}(9,1)$ la traccia vale $10$. La prima coordinata conserva varianza $9$ e lascia errore $1$. Una diagonale $v=(1,1)/\sqrt2$ conserva $9/2+1/2=5$ e lascia errore $5$. Il confronto presuppone che le coordinate siano espresse in scale adatte alla domanda. Cambiare le unità di un solo asse altera le direzioni ottime, perché cambia anche la geometria della distanza che si sta minimizzando.

![Una covarianza ellittica ha varianza maggiore lungo il primo asse. Sull’asse principale si conservano 9 unità di varianza contro 5 sulla diagonale.](/figures/rev-app-pca-varianza.svg)

## Esercizi

### Esercizio 1. Dati su una retta

Applica la PCA ai punti $(-1,-1),(0,0),(1,1)$.

#### Suggerimento

Controlla la media prima di costruire la matrice di covarianza. In seguito confronta la direzione comune ai punti con una direzione perpendicolare.

#### Soluzione

Le medie sono zero. Dividendo $X_c^\top X_c$ per $n-1=2$ si ottiene $C=\begin{pmatrix}1&1\\1&1\end{pmatrix}$. La direzione $(1,1)/\sqrt2$ ha autovalore $2$. Alla direzione ortogonale corrisponde l'autovalore zero. Una componente cattura tutta la varianza e dà coordinate $-\sqrt2,0,\sqrt2$.

#### Verifica

La traccia di $C$ è $2$ e il determinante è zero: la coppia di autovalori $2,0$ soddisfa entrambi i controlli. La ricostruzione dai punteggi recupera tutti e tre i punti.

### Esercizio 2. Ricostruire una proiezione

Conserva solo la direzione $v=(1,1)/\sqrt2$. Proietta e ricostruisci il punto centrato $p=(3,1)$.

#### Suggerimento

Il punteggio è il prodotto scalare con il versore. Moltiplica lo scalare ottenuto per quel medesimo versore.

#### Soluzione

La coordinata proiettata è $v\cdot p=4/\sqrt2=2\sqrt2$. La ricostruzione è $(2\sqrt2)v=(2,2)$. Il residuo $(1,-1)$ è ortogonale a $v$ e ha norma $\sqrt2$.

![La ricostruzione cade sulla diagonale. Il segmento tratteggiato identifica lo scarto ortogonale.](/figures/lettura-pca.svg)

#### Verifica

La differenza $(3,1)-(2,2)=(1,-1)$ ha prodotto scalare nullo con $(1,1)$. Le norme al quadrato rispettano $10=8+2$.
