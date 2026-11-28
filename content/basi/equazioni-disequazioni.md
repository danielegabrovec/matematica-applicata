---
id: equazioni-disequazioni
area: basi
title: "Equazioni, disequazioni e sistemi"
summary: "Trasformazioni equivalenti, segno di un prodotto e controllo delle soluzioni candidate."
order: 3
prerequisites: ["potenze-polinomi"]
aliases: ["equazione","disequazione","segno","sistema","delta","Δ","discriminante","Ruffini"]
objectives: ["Risolvere equazioni e disequazioni elementari","Costruire una tabella dei segni per un rapporto","Riconoscere trasformazioni che introducono soluzioni spurie"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Tommei, Matematica di base, indice Apogeo"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Università di Pisa, materiali per i precorsi"
    url: "https://pagine.dm.unipi.it/gobbino/Home_Page/AD_Precorsi.html"
lab: calculator
preset: reale
---

## Equazioni e insieme delle soluzioni

Risolvere un'equazione significa trovare tutti i valori ammessi che rendono uguali i due membri. Sommare la stessa espressione definita, o moltiplicare entrambi i membri per uno stesso numero non nullo, conserva l'equivalenza. Elevare al quadrato conserva l'uguaglianza in avanti e può aggiungere candidati. Per esempio, $u=v$ implica $u^2=v^2$, ma da quest'ultima uguaglianza segue $u=v$ oppure $u=-v$.

Una quadratica $ax^2+bx+c=0$ con $a\ne0$ si riduce completando il quadrato. Moltiplicando per $4a$ e sommandovi $b^2$ si ottiene $(2ax+b)^2=b^2-4ac$. Il secondo membro è il discriminante $\Delta$. Se $\Delta>0$ ci sono due radici reali, se $\Delta=0$ c'è una radice doppia, se $\Delta<0$ nessuna radice reale.

## Disequazioni e sistemi

Per una disequazione, moltiplicare per un numero negativo inverte il verso. Con un'espressione di segno variabile conviene lavorare per intervalli. In un rapporto fattorizzato individua zeri del numeratore e zeri del denominatore, ordina questi punti, poi determina il segno di ogni fattore nei sottointervalli. I poli restano esclusi anche con una disuguaglianza larga.

Un sistema richiede che tutte le condizioni valgano insieme. In un sistema lineare di due equazioni puoi sostituire l'espressione di una variabile, oppure eliminare una variabile sottraendo multipli di un'equazione. Se ottieni una contraddizione le rette corrispondenti sono parallele distinte. Se le due equazioni diventano la stessa condizione, il sistema lascia una variabile libera.

## Esempio guidato

Nel sistema $2x+y=7$ e $x-y=2$, sommando membro a membro eliminiamo $y$ e otteniamo $3x=9$. Quindi $x=3$ e $y=x-2=1$. La coppia soddisfa entrambe le equazioni. Il passaggio è reversibile conservando, insieme all'equazione somma, una delle due equazioni originali.

## Tenere il dominio durante i passaggi

Parti dalle condizioni di esistenza, poi risolvi e infine controlla ogni candidato nell'equazione iniziale. Per $\sqrt{x+2}=x$, il membro destro deve essere non negativo. Sul dominio ristretto $x\ge0$, entrambi i membri sono non negativi e il quadrato conserva l'equivalenza. Si ottiene $x^2=x+2$, da cui $(x-2)(x+1)=0$. Rimane $x=2$ e la sostituzione dà $\sqrt4=2$. Il candidato $-1$ uguagliava i quadrati perché $1^2=(-1)^2$.

Anche la cancellazione può far sparire una condizione. Nel rapporto $(x^2-1)/(x-1)$ occorre $x\ne1$. La divisione esatta restituisce $x+1$ sul dominio. Se chiediamo che il rapporto valga $2$, l'equazione ridotta dà proprio il valore escluso $x=1$, così l'insieme delle soluzioni è vuoto.

Nelle disequazioni il verso tiene traccia dell'ordine. Da $-3x+1>7$ segue $-3x>6$, che dopo la divisione per $-3$ diventa $x<-2$. Come controllo, $x=-3$ dà $10>7$, mentre $x=0$ dà $1<7$.

## Esercizi

### Esercizio 1. Disequazione fratta

Risolvi $(x-1)/(x+2)\le0$ nei reali.

#### Suggerimento

Trova separatamente dove il numeratore si annulla e dove il denominatore impedisce il calcolo. Prova un valore per ogni intervallo.

#### Soluzione

I punti da esaminare sono $-2$ e $1$. Per $x<-2$ entrambi i fattori sono negativi e il rapporto è positivo. Tra $-2$ e $1$ il numeratore è negativo e il denominatore positivo, così il rapporto è negativo. Per $x>1$ è positivo. Si include $1$ perché rende nullo il numeratore e si esclude $-2$ perché annulla il denominatore. L'insieme soluzione è $(-2,1]$.

#### Verifica

A $x=0$ il rapporto è $-1/2$ e a $x=1$ è zero. A $x=-3$ è $4$ e a $x=2$ è $1/4$. In $-2$ la divisione manca.

### Esercizio 2. Equazione con radicale

Risolvi $\sqrt{x+5}=x-1$.

#### Suggerimento

Prima di elevare al quadrato, considera il segno del membro a destra.

#### Soluzione

La radice esiste per $x\ge-5$ e il membro destro deve essere non negativo, quindi $x\ge1$. Quadrando otteniamo $x+5=(x-1)^2=x^2-2x+1$. Da $x^2-3x-4=(x-4)(x+1)=0$ ricaviamo $4$ e $-1$. L'unico candidato che soddisfa $x\ge1$ è $4$ e verifica $\sqrt9=3$.

#### Verifica

Sostituendo $-1$ nell'equazione originale otteniamo $2=-2$, falso. Il quadrato aveva reso uguali i moduli. Per $4$ entrambi i membri valgono tre.

### Esercizio 3. Parametro e sistemi impossibili

Per quale $k$ il sistema $x+2y=4$, $2x+4y=k$ ha soluzioni? Scrivile tutte.

#### Suggerimento

Raddoppia tutta la prima equazione, compreso il suo lato destro. Confronta il risultato con la seconda.

#### Soluzione

Il lato sinistro della seconda equazione è il doppio del primo, così una soluzione richiede $k=8$. Con quel parametro le due equazioni impongono la stessa condizione e le soluzioni sono $(4-2t,t)$ con $t\in\mathbb R$.

#### Verifica

La coppia $(4-2t,t)$ dà $4$ nel primo membro e $8$ nel secondo per ogni $t$. Sottraendo il doppio della prima equazione dalla seconda resta $0=k-8$, impossibile se $k\ne8$.

### Esercizio 4. Dividere per una radice

Risolvi $x/\sqrt{x+2}=1$ nei reali.

#### Suggerimento

La radice è al denominatore. Deve esistere ed essere strettamente positiva. Dopo la moltiplicazione, controlla il segno di $x$.

#### Soluzione

La radice è al denominatore, quindi $x+2>0$. Moltiplicando per la radice positiva otteniamo $x=\sqrt{x+2}$, che impone $x\ge0$. Quadrando ricaviamo $(x-2)(x+1)=0$. Il candidato $-1$ viola il vincolo di segno, mentre $x=2$ dà $2/\sqrt4=1$. L'unica soluzione è $2$.

#### Verifica

A $x=-1$ il rapporto originale vale $-1$, non uno. A $x=2$ vale $2/2=1$, mentre in $-2$ il denominatore è zero.
