---
id: vettori-rette-piani
area: geometria
title: "Vettori, rette e piani nello spazio"
summary: "Descrivere direzioni, distanze e intersezioni in tre dimensioni."
order: 3
prerequisites: ["rette-luoghi-piano"]
aliases: ["norma","prodotto scalare","prodotto vettoriale","piano","retta nello spazio","proiezione","normale","quadrica"]
objectives: ["Calcolare prodotto scalare e vettoriale","Passare tra forme cartesiane e parametriche","Determinare l'intersezione tra una retta e un piano"]
sources:
  - title: "Politecnico di Milano, Geometria e Algebra lineare"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=26c94367b316d29a965d15c26cde6561&c_classe=890026&evn_default=evento&lang=EN"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: geometry
preset: piano
---

## Coordinate, vettori e prodotti

Un punto $P=(x,y,z)$ descrive una posizione. Un vettore descrive uno spostamento, per esempio $\overrightarrow{PQ}=Q-P$. Il prodotto scalare $u\cdot v=\sum_i u_iv_i$ vale $\|u\|\|v\|\cos\theta$ per vettori non nulli. Perciò il prodotto nullo riconosce l'ortogonalità, e la proiezione di $u$ sulla retta di direzione $v\ne0$ è $\frac{u\cdot v}{v\cdot v}v$.

Il prodotto vettoriale $u\times v$ è ortogonale a entrambi. La sua norma dà l'area del parallelogramma costruito su di essi. L'ordine dei fattori determina il verso con la regola della mano destra. Per $u=(1,0,0)$ e $v=(0,1,0)$, il risultato è $(0,0,1)$.

## Rette e piani

Una retta ha forma $P+t\,v$ con $t$ reale e $v\ne0$. Un piano passante per $Q$ con normale $n\ne0$ ha equazione $n\cdot(X-Q)=0$. Sostituendo la retta otteniamo $n\cdot(P-Q)+t(n\cdot v)=0$. Quando $n\cdot v\ne0$, il parametro d'intersezione è unico. Se il prodotto è zero, la retta è parallela al piano e appartiene interamente al piano quando anche il termine iniziale è zero.

Una sfera è il luogo $\|X-C\|^2=r^2$. Un ellissoide con assi coincidenti con quelli cartesiani ripartisce la stessa condizione quadratica su tre scale: $x^2/a^2+y^2/b^2+z^2/c^2=1$ per semiassi positivi. Una sezione a $z=0$ è un'ellisse.

## Esercizi

### Esercizio 1. Attraversare un piano

Interseca $P(t)=(1,0,2)+t(1,2,-1)$ con $x+y+z=6$.

#### Suggerimento

Inserisci nel piano le tre coordinate della retta, lasciando $t$ come unica incognita.

#### Soluzione

Le coordinate danno $1+t+2t+2-t=3+2t$. Quindi $t=3/2$ e il punto è $(5/2,3,1/2)$. La somma è $6$, e il vettore direzione ha prodotto $2$ con la normale $(1,1,1)$, quindi l'intersezione è unica.

#### Verifica

Lungo la retta, il numeratore della distanza con segno dal piano è $3+2t-6$. È negativo in $t=1$, positivo in $t=2$ e varia linearmente. Incrocia quindi lo zero una sola volta, nei due tempi indicati.

### Esercizio 2. Tre punti e una normale

Trova un piano per $(1,0,0)$, $(0,1,0)$ e $(0,0,1)$.

#### Suggerimento

Prendi uno dei punti come riferimento. Costruisci due vettori che arrivano agli altri e cerca una normale comune.

#### Soluzione

Dal primo punto, i due spostamenti sono $(-1,1,0)$ e $(-1,0,1)$. Il prodotto vettoriale è $(1,1,1)$, non nullo: i tre punti non sono allineati. Imponendo il passaggio per il primo si ottiene $x+y+z=1$. Sostituendo gli altri due si verifica l'appartenenza.

#### Verifica

Tutte le combinazioni affini $a(1,0,0)+b(0,1,0)+(1-a-b)(0,0,1)$ hanno coordinate che sommano a uno. Inversamente, ogni punto la cui somma è uno ha proprio questa forma. Si ottiene lo stesso piano senza il prodotto vettoriale.
