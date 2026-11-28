---
id: cinematica-jacobiano
area: robotica
title: "Cinematica diretta, inversa e Jacobiano"
summary: "Costruire un braccio a due giunti, verificare la raggiungibilità e trovare le pose singolari."
order: 2
prerequisites: ["riferimenti-rigidi","superfici-gradiente"]
aliases: ["2R","cinematica diretta","cinematica inversa","singolarità","Jacobian","Jacobiano","workspace","gomito"]
objectives: ["Calcolare la posizione dell'estremità di un braccio 2R","Trovare le soluzioni inverse planari","Interpretare la perdita di rango del Jacobiano"]
sources:
  - title: "Lynch e Park, Modern Robotics"
    url: "https://modernrobotics.northwestern.edu/nu-gm-book-resource/"
  - title: "Modern Robotics, Velocity Kinematics"
    url: "https://modernrobotics.northwestern.edu/nu-gm-book-resource/velocity-kinematics-and-statics/"
lab: robot
preset: planare
---

## Dal giunto al punto

Un braccio planare 2R ha segmenti di lunghezza $l_1,l_2>0$. Misuriamo $q_1$ dal primo asse globale e $q_2$ dal primo segmento. Sommiamo i contributi dei segmenti:

$$
x=l_1\cos q_1+l_2\cos(q_1+q_2),\qquad
y=l_1\sin q_1+l_2\sin(q_1+q_2).
$$

Elevando al quadrato e sommando otteniamo $r^2=l_1^2+l_2^2+2l_1l_2\cos q_2$, con $r^2=x^2+y^2$. Il bersaglio è raggiungibile con giunti liberi quando $|l_1-l_2|\le r\le l_1+l_2$. Nei casi interni si ottengono due soluzioni con segno opposto di $q_2$ fra $-\pi$ e $\pi$. Poi $q_1=\operatorname{atan2}(y,x)-\operatorname{atan2}(l_2\sin q_2,l_1+l_2\cos q_2)$ quando gli angoli sono definiti. Con segmenti uguali e bersaglio nell'origine, il braccio può ripiegarsi con $q_2=\pi$ e qualunque $q_1$.

## Velocità e singolarità

Il Jacobiano $J(q)$ collega le velocità di giunto alla cartesiana, $\dot p=J(q)\dot q$. Derivando le equazioni si trova $\det J=l_1l_2\sin q_2$. Quando $q_2$ è zero o $\pi$ modulo $2\pi$, i segmenti sono allineati e il Jacobiano perde rango. Esistono allora direzioni cartesiane che l'estremità non può seguire istantaneamente. Nel laboratorio confronta una posa distesa e una piegata.

## Aggiornare i giunti vicino a una posa singolare

Una correzione cartesiana piccola soddisfa in prima approssimazione $\Delta x\approx J\Delta q$. Se una direzione del Jacobiano ha valore singolare $\sigma$ vicino a zero, cercare di realizzare esattamente quella componente può moltiplicare la velocità o l’incremento dei giunti per $1/\sigma$. In pratica si può accettare un piccolo scarto cartesiano per limitare l’azione articolare.

**Derivazione.** In coordinate scalate in unità coerenti, scegli $\Delta q$ minimizzando

$$
\frac12\|J\Delta q-\Delta x\|^2+\frac{\lambda^2}{2}\|\Delta q\|^2,\qquad\lambda>0.
$$

Annullando il gradiente ottieni $(J^\top J+\lambda^2 I)\Delta q=J^\top\Delta x$. Per un vettore non nullo $v$, la relativa forma quadratica vale $\|Jv\|^2+\lambda^2\|v\|^2>0$, quindi il sistema ha soluzione unica anche se $J$ perde rango. Nelle direzioni singolari di $J$, l’equazione moltiplica la componente cartesiana corrispondente per $\sigma/(\sigma^2+\lambda^2)$. Quando $\sigma\to0$ questo guadagno tende a zero. Le direzioni che trasmettono bene il moto vengono invece ancora utilizzate.

**Esempio guidato.** Con due link unitari e giunti a zero si ha $J=\begin{bmatrix}0&0\\2&1\end{bmatrix}$. Per $\Delta x=(0,1)^\top$ e $\lambda=1$, il sistema è

$$
\begin{bmatrix}5&2\\2&2\end{bmatrix}\Delta q=\begin{bmatrix}2\\1\end{bmatrix}.
$$

La soluzione $(1/3,1/6)^\top$ produce nel modello lineare $(0,5/6)^\top$, con scarto verticale $1/6$. La correzione di norma minima senza smorzamento è $(2/5,1/5)^\top$, più ampia e con residuo nullo nella direzione raggiungibile. Una correzione orizzontale non può passare da questa posa al primo ordine. Per applicare più incrementi, si rivaluta il Jacobiano dopo ciascun cambiamento di posa: la formula locale non descrive lo spostamento finito esatto.

![Il guadagno 1 diviso sigma cresce quando sigma è piccolo. Con smorzamento lambda uguale a uno, il guadagno tende a zero nello stesso limite.](/figures/rev-app-jacobiano-smorzato.svg)

## Esercizi

### Esercizio 1. Due pose per un bersaglio

Con $l_1=l_2=1$, trova le pose che raggiungono $(1,1)$.

#### Suggerimento

Usa la distanza al bersaglio per trovare $\cos q_2$. Esamina separatamente ciascun segno dell'angolo del gomito.

#### Soluzione

$r^2=2$ dà $\cos q_2=0$, quindi $q_2=\pi/2$ oppure $-\pi/2$ modulo $2\pi$. Nel primo caso $q_1=\pi/4-\pi/4=0$. Nel secondo $q_1=\pi/4-(-\pi/4)=\pi/2$.

![Le due aste hanno lunghezza unitaria. Cambia il gomito ma il punto finale rimane in (1, 1).](/figures/lettura-gomiti.svg)

#### Verifica

Sostituendo nelle equazioni dirette, entrambe le pose raggiungono $(1,1)$. Nel laboratorio inserisci gli stessi due angoli in radianti e confronta le coordinate finali.

### Esercizio 2. Direzione persa

Per $q_1=q_2=0$ e $l_1=l_2=1$, trova $J$ e le velocità raggiungibili.

#### Suggerimento

Deriva le due coordinate rispetto ai due giunti, quindi sostituisci gli angoli nulli. Ogni colonna è una velocità prodotta da un giunto.

#### Soluzione

La riga delle derivate di $x$ è $(0,0)$ perché entrambi i seni sono zero. La riga corrispondente a $y$ è $(2,1)$. Le velocità sono verticali e hanno componente $2\dot q_1+\dot q_2$. La matrice ha rango uno.

#### Verifica

La velocità di giunto $(0,1)$ produce $(0,1)$ alla punta. Quella $(1,-2)$ produce zero, dimostrando che c'è una direzione non nulla nel nucleo.
