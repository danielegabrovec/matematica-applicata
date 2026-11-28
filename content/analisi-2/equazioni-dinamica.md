---
id: equazioni-dinamica
area: analisi-2
title: "Equazioni differenziali e dinamica"
summary: "Condizioni iniziali, equilibri, stabilità e modelli con più variabili di stato."
order: 3
prerequisites: ["integrali-serie","autovalori-svd"]
aliases: ["equazione differenziale","ODE","Cauchy","dinamica","stabilità","equilibrio","piano di fase","separazione delle variabili","Laplace"]
objectives: ["Risolvere equazioni separabili e lineari elementari","Trasformare un'ODE del secondo ordine in un sistema","Classificare la stabilità di un sistema lineare semplice"]
sources:
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
  - title: "MIT, Differential Equations"
    url: "https://math.mit.edu/classes/18.03/spr13/"
lab: graph
---

## La legge di variazione

Un'equazione differenziale ordinaria determina una funzione incognita tramite le sue derivate rispetto a una variabile, spesso il tempo. Una condizione iniziale $y(0)=y_0$ sceglie una soluzione tra quelle compatibili. Per $\dot y=ky$ troviamo $y(t)=y_0e^{kt}$. Se separiamo dividendo per $y$, dobbiamo recuperare separatamente l'equilibrio $y=0$.

Un'equazione lineare del primo ordine $\dot y+a(t)y=b(t)$ si moltiplica per il fattore integrante $\mu(t)=e^{\int a(t)\,dt}$. Il prodotto soddisfa $(\mu y)'=\mu b$, che si integra e poi si divide per $\mu$. Per equazioni lineari a coefficienti costanti del secondo ordine, provare $e^{rt}$ dà un polinomio caratteristico. Radici distinte generano due modi esponenziali, una radice ripetuta aggiunge un fattore $t$ e radici complesse coniugate generano sinusoidi con inviluppo esponenziale.

## Stato e stabilità

Scrivere $x_1=y$ e $x_2=\dot y$ trasforma un secondo ordine in due primi ordini. Per $\dot x=Ax$ una base di autovettori separa modi del tipo $e^{\lambda t}v$. Se tutti gli autovalori hanno parte reale negativa, le traiettorie del sistema lineare convergono a zero. Un autovalore con parte reale positiva rende l'equilibrio instabile.

## Esercizi

### Esercizio 1. Temperatura e ambiente

Un corpo inizialmente a $80^\circ$C obbedisce a $\dot T=-0{,}2(T-20)$ con tempo in minuti. Trova quando raggiunge $50^\circ$C.

#### Suggerimento

Sottrai la temperatura dell'ambiente. La nuova incognita inizia a sessanta e deve scendere a trenta.

#### Soluzione

Poniamo $u=T-20$. Allora $u'=-0{,}2u$ e $u(0)=60$, perciò $T(t)=20+60e^{-0{,}2t}$. Per $T=50$ serve $e^{-0{,}2t}=1/2$, quindi $t=5\ln2$ minuti, circa $3{,}47$. Il modello si avvicina a $20$ dall'alto.

#### Verifica

Al tempo trovato, $e^{-0{,}2(5\ln2)}=1/2$. Il modello dà $50$ e ha derivata $-6$ in quel punto. Per tutti i tempi finiti anteriori e successivi la derivata resta negativa, perciò il valore è attraversato una sola volta.

### Esercizio 2. Oscillazioni

Risolvi $y''+9y=0$ con $y(0)=2$ e $y'(0)=0$.

#### Suggerimento

Trova le radici dell'equazione caratteristica. Una combinazione di seno e coseno permette di imporre separatamente posizione e velocità iniziali.

#### Soluzione

Le radici sono $\pm3i$, quindi $y(t)=A\cos3t+B\sin3t$. Il valore iniziale fissa $A=2$, la derivata in zero è $3B$ e fissa $B=0$. Derivando due volte $2\cos3t$ si trova $-18\cos3t=-9y(t)$, quindi soddisfa l'equazione.

#### Verifica

L'energia $E=(y'^2+9y^2)/2$ è costante perché $E'=y'(y''+9y)=0$. La soluzione proposta dà $E=18(\sin^2 3t+\cos^2 3t)=18$, lo stesso valore assegnato dai due dati iniziali.
