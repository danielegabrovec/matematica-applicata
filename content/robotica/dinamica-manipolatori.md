---
id: dinamica-manipolatori
area: robotica
title: "Dinamica dei manipolatori ed energia"
summary: "Passa da pose e velocità a coppie, bilanci energetici e forze alla punta."
order: 4
prerequisites: ["cinematica-jacobiano","equazioni-dinamica","integrali-campi"]
aliases: ["dinamica robot","Lagrange","inerzia","coppia","lavoro virtuale","Jacobiano trasposto","pendolo","energia"]
objectives: ["Ricavare l’equazione di un giunto con il metodo energetico","Calcolare una coppia di equilibrio e la dissipazione","Trasferire una forza cartesiana alle coppie dei giunti"]
sources:
  - title: "Cambridge University Press, Modern Robotics, indice sulla dinamica di catene aperte"
    url: "https://www.cambridge.org/core/books/modern-robotics/57C3BB1C6D5CB40320FA96E5FA3BCEC6"
  - title: "MIT, Underactuated Robotics, Dynamics of the Simple Pendulum"
    url: "https://underactuated.mit.edu/pend.html"
lab: robot
preset: planare
---

La cinematica collega angoli e pose. Per determinare quali coppie servono a raggiungere una posa in un certo tempo occorrono inerzia, gravità e forze esterne. Nel laboratorio puoi osservare le coordinate del braccio. Il modello energetico di questo capitolo calcola separatamente le coppie.

## Energia e coordinate generalizzate

Scelto il vettore delle coordinate $q$, costruiamo l’energia cinetica $T(q,\dot q)$ e l’energia potenziale $V(q)$. Con $\mathcal L=T-V$, per un giunto comandato da una coppia $\tau$ vale

$$
\frac{d}{dt}\frac{\partial\mathcal L}{\partial\dot q}
-\frac{\partial\mathcal L}{\partial q}=\tau+\tau_{\mathrm{non\,conservativa}}.
$$

Con più articolazioni, spesso scriviamo $M(q)\ddot q+C(q,\dot q)\dot q+g(q)=\tau+\tau_{\mathrm{ext}}$, aggiungendo esplicitamente attrito o altri attuatori. La matrice di inerzia $M$ trasforma accelerazioni in coppie, il contributo $C\dot q$ dipende dal moto e $g(q)$ dalla gravità. In un modello meccanico con coordinate indipendenti e inerzie positive, $M$ è simmetrica definita positiva.

## Un giunto con carico alla punta

Prendiamo massa puntiforme $m$ alla distanza $\ell$ da un giunto, asta senza massa e angolo $q=0$ verso il basso. Allora $T=m\ell^2\dot q^2/2$ e $V=mg\ell(1-\cos q)$. Con attrito viscoso $-b\dot q$ otteniamo

$$
m\ell^2\ddot q+mg\ell\sin q+b\dot q=\tau.
$$

Moltiplicando per $\dot q$, si trova $\frac{d}{dt}(T+V)=\tau\dot q-b\dot q^2$. Il prodotto $\tau\dot q$ è potenza meccanica. Con attuatore spento e $b>0$, l’energia è non crescente. Vicino al basso, $\sin q\approx q$. A attrito e coppia nulli, la pulsazione approssimata è $\sqrt{g/\ell}$.

## Dalla forza cartesiana al giunto

Se la punta ha spostamento virtuale $\delta x=J(q)\delta q$ e riceve forza $F$, il lavoro virtuale è $F^\top\delta x=(J(q)^\top F)^\top\delta q$. La coppia generalizzata equivalente vale quindi $\tau_{\mathrm{ext}}=J^\top F$. Per una forza e una velocità espresse nello stesso riferimento vale anche la potenza $F^\top\dot x=\tau_{\mathrm{ext}}^\top\dot q$. La relazione è applicabile anche vicino a una singolarità, dove la direzione della forza rispetto ai moti ammessi assume particolare importanza.

## Esempio guidato

