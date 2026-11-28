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

## Vettori, punti e controllo delle unità

Un punto rappresenta una posizione: la sua coordinata omogenea finale vale $1$. Un vettore di spostamento rappresenta la differenza fra due punti: la sua coordinata omogenea finale vale $0$. Infatti $(Rp+t)-(Rq+t)=R(p-q)$. Lo spostamento ruota con il riferimento, mentre cambiare origine influenza entrambi i punti in modo uguale.

Per leggere correttamente $T_{A\gets B}$ scritto da qualcun altro, controlla per prima cosa il risultato sull’origine di $B$: deve produrre $t$ nel riferimento $A$. Poi trasforma i versori con ultima componente zero: devono restituire le colonne di $R$. Questi quattro casi di prova controllano anche il verso della rotazione. Dichiara le unità della traslazione e se i valori angolari di ingresso sono in radianti o gradi.

## Esercizi

### Esercizio 1. Dal sensore al mondo

Un sensore è ruotato di $90^\circ$ in senso antiorario e ha origine $(3,-1)$ nel mondo. Trasforma il punto locale $(2,1)$.

#### Suggerimento

Visualizza dove puntano i due assi locali dopo la rotazione. Combina il movimento lungo gli assi a partire dall'origine del sensore.

#### Soluzione

La rotazione antioraria manda $(x,y)$ in $(-y,x)$. Otteniamo $(-1,2)$, poi aggiungiamo $(3,-1)$ e arriviamo a $(2,1)$ nel mondo. Invertendo il procedimento si sottrae $(3,-1)$ e si ruota di $-90^\circ$, così si ritrova il punto locale.

![Il sensore ha origine (3, meno 1). Due passi verso l'alto lungo x locale e uno verso sinistra lungo y locale portano al punto globale (2, 1).](/figures/rev-app-riferimenti.svg)

#### Verifica

Sottraendo l'origine del sensore dal punto mondo $(2,1)$ si ricava $(-1,2)$. La rotazione inversa ripristina le coordinate locali $(2,1)$.

### Esercizio 2. Controllo del determinante

La matrice $\operatorname{diag}(1,1,-1)$ è in $SO(3)$?

#### Suggerimento

Per una matrice diagonale l'ortogonalità e il prodotto delle tre entrate diagonali sono due controlli distinti.

#### Soluzione

Le colonne sono ortonormali, ma il determinante è $-1$ perché è il prodotto delle voci diagonali. La trasformazione riflette $z$ e inverte l'orientazione. Quindi non soddisfa entrambe le condizioni di $SO(3)$.

#### Verifica

I primi due versori restano invariati e il loro prodotto vettoriale è il terzo versore positivo. La matrice manda il terzo versore nel verso opposto e quindi inverte l'orientazione.

### Esercizio 3. Due pose composte

Da $C$ a $B$ applica una rotazione antioraria di $90^\circ$ e una traslazione $(1,-1)$. Da $B$ ad $A$ applica la stessa rotazione e una traslazione $(2,1)$. Trova rotazione e traslazione da $C$ ad $A$ e trasforma il punto $(1,2)$ di $C$.

#### Suggerimento

Prima di sommare le traslazioni assicurati che siano espresse nello stesso riferimento. La composizione applica per prima la posa da $C$ a $B$.

#### Soluzione

Le rotazioni si compongono in una rotazione di $180^\circ$. La traslazione dal primo passaggio è espressa in $B$, quindi va ruotata passando in $A$: $(1,-1)$ diventa $(1,1)$. Sommandola a $(2,1)$ otteniamo $(3,2)$. Il punto $(1,2)$ ruotato di $180^\circ$ diventa $(-1,-2)$ e traslato di $(3,2)$ diventa $(2,0)$. Come verifica, il passaggio intermedio porta a $(-1,0)$ in $B$, che ruotato e traslato una seconda volta dà ancora $(2,0)$.

#### Verifica

L'origine di $C$ arriva a $(3,2)$ in $A$. Sottrarla al punto immagine $(2,0)$ restituisce $(-1,-2)$, esattamente la rotazione di $180^\circ$ di $(1,2)$.
