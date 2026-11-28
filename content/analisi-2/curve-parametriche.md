---
id: curve-parametriche
area: analisi-2
title: "Curve parametriche, lunghezza e curvatura"
summary: "Interpretare velocità e accelerazione, scegliere l'orientamento e misurare la geometria di una traiettoria."
order: 5
prerequisites: ["derivate-taylor","tecniche-integrali","vettori-rette-piani"]
aliases: ["curva parametrica","traiettoria","tangente","curvatura","arco","lunghezza","elica","versore"]
objectives: ["Calcolare velocità, versore tangente e lunghezza di una curva","Distinguere profilo geometrico e velocità di percorrenza","Ricavare e interpretare la curvatura di una circonferenza"]
sources:
  - title: "OpenStax, Calculus Volume 3"
    url: "https://openstax.org/books/calculus-volume-3/pages/preface"
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
lab: robot
preset: planare
---

## Una curva come moto

Una parametrizzazione $r(t)=(x(t),y(t),z(t))$ indica dove si trova il punto al variare di un parametro. Il vettore $r'(t)$ è la velocità, mentre la velocità scalare è $\|r'(t)\|$. Se $r'(t)\ne0$, il versore tangente è $T(t)=r'(t)/\|r'(t)\|$. L'accelerazione è $r''(t)$ e può essere diversa da zero anche a velocità scalare costante, perché cambia la direzione.

Il profilo geometrico può essere percorso a ritmi differenti. Scegliendo un parametro crescente si conserva il verso e si può cambiare la velocità. Un parametro decrescente inverte il verso. La lunghezza lungo un intervallo regolare è $L=\int_a^b\|r'(t)\|\,dt$. Il contributo $\|r'(t)\|dt$ è la distanza approssimata di un piccolo spostamento.

## Misurare quanto gira la tangente

La curvatura è il tasso di variazione della tangente unitaria rispetto alla lunghezza d'arco $s$, cioè $\kappa=\|dT/ds\|$. In termini del parametro, $\kappa=\|T'(t)\|/\|r'(t)\|$ dove il denominatore è non nullo. Su una circonferenza di raggio $R$ parametrizzata da $(R\cos t,R\sin t)$, la velocità scalare è $R$, il versore è $(-\sin t,\cos t)$ e la norma della sua derivata è uno. La curvatura vale $1/R$. Un raggio piccolo obbliga la direzione a cambiare più rapidamente per unità di percorso.

## Esercizi

### Esercizio 1. Mezza circonferenza

Per $r(t)=(3\cos2t,3\sin2t)$ e $0\le t\le\pi/2$, trova lunghezza e tangente in $t=\pi/4$.

#### Soluzione

Derivando abbiamo $r'(t)=(-6\sin2t,6\cos2t)$, di norma $6$. L'integrale della velocità vale $6\pi/2=3\pi$. In $t=\pi/4$ il punto è $(0,3)$ e il versore tangente è $(-1,0)$. La lunghezza coincide con metà della circonferenza di raggio tre.

![Si percorre l'arco superiore da destra a sinistra. La tangente nel punto centrale dell'arco punta a sinistra.](/figures/fond-curve-parametriche.svg)

### Esercizio 2. Un giro di elica

Calcola la lunghezza di $r(t)=(2\cos t,2\sin t,t)$ per $0\le t\le2\pi$.

#### Soluzione

Derivando troviamo $(-2\sin t,2\cos t,1)$, di norma $\sqrt{4\sin^2t+4\cos^2t+1}=\sqrt5$. La lunghezza è $2\pi\sqrt5$. Supera sia il dislivello $2\pi$ sia la lunghezza della proiezione circolare $4\pi$.

### Esercizio 3. Fermarsi nel parametro

Un percorso è dato da $r(t)=(t^3,0)$ per $-1\le t\le1$. Trova lunghezza e spiega cosa accade in zero.

#### Soluzione

La velocità è $(3t^2,0)$ e la sua norma è $3t^2$. L'integrale è $[t^3]_{-1}^1=2$. In zero la parametrizzazione ha velocità nulla e la formula del versore tangente divide per zero. Il segmento geometrico ha comunque direzione orizzontale. La singolarità dipende qui dal modo in cui il segmento viene percorso.
