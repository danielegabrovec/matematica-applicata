---
id: riferimenti-rigidi
area: robotica
title: "Riferimenti e trasformazioni rigide"
summary: "Coordinate locali e globali. Comporre e invertire rotazioni e pose nello spazio."
order: 1
prerequisites: ["vettori-rette-piani","spazi-map-proiezioni","trigonometria-esponenziali"]
aliases: ["SO(3)","SE(3)","orientamento","posa","trasformazione omogenea","quaternione","frame","rotazione","traslazione"]
objectives: ["Dichiarare da quale riferimento a quale riferimento opera una posa","Comporre e invertire trasformazioni rigide","Riconoscere una matrice di rotazione tridimensionale"]
sources:
  - title: "Lynch e Park, Modern Robotics"
    url: "https://modernrobotics.northwestern.edu/nu-gm-book-resource/"
lab: robot
preset: spaziale
---

## Coordinate e posa

Uno stesso punto ha coordinate diverse quando cambia l'origine o l'orientamento del riferimento. Indichiamo con $T_{A\gets B}$ la trasformazione da coordinate in $B$ a coordinate in $A$. Nel caso rigido $p_A=Rp_B+t$: le colonne di $R$ sono i versori di $B$ espressi in $A$, mentre $t$ è l'origine di $B$ espressa in $A$.

In tre dimensioni $R$ appartiene a $SO(3)$ quando $R^\top R=I$ e $\det R=1$. Le due proprietà conservano rispettivamente prodotto scalare e orientazione. Un quaternione unitario è un'altra rappresentazione: $q$ e $-q$ descrivono la stessa rotazione. La trasformazione omogenea in $SE(3)$ incorpora $R,t$ in una matrice con ultima riga $(0,0,0,1)$. Le coordinate omogenee di un punto aggiungono una componente $1$, così la moltiplicazione applica anche la traslazione.

## Composizione e inversa

La trasformazione da $C$ ad $A$ passando per $B$ è $T_{A\gets B}T_{B\gets C}$. Si applica da destra verso sinistra. Per invertire $p\mapsto Rp+t$, prima si sottrae $t$, poi si applica $R^\top$. La traslazione dell'inversa è dunque $-R^\top t$.

Ruota un riferimento planare di $90^\circ$ e traslalo di $(2,1)$. Il primo asse locale punta nel verso del secondo asse globale. Il punto locale $(1,0)$ finisce in $(2,2)$. Se scambi l'ordine in cui applichi rotazione e traslazione al punto, in generale il risultato cambia.

## Esercizi

### Esercizio 1. Dal sensore al mondo

Un sensore è ruotato di $90^\circ$ in senso antiorario e ha origine $(3,-1)$ nel mondo. Trasforma il punto locale $(2,1)$.

#### Soluzione

La rotazione antioraria manda $(x,y)$ in $(-y,x)$. Otteniamo $(-1,2)$, poi aggiungiamo $(3,-1)$ e arriviamo a $(2,1)$ nel mondo. Invertendo il procedimento si sottrae $(3,-1)$ e si ruota di $-90^\circ$, così si ritrova il punto locale.

### Esercizio 2. Controllo del determinante

La matrice $\operatorname{diag}(1,1,-1)$ è in $SO(3)$?

#### Soluzione

Le colonne sono ortonormali, ma il determinante è $-1$ perché è il prodotto delle voci diagonali. La trasformazione riflette $z$ e inverte l'orientazione. Quindi non soddisfa entrambe le condizioni di $SO(3)$.
