---
id: superfici-gradiente
area: analisi-2
title: "Superfici, gradiente e ottimi"
summary: "Curve di livello, piani tangenti, Jacobiano e Hessiana, con un laboratorio di sezioni in 3D."
order: 1
prerequisites: ["derivate-taylor","vettori-rette-piani","spazi-map-proiezioni"]
aliases: ["gradiente","∇","\\nabla","Jacobiano","Hessiana","derivata parziale","piano tangente","Lagrange","curva di livello"]
objectives: ["Collegare superfici, sezioni e curve di livello","Calcolare gradiente, Jacobiano e approssimazione lineare","Verificare minimi liberi e candidati vincolati"]
sources:
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
  - title: "MIT OpenCourseWare, Multivariable Calculus"
    url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/syllabus/"
lab: graph
preset: superficie
---

## Da due coordinate a una superficie

Per una funzione $f(x,y)$, il grafico è l'insieme dei punti $(x,y,f(x,y))$ nello spazio. Fissare $y=c$ produce la sezione $x\mapsto f(x,c)$. Fissare l'altezza $h$ produce sul piano $xy$ la curva di livello $f(x,y)=h$. Per $f(x,y)=x^2+y^2$, le sezioni verticali parallele agli assi sono parabole e le curve di livello a quota $h>0$ sono circonferenze di raggio $\sqrt h$.

## Differenziare in più direzioni

Una derivata parziale cambia una coordinata alla volta. Se $f$ è differenziabile, il gradiente $(f_x,f_y)$ rappresenta la sua approssimazione lineare: vicino a $(a,b)$ il valore è circa $f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$. La derivata nella direzione unitaria $u$ vale $\nabla f\cdot u$. Se $\nabla f\ne0$, il prodotto scalare è massimo scegliendo $u$ nel verso del gradiente, e lungo una curva di livello regolare è zero.

Per una funzione vettoriale $F$ il Jacobiano $J_F$ ha come righe i gradienti delle componenti. La composizione differenzia con un prodotto di Jacobiani. La matrice delle derivate seconde di una funzione scalare è l'Hessiana. In un punto critico interno, con continuità delle derivate seconde, una Hessiana definita positiva dà un minimo locale stretto e una indefinita un punto di sella.

## Laboratorio

Traccia $z=x^2+y^2$. Usa il controllo della sezione per fissare $y=1$. Per confrontare con il livello $z=4$, aggiungi una superficie con formula costante $4$. Sul piano $xy$, il primo dà $x^2+y^2=4$ e la seconda un taglio che ha quota $x^2+1$. Trova i punti comuni risolvendo $x^2+1=4$ e verifica sul grafico $x=\pm\sqrt3$.

## Prova di sintesi

In più dimensioni una direzione può nascondere il comportamento che appare in un'altra. Combina controlli lungo curve, geometria dei livelli e vincoli di progetto.

## Esercizi


### Esercizio 1. Piano tangente

Trova il piano tangente a $f(x,y)=x^2+y^2$ sopra $(1,2)$.

#### Suggerimento

Calcola separatamente la quota del punto e le due pendenze coordinate. Ognuna moltiplica lo spostamento nella sua direzione.

#### Soluzione

Il punto sulla superficie ha quota $5$. Le derivate parziali sono $2x$ e $2y$, che nel punto valgono $2$ e $4$. Il piano è $z=5+2(x-1)+4(y-2)=2x+4y-5$. Sostituendo $(1,2)$ si ritrova $z=5$.

#### Verifica

Con $x=1+h$ e $y=2+k$, lo sviluppo esatto dà $5+2h+4k+h^2+k^2$. Il piano conserva la parte costante e quella lineare. L'errore è di ordine quadratico nello spostamento.

### Esercizio 2. Ottimo lungo una retta

Minimizza $f(x,y)=x^2+y^2$ con il vincolo $x+y=4$.

#### Suggerimento

Puoi eliminare $y$ oppure cercare la circonferenza centrata nell'origine che tocca per prima la retta.

#### Soluzione

Sostituiamo $y=4-x$: otteniamo $x^2+(4-x)^2=2(x-2)^2+8$, che è minimo in $(2,2)$ e vale $8$. Con i moltiplicatori di Lagrange, il gradiente della funzione $(2x,2y)$ deve essere parallelo al gradiente del vincolo $(1,1)$. Segue $x=y$, in accordo con la soluzione.

