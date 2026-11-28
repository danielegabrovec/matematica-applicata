---
id: figure-costruzioni
area: geometria
title: "Figure, misure e costruzioni"
summary: "Triangoli, similitudine, circonferenza e solidi con una costruzione che si può mettere alla prova."
order: 1
prerequisites: ["numeri-proporzioni","trigonometria-esponenziali"]
aliases: ["Pitagora","similitudine","area","volume","compasso","circonferenza","teorema del coseno"]
objectives: ["Dimostrare relazioni di misura con la similitudine","Costruire un triangolo con intersezioni di circonferenze","Calcolare aree e volumi e verificarne la scala"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: geometry
preset: triangolo
---

## Triangoli e misure

Nel piano euclideo gli angoli interni di un triangolo sommano $180^\circ$. Triangoli con gli angoli corrispondenti uguali sono simili: i lati corrispondenti hanno un rapporto comune $k$, le aree un rapporto $k^2$. Il teorema di Pitagora afferma che in un triangolo rettangolo l'ipotenusa $c$ soddisfa $c^2=a^2+b^2$. Il teorema del coseno estende questa relazione al caso in cui l'angolo compreso fra $a,b$ sia diverso da $90^\circ$.

L'area di un triangolo è $bh/2$, ottenuta dimezzando il parallelogramma di base $b$ e altezza $h$. L'area di un disco è $\pi r^2$ e quella di un settore di angolo $\theta$ in radianti è $\theta r^2/2$: la frazione di giro occupata è $\theta/(2\pi)$.

## Dalle figure ai solidi

Un prisma con area di base $B$ e altezza $h$ occupa volume $Bh$. Vale lo stesso per un cilindro con $B=\pi r^2$. Una piramide e un cono di stessa base e altezza occupano $Bh/3$. Una sfera ha area superficiale $4\pi r^2$ e volume $4\pi r^3/3$. Raddoppiando ogni lunghezza, le aree quadruplicano e i volumi diventano otto volte più grandi.

## Laboratorio di costruzione

Colloca $A=(0,0)$ e $B=(5,0)$. Per costruire un triangolo con $AC=4$ e $BC=3$, aggiungi $D=(4,0)$ ed $E=(2,0)$. Nel laboratorio crea la circonferenza di centro $A$ passante per $D$ e quella di centro $B$ passante per $E$. Aggiungi un punto di intersezione scegliendo entrambe le circonferenze. Ogni loro intersezione è un vertice ammissibile. Le due posizioni sono speculari rispetto ad $AB$. Misura l'angolo in $C$: poiché $3^2+4^2=5^2$, il reciproco di Pitagora dà un angolo retto.

## Esercizi

### Esercizio 1. Una costruzione impossibile

Fissa $AB=5$. Esiste un triangolo di lati $AC=2$, $BC=2$ e $AB$?

#### Suggerimento

Confronta la distanza fra i due centri con la somma dei raggi. Immagina di spostarti da $A$ a $B$ passando per un possibile $C$.

#### Soluzione

Se un punto $C$ soddisfacesse le due condizioni, la disuguaglianza triangolare imporrebbe $AB\le AC+CB=4$. Poiché $5>4$, tale punto non esiste. Le due circonferenze di raggio $2$ con centri a distanza $5$ sono disgiunte.

#### Verifica

Un punto equidistante da $A$ e $B$ starebbe sull'asse del segmento. Anche il punto più vicino ai centri su quell'asse, il punto medio, dista $5/2$ da entrambi. È già oltre il raggio due.

![Due circonferenze di raggio due hanno centri a distanza cinque. Fra i due punti più vicini resta una distanza uno.](/figures/rev-fond-circonferenze-disgiunte.svg)

### Esercizio 2. Ingrandire un cilindro

Un cilindro ha raggio $2$ cm e altezza $5$ cm. Trova il volume e quello di una copia in scala $3:1$.

#### Suggerimento

Se il raggio triplica, di quale fattore cambia l'area della base? Scala anche la distanza fra le basi.

#### Soluzione

L'area di base è $4\pi$ cm², quindi il volume è $20\pi$ cm³. Nella copia le misure diventano $6$ e $15$ cm, così il volume vale $\pi\cdot36\cdot15=540\pi$ cm³. Il rapporto $540/20=27=3^3$ verifica la legge di scala.

#### Verifica

Una fetta della copia, alla quota corrispondente, ha area nove volte maggiore. Le quote percorrono un'altezza tre volte maggiore, quindi il volume si moltiplica per $9\cdot3=27$.
