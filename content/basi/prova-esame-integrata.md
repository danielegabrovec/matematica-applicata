---
id: prova-esame-integrata
area: basi
title: "Prova integrata di algebra e analisi"
summary: "Un problema di calibrazione che collega dominio, disequazioni, sistemi, derivate e accumulo."
order: 10
prerequisites: ["verifica-fondamenti","tecniche-integrali","determinanti-inverse"]
aliases: ["prova d'esame","esame misto","calibrazione","problema trasversale","studio di funzione","matrice inversa"]
objectives: ["Impostare e verificare una disequazione con radicale e denominatore","Ricavare i coefficienti di un modello da un sistema lineare","Controllare estremi e accumulo di un segnale dallo stesso modello"]
sources:
  - title: "Esculapio, indice di Matematica di base di Bigatti e Tamone"
    url: "https://drive.google.com/file/d/1KHKccNCU2cK6tBBpFVVYrC5C4PgL7OuW/view?usp=sharing"
  - title: "Zanichelli, Matematica di base di Bigatti e Robbiano"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: graph
---

## Dati e obiettivi

Una postazione legge un indicatore di qualità e misura la velocità di un carrello. I primi due esercizi ricavano i parametri ammissibili e il modello dai dati. Gli ultimi due esaminano il movimento con quel modello. I tempi sono espressi in secondi e le velocità in metri al secondo.

## Metodo di verifica

Per la parte algebrica, conserva le condizioni di esistenza e sostituisci la soluzione nell'espressione o nel sistema originario. Per la parte di analisi, registra i candidati a estremo, controlla il segno e confronta un risultato integrale con una stima geometrica semplice. I controlli illustrati completano ciascun passaggio.

## Esercizi

### Esercizio 1. Soglia e dominio di una lettura

L'indicatore è $G(x)=\sqrt{4-x}/(x-1)$. Trova il dominio reale e i valori per cui $G(x)\ge1$.

#### Suggerimento

Interseca la condizione sul radicando con quella sul denominatore. Decidi su quale lato di $1$ la lettura può essere positiva prima di elevare al quadrato.

#### Soluzione

La radice richiede $x\le4$ e il denominatore impone $x\ne1$. Quindi il dominio è $(-\infty,1)\cup(1,4]$. Per $x<1$ il rapporto è negativo, perciò ci concentriamo su $1<x\le4$. Lì il denominatore è positivo e la disequazione diventa $\sqrt{4-x}\ge x-1$. Entrambi i membri sono non negativi e il quadrato è equivalente. Sviluppando si ottiene $x^2-x-3\le0$. Le radici sono $(1-\sqrt{13})/2$ e $(1+\sqrt{13})/2$. Intersecando l'intervallo fra loro con $(1,4]$ troviamo $(1,(1+\sqrt{13})/2]$.

#### Verifica

$x=2$ è ammesso e $G(2)=\sqrt2\ge1$. A $x=3$ la funzione vale $1/2$. All'estremo superiore del risultato il quadrato dà uguaglianza, e i due membri prima del quadrato sono non negativi. Il punto $1$ rimane escluso.

### Esercizio 2. Ricavare una velocità da due misure

Un modello per la velocità è $v(t)=at^2+bt^3$. Le letture sono $v(1)=2$ e $v(2)=4$. Determina i coefficienti e mostra l'unicità.

#### Suggerimento

Sostituisci ciascun istante nel modello per ottenere una riga del sistema. Per l'unicità controlla se le righe sono indipendenti.

#### Soluzione

Le misure danno $a+b=2$ e $4a+8b=4$. La matrice dei coefficienti ha determinante $1\cdot8-4\cdot1=4$, diverso da zero. Sottraendo quattro volte la prima equazione dalla seconda otteniamo $4b=-4$, quindi $b=-1$ e $a=3$. Il modello è $v(t)=t^2(3-t)$.

#### Verifica

Con $(a,b)=(3,-1)$ la prima lettura vale $3-1=2$ e la seconda $12-8=4$. Il residuo del sistema è nullo. Se entrambe le letture fossero allo stesso istante, le righe della matrice sarebbero uguali e il determinante sarebbe zero.

### Esercizio 3. Massimo e spazio percorso

Usa il modello dell'esercizio 2 su $[0,3]$. Trova il massimo della velocità e lo spazio percorso.

#### Suggerimento

Cerca gli estremi interni con la derivata e controlla anche i due bordi. Per lo spazio, chiediti se la velocità diventa mai negativa.

#### Soluzione

La derivata è $v'(t)=6t-3t^2=3t(2-t)$. È positiva su $(0,2)$ e negativa su $(2,3)$. La velocità vale zero ai due estremi e il massimo è $v(2)=4$. Nell'intero intervallo $v(t)\ge0$, quindi la distanza è l'integrale della velocità. Una primitiva è $t^3-t^4/4$. Ne segue $[t^3-t^4/4]_0^3=27-81/4=27/4$ metri.

![La curva di velocità culmina a quattro metri al secondo in due secondi. L'area evidenziata fino a tre secondi vale ventisette quarti di metro.](/figures/fond-prova-esame-integrata.svg)

#### Verifica

L'area è positiva e minore del rettangolo di altezza $4$ e base $3$. La velocità media è $(27/4)/3=9/4$ metri al secondo, compresa fra zero e quattro.

### Esercizio 4. Per quanto tempo il carrello supera una soglia

Usando lo stesso modello, trova quando $v(t)\ge2$ per $t\in[0,3]$.

#### Suggerimento

Sottrai la soglia. Cerca un punto noto dove la differenza è zero e usalo per ridurre il grado del polinomio.

#### Soluzione

Portiamo due a sinistra. $v(t)-2=-t^3+3t^2-2$ si annulla in $t=1$. Fattorizzando troviamo $v(t)-2=-(t-1)(t^2-2t-2)$. Le altre radici sono $1-\sqrt3$ e $1+\sqrt3$, di cui solo la seconda appartiene a $[0,3]$. La velocità cresce fino a $2$ e poi decresce, quindi è almeno due fra i due incroci, estremi inclusi. Il risultato è $[1,1+\sqrt3]$.

#### Verifica

$t=2$ è fra gli estremi e dà $v(2)=4$. Entrambi i tempi estremi rendono nullo un fattore di $v(t)-2$. La finestra ha durata $\sqrt3$ secondi, minore dei tre secondi osservati.
