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

## Prova di sintesi

Un percorso deve essere ammissibile come curva continua e una traiettoria deve esserlo anche nel tempo. In questa prova controlli la geometria fra due configurazioni, il significato di un passaggio stretto e la fattibilità del movimento.

## Esercizi


### Esercizio 1. Passare sopra un ostacolo

Su una griglia con $q_1=0,1,2,3$ e $q_2=0,1,2$, sono proibite le celle $(1,0)$ e $(1,1)$. Trova un percorso da $(0,0)$ a $(3,2)$ con mosse ortogonali, e prova che ha costo minimo.

#### Suggerimento

Cerca una riga che lasci attraversare la colonna proibita. Usa il numero di passi orizzontali e verticali per un limite inferiore.

#### Soluzione

Il percorso $(0,0),(0,1),(0,2),(1,2),(2,2),(3,2)$ usa solo celle libere. Le mosse sono cinque. Qualunque cammino deve fare almeno tre passi orizzontali netti e due verticali netti, quindi il costo è almeno cinque. Il percorso raggiunge questo limite, perciò è ottimo sulla griglia.

![Soluzione sulla griglia. La linea parte da (0,0), sale fino a (0,2) e passa sopra le due celle proibite fino a (3,2).](/figures/app-pianificazione.svg)

#### Verifica

Elenca le celle visitate e controlla le transizioni una per una. La colonna $1$ viene attraversata solo alla riga $2$, dove è libera.

### Esercizio 2. Il confine dei 180 gradi

Per un giunto libero di girare completamente, trova lo spostamento orientato più corto da $179^\circ$ a $-179^\circ$. Come cambia se il giunto ha limiti fisici $[-179^\circ,179^\circ]$?

#### Suggerimento

Sulla circonferenza puoi aggiungere $360^\circ$ al bersaglio. Per il modello vincolato verifica se tutto l'arco rimane nell'intervallo fisico.

#### Soluzione

Senza limiti, $-179^\circ$ equivale a $181^\circ$. Lo spostamento più corto è $+2^\circ$, attraversando l’angolo rappresentato anche come $180^\circ$. Con estremi fisici imposti, quella transizione supera la battuta positiva e non è ammessa. Tra i due estremi resta il tragitto interno alla corsa, con spostamento $-358^\circ$, se non ci sono altri impedimenti.

#### Verifica

$179^\circ+2^\circ=181^\circ$, equivalente a $-179^\circ$. Il percorso corto supera $179^\circ$, mentre quello monotono da $179^\circ$ a $-179^\circ$ resta entro la corsa.

### Esercizio 3. Una durata condivisa

Due giunti devono muoversi rispettivamente di $1{,}2$ e $0{,}6$ rad in valore assoluto. I limiti sono $0{,}4$ e $0{,}6$ rad/s. Trova la durata minima con profilo cubico e i picchi di velocità ottenuti in quella durata.

#### Suggerimento

La derivata del cubico ha un solo massimo interno. Imposta un vincolo su $T$ per ciascun giunto e scegli quello più stringente.

#### Soluzione

La derivata di $s$ ha massimo $1{,}5$. Per il primo giunto $T\ge1{,}5\cdot1{,}2/0{,}4=4{,}5$ s. Per il secondo $T\ge1{,}5\cdot0{,}6/0{,}6=1{,}5$ s. A $T=4{,}5$ s i picchi sono $0{,}4$ e $0{,}2$ rad/s. Sono limiti di velocità, quindi per applicare il moto a un braccio reale resta da controllare l’accelerazione e la coppia disponibile.

#### Verifica

Al tempo $T/2$ le velocità raggiungono il massimo. A $T=4{,}5$ il primo giunto satura $0{,}4$ rad/s, mentre il secondo resta a un terzo del proprio limite.

### Esercizio 4. Prova di sintesi · Il cammino più corto può richiedere più tempo

Un robot segue spezzate nel piano dei due giunti e i limiti di velocità sono $|\dot q_1|\le1$ e $|\dot q_2|\le4$. Trascuriamo accelerazione e tempi di inversione. Confuta «fra due spezzate ammissibili che collegano gli stessi stati, la più corta in norma euclidea è anche la più veloce». Dimostra quale costo assegnare a un singolo segmento in questo modello.

#### Suggerimento

Ogni giunto fornisce un limite inferiore alla durata del segmento. Muovi entrambi a velocità costante per la stessa durata e prova a costruire i due percorsi con la stessa partenza e lo stesso arrivo.

#### Soluzione

