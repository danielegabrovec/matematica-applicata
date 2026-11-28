---
id: circuiti-analogici
area: digitale
title: "Circuiti analogici e risposte nel tempo"
summary: "Tensione, corrente, leggi di Kirchhoff, partitori e transitori RC con verifiche quantitative."
order: 4
prerequisites: ["equazioni-disequazioni","equazioni-dinamica"]
aliases: ["Ohm","Kirchhoff","resistenza","tensione","corrente","partitore","condensatore","RC","costante di tempo","GND"]
objectives: ["Impostare bilanci di corrente e tensione","Calcolare un partitore ideale","Interpretare la scala temporale di un circuito RC"]
sources:
  - title: "MIT OpenCourseWare, Circuits and Electronics"
    url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/syllabus/"
lab: graph
---

## Carica, potenziale e leggi di circuito

La corrente è carica per unità di tempo e si misura in ampere. La tensione è una differenza di potenziale, in volt. Per un resistore ideale la legge di Ohm è $v=Ri$ nella convenzione passiva, con corrente entrante nel terminale segnato positivo. La potenza assorbita è $vi=Ri^2$.

La legge di Kirchhoff delle correnti impone somma algebrica zero in un nodo. La legge delle tensioni impone somma zero delle differenze di potenziale lungo una maglia nel modello a parametri concentrati. In serie passa la stessa corrente e si sommano le resistenze. In parallelo i rami hanno la stessa tensione e si sommano le conduttanze $1/R$.

## Partitore e condensatore

Un generatore ideale $V_s$ alimenta $R_1$ e $R_2$ in serie. Misurando ai capi di $R_2$ senza carico, $V_{\rm out}=V_sR_2/(R_1+R_2)$. Un carico in parallelo a $R_2$ riduce la resistenza equivalente del ramo, abbassando l'uscita.

Un condensatore ideale soddisfa $i=C\dot v$. In un circuito serie RC alimentato da $V_s$ costante, la corrente è $(V_s-v)/R$. Risolvendo l'equazione con tensione iniziale $v_0$ otteniamo

$$
v(t)=V_s+(v_0-V_s)e^{-t/(RC)}.
$$

Il prodotto $RC$ si misura in secondi. Dopo un tempo $RC$ lo scarto residuo dal regime è $e^{-1}$ del valore iniziale.

## Laboratorio

Per osservare la carica dell'esercizio 2, traccia `5*(1-exp(-x))` interpretando l'asse orizzontale in secondi. Usa il dominio da $0$ a $5$ s e controlla il valore a $1$ s. Dimezzare $R$ mantenendo $C$ riduce $RC$ alla metà. Per osservarlo sostituisci `-x` con `-2*x`.

## Esercizi

### Esercizio 1. Tensione e corrente

Con $V_s=9$ V, $R_1=2$ kΩ e $R_2=1$ kΩ, calcola corrente e uscita.

#### Suggerimento

Disegna la maglia e osserva quante correnti indipendenti possono attraversare le due resistenze in serie.

#### Soluzione

La resistenza totale è $3$ kΩ e la corrente comune è $9/3000=3$ mA. La tensione ai capi di $R_2$ è $1000\cdot0{,}003=3$ V. L'altra caduta è $6$ V e la loro somma verifica i $9$ V della sorgente.

#### Verifica

Le cadute sono 6 V e 3 V. La somma è la tensione di alimentazione e in entrambe le resistenze scorre la stessa corrente.

### Esercizio 2. Punto di un transitorio

Con $R=10$ kΩ, $C=100$ µF, $V_s=5$ V e $v(0)=0$, trova $v(1\,\mathrm s)$.

#### Suggerimento

Trova il prodotto tra resistenza e capacità, poi esprimi il tempo come multiplo di questa costante.

#### Soluzione

Convertendo le unità, $RC=10^4\cdot10^{-4}\,\mathrm s=1\,\mathrm s$. Quindi $v(1)=5(1-e^{-1})$ V, circa $3{,}16$ V. È circa il $63{,}2\%$ della tensione finale.

#### Verifica

Dopo una costante di tempo resta ancora il 36,8% della distanza dal valore finale. Confronta 5−3,16 V con questa previsione.
