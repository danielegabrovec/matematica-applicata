---
id: fattorizzazioni-stabilita
area: numerico
title: "Fattorizzazioni numeriche e stabilità"
summary: "Riutilizzare una fattorizzazione, preferire fattori ortogonali per i minimi quadrati e interpretare il condizionamento."
order: 4
prerequisites: ["errori-zeri","autovalori-svd"]
aliases: ["LU","QR","SVD","pivoting","Cholesky","numero di condizionamento","pseudoinversa","norma spettrale"]
objectives: ["Scomporre un piccolo sistema con LU","Spiegare il vantaggio dell'ortogonalità nei minimi quadrati","Collegare il condizionamento ai valori singolari"]
sources:
  - title: "MIT OpenCourseWare, Introduction to Numerical Methods"
    url: "https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/pages/syllabus/"
lab: calculator
preset: decomposizione-lu
---

## Riutilizzare il lavoro di Gauss

La fattorizzazione $PA=LU$ memorizza in $L$ i moltiplicatori dell'eliminazione, in $U$ i risultati triangolari e in $P$ gli scambi di riga. Per risolvere $Ax=b$, si calcola prima $Ly=Pb$ con sostituzione in avanti e poi $Ux=y$ con sostituzione all'indietro. Se cambia $b$, le fattorizzazioni restano disponibili. Il pivoting parziale sceglie il pivot di modulo maggiore fra le righe ancora disponibili nella colonna, evitando molti divisori piccoli durante l'eliminazione.

Per una matrice simmetrica definita positiva si può usare Cholesky, $A=LL^\top$, con $L$ triangolare a diagonale positiva. Gli autovalori positivi garantiscono che ogni quadratica $x^\top Ax$ sia positiva per $x\ne0$. La struttura permette di memorizzare un solo fattore.

## Ortogonalità e sensibilità

Nei minimi quadrati con colonne indipendenti, $A=QR$ riduce il problema a $Rx=Q^\top b$, perché le colonne di $Q$ sono ortonormali. Formare esplicitamente $A^\top A$ eleva al quadrato i valori singolari di $A$ e il loro rapporto estremo. In norma euclidea, il numero di condizionamento di una matrice di rango pieno è $\kappa_2(A)=\sigma_{\max}/\sigma_{\min}$. Valori molto alti segnalano che una perturbazione piccola può produrre un cambiamento grande lungo certe direzioni.

Con rango carente, la SVD consente di costruire una soluzione ai minimi quadrati di norma minima invertendo solo i valori singolari non nulli. Se si scartano valori piccoli ma positivi, si cambia il problema per contenere l'amplificazione del rumore.

## Esercizi

### Esercizio 1. Due sostituzioni

Risolvi il sistema con matrice $A=\begin{pmatrix}2&1\\4&3\end{pmatrix}$ e termine noto $(3,7)$ usando LU senza scambi.

#### Soluzione

L'eliminazione sottrae due volte la prima riga dalla seconda, quindi $U=\begin{pmatrix}2&1\\0&1\end{pmatrix}$ e $L=\begin{pmatrix}1&0\\2&1\end{pmatrix}$. Da $Ly=b$ otteniamo $y=(3,1)$. Poi $Ux=y$ dà $x_2=1$ e $2x_1+1=3$, dunque $x=(1,1)$. Il prodotto $Ax$ restituisce $(3,7)$.

### Esercizio 2. Amplificare una misura

Sia $A=\operatorname{diag}(1,10^{-4})$. Confronta la variazione della soluzione quando la seconda componente di $b$ aumenta di $10^{-5}$.

#### Soluzione

I valori singolari sono $1$ e $10^{-4}$, perciò $\kappa_2(A)=10^4$. Il sistema lungo il secondo asse divide per $10^{-4}$, quindi la soluzione cambia di $10^{-5}/10^{-4}=0{,}1$ nella seconda componente. La prima è invariata.
