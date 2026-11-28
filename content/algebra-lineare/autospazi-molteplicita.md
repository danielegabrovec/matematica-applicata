---
id: autospazi-molteplicita
area: algebra-lineare
title: "Autospazi, molteplicità e diagonalizzabilità"
summary: "Calcolare basi degli autospazi e distinguere radici ripetute da direzioni indipendenti mancanti."
order: 3.5
prerequisites: ["autovalori-svd","matrici-gauss"]
aliases: ["autospazio","molteplicità algebrica","molteplicità geometrica","diagonalizzabilità","defettiva","radice ripetuta"]
objectives: ["Contare la molteplicità di una radice e trovare la dimensione del suo autospazio","Motivare perché una base propria è necessaria e sufficiente","Identificare una matrice con autovalore ripetuto che non è diagonalizzabile"]
sources:
  - title: "Strang, Introduction to Linear Algebra, 6ª edizione, §§4 e 6"
    url: "https://math.mit.edu/~gs/linearalgebra/preface.pdf"
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
lab: calculator
preset: sistema-lineare
---

## Le due molteplicità misurano cose diverse

Fissato un autovalore $\lambda$, l'autospazio è $E_\lambda=\ker(A-\lambda I)$. Trova una base dell'autospazio risolvendo un sistema omogeneo con Gauss. La molteplicità geometrica è $\dim E_\lambda$. La molteplicità algebrica è la potenza di $(t-\lambda)$ nella fattorizzazione del polinomio caratteristico $\det(tI-A)$.

Per vedere che la dimensione geometrica è al più quella algebrica, completa una base di $E_\lambda$ a base dell'intero spazio. Nelle coordinate nuove, le prime $k$ colonne sono quelle di $\lambda I_k$ nella parte alta e nulle nella parte bassa. Il polinomio caratteristico ha pertanto il fattore $(t-\lambda)^k$, perché il determinante è il prodotto dei determinanti dei due blocchi diagonali.

## Dal sistema omogeneo alla diagonale

Una matrice è diagonalizzabile nel campo scelto quando esistono tanti autovettori indipendenti quanto la dimensione. Raggruppandoli come colonne di $P$, la relazione $AP=PD$ dà $A=PDP^{-1}$. Autovettori associati ad autovalori distinti appartengono a spazi che si sommano direttamente. Infatti, da un'eventuale relazione $\sum_\lambda v_\lambda=0$ con $v_\lambda\in E_\lambda$, applica $\prod_{\mu\ne\lambda}(A-\mu I)$. Tutti i contributi tranne $v_\lambda$ si annullano e il coefficiente rimasto è non nullo.

Se tutti gli autovalori appartengono al campo scelto, basta che ogni autospazio raggiunga la rispettiva molteplicità algebrica. In particolare un autovalore ripetuto può avere abbastanza autovettori, come nella matrice $2I$. Per una rotazione piana di $90^\circ$ il polinomio caratteristico è $t^2+1$. Gli autovalori complessi esistono, mentre nel piano reale nessuna retta è mantenuta nella propria direzione.

## Esercizi

### Esercizio 1. Due moltiplicatori distinti

Trova basi degli autospazi di $A=\begin{pmatrix}3&1\\0&1\end{pmatrix}$.

#### Suggerimento

Gli autovalori sono sulla diagonale. Risolvi $Av=\lambda v$ separatamente per ciascun valore.

#### Soluzione

Per $\lambda=3$ il sistema impone $y=0$, quindi possiamo scegliere $(1,0)$. Per $\lambda=1$ si ottiene $2x+y=0$, quindi possiamo scegliere $(1,-2)$. Le due colonne sono indipendenti e consentono la diagonalizzazione.

#### Verifica

$A(1,0)=(3,0)$ e $A(1,-2)=(1,-2)$. La matrice formata dai due vettori ha determinante $-2$, perciò è invertibile.

### Esercizio 2. Una direzione propria invece di due

Studia la diagonalizzabilità di $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$.

#### Suggerimento

Il fatto che $2$ compaia due volte sulla diagonale dà la molteplicità algebrica. Calcola a parte il nucleo di $A-2I$.

#### Soluzione

Il polinomio caratteristico è $(t-2)^2$. Poiché $(A-2I)(x,y)=(y,0)$, l'autospazio è l'asse orizzontale. La molteplicità geometrica è uno, insufficiente per una base del piano.

![L'asse orizzontale è l'unica direzione propria. Il vettore verticale zero uno viene mandato in uno due.](/figures/rev-fond-autospazi-molteplicita.svg)

#### Verifica

Se la matrice fosse simile a una diagonale, questa avrebbe entrambi gli elementi uguali a due e sarebbe $2I$. Ogni matrice simile a $2I$ è ancora $2I$, mentre l'elemento in alto a destra di $A$ vale uno.

### Esercizio 3. Una ripetizione che lascia abbastanza direzioni

Diagonalizza $A=\begin{pmatrix}2&0&0\\0&2&1\\0&0&3\end{pmatrix}$.

#### Suggerimento

L'autovalore $2$ è doppio. Conta le variabili libere nel suo sistema omogeneo prima di scegliere i vettori.

#### Soluzione

Per $\lambda=2$ basta $z=0$, quindi scegliamo $(1,0,0)$ e $(0,1,0)$. Per $\lambda=3$ abbiamo $x=0$ e $y=z$, quindi scegliamo $(0,1,1)$. Con queste colonne, $P=\begin{pmatrix}1&0&0\\0&1&1\\0&0&1\end{pmatrix}$ e $D=\operatorname{diag}(2,2,3)$.

#### Verifica

Le colonne di $AP$ sono $(2,0,0)$, $(0,2,0)$ e $(0,3,3)$, che coincidono con le colonne di $PD$. Il determinante di $P$ è uno.
