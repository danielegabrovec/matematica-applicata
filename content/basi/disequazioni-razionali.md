---
id: disequazioni-razionali
area: basi
title: "Disequazioni razionali, molteplicità e segni"
summary: "Ridurre un confronto a un rapporto, conservare i punti esclusi e tracciare una tabella di segno affidabile."
order: 3.5
prerequisites: ["equazioni-disequazioni","insiemi-intervalli","divisione-ruffini"]
aliases: ["disequazione razionale","tabella dei segni","molteplicità","buco","polo","fattore quadrato","intervalli"]
objectives: ["Distinguere zero ammesso e valore escluso prima di semplificare","Usare la parità della molteplicità per leggere un cambio di segno","Risolvere una disequazione tra due espressioni razionali"]
sources:
  - title: "Bigatti e Tamone, Matematica zero, capp. 9–10"
    url: "https://staticmy.zanichelli.it/catalogo/assets/a01.9788808620262.pdf"
  - title: "Bigatti e Robbiano, indice Zanichelli, §3.2"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
lab: graph
---

## Dal confronto agli intervalli

Porta tutti i termini a sinistra e cerca il segno di un unico rapporto $N(x)/D(x)$. Annota prima gli zeri dei denominatori originali. Nei passaggi puoi cancellare un fattore comune mantenendo quei punti fuori dal dominio. Moltiplicare direttamente per un denominatore variabile richiederebbe invece di dividere in casi positivi e negativi.

Sulla retta segna gli zeri ammessi del numeratore e tutti i punti vietati. Fra due punti consecutivi ciascun fattore ha segno costante. Una potenza dispari di $x-a$ cambia segno attraversando $a$; una potenza pari conserva il segno. I fattori pari del denominatore influenzano il luogo in cui la funzione è definita anche quando il loro segno resta positivo. I punti vietati sono sempre esclusi. Con $\le$ o $\ge$ si aggiungono solo gli zeri ammessi.

## Un esempio di semplificazione con foro

Considera $S(x)=(x-1)(x+2)/(x-1)$. Il dominio esclude $1$. Negli altri punti $S(x)=x+2$. Il segno diventa positivo dopo $-2$ e resta positivo attraversando il punto vietato, perché la forma ridotta è continua e positiva lì. Pertanto $S(x)>0$ per $x\in(-2,1)\cup(1,+\infty)$.

Un polo e un foro si possono distinguere guardando i fattori dopo la cancellazione. Se resta un fattore a denominatore, il valore può diventare illimitato. Se il denominatore ridotto è non nullo nel punto escluso, la quota limite è il valore della forma ridotta lì.

## Esercizi

### Esercizio 1. Il quadrato non cambia segno

Risolvi $(x-1)^2/(x+2)>0$.

#### Suggerimento

Separa il caso $x=1$ dai punti in cui il numeratore è strettamente positivo.

#### Soluzione

Il denominatore si annulla in $-2$. Per $x\ne1$ il numeratore è positivo. Il segno del rapporto coincide allora con $x+2$ e risulta positivo per $x>-2$. Eliminiamo $1$, dove il rapporto vale zero. La soluzione è $(-2,1)\cup(1,+\infty)$.

#### Verifica

In $x=0$ il rapporto vale $1/2$, e in $x=2$ vale $1/4$. Entrambi i lati di $1$ sono ammessi. A $x=-3$ il denominatore è negativo e il rapporto vale $-16$.

### Esercizio 2. Confrontare due frazioni

Risolvi $1/(x-1)\ge2/(x+1)$.

#### Suggerimento

Porta la seconda frazione a sinistra e riduci a denominatore comune senza moltiplicare entrambi i membri della disequazione.

#### Soluzione

Con $x\ne\pm1$, la differenza è $(3-x)/((x-1)(x+1))$. Gli intervalli separati da $-1,1,3$ hanno segni rispettivamente $+,-,+,-$. Il punto $3$ è uno zero ammesso. Il risultato è $(-\infty,-1)\cup(1,3]$.

#### Verifica

A $x=-2$, $-1/3\ge-2$. A $x=2$, $1\ge2/3$. A $x=3$ i valori sono entrambi $1/2$. Invece a $x=0$ otteniamo $-1<2$.

### Esercizio 3. Individuare zero, foro e polo

Risolvi $(x-2)^2(x+1)/((x-2)(x-3)^2)\le0$.

#### Suggerimento

Scrivi i due valori esclusi prima di cancellare. Il denominatore ridotto ha segno noto.

#### Soluzione

Il dominio esclude $2$ e $3$. Nei punti ammessi la forma ridotta è $(x-2)(x+1)/(x-3)^2$. Il denominatore è positivo e i due fattori al numeratore hanno segni opposti fra $-1$ e $2$. In $-1$ il rapporto vale zero. La soluzione è $[-1,2)$. Il punto $2$ è un foro con quota limite zero. In $3$ resta un denominatore nullo e il numeratore ridotto tende a $4$, quindi c'è un polo.

![Tabella grafica dei segni con zona negativa da meno uno a due, zero ammesso in meno uno e punti esclusi in due e tre.](/figures/rev-fond-disequazioni-razionali.svg)

#### Verifica

Il prodotto dei fattori numeratori a $x=0$ vale $-2$ e il denominatore ridotto vale $9$. A $x=4$ il rapporto è $10$. Il denominatore ridotto tende a zero avvicinandosi a $3$ e resta positivo su entrambi i lati. L'esclusione di $2$ segue direttamente dal denominatore originale.
