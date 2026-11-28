---
id: margini-svm-kernel
area: ai
title: "Margini, SVM e kernel"
summary: "Usa geometria e prodotti scalari per separare esempi lineari e non lineari."
order: 5
prerequisites: ["classificazione-backprop","spazi-map-proiezioni","ottimizzazione-regressione"]
aliases: ["SVM","support vector machine","vettori di supporto","margine","kernel","hinge loss","separazione","XOR"]
objectives: ["Calcolare la distanza orientata da un iperpiano","Scrivere la perdita hinge e interpretare C","Rappresentare XOR tramite una trasformazione di caratteristiche"]
sources:
  - title: "Cambridge University Press, Mathematics for Machine Learning, indice su classificazione e macchine a vettori di supporto"
    url: "https://www.cambridge.org/highereducation/books/mathematics-for-machine-learning/5EE57FD1CFB23E6EB11E130309C7EF98/contents/5168CA74A7C19E811EC2032DBF41BC70"
lab: geometry
preset: intersezioni
---

Un classificatore lineare assegna la classe osservando il lato di un iperpiano. Una macchina a vettori di supporto sceglie il confine considerandone anche la distanza dagli esempi più vicini. La stessa idea può essere applicata a trasformazioni che rendono lineare una separazione curva.

## Distanza e vincoli di margine

Per $w\ne0$, il punteggio è $s(x)=w^\top x+b$ e il confine è $s(x)=0$. Spostarsi di $t$ nella direzione unitaria $w/\|w\|$ cambia il punteggio di $t\|w\|$. La distanza con segno è quindi $s(x)/\|w\|$. Con etichette $y_i\in\{-1,1\}$, il prodotto $y_i s(x_i)$ è positivo per una classificazione corretta.

Se i dati sono separabili, possiamo fissare la scala imponendo $y_i(w^\top x_i+b)\ge1$. Le due rette di livello $s=\pm1$ sono a distanza $2/\|w\|$. Massimizzare questa fascia equivale a minimizzare $\|w\|^2/2$ sotto i vincoli. Nei casi regolari i punti sul bordo determinano i vincoli attivi, perciò cambiare punti lontani può lasciare invariato il confine.

## Violazioni e regolarizzazione

Se ammettiamo scostamenti positivi $\xi_i$ dal margine, imponiamo $y_i s(x_i)\ge1-\xi_i$. All’ottimo ciascuno scostamento costa $\max(0,1-y_i s(x_i))$, la perdita hinge. Una formulazione comune minimizza

$$
\tfrac12\|w\|^2+C\sum_i\max(0,1-y_i s(x_i)).
$$

Con questa convenzione, $C$ grande attribuisce più peso alla penalità degli esempi e può indurre margini più stretti. La scala delle variabili conta perché il modello confronta distanze e norma dei pesi. Si possono stimare centratura e scala sul campione di addestramento.

## Kernel come prodotto scalare

Se trasformiamo gli input in $\phi(x)$ e l’algoritmo usa i prodotti scalari tra coppie, possiamo valutare direttamente $K(x,z)=\phi(x)^\top\phi(z)$. Un kernel valido produce una matrice di Gram semidefinita positiva per ogni insieme finito. Il polinomiale di grado due $K(x,z)=(1+x^\top z)^2$ contiene costanti, interazioni e quadrati. Il gaussiano $K(x,z)=\exp(-\gamma\|x-z\|^2)$, con $\gamma>0$, dà somiglianza uno a punti coincidenti e decresce con la distanza.

Nel caso XOR con $x_1,x_2\in\{-1,1\}$, assegniamo $+1$ alle coppie con gli stessi segni. La caratteristica $\phi(x)=x_1x_2$ vale esattamente $+1$ in questi casi e $-1$ negli altri. La soglia zero separa le due classi nella nuova coordinata. Nelle coordinate originali le diagonali opposte condividono il punto medio, quindi la separazione lineare è impossibile.

