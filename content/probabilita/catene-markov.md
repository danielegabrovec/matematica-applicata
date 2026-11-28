---
id: catene-markov
area: probabilita
title: "Catene di Markov, equilibrio e assorbimento"
summary: "Rappresenta le transizioni come una matrice, calcola probabilità a più passi e distingui equilibrio e convergenza."
order: 7
prerequisites: ["eventi-bayes","variabili-distribuzioni","matrici-gauss","grafi-algoritmi"]
aliases: ["catena di Markov","Markov chain","matrice stocastica","transizione","distribuzione stazionaria","stato assorbente","periodicità"]
objectives: ["Ricostruire una matrice di transizione da un grafo","Calcolare distribuzioni a più passi ed equilibrio","Riconoscere periodicità e calcolare probabilità di assorbimento"]
sources:
  - title: "MIT, 6.856 Lecture Notes, Markov chains"
    url: "https://courses.csail.mit.edu/6.856/current/Notes/n25-markov-chains.html"
  - title: "Levin e Peres, Markov Chains and Mixing Times"
    url: "https://www.math.northwestern.edu/documents/book-markov-chains.pdf"
lab: calculator
preset: sistema-lineare
---

In un test automatico, un dispositivo può operare nello stato normale oppure in quello degradato. Per stimare quante unità saranno degradate dopo due prove, occorrono lo stato iniziale e le probabilità di passaggio. Un modello di Markov usa uno stato che raccoglie le informazioni necessarie per il passo successivo.

## Stato, matrice e passi successivi

Una catena è di Markov se, nota la posizione corrente $X_n=i$, la distribuzione di $X_{n+1}$ dipende dalla storia solo attraverso $i$. Se le stesse probabilità valgono a ogni passo, la catena è omogenea. Scriviamo $P_{ij}=P(X_{n+1}=j\mid X_n=i)$ con stato di partenza sulla **riga** e di arrivo sulla **colonna**. Ogni riga ha voci non negative e somma a uno.

Sia $\mu_n$ il vettore riga delle probabilità al passo $n$. Dopo un passo vale $\mu_{n+1}=\mu_nP$. Il termine j-esimo è $\sum_i\mu_n(i)P_{ij}$, la formula delle probabilità totali. Iterando, $\mu_n=\mu_0P^n$. Il prodotto di matrici somma i contributi di tutti i percorsi con lo stesso punto di partenza e di arrivo.

Per esempio, con stati normale $N$ e degradato $D$, scegliamo

$$
P=\begin{bmatrix}0{,}8&0{,}2\\0{,}3&0{,}7\end{bmatrix}.
$$

Da $N$ certo, al primo passo la distribuzione è $(0{,}8,0{,}2)$. Dopo due passi la probabilità di $D$ è $0{,}8\cdot0{,}2+0{,}2\cdot0{,}7=0{,}3$. I due prodotti corrispondono ai percorsi $N\to N\to D$ e $N\to D\to D$.

## Distribuzione stazionaria e periodo

Una distribuzione stazionaria $\pi$ soddisfa $\pi P=\pi$, con voci non negative e somma uno. Nel caso precedente, ponendo $\pi=(a,1-a)$ si ottiene $0{,}2a=0{,}3(1-a)$, quindi $\pi=(0{,}6,0{,}4)$. Per calcolarla nel laboratorio dei sistemi lineari, imposta $A=P^\top-I$ e sostituisci una riga ridondante con una riga di uno. Usa zero nelle componenti di $b$ relative alla stazionarietà e uno in quella relativa alla somma.

In una catena finita **irriducibile** ogni stato può raggiungere tutti gli altri con probabilità positiva in un numero finito di passi. In queste condizioni l’equilibrio è unico. Il periodo di uno stato è il massimo comune divisore dei possibili tempi di ritorno. Per la convergenza a $\pi$ da ogni distribuzione iniziale, nel caso finito irriducibile serve anche il periodo uno. Un ritorno in un solo passo è sufficiente a renderla aperiodica in questo caso. Nella catena che alterna due stati ad ogni transizione, la distribuzione uniforme è stazionaria e una partenza da uno stato preciso continua invece a oscillare.

## Calcolare la velocità di convergenza in due stati

Siano $a$ la probabilità di passare da $A$ a $B$, $b$ quella di passare da $B$ ad $A$ e $u_n=P(X_n=B)$. Il bilancio di massa dà $u_{n+1}=a(1-u_n)+(1-b)u_n$. Se $a+b>0$, la probabilità stazionaria è $u_*=a/(a+b)$.

**Derivazione.** Sottrai alla ricorrenza l’identità $u_*=a+(1-a-b)u_*$. Rimane $u_{n+1}-u_*=(1-a-b)(u_n-u_*)$. Per induzione,

$$
u_n=u_*+(u_0-u_*)(1-a-b)^n.
$$

Per $0<a+b<2$, il modulo del fattore è minore di uno. Se $a+b<1$, la convergenza procede dallo stesso lato. Se $1<a+b<2$, si alterna attorno all’equilibrio con un’ampiezza decrescente. Nel caso $a=b=1$ il fattore vale $-1$: l’alternanza conserva l’ampiezza, salvo partenza all’equilibrio. Se $a=b=0$ ogni distribuzione rimane invariata.

**Esempio guidato.** Con $a=0{,}2$ e $b=0{,}3$, il limite è $0{,}4$ e il fattore è $1/2$. Da $A$, le prime tre probabilità di $B$ sono $0,0{,}2,0{,}3$. Da $B$ sono $1,0{,}7,0{,}55$. La differenza fra le due evoluzioni vale $2^{-n}$, quindi dopo sei passi si è ridotta a $1/64$. La proprietà descrive distribuzioni: una singola traiettoria resta a ogni passo in uno dei due stati.

