---
id: successioni-limiti
area: analisi-1
title: "Successioni, limiti e continuità"
summary: "Definizioni di limite, limiti laterali, continuità e asintoti con esempi di dominio."
order: 1
prerequisites: ["trigonometria-esponenziali","equazioni-disequazioni"]
aliases: ["lim","ε","δ","epsilon delta","successione","continuità","asintoto","Bolzano","Weierstrass"]
objectives: ["Verificare limiti semplici con le definizioni","Distinguere limite, valore e continuità","Riconoscere buchi e asintoti dai limiti"]
sources:
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: graph
preset: asintoto
---

## Soglie e limiti

Una successione $(a_n)$ converge ad $L$ se per ogni $\varepsilon>0$ esiste un intero $N$ tale che $|a_n-L|<\varepsilon$ per ogni $n\ge N$. Per $a_n=3+2/n$ basta scegliere $N>2/\varepsilon$. Un limite afferma qualcosa su tutti i termini oltre la soglia.

Per una funzione, $\lim_{x\to a}f(x)=L$ dice che per ogni $\varepsilon>0$ esiste $\delta>0$ tale che $|f(x)-L|<\varepsilon$ quando $0<|x-a|<\delta$ e $x$ appartiene al dominio. Il limite bilaterale, quando entrambi i lati sono accessibili, esiste se i due limiti unilaterali esistono e coincidono.

## Continuità e asintoti

Se $a$ è nel dominio, la continuità in $a$ richiede che il limite esista e valga $f(a)$. Su $[a,b]$, una funzione continua assume ogni valore fra $f(a)$ e $f(b)$ e raggiunge minimo e massimo. Così valori agli estremi di segno opposto garantiscono almeno uno zero. L'unicità richiede un'altra proprietà, come la monotonia stretta.

Un asintoto verticale in $x=a$ richiede un limite laterale infinito. Un asintoto orizzontale di quota $L$ richiede $\lim_{x\to+\infty}f(x)=L$ oppure la condizione analoga a sinistra. Più in generale $y=mx+q$ è asintoto obliquo quando $f(x)-(mx+q)\to0$ per $x$ diretto a una delle due infinità.

## Esempio da esplorare

La funzione $f(x)=2+1/(x-1)$ ha dominio $x\ne1$. A sinistra di $1$ tende a $-\infty$, a destra tende a $+\infty$. In entrambe le direzioni all'infinito tende a $2$. L'esempio del laboratorio parte da `1/x`. Sostituisci l'espressione con `2+1/(x-1)` e osserva la separazione tra i rami e confronta la distanza verticale dal livello $2$ in $x=2$ e $x=11$.

## Esercizi

### Esercizio 1. Ricucire un punto

Quanto vale il limite di $(x^2-4)/(x-2)$ in $2$? Come prolunghi la funzione con continuità?

#### Suggerimento

Evidenzia $x-2$ nel numeratore. Tieni distinto il valore mancante dalla quota che il grafico avvicina.

#### Soluzione

Sul dominio $x\ne2$ possiamo cancellare $x-2$ e ottenere $x+2$. Il limite è $4$. Assegnare il valore $4$ in $x=2$ rende la funzione continua perché il nuovo valore coincide con il limite.

#### Verifica

Per $x\ne2$ lo scarto da quattro dopo la semplificazione è esattamente $|x-2|$. Dato $\varepsilon>0$ basta porre $\delta=\varepsilon$. Rimpiazzare il valore mancante con quattro dà la continuità proprio in quel punto.

### Esercizio 2. Una soglia esplicita

Trova un $\delta$ adatto per mostrare $\lim_{x\to3}(2x-1)=5$.

#### Suggerimento

Scrivi l'errore in uscita come funzione dell'errore in ingresso. Quanto puoi permettere all'ingresso di allontanarsi?

#### Soluzione

La distanza dall'uscita desiderata è $|(2x-1)-5|=2|x-3|$. Dato $\varepsilon>0$, scegliamo $\delta=\varepsilon/2$. Quando $0<|x-3|<\delta$, la distanza è minore di $2\delta=\varepsilon$.

#### Verifica

Per $\varepsilon=0{,}1$, la scelta $\delta=0{,}05$ manda $(2{,}95,3{,}05)$ dentro $(4{,}9,5{,}1)$. Qualsiasi $\delta$ più grande ammetterebbe un punto a distanza $\varepsilon/2$ da tre, per cui l'errore sarebbe esattamente $\varepsilon$.
