---
id: sistemi-laplace
area: analisi-2
title: "Sistemi differenziali e trasformata di Laplace"
summary: "Separare i modi di una dinamica lineare e includere le condizioni iniziali nella trasformata."
order: 8
prerequisites: ["equazioni-dinamica","autovalori-svd","tecniche-integrali"]
aliases: ["sistema differenziale","ritratto di fase","Laplace","modo proprio","matrice esponenziale","dato iniziale","stabilità asintotica"]
objectives: ["Scomporre lo stato iniziale in modi propri","Applicare la trasformata di Laplace a un'equazione lineare","Distinguere un nodo stabile da una sella mediante gli autovalori"]
sources:
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
  - title: "MIT, Differential Equations"
    url: "https://math.mit.edu/classes/18.03/spr13/"
lab: graph
---

## Separare i modi lineari

In $\dot x=Ax$, un autovettore $v$ con autovalore $\lambda$ genera la soluzione $e^{\lambda t}v$. Se esiste una base di autovettori, scomponi il dato iniziale in quella base e moltiplica ciascun coefficiente per il suo fattore esponenziale. Le parti reali degli autovalori governano crescita e decadimento. In due dimensioni, due autovalori reali negativi danno un nodo stabile. Con un autovalore positivo e uno negativo si ottiene una sella, con una sola direzione propria stabile.

Un sistema con autovalore zero richiede un esame distinto. Per esempio $\dot x=0$ conserva ogni stato iniziale. Con autovalori complessi e parte reale negativa possono comparire oscillazioni smorzate. Il sistema reale $x'=Ax$ conserva dati reali, perché i modi complessi compaiono a coppie coniugate.

## Integrare contro un esponenziale

Per una funzione $f$ definita per $t\ge0$, la trasformata di Laplace è $F(s)=\int_0^\infty e^{-st}f(t)\,dt$ dove converge. Sotto ipotesi di regolarità e crescita che rendono trascurabile il bordo all'infinito, l'integrazione per parti dà $\mathcal L(f')=sF(s)-f(0)$. Ripetendo, $\mathcal L(f'')=s^2F(s)-sf(0)-f'(0)$. Le derivate diventano operazioni algebriche e i valori iniziali restano espliciti.

Per esempio $\mathcal L(e^{-at})=1/(s+a)$ per $s>-a$ se i parametri sono reali. Quando il risultato è una funzione razionale, una scomposizione in fratti semplici permette di riconoscere i singoli modi.

## Esercizi

### Esercizio 1. Due modi che decadono

Risolvi $\dot x=Ax$ con $A=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}$ e $x(0)=(2,0)$.

#### Suggerimento

Osserva l'effetto della matrice sulla somma e sulla differenza delle due componenti. Cerca due direzioni in cui resta solo un fattore scalare.

#### Soluzione

$A(1,1)=-(1,1)$ e $A(1,-1)=-3(1,-1)$. Il dato iniziale è la somma dei due autovettori. Quindi $x_1=e^{-t}+e^{-3t}$ e $x_2=e^{-t}-e^{-3t}$. Entrambe le componenti tendono a zero. La seconda all'inizio cresce perché la sua derivata in zero vale $-1+3=2$.

![Le due componenti tendono entrambe a zero. La prima decresce dalla quota due e la seconda parte da zero e ha un piccolo massimo.](/figures/fond-sistemi-laplace.svg)

#### Verifica

Ponendo $u=x_1+x_2$ e $v=x_1-x_2$, il sistema dà direttamente $u'=-u$ e $v'=-3v$. Entrambe partono da due. Da $x_1=(u+v)/2$ e $x_2=(u-v)/2$ ricaviamo le stesse due espressioni.

### Esercizio 2. Una trasformata con dato iniziale

Risolvi $y'+2y=4$ con $y(0)=1$ usando Laplace.

#### Suggerimento

Trasforma la costante e la derivata ricordando il dato iniziale. Poi separa i denominatori $s$ e $s+2$.

#### Soluzione

Per $s>0$ l'equazione trasformata è $sY-1+2Y=4/s$. Da qui $Y=(1+4/s)/(s+2)=2/s-1/(s+2)$. Le trasformate elementari danno $y=2-e^{-2t}$. Sostituendo troviamo $y(0)=1$ e $y'+2y=2e^{-2t}+4-2e^{-2t}=4$.

#### Verifica

Per via temporale, $z=2-y$ soddisfa $z'=-2z$ e $z(0)=1$. Quindi $z=e^{-2t}$, da cui segue la stessa soluzione senza usare la trasformata.

### Esercizio 3. La direzione stabile di una sella

Per $\dot x_1=x_1$ e $\dot x_2=-2x_2$, quali condizioni iniziali danno una soluzione che tende a zero?

#### Suggerimento

Le due equazioni sono già indipendenti. Stabilisci per ciascuna quale fattore temporale fa crescere o diminuire la componente.

#### Soluzione

Le soluzioni sono $x_1(t)=x_1(0)e^t$ e $x_2(t)=x_2(0)e^{-2t}$. La seconda componente tende a zero sempre. La prima tende a zero solo se parte esattamente da zero. La direzione stabile è l'asse $x_2$. Un dato con prima componente non nulla si allontana anche se molto vicino all'origine.

#### Verifica

Prendi il dato stabile $(0,1)$, che resta sull'asse e decade. Uno spostamento arbitrariamente piccolo a $(\varepsilon,1)$ con $\varepsilon\ne0$ introduce la componente $\varepsilon e^t$, di modulo crescente senza limite. L'intero intorno dell'asse non è quindi stabile.
