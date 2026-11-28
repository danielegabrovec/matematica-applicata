---
id: reali-completezza
area: analisi-1
title: "Numeri reali, maggioranti e completezza"
summary: "Capire perché i reali riempiono i buchi e usare il supremo per dimostrare la convergenza monotona."
order: 0
prerequisites: ["insiemi-intervalli","numeri-proporzioni"]
aliases: ["supremo","infimo","maggiorante","completo","monotona","successione limitata","densità","estremo superiore"]
objectives: ["Distinguere massimo, maggiorante e supremo","Usare la completezza per dimostrare la convergenza monotona","Riconoscere un esempio di non completezza nei razionali"]
sources:
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
  - title: "OpenStax, Calculus Volume 1"
    url: "https://openstax.org/books/calculus-volume-1/pages/preface"
---

## Dal maggiore elemento al bordo

Un maggiorante di $A\subseteq\mathbb R$ è un numero $M$ con $x\le M$ per ogni $x\in A$. Un massimo è un maggiorante che appartiene anche ad $A$. Il supremo $\sup A$ è il minore fra i maggioranti. Per $A=[1,2)$, sia $2$ sia $7$ sono maggioranti. Il minore è $2$, che non appartiene all'insieme, quindi il massimo non esiste. L'infimo si ottiene analogamente usando i minoranti.

La completezza dei reali afferma che ogni insieme non vuoto e limitato superiormente ammette un supremo reale. In $\mathbb Q$ un bordo può mancare. Il taglio dei razionali positivi con quadrato minore di $2$ ha bordo $\sqrt2$ nei reali. Ogni razionale minore di $\sqrt2$ ha un razionale ancora più vicino al bordo dall'alto, finché resta sotto il bordo. Ogni razionale maggiore di $\sqrt2$ ammette un maggiorante razionale più piccolo. Qui usiamo la densità dei razionali nei reali e l'irrazionalità di $\sqrt2$ per concludere che non esiste supremo razionale.

## Perché una successione monotona e limitata converge

Se $(a_n)$ è crescente e limitata superiormente, poniamo $L=\sup\{a_n:n\ge0\}$. Dato $\varepsilon>0$, il numero $L-\varepsilon$ non è un maggiorante. Esiste un indice $N$ con $a_N>L-\varepsilon$. Per ogni $n\ge N$, la monotonia dà $L-\varepsilon<a_N\le a_n\le L$. Abbiamo così $|a_n-L|<\varepsilon$, esattamente la condizione di limite.

La limitatezza è essenziale. La successione $a_n=n$ è crescente ma supera ogni maggiorante finito. La monotonia è una condizione sufficiente con la limitatezza. Una successione limitata e oscillante come $(-1)^n$ ha due sottosuccessioni costanti e limite complessivo assente.

## Esercizi

### Esercizio 1. Un bordo senza massimo

Trova maggioranti, supremo, minimo e massimo di $[1,2)$.

#### Soluzione

Ogni $M\ge2$ è un maggiorante. Se $M<2$, allora o $M<1$ e $1$ lo supera, oppure $\tfrac{M+2}{2}$ appartiene a $A$ e supera $M$. Quindi il supremo è $2$. L'insieme ammette minimo $1$, ed è senza massimo perché per ogni $x<2$ il punto $(x+2)/2$ è più grande e resta ammesso.

![L'intervallo A termina con un punto vuoto in due. L'insieme dei maggioranti comincia in due con un punto pieno.](/figures/fond-reali-completezza.svg)

### Esercizio 2. Monotonia e limite senza indovinare la soglia

Mostra che $a_n=1-1/(n+1)$ converge per $n\ge0$ e trova il limite.

#### Soluzione

Poiché il denominatore cresce, $1/(n+1)$ diminuisce e $a_n$ cresce, restando sotto $1$. Ogni $M<1$ viene superato scegliendo $n+1>1/(1-M)$, quindi $1$ è il supremo. Dal teorema di convergenza monotona segue $\lim a_n=1$.

### Esercizio 3. Irrazionalità del bordo

Dimostra che nessun razionale positivo ha quadrato $2$.

#### Soluzione

Supponi $\sqrt2=p/q$ con interi positivi coprimi. Allora $p^2=2q^2$, quindi $p^2$ è pari e $p$ è pari. Scrivi $p=2k$. L'identità diventa $q^2=2k^2$, quindi anche $q$ è pari. Questo contraddice l'ipotesi che $p,q$ siano coprimi.
