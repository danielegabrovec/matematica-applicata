---
id: spazi-map-proiezioni
area: algebra-lineare
title: "Spazi vettoriali, basi e proiezioni"
summary: "Indipendenza, coordinate di base, nucleo, immagine e approssimazione ortogonale."
order: 2
prerequisites: ["matrici-gauss"]
aliases: ["base","dimensione","span","nucleo","kernel","immagine","ortogonalità","Gram-Schmidt","QR","minimi quadrati"]
objectives: ["Verificare indipendenza e riconoscere basi","Rappresentare un'applicazione lineare in coordinate","Ricavare proiezioni e soluzioni ai minimi quadrati"]
sources:
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
  - title: "Politecnico di Milano, Geometria e Algebra lineare"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=26c94367b316d29a965d15c26cde6561&c_classe=890026&evn_default=evento&lang=EN"
lab: calculator
preset: decomposizione-qr
---

## Generatori e coordinate

Uno spazio vettoriale è chiuso rispetto a somma e moltiplicazione per scalari e contiene il vettore nullo. Lo spazio generato da alcuni vettori raccoglie le loro combinazioni lineari. I generatori sono indipendenti se una combinazione che dà zero richiede tutti coefficienti nulli. Una base è un insieme di generatori indipendenti: ogni vettore ha coordinate uniche nella base.

Una mappa lineare $T$ rispetta $T(au+bv)=aT(u)+bT(v)$. È determinata dai valori sui vettori di base. Il nucleo raccoglie i vettori mappati in zero, l'immagine i risultati raggiungibili. Per una mappa da uno spazio di dimensione $n$, rango e dimensione del nucleo sommano a $n$: si vede estendendo una base del nucleo a una base del dominio, perché le immagini dei vettori aggiunti formano una base dell'immagine.

## Proiezioni e minimi quadrati

Se $q_1,\ldots,q_k$ è una base ortonormale di un sottospazio, il vettore in quel sottospazio più vicino a $b$ è $\sum_i (q_i\cdot b)q_i$. Il residuo è ortogonale a ogni $q_i$. Per il teorema di Pitagora, spostarsi dalla proiezione aggiunge una distanza quadratica positiva.

In un sistema incoerente $Ax=b$ cerchiamo $x$ che minimizzi $\|Ax-b\|^2$. La condizione di ortogonalità del residuo rispetto alle colonne di $A$ diventa $A^\top A x=A^\top b$. Con colonne indipendenti, la fattorizzazione $A=QR$ si ottiene rendendo ortonormali le colonne con Gram-Schmidt e conserva l'informazione residua in una matrice triangolare $R$. La soluzione si calcola da $Rx=Q^\top b$.

## Esercizi

### Esercizio 1. Coordinate oblique

Trova le coordinate di $(5,1)$ nella base $u=(1,1)$, $v=(1,-1)$.

#### Soluzione

Scriviamo $(5,1)=a(1,1)+b(1,-1)$. Segue $a+b=5$ e $a-b=1$. Sommando otteniamo $a=3$ e quindi $b=2$. I generatori sono indipendenti perché l'unica soluzione del sistema omogeneo corrispondente è $a=b=0$.

![I due spostamenti consecutivi ricostruiscono il vettore. Le coordinate nella base sono tre e due.](/figures/lettura-base.svg)

### Esercizio 2. Migliore approssimazione

Proietta $b=(3,1,2)$ sulla retta generata da $v=(1,1,0)$.

#### Soluzione

Il coefficiente è $(b\cdot v)/(v\cdot v)=4/2=2$, quindi la proiezione è $(2,2,0)$. Il residuo $(1,-1,2)$ ha prodotto scalare zero con $v$. Questo verifica la condizione di distanza minima.
