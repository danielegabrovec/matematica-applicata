---
id: fattorizzazioni-stabilita
area: numerico
title: "Fattorizzazioni numeriche e stabilità"
summary: "Riutilizzare una fattorizzazione, preferire fattori ortogonali per i minimi quadrati e interpretare il condizionamento."
order: 4
prerequisites: ["errori-zeri","autovalori-svd"]
aliases: ["LU","QR","SVD","pivoting","Cholesky","numero di condizionamento","pseudoinversa","norma spettrale"]
objectives: ["Scomporre un piccolo sistema con LU","Spiegare il vantaggio dell'ortogonalità nei minimi quadrati","Collegare il condizionamento ai valori singolari"]
sources:
  - title: "MIT OpenCourseWare, Introduction to Numerical Methods"
    url: "https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/pages/syllabus/"
lab: calculator
preset: decomposizione-lu
---

## Riutilizzare il lavoro di Gauss

La fattorizzazione $PA=LU$ memorizza in $L$ i moltiplicatori dell'eliminazione, in $U$ i risultati triangolari e in $P$ gli scambi di riga. Per risolvere $Ax=b$, si calcola prima $Ly=Pb$ con sostituzione in avanti e poi $Ux=y$ con sostituzione all'indietro. Se cambia $b$, le fattorizzazioni restano disponibili. Il pivoting parziale sceglie il pivot di modulo maggiore fra le righe ancora disponibili nella colonna, evitando molti divisori piccoli durante l'eliminazione.

Per una matrice simmetrica definita positiva si può usare Cholesky, $A=LL^\top$, con $L$ triangolare a diagonale positiva. Gli autovalori positivi garantiscono che ogni quadratica $x^\top Ax$ sia positiva per $x\ne0$. La struttura permette di memorizzare un solo fattore.

## Ortogonalità e sensibilità

Nei minimi quadrati con colonne indipendenti, $A=QR$ riduce il problema a $Rx=Q^\top b$, perché le colonne di $Q$ sono ortonormali. Formare esplicitamente $A^\top A$ eleva al quadrato i valori singolari di $A$ e il loro rapporto estremo. In norma euclidea, il numero di condizionamento di una matrice di rango pieno è $\kappa_2(A)=\sigma_{\max}/\sigma_{\min}$. Valori molto alti segnalano che una perturbazione piccola può produrre un cambiamento grande lungo certe direzioni.

Con rango carente, la SVD consente di costruire una soluzione ai minimi quadrati di norma minima invertendo solo i valori singolari non nulli. Se si scartano valori piccoli ma positivi, si cambia il problema per contenere l'amplificazione del rumore.

## Dal residuo a un limite sull’errore della soluzione

Per una soluzione approssimata $\widehat x$ di $Ax=b$, il residuo $r=b-A\widehat x$ misura il difetto nelle equazioni. L’errore $e=x-\widehat x$ misura invece la distanza dal vettore esatto. La relazione tra i due dipende da come $A$ deforma le direzioni. Una piccola deviazione nella direzione più schiacciata dalla matrice può lasciare un residuo molto piccolo.

**Derivazione.** Sottrai le equazioni $Ax=b$ e $A\widehat x=b-r$. Si ottiene $Ae=r$. Per $A$ invertibile e per una norma matriciale indotta, $\|e\|\le\|A^{-1}\|\|r\|$. Inoltre $\|b\|=\|Ax\|\le\|A\|\|x\|$. Se $b\ne0$, combinando le disuguaglianze si ricava

$$
\frac{\|x-\widehat x\|}{\|x\|}
\le \|A^{-1}\|\|A\|\frac{\|b-A\widehat x\|}{\|b\|}
=\kappa(A)\frac{\|r\|}{\|b\|}.
$$

Il fattore $\kappa(A)$ è un limite sull’amplificazione, raggiungibile o approssimabile lungo alcune direzioni. Con la norma euclidea è il rapporto fra il massimo e il minimo valore singolare. Cambiare lo stesso residuo da una direzione all’altra può quindi cambiare di molto l’errore risultante.

