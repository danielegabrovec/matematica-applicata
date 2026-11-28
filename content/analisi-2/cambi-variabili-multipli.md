---
id: cambi-variabili-multipli
area: analisi-2
title: "Cambi di variabile negli integrali multipli"
summary: "Scrivere regioni in due ordini di integrazione e misurare l'area o il volume con il Jacobiano."
order: 2.5
prerequisites: ["integrali-campi","determinanti-inverse"]
aliases: ["cambio variabili multipli","Jacobiano","Fubini","coordinate sferiche","ordine di integrazione","fattore di area"]
objectives: ["Riscrivere i limiti interni cambiando verso alle sezioni","Calcolare il fattore assoluto del determinante Jacobiano","Controllare il risultato con aree di figure o dischi noti"]
sources:
  - title: "OpenStax, Calculus III, §5.7"
    url: "https://openstax.org/books/calculus-volume-3/pages/5-7-change-of-variables-in-multiple-integrals"
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
lab: graph
preset: superficie
---

## Leggere la stessa regione da due direzioni

Prima di integrare, disegna o descrivi la regione. Su $D=\{(x,y):0\le x,\ 0\le y,\ x+y\le2\}$, fissare $x$ lascia $0\le y\le2-x$ e $0\le x\le2$. Fissare $y$ lascia $0\le x\le2-y$ e $0\le y\le2$. L'ordine cambia il modo di percorrere i punti e richiede di riscrivere entrambi i limiti. Un dominio più complicato può richiedere una suddivisione per presentare ogni sezione come un solo intervallo.

## Perché compare un determinante

Un cambio $(x,y)=T(u,v)$ deforma una piccola cella di lati $du,dv$ in un parallelogramma con lati approssimati dalle colonne di $JT$ moltiplicate per $du,dv$. L'area è $|\det JT|\,du\,dv$. L'assoluto serve perché possiamo invertire l'orientazione mantenendo positiva la misura geometrica. Su un dominio in cui la trasformazione è regolare ed essenzialmente uno a uno, integriamo $f(T(u,v))|\det JT(u,v)|$. Le coordinate polari sono uno a uno in un giro intero salvo i casi da trattare sul bordo e all'origine, che non cambiano l'area.

## Passare al volume in coordinate sferiche

Usiamo $\rho\ge0$ per la distanza dall'origine, $\phi$ per l'angolo dall'asse $z$ positivo e $\theta$ per l'azimut. In coordinate cilindriche $dV=r\,dr\,d\theta\,dz$. Sostituendo $r=\rho\sin\phi$ e $z=\rho\cos\phi$, il determinante del passaggio da $(\rho,\phi)$ a $(r,z)$ ha modulo $\rho$. Il volume diventa $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$. Una calotta o una sfera spesso hanno limiti più semplici in queste coordinate.

## Scegliere coordinate adattate al bordo

Una buona trasformazione può arrivare direttamente dalle equazioni del bordo. Nel primo quadrante, le iperboli $xy=\text{costante}$ e le semirette $y/x=\text{costante}$ suggeriscono $u=xy$ e $v=y/x$. Poiché $x,y>0$, l’inversa è unica e si scrive $x=\sqrt{u/v}$, $y=\sqrt{uv}$. Dichiarare il quadrante evita di contare anche il ramo in cui $x$ e $y$ sono entrambi negativi.

La matrice per passare da $(x,y)$ a $(u,v)$ ha righe $(y,x)$ e $(-y/x^2,1/x)$, quindi il determinante vale $2y/x=2v$. Dato che $v>0$, il determinante non si annulla e il fattore da introdurre in $dx\,dy$ è quello dell’inversa, $1/(2v)$. È possibile leggere questo valore come la misura nel piano originale di una piccola cella di area unitaria nelle nuove coordinate. Anche se la nuova regione è un rettangolo, il suo fattore di area resta variabile.

## Esercizi

### Esercizio 1. Ricontare un triangolo

