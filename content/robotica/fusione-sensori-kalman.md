---
id: fusione-sensori-kalman
area: robotica
title: "Fusione dei sensori e filtro di Kalman"
summary: "Propaga uno stato con incertezza, correggilo con una misura e valuta le innovazioni."
order: 6
prerequisites: ["traiettorie-controllo-stima","campionamento-leggi-limite","matrici-gauss"]
aliases: ["Kalman","fusione sensori","stima dello stato","osservatore","covarianza","innovazione","NIS","localizzazione","odometria"]
objectives: ["Propagare media e covarianza con un modello lineare","Calcolare l’aggiornamento da una misura scalare","Interpretare innovazione e differenze fra rumore di modello e sensore"]
sources:
  - title: "MIT, Underactuated Robotics, Output Feedback"
    url: "https://underactuated.mit.edu/output_feedback.html"
  - title: "Stanford, State Estimation"
    url: "https://web.stanford.edu/class/cs231a/lectures/lecture13_optimal_estimation.pdf"
---

Un sensore di posizione legge il robot a intervalli. Tra due letture vogliamo stimare anche la velocità e sapere quanto fidarci della previsione. Il filtro di Kalman organizza questo problema come una successione di predizioni e correzioni.

## Dalla dinamica alla distribuzione prevista

Sia $x_k$ il vettore dello stato. Nel modello lineare $x_k=Ax_{k-1}+Bu_{k-1}+w_{k-1}$ con rumore di processo a media zero e covarianza $Q$. Se $w$ è indipendente dall’errore precedente, media e covarianza previste sono

$$
\widehat x^-_k=A\widehat x^+_{k-1}+Bu_{k-1},\qquad
P^-_k=AP^+_{k-1}A^\top+Q.
$$

La covarianza diagonale contiene le varianze. Un elemento fuori diagonale indica quanto gli errori dei due stati variano insieme. Anche partendo da errori indipendenti, la dinamica può produrre dipendenza. Per posizione e velocità con passo $h$ e velocità costante, $A=\begin{bmatrix}1&h\\0&1\end{bmatrix}$. L’errore di velocità contribuisce alla previsione di posizione.

## Dalla misura alla correzione

La misura è $z=H x+v$ con rumore a media zero, covarianza $R$ e indipendenza dall’errore previsto. Definiamo l’innovazione $\nu=z-H\widehat x^-$ e la sua covarianza $S=HP^-H^\top+R$. Se $S$ è invertibile, l’aggiornamento è

$$
K=P^-H^\top S^{-1},\qquad \widehat x^+=\widehat x^-+K\nu,\qquad
P^+=(I-KH)P^-.
$$

La misura può correggere coordinate che il sensore non legge direttamente, grazie alle covarianze. In implementazioni numeriche si risolve un sistema con $S$ per ottenere il guadagno. La forma di Joseph $(I-KH)P^-(I-KH)^\top+KRK^\top$ è equivalente con il guadagno esatto e aiuta a preservare la struttura di covarianza nei calcoli finiti.

Con rumori gaussiani, parametri noti e modello lineare vale l’interpretazione come condizionamento di una gaussiana. Quando il modello descrive male i dati, innovazioni sistematicamente positive o di modulo troppo grande segnalano un problema. Un bias del sensore, un riferimento incoerente o covarianze non rappresentative possono spiegare lo scarto. In presenza di misure correlate, il modello deve tenerne conto.

## Esempio guidato

Partiamo da $\widehat x^+=(0,1)^\top$ e $P^+=I$, con $h=1$, $u=0$ e $Q=\operatorname{diag}(0{,}25,0{,}04)$. La previsione è $(1,1)^\top$, con

$$
P^-=\begin{bmatrix}2{,}25 & 1\\1 & 1{,}04\end{bmatrix}.
$$

Il sensore legge solo la posizione, $H=(1,0)$, con $R=0{,}25$ e $z=1{,}5$. Si trova $\nu=0{,}5$, $S=2{,}5$ e $K=(0{,}9,0{,}4)^\top$. La nuova media è $(1{,}45,1{,}2)^\top$. L’aumento stimato della velocità riflette la dipendenza introdotta dalla previsione. La varianza di posizione scende da $2{,}25$ a $0{,}225$.

![Ciclo di fusione. La dinamica e Q producono una previsione, il sensore aggiunge l’osservazione con R e l’innovazione corregge la stima.](/figures/app-kalman.svg)

## Esercizi

### Esercizio 1. Due secondi senza misure

Con modello di velocità costante, $\widehat x^+=(2,1)^\top$, $h=2$, $Q=0$ e $P^+=\operatorname{diag}(4,1)$, calcola media e covarianza previste.

#### Suggerimento

In due secondi la posizione si incrementa di due volte la velocità. Usa questa stessa dipendenza per calcolare varianza e covarianza.

#### Soluzione

$A$ vale $\begin{bmatrix}1&2\\0&1\end{bmatrix}$, quindi la media diventa $(2+2\cdot1,1)^\top=(4,1)^\top$. Il prodotto $AP^+A^\top$ è $\begin{bmatrix}8&2\\2&1\end{bmatrix}$. L’incertezza di posizione aumenta da $4$ a $4+2^2\cdot1=8$. La covarianza posizione–velocità passa da zero a $2$.

#### Verifica

Il determinante di $A$ vale uno. Con $Q=0$ il determinante della covarianza rimane $4$ perché $8\cdot1-2^2=4$, come nella covarianza iniziale.

### Esercizio 2. Un sensore meno preciso

Una previsione scalare vale $5$ con varianza $1$. Una misura indipendente vale $7$ con varianza $3$. Trova nuova media e varianza assumendo una lettura diretta dello stato.

#### Suggerimento

Calcola prima la varianza dell'innovazione sommando le due incertezze indipendenti. Poi confronta il guadagno con un mezzo.

#### Soluzione

$H=1$ e $S=1+3=4$. Il guadagno vale $K=1/4$. L’innovazione è $2$, quindi la nuova stima è $5+(1/4)2=5{,}5$. La nuova varianza è $(1-K)P^-=3/4$. Il sensore meno preciso sposta la media di mezzo punto verso la propria lettura e contribuisce comunque a ridurre l’incertezza.

#### Verifica

La media pesata per precisioni è $\frac{5/1+7/3}{1/1+1/3}=5{,}5$. Il reciproco della precisione complessiva vale $1/(1+1/3)=3/4$.

### Esercizio 3. Un’innovazione molto grande

In una misura scalare $\nu=5$ e $S=4$. Calcola l’innovazione normalizzata al quadrato e confrontala con $3{,}841$, il quantile al $95\%$ di un chi-quadrato a un grado di libertà.

#### Suggerimento

Rendi adimensionale l'innovazione dividendola per la sua deviazione standard, poi eleva al quadrato.

#### Soluzione

La statistica è $\nu^2/S=25/4=6{,}25$, superiore alla soglia. Sotto il modello gaussiano calibrato un valore così grande ricade nella regione di coda usata per controllare misure anomale. Prima di rimuovere misure ripetutamente, conviene verificare unità, sincronizzazione e qualità della previsione. Una sola innovazione estrema può verificarsi anche con modello corretto.

#### Verifica

In unità originali la soglia di modulo è $\sqrt{3{,}841\cdot4}\approx3{,}92$. Il valore $5$ oltrepassa anche questa forma equivalente del criterio.