**Esempio guidato.** Per $A=\operatorname{diag}(1,10^{-3})$ e $b=(1,10^{-3})^\top$, la soluzione è $x=(1,1)^\top$. Se $\widehat x=(1,0{,}99)^\top$, la seconda componente di $r$ è $10^{-5}$, mentre quella dell’errore vale $10^{-2}$. Il rapporto delle norme assolute è $10^3$. Con un residuo di pari entità lungo il primo asse, l’errore sarebbe $10^{-5}$. Nel laboratorio prova a ricostruire $Ae$ dalle due perturbazioni e confronta i valori singolari con il rapporto osservato.

![Su scala logaritmica due residui della stessa grandezza danno errori diversi. Lungo la seconda coordinata, il valore assoluto dell’errore è mille volte il residuo.](/figures/rev-app-condizionamento.svg)

## Prova di sintesi

Un algoritmo numerico produce un risultato insieme a indizi sulla sua affidabilità. In questa prova distingui compatibilità con i dati, sensibilità del problema e regolarità osservata quando una discretizzazione cambia.

## Esercizi


### Esercizio 1. Due sostituzioni

Risolvi il sistema con matrice $A=\begin{pmatrix}2&1\\4&3\end{pmatrix}$ e termine noto $(3,7)$ usando LU senza scambi.

#### Suggerimento

Registra nel fattore inferiore il moltiplicatore con cui elimini l'elemento sotto il primo pivot. Risolvi poi il sistema inferiore prima di quello superiore.

#### Soluzione

L'eliminazione sottrae due volte la prima riga dalla seconda, quindi $U=\begin{pmatrix}2&1\\0&1\end{pmatrix}$ e $L=\begin{pmatrix}1&0\\2&1\end{pmatrix}$. Da $Ly=b$ otteniamo $y=(3,1)$. Poi $Ux=y$ dà $x_2=1$ e $2x_1+1=3$, dunque $x=(1,1)$. Il prodotto $Ax$ restituisce $(3,7)$.

#### Verifica

Il prodotto $LU$ ricostruisce $A$. Usando il vettore trovato, le due righe del sistema originario restituiscono $2+1=3$ e $4+3=7$.

### Esercizio 2. Amplificare una misura

Sia $A=\operatorname{diag}(1,10^{-4})$. Confronta la variazione della soluzione quando la seconda componente di $b$ aumenta di $10^{-5}$.

#### Suggerimento

Le due componenti sono indipendenti. Dividi la perturbazione per il coefficiente diagonale della componente interessata.

#### Soluzione

I valori singolari sono $1$ e $10^{-4}$, perciò $\kappa_2(A)=10^4$. Il sistema lungo il secondo asse divide per $10^{-4}$, quindi la soluzione cambia di $10^{-5}/10^{-4}=0{,}1$ nella seconda componente. La prima è invariata.

#### Verifica

Moltiplicando la variazione trovata $0{,}1$ per $10^{-4}$ si recupera $10^{-5}$. La stessa perturbazione sul primo asse sarebbe amplificata di un fattore uno.

### Esercizio 3. Prova di sintesi · Residuo arbitrariamente piccolo

Confuta «per un sistema lineare con matrice invertibile, un residuo numericamente piccolo garantisce un errore piccolo, indipendentemente dalla matrice». Costruisci una famiglia in dimensione 2 in cui residuo assoluto e relativo tendono entrambi a zero, mentre l'errore relativo resta costante.

#### Suggerimento

Prendi una matrice diagonale con un coefficiente piccolo e scegli il termine noto nella direzione del coefficiente grande. Introduci errore nella direzione restante.

#### Soluzione