Calcola $\iint_D x\,dA$ per il triangolo descritto nel capitolo, in entrambi gli ordini.

#### Suggerimento

Con $x$ fissato l'integrando è costante lungo la sezione. Con $y$ fissato calcola prima una primitiva in $x$.

#### Soluzione

Integrando prima in $y$ otteniamo $\int_0^2 x(2-x)\,dx=4/3$. Integrando prima in $x$, l'integrale interno è $\int_0^{2-y}x\,dx=(2-y)^2/2$. L'integrale esterno da zero a due vale ancora $4/3$.

#### Verifica

Le tre coordinate non negative $x,y,2-x-y$ si permutano con trasformazioni del triangolo di determinante in modulo uno. I loro integrali sono uguali e la loro somma è l'integrale della costante due, pari a quattro. Ciascun integrale vale $4/3$.

### Esercizio 2. Un parallelogramma da un rettangolo

Sia $D$ l'immagine di $[0,1]\times[0,2]$ mediante $(x,y)=(u+v,u-v)$. Calcola $\iint_D (x+y)\,dA$.

#### Suggerimento

Semplifica $x+y$ nelle nuove variabili e calcola il determinante dalle due colonne della trasformazione.

#### Soluzione

$x+y=2u$. La matrice è $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ e il determinante vale $-2$. L'integrale è $\int_0^1\int_0^2 4u\,dv\,du=4$.

![Il rettangolo nei parametri u e v è mandato in un parallelogramma. Le colonne della trasformazione determinano i lati e raddoppiano l'area.](/figures/rev-fond-cambi-variabili-multipli.svg)

#### Verifica

I lati corrispondenti ai due assi del rettangolo sono $(1,1)$ e $(2,-2)$ e delimitano area $4$. Per simmetria centrale intorno al centro del parallelogramma, le quote di $x+y$ a coppie opposte hanno media uno. L'integrale deve dunque valere $4$.

### Esercizio 3. Una semisfera con due metodi

Calcola il volume della parte superiore della sfera di raggio due.

#### Suggerimento

Nelle coordinate sferiche la quota positiva corrisponde a $\phi\in[0,\pi/2]$.

#### Soluzione

L'azimut va da zero a $2\pi$, l'angolo polare da zero a $\pi/2$ e il raggio da zero a due. Gli integrali dei tre fattori sono $2\pi$, $\int_0^{\pi/2}\sin\phi\,d\phi=1$ e $\int_0^2\rho^2\,d\rho=8/3$. Il volume è $16\pi/3$.

#### Verifica

A quota $z$, il disco orizzontale ha area $\pi(4-z^2)$. Integrando sulle quote da zero a due otteniamo $\pi[4z-z^3/3]_0^2=16\pi/3$.

### Esercizio 4. Area tra due iperboli e due semirette

Nel primo quadrante considera $1\le xy\le4$ e $1\le y/x\le2$. Calcola l’area con le coordinate adattate al bordo.

#### Suggerimento

Ognuno dei quattro bordi blocca una delle due coordinate nuove a un valore costante.

#### Soluzione

L’immagine è il rettangolo $1\le u\le4$, $1\le v\le2$. Inserendo il determinante dell’inversa otteniamo

$$
A=\int_1^2\int_1^4\frac{1}{2v}\,du\,dv
=\frac32\int_1^2\frac{dv}{v}
=\frac32\ln2.
$$

![Regione curvilinea nelle coordinate originali e rettangolo nelle nuove coordinate](/figures/bank-fond-cambio-nonlineare.svg)

#### Verifica

Si può usare il solo rapporto $v=y/x$, mantenendo $x$ come coordinata. Allora $y=vx$ e il fattore di area è $x$. Per $v$ fissato, $1\le vx^2\le4$ dà $1/\sqrt v\le x\le 2/\sqrt v$. Integrando $x$ fra questi due estremi si ottiene $3/(2v)$, che integrato da $1$ a $2$ restituisce la stessa area.
