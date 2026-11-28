---
id: determinanti-inverse
area: algebra-lineare
title: "Determinanti, inverse e area orientata"
summary: "Seguire l'effetto delle operazioni di riga e capire che cosa l'inversa e il determinante misurano."
order: 4
prerequisites: ["matrici-gauss","vettori-rette-piani"]
aliases: ["determinante","det","inversa","Gauss-Jordan","Cramer","cofattore","matrice singolare","area orientata"]
objectives: ["Calcolare un determinante tramite riduzione e fattori di correzione","Costruire una matrice inversa come due o più sistemi con la stessa matrice","Distinguere scala geometrica e cambiamento di orientazione"]
sources:
  - title: "Gilbert Strang, Introduction to Linear Algebra, indice della sesta edizione"
    url: "https://math.mit.edu/~gs/linearalgebra/preface.pdf"
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
  - title: "Zanichelli, Matematica di base di Bigatti e Robbiano"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: calculator
preset: sistema-lineare
---

## Un numero che segue le righe

Per una matrice $2\times2$ con righe $(a,b)$ e $(c,d)$, il determinante vale $ad-bc$. In dimensione maggiore, eliminare le voci sotto i pivot porta spesso rapidamente a una matrice triangolare. Aggiungere a una riga un multiplo di un'altra conserva il determinante. Scambiare due righe cambia il segno. Moltiplicare una riga per $k$ moltiplica il determinante per $k$. Per una triangolare il determinante è il prodotto della diagonale.

Si possono motivare queste regole pensando al volume orientato generato dalle colonne. Una trasformazione elementare che aggiunge un multiplo toglie o aggiunge uno scorrimento parallelo, mantenendo l'altezza utile. Scambiare due direzioni cambia l'orientazione. Per un'applicazione lineare, l'area o il volume assoluto si scala per $|\det A|$. Se $\det A=0$, almeno una direzione collassa.

## Costruire l'inversa

La colonna $j$ di $A^{-1}$ è la soluzione di $Ax=e_j$. Ridurre la matrice aumentata $[A\mid I]$ applica le stesse operazioni a tutti questi sistemi. Se la parte sinistra diventa $I$, la destra è $A^{-1}$. Un pivot mancante significa che almeno una direzione del codominio resta fuori dall'immagine o più ingressi hanno la stessa uscita. In quel caso l'inversa lineare non esiste.

## Esercizi

### Esercizio 1. Una correzione di segno

Calcola il determinante di $A=\begin{pmatrix}0&2&1\\1&0&3\\2&4&0\end{pmatrix}$ con Gauss.

#### Suggerimento

Tieni a margine una nota sul segno per ciascuno scambio. Le somme di multipli di righe non richiedono una correzione.

#### Soluzione

Scambiamo le prime due righe, registrando un cambio di segno. Sottraiamo due volte la nuova prima dalla terza e poi due volte la nuova seconda dalla terza. Otteniamo righe $(1,0,3),(0,2,1),(0,0,-8)$. Il determinante della forma triangolare è $-16$. Quello iniziale è dunque $16$.

#### Verifica

Sviluppando sulla prima colonna, i contributi non nulli sono $-1(2\cdot0-1\cdot4)=4$ e $2(2\cdot3-1\cdot0)=12$. Sommano a $16$.

### Esercizio 2. Misurare una deformazione

Qual è l'area dell'immagine del quadrato unitario tramite $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$?

#### Suggerimento

Le colonne indicano i due lati adiacenti dell'immagine. Per trasformare un'area conta il valore assoluto del determinante.

#### Soluzione

I lati adiacenti diventano $(2,1)$ e $(1,2)$, applicando la matrice ai due assi unitari. L'immagine è il parallelogramma in figura. Il determinante è $2\cdot2-1\cdot1=3$. L'area vale tre e l'orientazione è conservata perché il determinante è positivo.

![L'immagine del quadrato unitario è un parallelogramma i cui lati sono le colonne della matrice. La sua area vale tre.](/figures/fond-determinanti-inverse.svg)

#### Verifica

Prendi $(2,1)$ come base, lunga $\sqrt5$. La parte di $(1,2)$ perpendicolare a quella base è $(-3/5,6/5)$, di norma $3/\sqrt5$. Base per altezza dà tre.

### Esercizio 3. Controllare un'inversa per colonne

Trova l'inversa di $\begin{pmatrix}2&1\\1&1\end{pmatrix}$.

#### Suggerimento

Cerca separatamente le colonne che la matrice manda in $(1,0)$ e in $(0,1)$.

#### Soluzione

Per la prima colonna, $2x+y=1$ e $x+y=0$ danno $x=1,y=-1$. Per la seconda, $2x+y=0$ e $x+y=1$ danno $x=-1,y=2$. L'inversa è $\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$. Il prodotto con la matrice iniziale ha colonne $(1,0)$ e $(0,1)$.

#### Verifica

Sulla misura $(3,2)$, l'inversa proposta restituisce $(1,1)$. La matrice originale manda proprio $(1,1)$ in $(3,2)$, coerentemente con il suo ruolo di recuperare l'ingresso.