Per $0<\varepsilon<1$, scegli $A_\varepsilon=\operatorname{diag}(1,\varepsilon)$ e $b=(1,0)^{\mathsf T}$. La soluzione esatta è $x=(1,0)^{\mathsf T}$. Per $\widehat x=(1,1)^{\mathsf T}$, il residuo $b-A_\varepsilon\widehat x=(0,-\varepsilon)^{\mathsf T}$ ha norma $\varepsilon$, anche relativa a $\|b\|_2=1$. L'errore ha norma 1, anche relativa a $\|x\|_2=1$. L'errore è nella direzione che la matrice comprime di più. In norma 2 il condizionamento vale $1/\varepsilon$, quindi il prodotto fra il condizionamento e il residuo relativo vale 1 per tutta la famiglia.

#### Verifica

Mostra che ogni matrice introdotta è invertibile e specifica i denominatori dei rapporti relativi. Controlla separatamente il limite del residuo e quello dell'errore.

### Esercizio 4. Prova di sintesi · Due velocità di convergenza

Su un problema con riferimento noto, due metodi danno gli errori indicati.

| Passo $h$ | Errore A | Errore B |
| --- | --- | --- |
| $1/4$ | 0,0400 | 0,0500 |
| $1/8$ | 0,0100 | 0,0250 |
| $1/16$ | 0,0025 | 0,0125 |

Stima l'ordine osservato di entrambi. Supponendo che la stessa legge continui, prevedi il primo passo nella sequenza che porta l'errore sotto $0{,}004$. Se A costa quattro volte B per ogni nodo e il numero di nodi è proporzionale a $1/h$, confronta i costi necessari.

#### Suggerimento

Per due raffinamenti successivi usa $p=\log_2(e(h)/e(h/2))$. Prosegui la tabella solo quanto serve per raggiungere la tolleranza.

#### Soluzione

A divide l'errore per 4 a ogni metà del passo, quindi l'ordine osservato è 2. B lo divide per 2, quindi l'ordine osservato è 1. A soddisfa la soglia a $h=1/16$. B dà $0{,}00625$ a $1/32$ e $0{,}003125$ a $1/64$, il primo valore sufficiente. Con costi effettivi proporzionali rispettivamente a $4/h$ e a $1/h$, entrambi costano 64 unità della stessa scala. La previsione richiede che continui il regime osservato. Lo si controlla con una griglia più fine e un riferimento sufficientemente preciso, perché a scale piccole gli arrotondamenti possono cambiare il rapporto.

#### Verifica

Ripeti il rapporto su entrambe le coppie tabulate e mostra il passo precedente a ogni soglia. Il tuo confronto deve usare i costi ai rispettivi passi richiesti.

### Esercizio 5. Prova di sintesi · Una pendenza quasi invisibile

Un laboratorio stima $y=a+b x$ con misure prese molto vicino a $x=1000$ mm. Cambiando il rumore di misura entro la risoluzione, la pendenza stimata varia molto, benché il residuo sui dati resti piccolo. Diagnostica il problema, proponi un calcolo più affidabile e un intervento sperimentale. Spiega come decidere se anche una stima più stabile resta troppo incerta.

#### Suggerimento

Confronta le colonne di $X=(1,x)$ e guarda quante variazioni della pendenza producono differenze osservabili nella piccola finestra di misura.

#### Soluzione

Le colonne sono quasi parallele nella rappresentazione grezza. Centrando le ascisse con $z_i=x_i-\bar x$ si stima $y=\alpha+bz$ e si esplicita che l'informazione sulla pendenza cresce con $\sum_i z_i^2$. QR o SVD evita di formare $X^{\mathsf T}X$ e permette di leggere direzioni scarsamente determinate. Convertire in unità coerenti può aiutare gli arrotondamenti, ma la combinazione $\alpha=a+b\bar x$ può rimanere meglio stimata di $a$ o $b$ presi da soli. Prenderei misure a distanze maggiori, entro il regime lineare, e propagherei la risoluzione del sensore alla variabilità di $b$. Mi serve un intervallo su $b$ abbastanza stretto per la decisione progettuale, ricavato dalla distribuzione del rumore o da perturbazioni ripetute compatibili con essa.

#### Verifica

Distingui l'effetto della rappresentazione numerica da quello della dispersione fisica delle ascisse. Un esito convincente include una prova con perturbazioni piccole e un criterio di tolleranza sulla pendenza.
