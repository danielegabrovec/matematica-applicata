---
id: modelli-progressioni
area: basi
title: "Progressioni, misure e modelli di crescita"
summary: "Distinguere incrementi additivi e moltiplicativi e scegliere unità e precisione del modello."
order: 8
prerequisites: ["numeri-proporzioni","trigonometria-esponenziali"]
aliases: ["progressione","ragione","capitalizzazione","successione geometrica","unità","stima","modello lineare"]
objectives: ["Ricavare il termine generale di una successione aritmetica o geometrica","Calcolare una somma geometrica finita con verifica","Tradurre un tasso percentuale in un fattore per periodo"]
sources:
  - title: "Apogeo Education, indice di Matematica di base di Tommei"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Zanichelli, indice Bigatti e Robbiano"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
  - title: "OpenStax, Precalculus 2e"
    url: "https://openstax.org/books/precalculus-2e/pages/preface"
lab: graph
---

## Stessa variazione o stesso fattore

Una progressione aritmetica aggiunge un incremento $d$ a ogni passo. Con indice iniziale zero, $a_n=a_0+nd$. Su un grafico a campioni regolari, i punti si allineano. Una progressione geometrica moltiplica per una ragione $q$, quindi $g_n=g_0q^n$. Un tasso periodico $r$ in forma decimale corrisponde a $q=1+r$. Con $r=-0{,}2$ il valore successivo è l'ottanta per cento del precedente.

Per riconoscere un modello dai dati, confronta differenze successive e rapporti fra valori consecutivi non nulli. La sequenza $12,18,27$ ha differenze $6$ e $9$, ma entrambi i rapporti valgono $1{,}5$. È compatibile con un modello geometrico di ragione $1{,}5$. Pochi dati stabiliscono una compatibilità, mentre verificare il modello richiede altri dati o un meccanismo che spieghi la legge.

## Sommare contributi e conservare le unità

La somma $S_m=1+q+\cdots+q^{m-1}$ soddisfa $(1-q)S_m=1-q^m$ perché tutti i termini da $q$ a $q^{m-1}$ si cancellano nel confronto con $qS_m$. Quindi $S_m=(1-q^m)/(1-q)$ se $q\ne1$. Per $q=1$ abbiamo $m$ addendi uguali a uno.

In un modello, le somme uniscono grandezze con la stessa unità. Il fattore $q$ è adimensionale, e l'esponente $n$ conta periodi. Se il tasso è mensile, convertiamo gli anni in mesi prima di calcolare. Tieni abbastanza cifre durante i passaggi per ridurre l'errore di arrotondamento e adegua la risposta alla precisione dei dati.

## Esercizi

### Esercizio 1. Una somma con cinque prelievi

Un contatore registra $10$ unità il primo giorno e poi ogni giorno il doppio del precedente. Trova il totale sui primi cinque giorni.

#### Soluzione

Dall'indice zero al quattro i termini valgono $10\cdot2^n$. La somma vale $10(1-2^5)/(1-2)=310$ unità. Il controllo esplicito è $10+20+40+80+160=310$. L'esponente cinque nella formula compare perché la somma contiene cinque termini.

### Esercizio 2. Due promesse di crescita

Il valore iniziale di entrambi i modelli è $80$ euro. Il primo aggiunge $10$ euro ogni anno, il secondo cresce del $10\%$ annuo. Confrontali dopo due e dopo otto anni.

#### Soluzione

Dopo due anni il modello additivo dà $80+20=100$ euro e quello moltiplicativo $80(1{,}1)^2=96{,}80$ euro. Dopo otto anni otteniamo $160$ euro e $80(1{,}1)^8\approx171{,}49$ euro. L'incremento annuo del modello geometrico cresce con il capitale e per questo l'ordine cambia.

![Il grafico sovrappone una progressione lineare e una geometrica con uguale valore iniziale. La linea additiva è più alta dopo due anni, quella geometrica dopo otto.](/figures/fond-modelli-progressioni.svg)

### Esercizio 3. Superare una soglia discreta

Una quantità iniziale di $30$ unità cresce del $15\%$ a ogni periodo. Trova il primo intero $n$ per cui supera $50$ unità.

#### Soluzione

Occorre $30(1{,}15)^n>50$. Poiché il logaritmo è crescente, $n>\ln(5/3)/\ln(1{,}15)\approx3{,}65$. Il primo intero valido è $4$. Controllando direttamente, al terzo periodo abbiamo circa $45{,}63$ unità e al quarto circa $52{,}47$.