![La prima circonferenza che tocca la retta la incontra in (2, 2). Il valore della funzione è il quadrato della distanza.](/figures/lettura-vincolo.svg)

#### Verifica

L'identità $2(x^2+y^2)=(x+y)^2+(x-y)^2$ dà $x^2+y^2\ge8$ su tutto il vincolo. L'uguaglianza richiede $x=y$, quindi il minimo è globale e unico.

### Esercizio 3. Prova di sintesi · Un minimo che gli assi non vedono

Confuta «se una funzione ha un minimo stretto lungo ciascuno dei due assi in origine, allora ha un minimo locale nel piano». Usa una funzione polinomiale e spiega come la sua Hessiana aiuti a individuare la direzione mancante.

#### Suggerimento

Confronta il valore di $x^2+y^2-3xy$ lungo gli assi con quello lungo $x=y$.

#### Soluzione

Per $f(x,y)=x^2+y^2-3xy$ lungo entrambi gli assi rimane un quadrato, quindi l'origine è il minimo stretto di ciascuna restrizione. Sulla diagonale $f(t,t)=-t^2<0$ per $t\ne0$, e il minimo nel piano è smentito. La Hessiana è $H=\begin{pmatrix}2&-3\\-3&2\end{pmatrix}$: ha autovalori $-1$ e 5 nelle direzioni $(1,1)$ e $(1,-1)$. È indefinita e la prima direzione spiega il calo ignorato dai due assi.

#### Verifica

Trova valori sia sopra sia sotto $f(0,0)$ arbitrariamente vicini. Nei tuoi calcoli conserva il termine misto.

### Esercizio 4. Prova di sintesi · Muoversi senza cambiare quota

Nella mappa dei livelli di $f(x,y)=x^2+4y^2$, il punto $P=(2,1)$ appartiene al livello 8. Usa la figura per prevedere il verso di crescita e una direzione tangente. Poi calcola la direzione esatta e distingui il moto rettilineo tangente dal moto a quota costante.

![Famiglia di ellissi concentriche per livelli crescenti, punto P e retta tangente.](/figures/sintesi-livelli.svg)

#### Suggerimento

Il gradiente è normale alla curva. Calcola $f(P+t v)$ per una direzione $v$ il cui prodotto scalare con il gradiente è zero.

#### Soluzione

I livelli crescono verso l'esterno. $\nabla f(P)=(4,8)$ punta fuori dall'ellisse. Un vettore tangente è $v=(-2,1)$ perché il prodotto scalare è $-8+8=0$. Lungo la retta $P+tv$ si ottiene $f(P+tv)=8+8t^2$, quindi la quota è costante solo al primo ordine. Per seguirla esattamente posso percorrere l'ellisse $x=\sqrt8\cos\theta$, $y=\sqrt2\sin\theta$, che passa per $P$ quando $\theta=\pi/4$.

#### Verifica

Controlla il prodotto scalare e sostituisci sia la retta sia la parametrizzazione nella formula. Indica quale risultato è locale al primo ordine.

### Esercizio 5. Prova di sintesi · Ripartire un carico

Due moduli condividono un carico totale di 3 unità, con quote $x,y\ge0$. Un modello di dissipazione è $D=x^2+2y^2$. Trova la ripartizione ottima e spiega come cambia la procedura se il primo modulo ha capacità massima $x\le1{,}5$. Identifica un'ipotesi fisica da verificare prima di applicare il risultato.

#### Suggerimento

Elimina $y$ con l'equazione del carico totale. Il dominio dopo la sostituzione è un segmento, con bordi che possono cambiare.

#### Soluzione

Sul segmento $y=3-x$ si ha $D=3x^2-12x+18=3(x-2)^2+6$. Senza capacità aggiuntiva il minimo è $(2,1)$ e il costo è 6. Con $x\le1{,}5$ il minimo non vincolato è inaccessibile. La funzione decresce sull'intero segmento ammesso, quindi scelgo $(1{,}5,1{,}5)$ e ottengo $6{,}75$. La procedura controlla il minimo interno e i bordi, anche se la forma quadratica consente qui una lettura diretta. Verificherei che la dissipazione di un modulo non dipenda dal carico dell'altro e che il modello sia valido vicino alla capacità massima.

#### Verifica

Usa la stessa equazione di bilancio in entrambi gli scenari. Il conto deve mostrare perché il secondo ottimo è al bordo e perché la dissipazione minima cresce.
