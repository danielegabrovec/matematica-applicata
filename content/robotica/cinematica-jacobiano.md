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

## Esercizi

### Esercizio 1. Due pose per un bersaglio

Con $l_1=l_2=1$, trova le pose che raggiungono $(1,1)$.

#### Soluzione

$r^2=2$ dà $\cos q_2=0$, quindi $q_2=\pi/2$ oppure $-\pi/2$ modulo $2\pi$. Nel primo caso $q_1=\pi/4-\pi/4=0$. Nel secondo $q_1=\pi/4-(-\pi/4)=\pi/2$.

![Le due aste hanno lunghezza unitaria. Cambia il gomito ma il punto finale rimane in (1, 1).](/figures/lettura-gomiti.svg)

#### Verifica

Sostituendo nelle equazioni dirette, entrambe le pose raggiungono $(1,1)$. Nel laboratorio inserisci gli stessi due angoli in radianti e confronta le coordinate finali.

### Esercizio 2. Direzione persa

Per $q_1=q_2=0$ e $l_1=l_2=1$, trova $J$ e le velocità raggiungibili.

#### Soluzione

La riga delle derivate di $x$ è $(0,0)$ perché entrambi i seni sono zero. La riga corrispondente a $y$ è $(2,1)$. Le velocità sono verticali e hanno componente $2\dot q_1+\dot q_2$. La matrice ha rango uno.
