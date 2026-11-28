---
id: prove-triangoli-simili
area: geometria
title: "Similitudine e dimostrazioni nei triangoli"
summary: "Dimostrare le relazioni metriche di Euclide e Pitagora costruendo corrispondenze fra triangoli."
order: 1.5
prerequisites: ["figure-costruzioni","numeri-proporzioni"]
aliases: ["similitudine","Euclide","dimostrazione Pitagora","altezza","angolo angolo","proiezione del cateto","triangolo rettangolo"]
objectives: ["Ordinare i vertici dei triangoli simili confrontando gli angoli","Ricavare i teoremi di Euclide e Pitagora dalle proporzioni","Verificare una costruzione con un calcolo di area indipendente"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Apogeo Education, indice di Matematica di base"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
lab: geometry
preset: triangolo
---

## Trovare i lati corrispondenti

Due triangoli con due coppie di angoli uguali sono simili, perché anche la terza coppia coincide. Scrivere i loro nomi nello stesso ordine aiuta a leggere la proporzione corretta. Se $\triangle ABC\sim\triangle DEF$, il lato $AB$ corrisponde a $DE$, mentre $BC$ corrisponde a $EF$. Ogni lunghezza si scala per uno stesso fattore $k>0$; per le aree il fattore è $k^2$ perché base e altezza si scalano entrambe per $k$.

## Dal triangolo grande ai due triangoli piccoli

In un triangolo rettangolo $ABC$ con angolo retto in $A$, chiama $H$ il piede dell'altezza su $BC$. I triangoli $ABC$ e $HBA$ sono simili. Hanno angolo retto in $A$ e $H$ e condividono l'angolo in $B$. Quindi $AB/HB=BC/BA$, da cui $AB^2=BH\cdot BC$. Per simmetria $AC^2=HC\cdot BC$. Sommando queste relazioni si ottiene $AB^2+AC^2=(BH+HC)BC=BC^2$, il teorema di Pitagora.

I due triangoli piccoli sono simili fra loro. In $BHA$ e $AHC$ gli angoli in $H$ sono retti e l'angolo in $B$ del primo è uguale all'angolo in $A$ del secondo. La corrispondenza dà $BH/AH=AH/HC$, quindi $AH^2=BH\cdot HC$.

## Esercizi

### Esercizio 1. Ricostruire i lati dalle proiezioni

L'altezza divide l'ipotenusa in $BH=4$ e $HC=5$. Trova $AB,AC,AH$.

#### Suggerimento

Calcola prima $BC$. Per l'altezza usa i due tratti in cui è divisa l'ipotenusa.

#### Soluzione

$BC=9$. Dalle proporzioni otteniamo $AB^2=4\cdot9=36$ e $AC^2=5\cdot9=45$. Le lunghezze sono $6$ e $3\sqrt5$. L'altezza soddisfa $AH^2=4\cdot5=20$, dunque misura $2\sqrt5$.

![Il triangolo rettangolo ha altezza AH sulla sua ipotenusa, divisa nella proiezione BH uguale quattro e HC uguale cinque.](/figures/rev-fond-prove-triangoli-simili.svg)

#### Verifica

L'area calcolata con i cateti è $6\cdot3\sqrt5/2=9\sqrt5$. Calcolata con ipotenusa e altezza è $9\cdot2\sqrt5/2=9\sqrt5$. Inoltre $36+45=81=BC^2$.

### Esercizio 2. Una parallela riduce l'area

Nel triangolo $ABC$, un punto $P$ è su $AB$ con $AP/AB=3/5$. La parallela per $P$ a $BC$ incontra $AC$ in $Q$. Quale frazione dell'area di $ABC$ occupa $APQ$?

#### Suggerimento

Riconosci gli angoli corrispondenti usando la parallela, poi considera sia base sia altezza.

#### Soluzione

Gli angoli in $A$ coincidono. Il parallelismo dà $\angle APQ=\angle ABC$. Quindi $APQ$ e $ABC$ sono simili con rapporto lineare $3/5$. Il rapporto delle aree è $(3/5)^2=9/25$.

#### Verifica

Se $BC=10$ e la sua altezza è $5$, allora $PQ=6$ e l'altezza corrispondente è $3$. Le aree sono $25$ e $9$, nel rapporto richiesto.

### Esercizio 3. Usare il teorema al contrario

Dimostra che un triangolo di lati $8,15,17$ è rettangolo usando il teorema del coseno.

#### Suggerimento

L'angolo da controllare è quello fra i lati più corti.

#### Soluzione

Sia $\alpha$ l'angolo fra i lati $8$ e $15$. La legge del coseno dà $17^2=8^2+15^2-2\cdot8\cdot15\cos\alpha$. I primi tre quadrati soddisfano $289=64+225$, dunque $\cos\alpha=0$. Per un angolo interno questo significa $\alpha=90^\circ$.

#### Verifica

Il punto $(8,0)$ dista $17$ da $(0,15)$ per la formula cartesiana. In tal modo si costruisce un triangolo con gli stessi tre lati e con angolo retto nell'origine. La congruenza lato-lato-lato conferma il risultato.
