---
id: equazioni-parametriche
area: basi
title: "Equazioni con parametri, moduli e modelli"
summary: "Dividere un problema in casi, costruire condizioni equivalenti e verificare il risultato sui dati iniziali."
order: 6
prerequisites: ["equazioni-disequazioni","funzioni-parabola","insiemi-intervalli"]
aliases: ["parametro","valore assoluto","intersezione","disequazione razionale","sistema misto","condizioni di esistenza"]
objectives: ["Risolvere un'equazione con parametro senza perdere casi","Tradurre un modulo in una condizione di distanza","Costruire e verificare un modello a partire da un testo"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Apogeo Education, indice di Matematica di base di Tommei"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Zanichelli, anteprima Matematica Zero"
    url: "https://staticmy.zanichelli.it/catalogo/assets/a01.9788808620262.pdf"
lab: graph
---

## Un parametro descrive più problemi

In $ax=b$, $a$ e $b$ sono dati e $x$ è l'incognita. Se $a\ne0$, possiamo dividere e troviamo $x=b/a$. Se $a=0$, l'equazione diventa $0=b$. Con $b\ne0$ è impossibile e con $b=0$ tutti i reali soddisfano l'identità. Separare il caso in cui un divisore si annulla evita di perdere una famiglia di soluzioni.

Per un'equazione quadratica con coefficienti parametrici si controlla per prima cosa il coefficiente di $x^2$. Il discriminante decide il numero di radici reali solo nei casi in cui il coefficiente quadratico è diverso da zero. Successivamente si scartano eventuali candidati che violano il dominio originario.

## Moduli e condizioni geometriche

Il modulo $|x-a|$ è la distanza di $x$ da $a$. Per $r>0$, $|x-a|<r$ equivale a $a-r<x<a+r$, mentre $|x-a|>r$ richiede $x<a-r$ oppure $x>a+r$. Quando $r=0$, l'equazione $|x-a|=r$ ha la soluzione $a$. Per $r<0$ l'equazione è impossibile.

Quando ci sono due moduli, individua i punti in cui cambia il segno degli argomenti. Ad esempio in $|x|+|x-2|$ i cambi sono in zero e in due. Fra zero e due i due contributi valgono $x$ e $2-x$. La somma è costante e vale $2$, come la distanza totale percorsa passando da zero a due senza tornare indietro.

## Dal testo all'equazione

Nel confronto fra due preventivi considera un costo fisso e un costo per unità consumata. Con $A(n)=18+0{,}3n$ e $B(n)=6+0{,}5n$, eguagliare le due formule dà $12=0{,}2n$ e $n=60$. Il dominio $n\ge0$ dipende dal contesto. Se $n$ conta pezzi, si includono solo gli interi. Prima della soglia conviene $B$ perché $A(0)>B(0)$, dopo conviene $A$ perché il costo aggiuntivo di ciascuna unità è minore.

## Esercizi

### Esercizio 1. Una famiglia di equazioni

Risolvi $(k-1)x=k^2-1$ per ogni $k$ reale.

#### Suggerimento

Prima di dividere, controlla quando $k-1$ può essere zero. Puoi raccogliere lo stesso fattore anche dal membro destro.

#### Soluzione

Per $k\ne1$ possiamo dividere per $k-1$. Il lato destro si fattorizza in $(k-1)(k+1)$ e l'unica soluzione è $x=k+1$. Per $k=1$ entrambi i membri sono zero qualunque sia $x$. Il sistema ammette allora tutti i reali.

#### Verifica

La differenza fra i due membri si riscrive $(k-1)(x-k-1)$. Il prodotto si annulla per ogni $x$ quando il primo fattore è zero. Altrimenti deve annullarsi il secondo.

### Esercizio 2. Due punti alla stessa distanza

Risolvi $|x-2|=3$ e poi $|x-2|\le3$.

#### Suggerimento

Pensa alla distanza dal punto $2$. L'equazione chiede i due punti di confine e la disequazione chiede anche quelli fra loro.

#### Soluzione

L'equazione richiede $x-2=3$ oppure $x-2=-3$, quindi $x=5$ oppure $x=-1$. Nella disequazione sono ammessi tutti i punti a distanza non superiore a $3$ da $2$, cioè $-3\le x-2\le3$. Sommando due ai tre membri troviamo $[-1,5]$. Sul grafico le due soluzioni di uguaglianza delimitano la parte della V sotto la quota tre.

![La V di y uguale valore assoluto di x meno due incontra la retta orizzontale y uguale tre in x uguale meno uno e cinque.](/figures/fond-equazioni-parametriche.svg)

#### Verifica

Elevando al quadrato la disequazione, con entrambi i membri non negativi, troviamo $(x-2)^2\le9$ e quindi $(x+1)(x-5)\le0$. Il prodotto è non positivo proprio in $[-1,5]$.

### Esercizio 3. Dipendenza quadratica con un caso lineare

Quante radici reali ha $kx^2-2x+1=0$ al variare di $k$?

#### Suggerimento

Separa il parametro che elimina il termine quadratico. Nei casi restanti usa il discriminante oppure completa il quadrato.

#### Soluzione

Per $k=0$ resta $-2x+1=0$, con unica soluzione $1/2$. Per $k\ne0$, $\Delta=4-4k$. Per $k<1$ con $k\ne0$ è positivo e si ottengono due radici distinte. Per $k=1$ è zero e l'equazione è $(x-1)^2=0$, quindi c'è una radice doppia. Per $k>1$ il discriminante è negativo e non ci sono radici reali.

#### Verifica

Per $k\ne0$, moltiplicando per $k$ l'equazione diventa $(kx-1)^2=1-k$. Il lato destro è positivo, nullo o negativo negli stessi tre casi indicati. A $k=0$ si torna all'equazione lineare originaria.
