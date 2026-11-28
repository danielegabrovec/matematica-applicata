---
id: mappe-cambi-base
area: algebra-lineare
title: "Applicazioni lineari e cambi di base"
summary: "Distinguere vettori, coordinate e matrici e tradurre una trasformazione tra sistemi di riferimento."
order: 5
prerequisites: ["spazi-map-proiezioni","determinanti-inverse"]
aliases: ["cambio base","matrice di passaggio","similitudine","nucleo","immagine","coordinate","composizione"]
objectives: ["Costruire la matrice di una mappa da immagini di generatori","Convertire coordinate tramite una matrice di base","Ricavare la formula di similitudine controllando il verso della conversione"]
sources:
  - title: "Gilbert Strang, Introduction to Linear Algebra, indice della sesta edizione"
    url: "https://math.mit.edu/~gs/linearalgebra/preface.pdf"
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
lab: calculator
preset: sistema-lineare
---

## Una matrice si legge per colonne

Una mappa lineare $T$ rispetta somme e prodotti per scalari. Sapendo $T(b_j)$ per ogni vettore di una base, otteniamo $T(\sum_j c_jb_j)=\sum_j c_jT(b_j)$. La colonna $j$ della matrice di $T$ contiene le coordinate di $T(b_j)$ nella base scelta per il codominio. Se il dominio e il codominio hanno basi diverse, specifica entrambe prima di scrivere la matrice.

Per controllare la linearità, verifica almeno che $T(0)=0$. Una traslazione non nulla porta l'origine altrove ed è affine. Una rotazione intorno all'origine è lineare e si costruisce dai due vettori in cui manda gli assi.

## Come cambia la matrice

Sia $P$ la matrice con le colonne della base $B$ scritte nella base canonica. Allora $v=P[v]_B$, mentre $[v]_B=P^{-1}v$. Se $T(v)=Av$ in coordinate canoniche, il suo risultato in coordinate $B$ è $P^{-1}AP[v]_B$. Il prodotto si legge da destra verso sinistra. Converti all'inizio nelle coordinate in cui conosci $A$, applica $A$ e riconverti il risultato. Matrici collegate da questa formula rappresentano la stessa mappa e hanno gli stessi autovalori.

## Esercizi

### Esercizio 1. Combinare due direzioni

Con $b_1=(1,1)$ e $b_2=(1,-1)$, trova le coordinate di $v=(4,2)$ nella base $B=(b_1,b_2)$.

#### Suggerimento

Metti le due direzioni come colonne oppure sfrutta il fatto che sono ortogonali. In entrambi i casi il vettore di partenza è scritto in coordinate canoniche.

#### Soluzione

Cerchiamo $\alpha,\beta$ con $\alpha+\beta=4$ e $\alpha-\beta=2$. Sommando troviamo $\alpha=3$ e poi $\beta=1$. Verifichiamo $3(1,1)+(1,-1)=(4,2)$. La rappresentazione è unica perché le colonne formano una matrice con determinante $-2$.

![Gli assi obliqui sono generati da uno uno e uno meno uno. Il vettore quattro due ha coordinate tre e uno in quella base.](/figures/fond-mappe-cambi-base.svg)

#### Verifica

Poiché $b_1\cdot b_2=0$, la coordinata lungo $b_1$ è $(v\cdot b_1)/(b_1\cdot b_1)=6/2$ e quella lungo $b_2$ è $2/2$. Si ritrova $(3,1)$ usando le proiezioni anziché il sistema.

### Esercizio 2. Una colonna alla volta

Per $T(x,y)=(x+y,y)$, trova la matrice nella stessa base $B$.

#### Suggerimento

Ogni colonna rappresenta l'immagine di un vettore della base. Dopo aver calcolato quell'immagine, traducila di nuovo nella base $B$.

#### Soluzione

$T(b_1)=(2,1)$. Risolvendo $\alpha+\beta=2,\alpha-\beta=1$ otteniamo $(3/2,1/2)$. $T(b_2)=(0,-1)$, le cui coordinate sono $(-1/2,1/2)$. La matrice è $\begin{pmatrix}3/2&-1/2\\1/2&1/2\end{pmatrix}$. Applicandola a $(3,1)$ troviamo $(4,2)$ in coordinate $B$, che equivale a $(6,2)$ in coordinate canoniche. Il calcolo diretto è $T(4,2)=(6,2)$.

#### Verifica

Con $P=(b_1\ b_2)$, moltiplicare per $P$ le colonne trovate dà $(2,1)$ e $(0,-1)$. Sono le immagini canoniche $T(b_1)$ e $T(b_2)$, quindi $P[T]_B=AP$ per la matrice canonica $A$.

### Esercizio 3. Amplificare senza ruotare

Nella base $B$, una mappa moltiplica $b_1$ per $2$ e manda $b_2$ in zero. Trova immagine e nucleo.

#### Suggerimento

Scrivi l'ingresso come somma di un contributo lungo $b_1$ e uno lungo $b_2$. Segui che cosa accade a ciascun contributo.

#### Soluzione

Se $v=\alpha b_1+\beta b_2$, allora $T(v)=2\alpha b_1$. Tutti i multipli di $b_1$ si ottengono scegliendo $\alpha$ opportunamente. Il risultato è nullo esattamente per $\alpha=0$, quindi il nucleo è la retta generata da $b_2$. Le dimensioni di nucleo e immagine sommano a due.

#### Verifica

In coordinate canoniche, il coefficiente di $b_1$ è $(x+y)/2$. La mappa manda quindi $(x,y)$ in $(x+y,x+y)$. Dalla formula si leggono direttamente l'immagine sulla diagonale e il nucleo sulla sua perpendicolare.
