---
id: variabili-distribuzioni
area: probabilita
title: "Variabili aleatorie e distribuzioni"
summary: "Massa, densità, media, varianza e modelli per conteggi e misure."
order: 2
prerequisites: ["eventi-bayes","integrali-serie"]
aliases: ["variabile aleatoria","Bernoulli","binomiale","Poisson","normale","gaussiana","densità","speranza","varianza","covarianza","Markov"]
objectives: ["Distinguere massa e densità di probabilità","Calcolare valori attesi e varianze","Scegliere distribuzioni adatte a modelli elementari"]
sources:
  - title: "Politecnico di Milano, Probabilità e statistica per l'informatica"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=1647e33f3b10cfe08859cea4fc4d9e92&c_classe=888828&evn_default=evento&lang=IT"
  - title: "MIT OpenCourseWare, Probabilistic Systems Analysis"
    url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/pages/syllabus/"
lab: calculator
preset: monte-carlo
---

## Massa, densità e ripartizione

Una variabile aleatoria collega un valore numerico a ciascun esito. Una variabile discreta ha masse $p(x)=P(X=x)$ non negative che sommano a uno. Una variabile con densità $f$ non negativa e integrale uno assegna $P(a<X<b)=\int_a^b f(x)\,dx$. Per una variabile con densità, la probabilità di un singolo valore è zero. La ripartizione $F(x)=P(X\le x)$ funziona in entrambi i casi.

Il valore atteso è una media pesata, $\sum_x x p(x)$ nel caso discreto e $\int x f(x)\,dx$ nel caso continuo, quando esiste. La varianza è $E[(X-E[X])^2]=E[X^2]-E[X]^2$. Per due variabili con momenti secondi finiti, la covarianza $E[(X-E[X])(Y-E[Y])]$ misura la variazione congiunta lineare. L'indipendenza implica covarianza zero, mentre due variabili possono essere incorrelate pur dipendendo l'una dall'altra.

## Modelli ricorrenti

Una Bernoulli di parametro $p$ vale uno con probabilità $p$ e zero altrimenti. Ha media $p$ e varianza $p(1-p)$. La somma di $n$ Bernoulli indipendenti con lo stesso $p$ è binomiale e ha massa $\binom nkp^k(1-p)^{n-k}$. Poisson modella conteggi con massa $e^{-\lambda}\lambda^k/k!$ per $k\ge0$. La distribuzione normale è continua con media $\mu$ e deviazione standard $\sigma$. Lo scarto normalizzato $(X-\mu)/\sigma$ ha normale standard.

In una catena di Markov la distribuzione dello stato successivo dipende dallo stato corrente. Se $P_{ij}$ è la probabilità di passare da $i$ a $j$, le righe della matrice $P$ sommano a uno, e un vettore riga di probabilità $\pi$ diventa $\pi P$ in un passo.

## Esercizi

### Esercizio 1. Al più un errore

Quattro tentativi indipendenti hanno probabilità d'errore $0{,}2$. Trova la probabilità di al più un errore.

#### Suggerimento

«Al più uno» include i casi zero e uno. Nel secondo caso conta anche tutte le possibili posizioni del singolo errore.

#### Soluzione

Sommiamo le probabilità di zero e di uno. La prima è $0{,}8^4=0{,}4096$. Per uno, scegliamo una posizione su quattro, quindi $4\cdot0{,}2\cdot0{,}8^3=0{,}4096$. Il totale è $0{,}8192$.

#### Verifica

Il complemento ha probabilità $6(0{,}2)^2(0{,}8)^2+4(0{,}2)^3(0{,}8)+(0{,}2)^4=0{,}1808$. Aggiungendolo al risultato si ottiene uno.

### Esercizio 2. Misure uniformi

Una misura è uniforme su $[2,8]$. Trova $P(X>5)$ e $E[X]$.

#### Suggerimento

Confronta la lunghezza della parte a destra di $5$ con quella dell'intero intervallo. Per l'attesa, pensa al centro di simmetria.

#### Soluzione

La densità è $1/6$ sul segmento, così la coda da $5$ a $8$ ha area $3/6=1/2$. Per simmetria l'attesa è il punto medio $5$. Integrando si verifica $\int_2^8 x/6\,dx=(64-4)/12=5$.

#### Verifica

La trasformazione $Y=10-X$ scambia le due metà dell'intervallo e ha la stessa distribuzione di $X$. Ne seguono $P(X>5)=1/2$ ed $E[X]=10-E[X]$.
