---
id: divisione-ruffini
area: basi
title: "Divisione di polinomi e regola di Ruffini"
summary: "Trovare quoziente e resto, trattare i gradi mancanti e verificare una fattorizzazione."
order: 2.5
prerequisites: ["potenze-polinomi"]
aliases: ["Ruffini","divisione polinomiale","quoziente","resto","teorema del resto","radici razionali","Horner"]
objectives: ["Applicare la divisione per un polinomio di qualunque grado positivo","Usare Ruffini con i coefficienti mancanti scritti a zero","Controllare quoziente e resto con l'identità della divisione"]
sources:
  - title: "Bigatti e Robbiano, indice Zanichelli, §3.2"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
  - title: "Bigatti e Tamone, Matematica zero, capp. 9–10"
    url: "https://staticmy.zanichelli.it/catalogo/assets/a01.9788808620262.pdf"
---

## Che cosa deve restituire una divisione

Dati il dividendo $P$ e il divisore non nullo $D$, cerchiamo $Q$ e $R$ tali che $P=DQ+R$ con $R=0$ oppure $\deg R<\deg D$. L'identità vale per tutti gli $x$, anche negli zeri del divisore. Scrivere invece $P/D=Q+R/D$ richiede $D(x)\ne0$.

Nel calcolo in colonna, dividi il termine di grado maggiore del resto corrente per il termine di grado maggiore di $D$. Aggiungi il monomio ottenuto al quoziente; moltiplicalo per $D$ e sottrai l'intero prodotto. Il termine guida si cancella e il grado scende. Fermati quando il resto è più corto del divisore. Per $(3x^3+2x^2-x+5)/(x^2+x-2)$ il primo termine del quoziente è $3x$. Dopo la prima sottrazione resta $-x^2+5x+5$. Il secondo termine è $-1$ e il resto finale è $6x+3$.

## Perché Ruffini funziona

Per $D=x-a$, il resto è una costante. Sostituendo $x=a$ nell'identità otteniamo $R=P(a)$. Sia $P=b_nx^n+\cdots+b_0$. Metti nella prima colonna $q_{n-1}=b_n$. Per ricavare il coefficiente seguente, moltiplica il precedente per $a$ e somma il coefficiente della colonna successiva. Infatti il coefficiente di $x^i$ in $(x-a)Q$ per $1\le i\le n-1$ è $q_{i-1}-a q_i$. L'ultima colonna dà $b_0+a q_0$, il resto.

Per un grado assente, scrivi zero nella sua colonna. La divisione tramite questa tabella usa la forma $x-a$. Se il divisore è $c(x-a)$ con $c\ne0$, dividi il quoziente della tabella per $c$ e conserva il resto.

## Esercizi

### Esercizio 1. Quoziente e resto separati

Dividi $x^3-2x+5$ per $x+1$.

#### Suggerimento

Il numero della tabella è $-1$. Scrivi anche il coefficiente di $x^2$.

#### Soluzione

Con i coefficienti $1,0,-2,5$ si abbassa $1$. Si aggiunge $-1$ a zero, ottenendo $-1$. Si aggiunge $1$ a $-2$, ottenendo ancora $-1$. Infine $5+1=6$. Quoziente $x^2-x-1$ e resto $6$.

#### Verifica

Il prodotto $(x+1)(x^2-x-1)=x^3-2x-1$. Aggiungere $6$ restituisce il dividendo. Inoltre $P(-1)=6$.

### Esercizio 2. Una cubica da fattorizzare

Verifica che $2$ è uno zero di $x^3-7x+6$ e trova tutti gli zeri reali.

#### Suggerimento

Usa lo zero noto per ridurre il grado. La riga finale contiene un trinomio fattorizzabile.

#### Soluzione

$P(2)=8-14+6=0$. La tabella con $2$ e coefficienti $1,0,-7,6$ dà $1,2,-3,0$. Quindi $P=(x-2)(x^2+2x-3)=(x-2)(x+3)(x-1)$. Gli zeri sono $-3,1,2$.

![Tabella di Ruffini con i coefficienti 1, 0, meno 7 e 6. Le somme 1, 2, meno 3 formano il quoziente e l'ultima somma è il resto zero.](/figures/rev-fond-divisione-ruffini.svg)

#### Verifica

La somma delle radici è zero e il loro prodotto è $-6$. Ciò concorda con il coefficiente nullo di $x^2$ e il termine costante $6$ nella cubica monica.

### Esercizio 3. Divisore con coefficiente guida diverso da uno

Dividi $2x^2+3x-1$ per $2x+1$.

#### Suggerimento

Scrivi il divisore come $2(x+1/2)$. Che cosa cambia nell'identità se il divisore raddoppia?

#### Soluzione

Con $a=-1/2$ e coefficienti $2,3,-1$, la tabella dà $2,2,-2$. Per $x+1/2$ il quoziente è $2x+2$. Per $2x+1$ dimezziamo il quoziente in $x+1$. Il resto è $-2$.

#### Verifica

$(2x+1)(x+1)-2=2x^2+3x-1$. Il resto ha grado zero, minore del grado uno del divisore.
