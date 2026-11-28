---
id: eventi-bayes
area: probabilita
title: "Probabilità, eventi e formula di Bayes"
summary: "Modelli discreti, indipendenza e aggiornamento di un'ipotesi dopo un'osservazione."
order: 1
prerequisites: ["induzione-combinatoria"]
aliases: ["probabilità","evento","condizionata","Bayes","indipendenza","probabilità totale","sensibilità","specificità"]
objectives: ["Calcolare probabilità con spazi campionari finiti","Usare condizionamento, probabilità totale e Bayes","Distinguere eventi indipendenti ed eventi disgiunti"]
sources:
  - title: "Politecnico di Milano, Probabilità e statistica per l'informatica"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=1647e33f3b10cfe08859cea4fc4d9e92&c_classe=888828&evn_default=evento&lang=IT"
  - title: "MIT OpenCourseWare, Probabilistic Systems Analysis"
    url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/pages/syllabus/"
---

## Modelli di eventi

Lo spazio campionario $\Omega$ raccoglie gli esiti. Un evento $A$ è un sottoinsieme di esiti, con probabilità $0\le P(A)\le1$. La probabilità totale è $P(\Omega)=1$, e per eventi disgiunti si sommano le probabilità. Se tutti gli esiti sono equiprobabili, $P(A)=|A|/|\Omega|$. Questa ipotesi va giustificata dal modello: due dadi equi hanno $36$ coppie ordinate equiprobabili, mentre le loro undici somme possibili hanno probabilità diverse.

## Condizionamento

Se $P(B)>0$, $P(A\mid B)=P(A\cap B)/P(B)$. Cambiamo lo spazio di riferimento, limitandolo a $B$. Due eventi sono indipendenti se $P(A\cap B)=P(A)P(B)$. Due eventi disgiunti con probabilità positive non sono indipendenti: sapere che si è verificato uno rende impossibile l'altro.

Se le ipotesi $H_i$ partizionano $\Omega$, $P(B)=\sum_iP(B\mid H_i)P(H_i)$ per quelle di probabilità positiva. Dividendo il contributo di $H_j$ per il totale si ottiene

$$
P(H_j\mid B)=\frac{P(B\mid H_j)P(H_j)}{\sum_i P(B\mid H_i)P(H_i)}.
$$

## Esempi con frequenze

Un controllo segnala il $90\%$ dei difetti e il $5\%$ dei pezzi buoni. Se l'1% dei pezzi è difettoso, in $10\,000$ pezzi attendiamo $90$ segnalazioni su difetti e $495$ sui buoni. Fra i segnalati il rapporto è $90/(90+495)=2/13$, circa il $15{,}4\%$. Le frequenze attese rendono esplicito come un evento raro pesi sul rapporto.

## Esercizi

### Esercizio 1. Osservare una somma

Due dadi equi mostrano una somma $7$. Qual è la probabilità che il primo mostri $1$?

#### Suggerimento

Dopo aver saputo la somma, elenca solo le coppie ordinate compatibili. Scambiare i due dadi cambia la coppia.

#### Soluzione

Condizionando sulla somma $7$ restano sei coppie ordinate equiprobabili, da $(1,6)$ a $(6,1)$. Solo la prima ha primo valore $1$. La probabilità condizionata vale $1/6$.

#### Verifica

Fra le $36$ coppie originarie, sei hanno somma sette e una soddisfa anche la condizione sul primo dado. Il rapporto è $(1/36)/(6/36)=1/6$.

### Esercizio 2. Guasto segnalato

Una macchina si guasta con probabilità $0{,}1$. Il sensore segnala con probabilità $0{,}8$ se c'è un guasto e $0{,}2$ altrimenti. Trova la probabilità di guasto dopo una segnalazione.

#### Suggerimento

Conta le segnalazioni attese tra macchine guaste e funzionanti. Usa entrambe per ricavare il totale osservato.

#### Soluzione

La probabilità di segnalazione con guasto è $0{,}1\cdot0{,}8=0{,}08$. Quella di segnalazione con macchina funzionante è $0{,}9\cdot0{,}2=0{,}18$. Dunque $P(\text{guasto}\mid\text{segnale})=0{,}08/(0{,}08+0{,}18)=4/13$, circa il $30{,}8\%$.

![Modello delle frequenze attese su cento macchine. Il rettangolo di ogni macchina contribuisce a una sola categoria.](/figures/lettura-bayes.svg)

#### Verifica

Su $100$ unità il modello dà circa $8$ veri allarmi e $18$ falsi allarmi. Fra i $26$ allarmi, $8/26$ provengono da unità guaste.
