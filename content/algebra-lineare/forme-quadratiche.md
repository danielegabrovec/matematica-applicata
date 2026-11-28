---
id: forme-quadratiche
area: algebra-lineare
title: "Forme quadratiche e assi principali"
summary: "Riconoscere matrici simmetriche, leggere la definitezza e girare gli assi di una conica."
order: 6
prerequisites: ["autovalori-svd","mappe-cambi-base","trasformazioni-quadriche"]
aliases: ["forma quadratica","definita positiva","semi-definita","indefinita","teorema spettrale","asse principale","Sylvester"]
objectives: ["Associare una forma quadratica a una matrice simmetrica","Classificare una forma usando gli autovalori","Ricavare semiassi di una conica ruotata"]
sources:
  - title: "Gilbert Strang, Introduction to Linear Algebra, indice della sesta edizione"
    url: "https://math.mit.edu/~gs/linearalgebra/preface.pdf"
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
lab: graph
preset: superficie
---

## Accoppiare i termini incrociati

Una forma quadratica reale si scrive $q(x)=x^\top A x$ per una matrice simmetrica $A$. In due variabili, $\alpha x^2+2\beta xy+\gamma y^2$ corrisponde alle righe $(\alpha,\beta)$ e $(\beta,\gamma)$. Il coefficiente misto si divide per due, perché compaiono sia $A_{12}xy$ sia $A_{21}yx$. La parte antisimmetrica di una matrice non contribuisce alla forma.

Il teorema spettrale dà $A=QDQ^\top$ con $Q$ ortogonale e $D$ diagonale. Con $u=Q^\top x$ si ottiene $q(x)=\sum_i\lambda_i u_i^2$. La forma è definita positiva se ogni autovalore è positivo. È semidefinita positiva se tutti sono non negativi. Se compaiono un positivo e un negativo, esistono direzioni con valori di segno opposto e la forma è indefinita.

## Rileggere la geometria nelle coordinate nuove

Nelle coordinate principali l'equazione $q(x)=c$ separa i quadrati. Se $c>0$ e tutti gli autovalori sono positivi, il semiasse associato a $\lambda_i$ misura $\sqrt{c/\lambda_i}$. Un autovalore maggiore restringe la figura in quella direzione. La stessa geometria spiega perché in ottimizzazione la curvatura può essere maggiore in certe direzioni, rendendo alcuni passi numerici più delicati.

## Esercizi

### Esercizio 1. Il coefficiente misto

Scrivi come matrice $q(x,y)=x^2-4xy+y^2$ e classificala.

#### Suggerimento

Il coefficiente del termine misto va diviso fra i due elementi fuori diagonale. Per classificare la forma, cerca direzioni che diano segni diversi.

#### Soluzione

La matrice simmetrica è $\begin{pmatrix}1&-2\\-2&1\end{pmatrix}$. Sulla direzione $(1,1)$ ha autovalore $-1$, su $(1,-1)$ ha autovalore $3$. Di conseguenza la forma è indefinita. Un controllo diretto dà $q(1,1)=-2$ e $q(1,-1)=6$.

#### Verifica

Completando il quadrato troviamo $q(x,y)=(x-2y)^2-3y^2$. Su $x=2y$ la forma è negativa per $y\ne0$, mentre su $y=0$ è positiva per $x\ne0$. La classificazione si può quindi controllare anche senza autovalori.

### Esercizio 2. Gli assi di una conica ruotata

Trova i semiassi di $3x^2+2xy+3y^2=8$.

#### Suggerimento

Le direzioni $(1,1)$ e $(1,-1)$ diagonalizzano la parte quadratica. Normalizzale prima di leggere le lunghezze.

#### Soluzione

La matrice $\begin{pmatrix}3&1\\1&3\end{pmatrix}$ ha autovalore $4$ sulla diagonale $(1,1)$ e $2$ sulla diagonale $(1,-1)$. Usiamo le coordinate ortonormali $u=(x+y)/\sqrt2$ e $v=(x-y)/\sqrt2$. L'equazione diventa $4u^2+2v^2=8$, cioè $u^2/2+v^2/4=1$. I semiassi sono $\sqrt2$ e $2$, orientati lungo le rispettive diagonali.

![L'ellisse ha asse corto lungo la diagonale crescente e asse lungo lungo la diagonale decrescente.](/figures/fond-forme-quadratiche.svg)

#### Verifica

Sulla diagonale crescente $(1,1)$ dà il livello otto e dista $\sqrt2$ dall'origine. Sulla diagonale decrescente $(\sqrt2,-\sqrt2)$ dà ancora il livello otto e dista due. Questi sono gli estremi dei due semiassi indicati.

### Esercizio 3. Direzione piatta

Spiega perché $q(x,y)=(x-y)^2$ è semidefinita positiva e trova dove si annulla.

#### Suggerimento

Usa la forma del quadrato. Cerca anche un vettore non nullo in cui il quadrato vale zero.

#### Soluzione

È un quadrato e quindi vale almeno zero. Si annulla se e solo se $x=y$, anche quando il vettore è diverso da zero. La matrice $\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ ha autovalori zero e due. Il suo nucleo coincide con la diagonale $x=y$.

#### Verifica

Nelle coordinate ortonormali $u=(x+y)/\sqrt2$ e $v=(x-y)/\sqrt2$, la forma è $2v^2$. Lungo l'asse $u$ è identicamente zero e fuori da quell'asse è positiva.
