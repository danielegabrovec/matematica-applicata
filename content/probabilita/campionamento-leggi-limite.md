---
id: campionamento-leggi-limite
area: probabilita
title: "Variabili congiunte, campionamento e leggi limite"
summary: "Misura la dipendenza e ricava l’errore standard della media da un modello di campionamento."
order: 4
prerequisites: ["variabili-distribuzioni","statistica-inferenza"]
aliases: ["covarianza","indipendenza","legge dei grandi numeri","TCL","CLT","errore standard","correzione popolazione finita"]
objectives: ["Calcolare marginali e covarianza da una tabella congiunta","Distinguere convergenza della media e forma della sua distribuzione","Valutare la conseguenza della dipendenza per la precisione"]
sources:
  - title: "OpenStax, Introductory Statistics 2e, percorso su campionamento e teorema del limite"
    url: "https://openstax.org/books/introductory-statistics-2e/pages/preface"
  - title: "MIT OpenCourseWare, Probabilistic Systems Analysis and Applied Probability"
    url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/pages/syllabus/"
lab: calculator
preset: monte-carlo
---

Un modello di campionamento descrive come vengono raccolte le osservazioni. La stessa media calcolata da 64 misure indipendenti o da 64 copie della stessa misura ha precisione diversa. Con una distribuzione congiunta possiamo rendere quantitativa la differenza.

## Marginali, dipendenza e covarianza

Da una tabella congiunta $p(x,y)$ otteniamo $p_X(x)=\sum_y p(x,y)$ e $p_Y(y)=\sum_x p(x,y)$. L’indipendenza richiede $p(x,y)=p_X(x)p_Y(y)$ per ogni coppia. Per misurare l’associazione lineare usiamo

$$
\operatorname{Cov}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]=E[XY]-E[X]E[Y].
$$

Se le variabili sono indipendenti e i secondi momenti esistono, la covarianza è zero. Esistono variabili dipendenti con covarianza nulla: per $X$ simmetrica rispetto a zero e $Y=X^2$, $E[X^3]=0$ ma conoscere $X$ determina $Y$. Per una somma vale $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$.

## Quanto varia la media

Per $n$ variabili indipendenti con la stessa media $\mu$ e la stessa varianza finita $\sigma^2$, la media $\overline X$ ha media $\mu$ e varianza $\sigma^2/n$. La sua deviazione standard, chiamata errore standard, è dunque $\sigma/\sqrt n$. Per dimezzarla servono quattro volte le osservazioni. Con dipendenza si aggiunge alla varianza di $\overline X$ il contributo $2\sum_{i<j}\operatorname{Cov}(X_i,X_j)/n^2$.

Un effetto diverso si vede nel campionamento casuale semplice senza reinserimento. Da una popolazione di $N>1$ oggetti, con varianza popolazionale definita dividendo per $N$, il fattore da moltiplicare a $\sigma/\sqrt n$ è $\sqrt{(N-n)/(N-1)}$. Quando si osservano tutti gli elementi, l’errore dovuto alla scelta del campione scompare.

## Due risultati asintotici

La legge dei grandi numeri riguarda la concentrazione di $\overline X$ attorno a $\mu$. Sotto le ipotesi precedenti, Chebyshev dà $P(|\overline X-\mu|\ge\varepsilon)\le \sigma^2/(n\varepsilon^2)$ per $\varepsilon>0$. Il teorema centrale del limite descrive la forma della distribuzione: per campioni indipendenti e identicamente distribuiti con $0<\sigma^2<\infty$, la quantità $\sqrt n(\overline X-\mu)/\sigma$ converge in distribuzione alla normale standard. La rapidità dell’approssimazione dipende dalla distribuzione originaria, per esempio dalle code e dall’asimmetria.

## Esempio guidato

In un modello di sensore, ogni lettura indipendente ha media $12$ e deviazione standard $8$. Con $n=64$, $\overline X$ ha errore standard $8/8=1$. Approssimando con la normale, $P(11\le\overline X\le13)$ vale circa $0{,}683$, perché i due estremi sono a una deviazione standard dalla media. Se invece tutte le letture ripetono lo stesso errore, la media eredita la deviazione standard $8$ dell’errore comune.

![Distribuzioni campionarie centrate a 12. Con 64 letture la curva è più stretta rispetto a 16 letture e il suo errore standard è la metà.](/figures/app-campionamento.svg)

## Esercizi

### Esercizio 1. Due esiti dipendenti

Le probabilità di $(0,0),(0,1),(1,0),(1,1)$ sono $0{,}4,0{,}1,0{,}2,0{,}3$. Calcola la covarianza e la varianza di $X+Y$.

#### Suggerimento

Somma righe e colonne per trovare le marginali. Il prodotto $XY$ vale uno solo nell'ultimo esito.

#### Soluzione

$P(X=1)=0{,}2+0{,}3=0{,}5$, $P(Y=1)=0{,}1+0{,}3=0{,}4$, $E[XY]=0{,}3$. La covarianza è $0{,}3-0{,}5\cdot0{,}4=0{,}1$. Le due varianze di Bernoulli valgono $0{,}25$ e $0{,}24$, così la varianza della somma vale $0{,}25+0{,}24+2(0{,}1)=0{,}69$. La distribuzione di $X+Y$ dà una verifica: la probabilità dei valori zero, uno e due è $0{,}4,0{,}3,0{,}3$ e $1{,}5-0{,}9^2=0{,}69$.

#### Verifica

Calcola la legge di $X+Y$ sommando le celle con lo stesso totale. Da questa legge ottieni $E[(X+Y)^2]=1{,}5$ e $E[X+Y]=0{,}9$, quindi varianza $0{,}69$.

### Esercizio 2. Quante repliche servono

Una media indipendente deve avere errore standard al più $0{,}3$. La deviazione standard delle singole letture è $2{,}4$. Quante letture servono?

#### Suggerimento

Isola $\sqrt n$ nella disuguaglianza sull'errore standard; arrotonda l'eventuale soglia per eccesso.

#### Soluzione

La condizione $2{,}4/\sqrt n\le0{,}3$ equivale a $\sqrt n\ge8$, cioè $n\ge64$. Al valore minimo l’errore standard è esattamente $0{,}3$. Per letture positivamente correlate occorre stimare anche le covarianze e rivedere il calcolo.

#### Verifica

Con $63$ letture, $2{,}4/\sqrt{63}$ supera $0{,}3$. Con $64$ letture la uguaglia, verificando che il numero trovato è minimo.

### Esercizio 3. Variare il disegno

Una popolazione di $N=100$ record ha deviazione standard $10$. Confronta l’errore standard della media di $n=25$ record estratti con e senza reinserimento.

#### Suggerimento

Calcola prima l'errore standard indipendente. Applica la correzione per popolazione finita solo al disegno senza reinserimento.

#### Soluzione

Con reinserimento le estrazioni sono indipendenti e l’errore standard è $10/5=2$. Senza reinserimento si moltiplica per $\sqrt{75/99}\approx0{,}8704$ e si ottiene circa $1{,}74$. L’estrazione senza reinserimento copre una parte nota della popolazione e riduce l’incertezza.

#### Verifica

Il fattore $\sqrt{(100-25)/(100-1)}$ è fra zero e uno. Se il campione passasse all'intera popolazione, lo stesso fattore annullerebbe l'errore di campionamento.