![La probabilità di essere nello stato B partendo da A o da B converge a 0,4. La distanza fra le due curve si dimezza a ogni passo.](/figures/rev-app-markov-convergenza.svg)

## Assorbimento e calcolo al primo passo

Uno stato $A$ è assorbente quando $P_{AA}=1$. Per trovare la probabilità $h_i$ di raggiungere $A$, imponiamo $h_A=1$, $h_B=0$ per gli altri stati assorbenti $B$ e $h_i=\sum_jP_{ij}h_j$ sugli stati transitori, quando l’assorbimento avviene con probabilità uno. In modo analogo, il tempo medio $t_i$ prima di un assorbimento soddisfa $t_i=1+\sum_jP_{ij}t_j$, con $t=0$ negli stati assorbenti. Il primo passo consuma un’unità di tempo. La media residua dipende dallo stato raggiunto.

## Esercizi

### Esercizio 1. Equilibrio di un dispositivo

Con la matrice $P$ del capitolo, parti da $D$. Trova la distribuzione dopo due passi e verifica l’equilibrio proposto.

#### Suggerimento

Al primo passo parti dalla riga di $D$. Per la seconda componente, somma i due percorsi che terminano in $D$.

#### Soluzione

Da $D$, $\mu_1=(0{,}3,0{,}7)$. Quindi $\mu_2=(0{,}3\cdot0{,}8+0{,}7\cdot0{,}3,\;0{,}3\cdot0{,}2+0{,}7\cdot0{,}7)=(0{,}45,0{,}55)$. Per controllare $\pi=(0{,}6,0{,}4)$ calcola la prima componente di $\pi P$: vale $0{,}48+0{,}12=0{,}6$. La seconda vale $0{,}4$ perché le probabilità sommano a uno.

![Stati normale e degradato con i quattro pesi da 0,2 a 0,8. La partenza dal degradato dà 0,55 di essere degradato dopo due passi.](/figures/rev-app-markov.svg)

#### Verifica

Per $P^2$ la riga di $D$ somma a uno e i due contributi al ritorno in $D$ sono $0{,}06$ e $0{,}49$. All'equilibrio i passaggi opposti hanno entrambi massa $0{,}12$.

### Esercizio 2. Alternanza e equilibrio

Ogni passo scambia deterministicamente $A$ e $B$. Trova una distribuzione stazionaria e la probabilità di essere in $A$ al passo $n$ se parti da $A$.

#### Suggerimento

Scrivi il prodotto del vettore riga per la matrice. Osserva che cosa accade moltiplicando due volte.

#### Soluzione

Le righe di $P$ sono $(0,1)$ e $(1,0)$. La moltiplicazione scambia le due componenti, dunque la distribuzione uniforme $(1/2,1/2)$ rimane invariata. Partendo da $A$, la probabilità di tornarci vale uno per $n$ pari e zero per $n$ dispari. I ritorni possibili in tempi positivi sono $2,4,6,\ldots$, con massimo comune divisore due. L’oscillazione è una conseguenza di quel periodo.

#### Verifica

$P^2=I$. La distribuzione iniziale ritorna esattamente dopo ogni numero pari di passi e $(1/2,1/2)$ torna anche dopo un solo passo.

### Esercizio 3. Due esiti finali

Da uno stato di prova $T$, ogni passo termina con successo $S$ con probabilità $1/2$, con errore $E$ con probabilità $1/4$, o torna in $T$ con probabilità $1/4$. $S$ ed $E$ sono assorbenti. Calcola la probabilità finale di successo e il tempo medio prima di terminare.

#### Suggerimento

Condiziona sul primo passo. Un ritorno in $T$ ripropone lo stesso problema.

#### Soluzione

La probabilità di restare in prova dopo $k$ passi è $(1/4)^k$ e tende a zero. Detta $h$ la probabilità di successo, il primo passo dà $h=1/2+h/4$. Quindi $h=(1/2)/(3/4)=2/3$. Detto $t$ il tempo medio, il primo passo dà $t=1+t/4$, quindi $t=4/3$ passi. La probabilità di errore vale $1/3$ perché prima o poi si raggiunge uno dei due esiti.

#### Verifica

La somma geometrica delle probabilità di successo è $\sum_{k=0}^\infty (1/4)^k(1/2)=2/3$. Sostituendo $t=4/3$ nell'equazione del tempo si ritrova $1+t/4=t$.

### Esercizio 4. Quale storia serve?

Un controllo passa a manutenzione solo dopo due prove fallite consecutive. Spiega quale informazione conservare oltre alla distinzione fra prova e manutenzione.

#### Suggerimento

Confronta la destinazione dopo un fallimento assumendo che la prova precedente fosse riuscita oppure fallita.

#### Soluzione

Quando il sistema è ancora in prova, separa gli stati «nessun fallimento immediatamente precedente» e «un fallimento immediatamente precedente». Dopo un successo torni al primo, dopo il primo fallimento vai al secondo, dopo un nuovo fallimento dal secondo vai in manutenzione. I due stati della prova ora determinano in modo diverso la destinazione al prossimo fallimento. Basta quindi conoscere lo stato corrente, insieme alle probabilità di esito previste dal modello.

#### Verifica

Nella rappresentazione proposta, da ciascuno stato e per ciascuno dei due esiti c'è una sola destinazione. Quindi il criterio «due di fila» non richiede altre informazioni sulla storia.
