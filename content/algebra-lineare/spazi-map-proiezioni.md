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

## Prova di sintesi

Una proiezione è un modello per conservare certe componenti di un dato. Distingui la proprietà algebrica della proiezione dalla scelta geometrica del complemento e dalla metrica del problema.

## Esercizi


### Esercizio 1. Coordinate oblique

Trova le coordinate di $(5,1)$ nella base $u=(1,1)$, $v=(1,-1)$.

#### Suggerimento

Scrivi la combinazione delle due direzioni e uguaglia separatamente le componenti canoniche.

#### Soluzione

Scriviamo $(5,1)=a(1,1)+b(1,-1)$. Segue $a+b=5$ e $a-b=1$. Sommando otteniamo $a=3$ e quindi $b=2$. I generatori sono indipendenti perché l'unica soluzione del sistema omogeneo corrispondente è $a=b=0$.

![I due spostamenti consecutivi ricostruiscono il vettore. Le coordinate nella base sono tre e due.](/figures/lettura-base.svg)

#### Verifica

I vettori della base sono ortogonali. Dividendo i prodotti scalari del dato con ciascun vettore per il suo quadrato di norma, otteniamo $(5+1)/2=3$ e $(5-1)/2=2$.

### Esercizio 2. Migliore approssimazione

Proietta $b=(3,1,2)$ sulla retta generata da $v=(1,1,0)$.

#### Suggerimento

Imponi che la differenza fra $b$ e un multiplo di $v$ sia ortogonale alla retta.

#### Soluzione

Il coefficiente è $(b\cdot v)/(v\cdot v)=4/2=2$, quindi la proiezione è $(2,2,0)$. Il residuo $(1,-1,2)$ ha prodotto scalare zero con $v$. Questo verifica la condizione di distanza minima.

#### Verifica

La distanza quadratica fra $b$ e $t(1,1,0)$ è $(3-t)^2+(1-t)^2+4=2(t-2)^2+6$. Il minimo si ottiene solo in $t=2$.

### Esercizio 3. Prova di sintesi · La proiezione obliqua

Dimostra o confuta «ogni matrice $P$ con $P^2=P$ produce la proiezione ortogonale sulla sua immagine». Mostra anche come testare l'ortogonalità usando immagine e nucleo.

#### Suggerimento

Cerca una matrice che lasci fermo l'asse orizzontale e mandi un vettore obliquo in zero. Decomponi $x$ come $Px+(I-P)x$.

#### Soluzione

Per $P=\begin{pmatrix}1&1\\0&0\end{pmatrix}$ si ha $P^2=P$. L'immagine è l'asse orizzontale e il nucleo contiene $(-1,1)$, che forma un angolo obliquo con quell'asse. Inoltre $P(0,1)=(1,0)$, mentre il punto più vicino sull'asse è $(0,0)$. Per ogni idempotente, $(I-P)x$ appartiene al nucleo e $Px$ all'immagine. Se i due sottospazi sono ortogonali, quella decomposizione dà la proiezione ortogonale. Viceversa una proiezione ortogonale annulla esattamente le direzioni perpendicolari alla propria immagine, quindi il nucleo deve esserne il complemento ortogonale.

#### Verifica

Verifica sia $P^2=P$ sia il prodotto scalare non nullo tra due vettori scelti dei sottospazi. Nella parte generale copri entrambe le implicazioni.

### Esercizio 4. Prova di sintesi · Un residuo nel disegno

Si vuole rappresentare $b=(2,1)$ sulla retta generata da $u=(1,1)$. La figura mostra i candidati $p=(1,1)$ e $q=(1{,}5,1{,}5)$. Interpreta la direzione dei due residui e decidi quale candidato resta ottimo se si raddoppia il peso dell'errore sulla seconda coordinata.

![Retta y = x, due candidati e segmenti dal candidato al dato b. Il secondo segmento forma un angolo retto con la retta.](/figures/sintesi-residui.svg)

#### Suggerimento

Senza pesi, verifica $(b-p)\cdot u$ e $(b-q)\cdot u$. Per il secondo caso, minimizza $(2-t)^2+2(1-t)^2$.

#### Soluzione

I residui rispettivi sono $(1,0)$ e $(0{,}5,-0{,}5)$. Il primo ha componente lungo la retta, mentre il secondo è ortogonale e identifica la proiezione euclidea. Con i pesi indicati, il minimo soddisfa $3t=4$, cioè $t=4/3$. Il nuovo candidato è fra i due tracciati. Il suo residuo soddisfa $(2-t)+2(1-t)=0$, l'ortogonalità nel prodotto scalare pesato.

#### Verifica

La risposta deve distinguere il migliore tra tutti i punti da un confronto fra i soli punti tracciati. Controlla il prodotto scalare nella metrica corrispondente.

### Esercizio 5. Prova di sintesi · Misurare quota e deriva

Tre sensori sono installati lungo una trave e il modello è $y_i=a+b x_i+e_i$. I sensori possono avere precisioni diverse. Progetta una stima di quota $a$ e pendenza $b$. Spiega come diagnosticare la disposizione che non consente di separarle, anche se si aggiungono altri sensori della stessa posizione.

#### Suggerimento

Scrivi la matrice con righe $(1,x_i)$ e pesa ciascun residuo al quadrato. Controlla quando la seconda colonna è multipla della prima.

#### Soluzione

Con pesi $w_i>0$ minimizzo $\sum_i w_i(y_i-a-bx_i)^2$. Se gli errori sono indipendenti e le varianze sono note, scelgo $w_i=1/\sigma_i^2$. Le equazioni sono $X^{\mathsf T}WX\widehat\beta=X^{\mathsf T}Wy$ per $\beta=(a,b)^{\mathsf T}$ e il calcolo può usare QR di $W^{1/2}X$. Se tutti gli $x_i=x_0$, ogni coppia con lo stesso valore $a+b x_0$ fornisce le stesse previsioni. Ripetere lì riduce l'incertezza sulla quota locale, lasciando indeterminata la pendenza. Installa almeno un sensore a distanza significativa e verifica che la dispersione delle posizioni sia adeguata rispetto all'incertezza.

#### Verifica

Illustra almeno due coppie $(a,b)$ indistinguibili nel caso degenere. Dopo il riposizionamento controlla $\sum_i w_i r_i=\sum_i w_i x_i r_i=0$ e riporta le unità di $b$.
