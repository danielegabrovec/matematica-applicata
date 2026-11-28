---
id: pianificazione-configurazioni
area: robotica
title: "Spazio delle configurazioni e pianificazione"
summary: "Tratta le collisioni nello spazio dei giunti e trasforma un percorso ammissibile in una traiettoria."
order: 5
prerequisites: ["traiettorie-controllo-stima","grafi-algoritmi","cinematica-jacobiano"]
aliases: ["spazio delle configurazioni","C-space","collisione","A*","Dijkstra","PRM","RRT","percorso","tempo di traiettoria","interpolazione"]
objectives: ["Distinguere spazio cartesiano e configurazioni dei giunti","Spiegare come un ostacolo modifica le configurazioni ammissibili","Usare A* su griglia e imporre limiti di velocità a un percorso"]
sources:
  - title: "Cambridge University Press, Modern Robotics, indice sulla pianificazione"
    url: "https://www.cambridge.org/core/books/modern-robotics/57C3BB1C6D5CB40320FA96E5FA3BCEC6"
  - title: "Northwestern Robotics, Modern Robotics, materiali su C-space e pianificazione"
    url: "https://modernrobotics.northwestern.edu/nu-gm-book-resource/"
lab: robot
preset: planare
---

Una punta può raggiungere una posizione mentre l’avambraccio urta un ostacolo. Il pianificatore deve ragionare sullo stato dell’intero robot. Questo richiede un insieme di configurazioni in cui si possa verificare la geometria completa di ogni posa.

## Spazio geometrico e stato del robot

Per un braccio a due giunti di rotazione la configurazione è $q=(q_1,q_2)$. Senza limiti ai giunti, ciascun angolo ritorna alla stessa posa aggiungendo $2\pi$. Lo spazio è il prodotto di due circonferenze. Se ci sono battute meccaniche, restringiamo ciascuna coordinata all’intervallo ammesso. La mappa cinematica manda una configurazione alla posa. Più configurazioni possono condividere la posizione finale, per esempio i due rami del gomito planare.

Le configurazioni con collisione formano un insieme proibito. Per un robot circolare di raggio $r$ nel piano, una posa è in collisione se la distanza del centro dall’ostacolo è al più $r$. Possiamo dilatare l’ostacolo di $r$ e pianificare per un punto. Per un manipolatore lo stesso test deve considerare ciascun segmento trasformato e le eventuali autocollisioni.

## Un grafo di passi ammissibili

In due dimensioni una griglia è un modello comodo. Ogni cella libera è un vertice. Un arco è ammesso se la transizione resta libera. Con mosse orizzontali e verticali di costo uno, $h(q)=|q_1-q_1^{\rm goal}|+|q_2-q_2^{\rm goal}|$ è ammissibile. A* sceglie secondo $g+h$, cioè costo accumulato più stima del costo restante. È sufficiente verificare anche che l’euristica sia coerente, $h(q)\le c(q,q')+h(q')$, per riusare il costo migliore quando si estrae una configurazione dalla coda.

Un percorso valido sulla griglia richiede una verifica nel modello continuo. Si controlla l’intero tratto, non solo le due pose. La griglia fine aumenta il costo con il numero di giunti. I pianificatori a campionamento come PRM e RRT esplorano configurazioni selezionate senza costruire tutte le celle. La capacità di trovare un percorso dipende dalla copertura del campionamento, dai collegamenti e dal controllo di collisione.

## Dalla sequenza alle velocità

Per un arco in configurazione possiamo scrivere $q(t)=q_0+(q_1-q_0)s(t/T)$, con $s(0)=0$ e $s(1)=1$. Il massimo modulo della velocità del giunto $j$ vale $|\Delta q_j|\max_{u\in[0,1]}|s'(u)|/T$. Allungare $T$ riduce tutte le velocità e riduce le accelerazioni al quadrato. Vincoli di coppia, ostacoli mobili e avvicinamenti ai limiti di corsa richiedono ulteriori controlli.

## Esempio guidato

I limiti di velocità sono $1$ e $0{,}8$ rad/s e lo spostamento è $(2,1)$ rad. Con profilo lineare serve $T\ge\max(2/1,1/0{,}8)=2$ s. Scegliendo il profilo cubico $s(u)=3u^2-2u^3$, che parte e arriva con velocità nulla, il picco di $s'$ è $1{,}5$. I due vincoli diventano $T\ge3$ s e $T\ge1{,}875$ s. Il primo giunto determina la durata minima rispetto alla velocità.

## Esercizi

### Esercizio 1. Passare sopra un ostacolo

Su una griglia con $q_1=0,1,2,3$ e $q_2=0,1,2$, sono proibite le celle $(1,0)$ e $(1,1)$. Trova un percorso da $(0,0)$ a $(3,2)$ con mosse ortogonali, e prova che ha costo minimo.

#### Soluzione

Il percorso $(0,0),(0,1),(0,2),(1,2),(2,2),(3,2)$ usa solo celle libere. Le mosse sono cinque. Qualunque cammino deve fare almeno tre passi orizzontali netti e due verticali netti, quindi il costo è almeno cinque. Il percorso raggiunge questo limite, perciò è ottimo sulla griglia.

![Soluzione sulla griglia. La linea parte da (0,0), sale fino a (0,2) e passa sopra le due celle proibite fino a (3,2).](/figures/app-pianificazione.svg)

### Esercizio 2. Il confine dei 180 gradi

Per un giunto libero di girare completamente, trova lo spostamento orientato più corto da $179^\circ$ a $-179^\circ$. Come cambia se il giunto ha limiti fisici $[-179^\circ,179^\circ]$?

#### Soluzione

Senza limiti, $-179^\circ$ equivale a $181^\circ$. Lo spostamento più corto è $+2^\circ$, attraversando l’angolo rappresentato anche come $180^\circ$. Con estremi fisici imposti, quella transizione supera la battuta positiva e non è ammessa. Tra i due estremi resta il tragitto interno alla corsa, con spostamento $-358^\circ$, se non ci sono altri impedimenti.

### Esercizio 3. Una durata condivisa

Due giunti devono muoversi rispettivamente di $1{,}2$ e $0{,}6$ rad in valore assoluto. I limiti sono $0{,}4$ e $0{,}6$ rad/s. Trova la durata minima con profilo cubico e i picchi di velocità ottenuti in quella durata.

#### Soluzione

La derivata di $s$ ha massimo $1{,}5$. Per il primo giunto $T\ge1{,}5\cdot1{,}2/0{,}4=4{,}5$ s. Per il secondo $T\ge1{,}5\cdot0{,}6/0{,}6=1{,}5$ s. A $T=4{,}5$ s i picchi sono $0{,}4$ e $0{,}2$ rad/s. Sono limiti di velocità, quindi per applicare il moto a un braccio reale resta da controllare l’accelerazione e la coppia disponibile.
