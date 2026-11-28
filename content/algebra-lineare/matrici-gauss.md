---
id: matrici-gauss
area: algebra-lineare
title: "Matrici, sistemi e metodo di Gauss"
summary: "Righe, colonne, rango e tipi di soluzione, con controllo della reversibilità."
order: 1
prerequisites: ["equazioni-disequazioni","vettori-rette-piani"]
aliases: ["matrice","Gauss","eliminazione","pivot","rango","rank","determinante","sistema lineare"]
objectives: ["Rappresentare un sistema nella forma Ax=b","Motivare e applicare le operazioni elementari di riga","Distinguere unicità, incompatibilità e variabili libere"]
sources:
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
  - title: "Politecnico di Milano, Geometria e Algebra lineare"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=26c94367b316d29a965d15c26cde6561&c_classe=890026&evn_default=evento&lang=EN"
lab: calculator
preset: sistema-lineare
---

## Dalle equazioni alla matrice

Una matrice $A$ di dimensione $m\times n$ ha $m$ righe e $n$ colonne. Per $x\in\mathbb R^n$, ciascuna componente di $Ax$ è il prodotto scalare tra una riga e $x$. È anche utile leggere $Ax$ come combinazione lineare delle colonne di $A$ con coefficienti dati da $x$. Il sistema $Ax=b$ chiede quindi se $b$ appartiene allo spazio generato dalle colonne.

In una matrice aumentata $[A\mid b]$ possiamo scambiare righe, moltiplicare una riga per uno scalare non nullo e aggiungere a una riga un multiplo di un'altra. Ogni operazione ha un'inversa, perciò conserva le soluzioni. Il metodo di Gauss sceglie un pivot per eliminare le voci nella stessa colonna sotto di esso. Il rango è il numero di pivot nella forma a scala.

## Esempio guidato

Nel sistema $x+2y+z=4$, $2x+5y+z=7$, sottraiamo il doppio della prima riga dalla seconda. Risulta $y-z=-1$. Ponendo $z=t$ ricaviamo $y=t-1$ e $x=6-3t$. I pivot riguardano $x,y$. La variabile $z$ attraversa liberamente tutti i reali e parametrizza una retta nello spazio.

Una riga ridotta $[0\;\cdots\;0\mid c]$ con $c\ne0$ esprime una contraddizione. Per una matrice quadrata, il determinante è diverso da zero esattamente quando ci sono tanti pivot quante colonne. In tal caso $Ax=b$ ha soluzione unica per ogni $b$. Il determinante misura anche il fattore di scala orientato dei volumi.

## Esercizi

### Esercizio 1. Classificare un sistema parametrico

Studia $x+y=2$, $2x+ky=4$ per $k\in\mathbb R$.

#### Suggerimento

Elimina $x$ dalla seconda riga. Quale valore del parametro fa sparire anche il secondo pivot?

#### Soluzione

Sottrarre due volte la prima riga dà $(k-2)y=0$. Se $k\ne2$, abbiamo $y=0$ e $x=2$. Se $k=2$, la seconda equazione è dipendente e tutte le coppie $(2-t,t)$ soddisfano entrambe le equazioni.

#### Verifica

Il determinante della matrice dei coefficienti è $k-2$, quindi la soluzione è unica quando $k\ne2$. Per $k=2$, sostituendo $t=0$ e $t=1$ nella famiglia si ottengono due soluzioni distinte, e l'eliminazione mostra che tutti i reali sono ammessi come parametro.

### Esercizio 2. Una colonna fuori dallo spazio

Il vettore $(2,5)$ è combinazione delle colonne $(1,2)$ e $(2,4)$?

#### Suggerimento

Osserva se le due colonne generano una retta oppure l'intero piano. Quale equazione devono soddisfare i risultati?

#### Soluzione

La seconda colonna è il doppio della prima. Ogni combinazione è quindi $(s,2s)$ per qualche $s$. Imponendo $s=2$ la seconda componente sarebbe $4$, dunque $(2,5)$ è fuori dallo spazio delle colonne. L'eliminazione produrrebbe una riga contraddittoria.

#### Verifica

Il vettore $w=(-2,1)$ è ortogonale a entrambe le colonne, quindi ha prodotto scalare nullo con ogni loro combinazione. Con $(2,5)$ il prodotto è $1$, perciò il vettore è fuori dallo spazio generato.
