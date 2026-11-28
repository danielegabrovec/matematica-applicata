---
id: derivate-taylor
area: analisi-1
title: "Derivate, studio di funzione e Taylor"
summary: "Dalla velocità istantanea alla retta tangente, alla monotonia e all'approssimazione locale."
order: 2
prerequisites: ["successioni-limiti"]
aliases: ["derivata","secante","tangente","Rolle","Lagrange","de l'Hôpital","Taylor","massimo","minimo","flesso"]
objectives: ["Calcolare derivate e scrivere rette tangenti","Studiare monotonia ed estremi con il segno della derivata","Usare un polinomio di Taylor e interpretarne l'errore"]
sources:
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: graph
---

## Dalla secante alla tangente

La derivata $f'(a)$ è il limite, se finito, del rapporto $(f(a+h)-f(a))/h$ per $h\to0$. La tangente ha equazione $y=f(a)+f'(a)(x-a)$. Per $f(x)=x^2$, il rapporto incrementale è $2a+h$, così la derivata è $2a$. Differenziare un prodotto dà $(fg)'=f'g+fg'$. Per una composizione, la regola della catena dà $(g\circ f)'(x)=g'(f(x))f'(x)$.

La derivabilità implica la continuità. La funzione $|x|$ è continua in zero e ha pendenza destra $1$ e sinistra $-1$. Questo punto angoloso illustra il ruolo dell'accordo fra limiti laterali.

## Dalla derivata al grafico

Il teorema del valor medio afferma che, se $f$ è continua su $[a,b]$ e derivabile su $(a,b)$, qualche $c$ interno soddisfa $f'(c)=(f(b)-f(a))/(b-a)$. Segue che una derivata positiva in un intervallo implica crescita stretta. Un massimo o minimo interno derivabile ha derivata nulla. Un punto stazionario diventa un massimo o minimo locale se il segno della derivata cambia nel verso corrispondente. Per problemi su intervalli chiusi controlla anche gli estremi e i punti di non derivabilità.

La derivata seconda misura la variazione della pendenza. Se è positiva su un intervallo, la funzione è convessa lì. Un flesso richiede un cambio di concavità. Per forme $0/0$ e $\infty/\infty$, la regola di de l'Hôpital può trasferire lo studio al rapporto delle derivate sotto le sue ipotesi di derivabilità e di limite del rapporto.

## Approssimazione locale

Quando $f$ ha derivate sufficienti vicino ad $a$, il polinomio di Taylor di ordine $n$ usa i coefficienti $f^{(k)}(a)/k!$. Per $e^x$ vicino a zero quello di ordine due è $1+x+x^2/2$. Il resto di Lagrange è $e^\xi x^3/6$ per qualche $\xi$ fra zero e $x$. Con $x=0{,}1$ l'errore assoluto è al più $e^{0{,}1}/6000$.

## Esercizi

### Esercizio 1. Tangente a una composizione

Trova la tangente a $f(x)=\sqrt{1+x^2}$ in $x=1$.

#### Soluzione

Il radicando è strettamente positivo. La regola della catena dà $f'(x)=x/\sqrt{1+x^2}$. Poiché $f(1)=\sqrt2$ e $f'(1)=1/\sqrt2$, la tangente è $y=\sqrt2+(x-1)/\sqrt2$.

### Esercizio 2. Classificare i punti stazionari

Studia la monotonia di $g(x)=x^3-3x$ e trova gli estremi locali.

#### Soluzione

Si ha $g'(x)=3(x-1)(x+1)$. La derivata è positiva fuori da $[-1,1]$ e negativa in $(-1,1)$. Il grafico cresce fino a $-1$, decresce fino a $1$ e poi cresce. Il massimo locale è $g(-1)=2$, il minimo locale è $g(1)=-2$.

![Il cambio di segno della derivata distingue il massimo locale dal minimo locale.](/figures/lettura-estremi.svg)