## Esempio guidato

Su una retta i negativi si trovano a $-3$ e $-1$, i positivi a $2$ e $5$. La soglia di massimo margine è il punto medio dei due elementi più vicini di classe opposta, cioè $0{,}5$. Il margine geometrico a ciascun lato vale $1{,}5$. Il punteggio $s(x)=\tfrac23 x-\tfrac13$ manda $-1$ a $-1$ e $2$ a $1$, la scala richiesta dai vincoli.

![Schema della stessa geometria in due dimensioni. La retta centrale ha punteggio zero e le due parallele passano per i vettori di supporto.](/figures/app-svm.svg)

Nel laboratorio di geometria aggiungi due punti a ciascun livello $x=-1$, $x=0{,}5$ e $x=2$. Usali per costruire tre rette verticali. Misurare la distanza orizzontale dal livello centrale chiarisce come il margine dipende dai due livelli più vicini.

## Esercizi

### Esercizio 1. Distanza e segno

Per $s(x)=3x_1+4x_2-10$, calcola la distanza con segno del punto $(2,3)$ e il margine orientato se la sua etichetta è $-1$.

#### Suggerimento

Calcola $s(x)$, dividi per la lunghezza del vettore normale e moltiplica per l'etichetta solo per il margine orientato.

#### Soluzione

Il punteggio è $6+12-10=8$ e la norma di $w=(3,4)$ vale $5$. La distanza con segno è $8/5=1{,}6$. L’etichetta $-1$ inverte il segno, quindi il margine orientato è $-1{,}6$. Il punto è classificato dal lato opposto alla sua etichetta.

#### Verifica

Togliendo al punto $(2,3)$ il vettore $\tfrac{8}{25}(3,4)$ si arriva a $(26/25,43/25)$, che soddisfa $s=0$. Lo spostamento ha norma $8/5$.

### Esercizio 2. Calcolare gli scostamenti

Tre esempi hanno coppie (etichetta, punteggio) $(1,0{,}8)$, $(-1,0{,}2)$ e $(1,2)$. Calcola la perdita hinge totale.

#### Suggerimento

Prima di sommare calcola il deficit di ciascun margine funzionale rispetto a uno e prendi solo la parte positiva.

#### Soluzione

I prodotti etichetta-punteggio sono $0{,}8,-0{,}2,2$. Gli scostamenti sono $\max(0,0{,}2)=0{,}2$, $\max(0,1{,}2)=1{,}2$ e $\max(0,-1)=0$. La somma vale $1{,}4$. Il primo esempio è dal lato corretto ma dentro la fascia, il secondo è dal lato errato e il terzo soddisfa il vincolo con margine.

#### Verifica

Soltanto la coppia $(-1,0{,}2)$ è dal lato sbagliato: è anche l'unica con perdita superiore a uno. La coppia con score $2$ non contribuisce.

### Esercizio 3. Un prodotto senza costruire le caratteristiche

Con $x=(1,2)$ e $z=(3,-1)$, calcola $K(x,z)=(1+x^\top z)^2$ e controlla il risultato espandendo i termini lineari e quadratici.

#### Suggerimento

Espandi $(1+u+v)^2$ dopo aver separato i due contributi del prodotto scalare. Tieni distinto il termine misto.

#### Soluzione

$x^\top z=3-2=1$, quindi $K=4$. Posti $u=x_1z_1=3$ e $v=x_2z_2=-2$, l’espansione è $1+2u+2v+u^2+2uv+v^2=1+6-4+9-12+4=4$. I coefficienti $2$ provengono dal quadrato del binomio esteso. Per ottenere la relativa mappa esplicita si scalano le caratteristiche lineari e il prodotto incrociato con $\sqrt2$.

#### Verifica

Scambiare $x$ e $z$ lascia invariati $u$ e $v$, quindi $K(z,x)=K(x,z)=4$, coerente con la simmetria di un prodotto scalare.
