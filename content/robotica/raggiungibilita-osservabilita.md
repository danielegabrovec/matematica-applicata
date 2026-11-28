---
id: "raggiungibilita-osservabilita"
area: "robotica"
order: 8
title: "Raggiungibilità e osservabilità nello spazio di stato"
summary: "Determina quali stati un attuatore può raggiungere e quali differenze tra stati un sensore riesce a distinguere."
prerequisites: ["matrici-gauss","sistemi-laplace"]
aliases: ["controllabilità","raggiungibilità","osservabilità","stato","controllo lineare","osservatore"]
objectives: ["Costruire la matrice di raggiungibilità su un orizzonte finito","Ricostruire lo stato da una sequenza di misure","Distinguere rango algebrico e sensibilità al rumore"]
sources: [{"title":"Stanford University, EE263, lezioni sulla raggiungibilità e osservabilità","url":"https://see.stanford.edu/Course/EE263"}]
---

## Azioni e misure hanno direzioni

Un carrello si muove su una guida. Nel modello discreto semplificato lo stato $x=(p,v)^\top$ raccoglie posizione e velocità. Un comando $u_k$ modifica la velocità alla fine di ogni intervallo. Con passo unitario scriviamo $p_{k+1}=p_k+v_k$ e $v_{k+1}=v_k+u_k$. La scelta specifica **quando** entra il comando. In un modello con accelerazione continua costante sull’intervallo comparirebbe un termine aggiuntivo nella posizione.

Nella forma $x_{k+1}=Ax_k+Bu_k$ abbiamo $A=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)$ e $B=(0,1)^\top$. Una misura scalare è $y_k=Cx_k$. Una prima domanda riguarda gli stati ottenibili scegliendo i comandi. Una seconda riguarda gli stati distinguibili osservando le uscite per comandi noti.

## Espandere la dinamica

Applicando due volte la legge si ricava $x_2=A^2x_0+ABu_0+Bu_1$. A partire dall’origine, i possibili arrivi formano lo spazio generato dalle colonne di $[AB\ B]$. Per il carrello esse sono $(1,1)^\top$ e $(0,1)^\top$ e hanno rango due. Si può raggiungere qualunque coppia reale in due passi, nell’ipotesi che i comandi siano liberi. Per andare all’arrivo $(3,1)^\top$ basta risolvere $u_0=3$ e $u_0+u_1=1$, da cui $u_1=-2$. Se un attuatore reale accettasse solo $|u|\le1$, quei comandi sarebbero fuori limite: il criterio di rango da solo non caratterizza l’insieme fisicamente raggiungibile con saturazione.

Per uno stato di dimensione $n$ la matrice usuale è $[B,AB,\ldots,A^{n-1}B]$. Ordinare inversamente i blocchi cambia l’ordine dei coefficienti associati ai comandi e conserva il rango. La dimensione dello spazio generato quantifica quante direzioni indipendenti si possono costruire.

## Ricostruire posizione e velocità

Con il solo sensore di posizione $C=(1,0)$ leggiamo $y_0=p_0$ e $y_1=p_0+v_0$. Dunque $v_0=y_1-y_0$. In generale, sottratti i contributi dei comandi conosciuti, la sequenza delle prime $n$ uscite è una matrice con righe a blocchi $C,CA,\ldots,CA^{n-1}$ moltiplicata per lo stato iniziale. Il nucleo della matrice contiene le differenze tra stati che produrrebbero la stessa sequenza. L’unicità si ha precisamente quando il nucleo contiene il solo zero.

Se il sensore misurasse solo la velocità, $C=(0,1)$ e $CA=(0,1)$. Una traslazione iniziale della posizione lascerebbe invariate tutte le misure. Con un sensore di posizione e un passo breve $h$, invece, la differenza fra due misure va divisa per $h$. Anche quando il rango è pieno, il rumore può pesare molto sulla velocità ricostruita. Il confronto con i [minimi quadrati](#/capitolo/minimi-quadrati-residui) aiuta a comprendere perché si usino più di due misure.

## Esercizi

### Esercizio 1. Portare il carrello a riposo

Con passo unitario e stato iniziale nullo, porta il carrello a posizione 5 e velocità zero dopo due comandi. Trova i due ingressi.

#### Suggerimento

Il comando del primo passo ha tempo di cambiare anche la posizione del secondo passo.

#### Soluzione

Al primo passo la posizione è ancora zero e la velocità diventa u₀. Dopo due passi la posizione è u₀ e la velocità è u₀+u₁. Per ottenere (5,0) servono prima 5 e poi −5.

![Da (0,0) il comando +5 porta a (0,5). Il comando −5 porta poi a (5,0).](/figures/opera-carrello.svg)

#### Verifica

La simulazione per righe restituisce gli stati (0,0), (0,5), (5,0). Se il limite per ogni comando fosse 4, la manovra fallirebbe su questo orizzonte.

### Esercizio 2. Il sensore perde una coordinata

Un sensore misura solo la velocità. Trova due stati iniziali diversi che per ogni successione comune di comandi producono misure identiche.

#### Suggerimento

Scegli la stessa velocità e cambia la posizione. Controlla per induzione le velocità future.

#### Soluzione

Si possono scegliere (0,2) e (7,2). Al tempo zero danno entrambe 2. Se le velocità coincidono, sommando a entrambe lo stesso comando coincidono anche al passo successivo. Le posizioni conservano la differenza 7 perché avanzano della stessa quantità.

#### Verifica

La differenza iniziale (7,0) è annullata sia da C sia da CA, perciò appartiene al nucleo della matrice di osservabilità.

### Esercizio 3. Ricostruzione sensibile al passo

Due misure di posizione a distanza di 0,1 s riportano 4,00 m e 4,30 m. Ogni lettura ha errore in valore assoluto al più 0,02 m. Stima velocità iniziale e massimo errore per il modello con velocità costante nell’intervallo.

#### Suggerimento

Sottrai e dividi per il passo. Considera il caso in cui gli errori delle due letture hanno segni opposti.

#### Soluzione

La stima vale (4,30−4,00)/0,1 = 3 m/s. La differenza degli errori può arrivare a 0,04 m in valore assoluto. Dividendo per 0,1 s si ottiene un massimo errore di 0,4 m/s.

#### Verifica

I due estremi compatibili per la differenza di posizione sono 0,26 e 0,34 m. Corrispondono a 2,6 e 3,4 m/s, simmetrici rispetto alla stima.
