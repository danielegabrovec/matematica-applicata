---
id: traiettorie-controllo-stima
area: robotica
title: "Traiettorie, controllo e stima"
summary: "Percorsi temporizzati, retroazione, pianificazione su grafi e fusione fra modello e sensori."
order: 3
prerequisites: ["cinematica-jacobiano","interpolazione-simulazione","variabili-distribuzioni","grafi-algoritmi"]
aliases: ["traiettoria","PID","controllo","feedback","Kalman","localizzazione","A*","pianificazione","stima"]
objectives: ["Distinguere percorso e traiettoria","Costruire una transizione cubica con velocità agli estremi nulla","Calcolare un aggiornamento scalare di Kalman"]
sources:
  - title: "Lynch e Park, Modern Robotics"
    url: "https://modernrobotics.northwestern.edu/nu-gm-book-resource/"
  - title: "MIT, Underactuated Robotics"
    url: "https://underactuated.mit.edu/index.html"
  - title: "Stanford, State Estimation"
    url: "https://web.stanford.edu/class/cs231a/lectures/lecture13_optimal_estimation.pdf"
lab: robot
preset: planare
---

## Percorso e tempo

Un percorso specifica le configurazioni da attraversare. Una traiettoria aggiunge i tempi. Per andare da $q_0$ a $q_1$ in tempo $T>0$, usiamo $q(t)=q_0+(q_1-q_0)(3s^2-2s^3)$ con $s=t/T$. L'avanzamento vale zero e uno ai due estremi e la derivata è zero in entrambi. La durata determina le scale di velocità e accelerazione. Nel laboratorio registra le pose iniziale e finale per osservare l'interpolazione lineare fra di esse. La legge cubica qui descritta offre lo stesso valore a metà tempo e velocità diverse lungo il tragitto.

Nella pianificazione su griglia, le mosse ammissibili diventano archi. A* ordina le candidate secondo $g+h$, dove $g$ è il costo già sostenuto e $h$ stima quello rimanente. Con mosse ortogonali di costo unitario, la distanza di Manhattan è una stima ammissibile perché gli ostacoli possono allungare il percorso.

## Retroazione e stima

Con il modello $\dot x=u$ e riferimento fisso $r$, il comando $u=k(r-x)$ induce $\dot e=-ke$ per $e=r-x$. Con $k>0$ l'errore decade. Il PID aggiunge un'integrazione dell'errore e una derivata, il cui calcolo è più sensibile al rumore. La saturazione limita l'azione effettiva rispetto a quella calcolata.

Un sensore fornisce una misura $z$ e un modello una previsione $\widehat x^-$. Nel caso scalare lineare con misura diretta e rumori indipendenti, Kalman corregge $\widehat x^+=\widehat x^-+K(z-\widehat x^-)$ con $K=P^-/(P^-+R)$. $P^-$ misura la varianza della previsione, $R$ quella della misura. Una misura con maggiore varianza riceve meno peso a parità di previsione.

## Esercizi

### Esercizio 1. A metà traiettoria

Un giunto passa da $0$ a $2$ rad in $4$ s con profilo cubico. Calcola posizione e velocità in $t=2$ s.

#### Suggerimento

Introduci il tempo normalizzato $s=t/T$. Nel derivare la posizione moltiplica la derivata rispetto a $s$ per $1/T$.

#### Soluzione

$s=1/2$ dà $3s^2-2s^3=1/2$, quindi $q=1$ rad. La derivata è $(2/4)(6s-6s^2)$ e nel punto vale $0{,}75$ rad/s. All'inizio e alla fine la stessa derivata vale zero.

#### Verifica

Integrando la velocità lungo tutto il moto, $\int_0^1 2(6s-6s^2)\,ds=2$ rad, uguale alla variazione totale imposta.

### Esercizio 2. Correggere una previsione

La previsione di posizione è $10$ m con varianza $4$ m² e la misura è $13$ m con varianza $1$ m². Trova la stima aggiornata.

#### Suggerimento

Il guadagno pesa la differenza fra misura e previsione. Calcola con quale percentuale la misura entra nell'aggiornamento.

#### Soluzione

$K=4/(4+1)=0{,}8$. La differenza misura meno previsione è $3$ m, così la stima è $10+0{,}8\cdot3=12{,}4$ m. Il risultato è più vicino alla misura, che ha minore varianza.

#### Verifica

La media pesata per precisioni è $(10/4+13)/(1/4+1)=12{,}4$ m. Cade tra previsione e misura ed è più vicina a quest'ultima, che ha varianza minore.
