---
id: autovalori-svd
area: algebra-lineare
title: "Autovalori, diagonalizzazione e SVD"
summary: "Direzioni invarianti, decomposizione spettrale e approssimazione di rango basso."
order: 3
prerequisites: ["spazi-map-proiezioni"]
aliases: ["autovalore","autovettore","λ","lambda","diagonalizzazione","spettrale","SVD","valore singolare","PCA"]
objectives: ["Calcolare autovalori e autovettori di matrici semplici","Riconoscere quando una base di autovettori diagonalizza una matrice","Interpretare geometricamente la decomposizione ai valori singolari"]
sources:
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
  - title: "Politecnico di Milano, Geometria e Algebra lineare"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=26c94367b316d29a965d15c26cde6561&c_classe=890026&evn_default=evento&lang=EN"
lab: calculator
preset: decomposizione-svd
---

## Direzioni invarianti

Un autovettore $v$ di una matrice quadrata $A$ è non nullo e soddisfa $Av=\lambda v$. Il valore $\lambda$ è un autovalore. L'equazione ha soluzioni non nulle quando $\det(A-\lambda I)=0$. Dopo aver determinato $\lambda$, il suo autospazio è il nucleo di $A-\lambda I$.

Se esiste una base di autovettori, scrivendoli come colonne di $P$ abbiamo $A=PDP^{-1}$ con $D$ diagonale. Allora $A^k=PD^kP^{-1}$. Una matrice reale simmetrica ammette sempre una base ortonormale di autovettori, quindi possiamo scegliere $P^{-1}=P^\top$. Per una matrice simmetrica, definita positività significa $x^\top A x>0$ per ogni $x\ne0$, equivalente ad avere autovalori tutti positivi.

## Decomposizione ai valori singolari

Per ogni matrice reale, anche rettangolare, $A=U\Sigma V^\top$. Le colonne di $V$ costituiscono direzioni ortonormali in ingresso. La matrice $\Sigma$ scala quelle direzioni secondo lunghezze $\sigma_i\ge0$, e $U$ orienta il risultato in uscita. I valori singolari sono le radici quadrate degli autovalori di $A^\top A$. Tagliare i valori singolari piccoli dà l'approssimazione di rango fissato con errore quadratico di Frobenius minimo. Per una matrice di dati centrata, le direzioni singolari destre ordinano le direzioni di massima variazione: questa è la base della PCA.

## Esercizi

### Esercizio 1. Elevare una trasformazione a potenza

Per $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ trova autovalori e calcola $A^3(1,0)$.

#### Suggerimento

Prova a moltiplicare $(1,1)$ e $(1,-1)$ per la matrice. Poi esprimi $(1,0)$ con quei due vettori.

#### Soluzione

La direzione $(1,1)$ è moltiplicata per $3$, la direzione $(1,-1)$ per $1$. Sono indipendenti, perciò esauriscono uno spazio bidimensionale. Scriviamo $(1,0)=\frac12(1,1)+\frac12(1,-1)$. Dopo tre applicazioni i coefficienti diventano $27/2$ e $1/2$, quindi $A^3(1,0)=(14,13)$.

#### Verifica

Applicando direttamente $A$ tre volte a $(1,0)$ otteniamo $(2,1)$, poi $(5,4)$ e infine $(14,13)$. Il risultato coincide con quello della scomposizione negli autospazi.

### Esercizio 2. Direzioni perse

Calcola i valori singolari di $A=\begin{pmatrix}3&0\\0&0\\0&0\end{pmatrix}$ e interpreta il risultato.

#### Suggerimento

Prima calcola $A^\top A$. Poi guarda cosa succede alle due direzioni degli assi.

#### Soluzione

$A^\top A=\operatorname{diag}(9,0)$, i cui autovalori sono $9$ e $0$. I valori singolari sono $3$ e $0$. Una componente in direzione del primo asse viene allungata di tre volte e portata sul primo asse di uscita. Una componente sul secondo asse viene annullata, quindi il rango è uno.

#### Verifica

Per un vettore unitario $(x,y)$, la norma in uscita è $3|x|$. Il massimo è tre lungo il primo asse e il minimo è zero lungo il secondo, proprio le due scale singolari.