Con $m=2$ kg, $\ell=0{,}5$ m, $g=9{,}81$ m/s², per mantenere fermo il carico a $q=\pi/6$ occorre $\tau=mg\ell\sin q=4{,}905$ N·m. La velocità e l’accelerazione nulle eliminano inerzia e attrito viscoso. Se il giunto si rilascia a questa configurazione con coppia zero, all’inizio accelera verso il basso.

![Schema del giunto a pendolo. Il peso verticale genera momento perché la sua linea d’azione è spostata dal giunto.](/figures/app-dinamica.svg)

## Esercizi

### Esercizio 1. Coppia, velocità e accelerazione

Sia $m=1$ kg, $\ell=0{,}5$ m, $g=10$ m/s², $b=0{,}1$ N·m·s/rad. All’istante in cui $q=\pi/6$, $\dot q=1$ rad/s e $\tau=3$ N·m, calcola l’accelerazione.

#### Suggerimento

Calcola separatamente le coppie di gravità e attrito al tempo indicato. Sottrai entrambe dalla coppia comandata prima di dividere per l'inerzia.

#### Soluzione

L’inerzia del modello vale $m\ell^2=0{,}25$ kg·m². La coppia gravitazionale sul lato sinistro è $mg\ell\sin q=2{,}5$ N·m e il termine viscoso è $0{,}1$ N·m. Rimane per l’inerzia $3-2{,}5-0{,}1=0{,}4$ N·m. Dividendo otteniamo $\ddot q=1{,}6$ rad/s². Poiché $\tau\dot q-b\dot q^2=2{,}9$ W, in quell’istante cresce anche l’energia meccanica totale.

#### Verifica

Sostituendo $\ddot q=1{,}6$, il bilancio dà $0{,}25\cdot1{,}6+2{,}5+0{,}1=3$. Il termine d'inerzia ha il segno della coppia residua positiva.

### Esercizio 2. Forza verticale alla punta

In un secondo riferimento un braccio ha punta $x(q)=(2\cos q,2\sin q)$ m. A $q=\pi/3$ subisce forza $F=(0,6)$ N. Trova la coppia equivalente.

#### Suggerimento

Per la coppia conta la componente della forza lungo il moto istantaneo della punta. Calcola la derivata delle coordinate rispetto al giunto.

#### Soluzione

La derivata rispetto al giunto è $J=(-2\sin q,2\cos q)^\top=(-\sqrt3,1)^\top$ m/rad. Il prodotto trasposto con la forza dà $6$ N·m nel verso positivo. Come controllo, la distanza orizzontale punta–giunto è $2\cos(\pi/3)=1$ m, quindi il momento della forza verticale è ancora $6$ N·m.

#### Verifica

Se $\dot q=1/2$ rad/s la velocità verticale vale $1/2$ m/s. La potenza cartesiana è $3$ W, uguale a $6$ N·m per la stessa velocità di giunto.

### Esercizio 3. Effetto della lunghezza

Nel modello libero senza attrito, vicino all’equilibrio inferiore si raddoppia la lunghezza del braccio da $1$ m a $2$ m. Come cambia il periodo approssimato?

#### Suggerimento

Vicino all'equilibrio il termine di gravità è proporzionale all'angolo. Identifica il quadrato della pulsazione del modello lineare.

#### Soluzione

Dalla linearizzazione si ha $\ddot q+(g/\ell)q=0$, quindi il periodo è $2\pi\sqrt{\ell/g}$. Raddoppiando $\ell$ il periodo è moltiplicato per $\sqrt2$. Per $g=9{,}81$ m/s² i periodi sono circa $2{,}01$ s e $2{,}84$ s. Il risultato vale per oscillazioni piccole attorno alla verticale inferiore.

#### Verifica

Raddoppiare $\ell$ dimezza $\omega^2$. Poiché $T\omega=2\pi$, il periodo deve moltiplicarsi per $\sqrt2$, coerentemente con il rapporto $2{,}84/2{,}01$.