Per un segmento di spostamento $\Delta q$, qualsiasi esecuzione richiede $T\ge |\Delta q_1|$ e $T\ge |\Delta q_2|/4$. Percorrere il segmento con velocità costante $\Delta q/T$ realizza $T_*=\max(|\Delta q_1|,|\Delta q_2|/4)$. Da $(0,0)$ a $(0,2)$, la via per $(1,1)$ ha lunghezza $2\sqrt2$ e durata 2. La via per $(0,3)$ ha lunghezza 4 e durata 1. La seconda è più lunga e più veloce perché tutto il moto usa il giunto meno limitato. I segmenti possono essere considerati due opzioni di percorso anche in uno spazio privo di ostacoli. Il modello consente cambi istantanei di velocità al punto intermedio. Con accelerazioni limitate andrebbero verificati anche quei passaggi.

#### Verifica

Confronta le due durate sommando i costi dei segmenti. La formula deve garantire entrambi i limiti e mostrare che il tempo calcolato si può realizzare grazie alle ipotesi del modello.

### Esercizio 5. Prova di sintesi · Due corridoi nello spazio delle configurazioni

Nel piano $(q_1,q_2)$ i due assi sono angoli scalati allo stesso modo. La zona vietata è il rettangolo chiuso $[2,4]\times[1,3]$. Da $S=(0,2{,}5)$ a $G=(6,2{,}5)$ sono proposte due spezzate. Quella arancione passa per $(1,3{,}25)$ e $(5,3{,}25)$. Quella blu passa per $(1,0)$ e $(5,0)$. Confronta distanza minima dalla zona vietata e lunghezza. Quale sceglieresti se una perturbazione della configurazione ha norma al più $0{,}4$?

![Due percorsi fra S e G intorno a un rettangolo vietato. Il percorso arancione passa poco sopra il bordo, il blu corre più in basso.](/figures/sintesi-corridoi.svg)

#### Suggerimento

Il tratto centrale di ciascun percorso è orizzontale. Ogni tratto obliquo ha separazione orizzontale almeno 1 dal rettangolo.

#### Soluzione

I tratti centrali hanno distanza $0{,}25$ e 1. Gli altri tratti non scendono sotto 1 di distanza grazie alla separazione orizzontale, quindi i minimi sono esatti. Le lunghezze sono $4+2\sqrt{1+0{,}75^2}=6{,}5$ per l'arancione e $4+2\sqrt{1+2{,}5^2}=4+\sqrt{29}$ per il blu. Per la disuguaglianza triangolare, una perturbazione di norma al più $0{,}4$ lascia al percorso blu distanza almeno $0{,}6$. Sul tratto centrale arancione basta uno scostamento verticale di $0{,}25$ per arrivare al bordo. Scelgo dunque il blu per il requisito dato.

#### Verifica

Confronta le distanze sull'intera spezzata, non solo ai vertici. Trova una perturbazione concretamente ammessa che rende insicuro il percorso corto.

### Esercizio 6. Prova di sintesi · Diagnosticare il moto tra campioni

Un pianificatore verifica assenza di collisioni in una sequenza di configurazioni campionate. In esecuzione si verificano urti fra i campioni e gli attuatori raggiungono i limiti nelle curve strette. Progetta due controlli separati: uno per la sicurezza nello spazio delle configurazioni e uno per la fattibilità temporale. Spiega quando rallentare può addirittura introdurre una collisione.

#### Suggerimento

Pensa prima al moto continuo fra configurazioni. Poi usa una funzione scalare $s(t)$ per percorrere una curva liscia $q(s)$ e applica la regola della catena.

#### Soluzione

Per ostacoli statici verifico ogni tratto continuo, anche quelli che il controllore genera interpolando. Un controllo di volume spazzato o un limite garantito sulla variazione della clearance certifica un sottotratto. Raffino i tratti con margine insufficiente e cambio il percorso se la collisione è confermata. Per la dinamica uso un percorso regolare e una legge temporale monotona. Nei tratti lisci $\dot q=q'(s)\dot s$ e $\ddot q=q''(s)\dot s^2+q'(s)\ddot s$. Controllo velocità e accelerazione di ogni giunto, e anche coppie se il modello dinamico è disponibile. In un angolo netto occorre fermarsi o raccordare e ricontrollare la clearance. Rallentare mantiene la stessa curva statica, ma può far arrivare il robot in un corridoio proprio mentre lo attraversa un ostacolo mobile. In quel caso serve un vincolo congiunto su $(q,t)$.

#### Verifica

Il tuo piano deve trovare una collisione fra nodi validi e diagnosticare un superamento dei limiti senza confondere i due difetti. Includi un caso mobile in cui l'orario cambia l'esito.
