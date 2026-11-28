---
id: insiemi-intervalli
area: basi
title: "Insiemi, simboli e intervalli"
summary: "Leggere la notazione matematica e tradurre condizioni in punti sulla retta reale."
order: 0
prerequisites: []
aliases: ["insiemi","∈","∪","∩","∅","intervallo","sottoinsieme","complementare","retta numerica"]
objectives: ["Tradurre insiemi descritti da condizioni in intervalli","Combinare condizioni con unione, intersezione e complementare","Leggere estremi inclusi ed esclusi su una retta"]
sources:
  - title: "Apogeo Education, indice di Matematica di base di Tommei"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Zanichelli, indice Bigatti e Robbiano"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
  - title: "Zanichelli, anteprima Matematica Zero"
    url: "https://staticmy.zanichelli.it/catalogo/assets/a01.9788808620262.pdf"
---

## Dagli oggetti ai simboli

Un insieme raccoglie oggetti, detti elementi. Scriviamo $2\in A$ per dire che $2$ appartiene ad $A$. Scriviamo $A\subseteq B$ se ogni elemento di $A$ appartiene anche a $B$. Per esempio, $\{2\}\subseteq\{1,2,3\}$, mentre $2\in\{1,2,3\}$. Le parentesi graffe cambiano l'oggetto. La scrittura $\{x\in\mathbb R : x\ge2\}$ definisce un insieme tramite una condizione.

L'unione $A\cup B$ contiene chi appartiene almeno a uno dei due insiemi. L'intersezione $A\cap B$ contiene chi appartiene a entrambi. La differenza $A\setminus B$ conserva gli elementi di $A$ che sono fuori da $B$. Se parti da un universo fissato $U$, il complementare di $A$ è $U\setminus A$. Fissare l'universo conta. Il complementare dei pari negli interi è l'insieme dei dispari, mentre nei reali comprende anche $1/2$.

## Intervalli sulla retta

L'intervallo $[a,b)$ comprende tutti gli $x$ con $a\le x<b$. La parentesi quadra include l'estremo e quella tonda lo esclude. Si usa sempre la tonda accanto a $-\infty$ e $+\infty$, perché indicano assenza di un limite finito. Sulla retta disegniamo un punto pieno per un valore incluso e vuoto per un valore escluso.

Per trovare l'intersezione di $[-2,5]$ e $[1,+\infty)$ basta soddisfare entrambe le condizioni. Il secondo intervallo alza la soglia a $1$, e il primo conserva il limite superiore $5$. Il risultato è $[1,5]$. Per l'unione cerchiamo invece i valori ammessi da almeno uno. Gli intervalli si sovrappongono e insieme coprono $[-2,+\infty)$.

## Esercizi

### Esercizio 1. Leggere una condizione doppia

Esprimi $-3<x\le2$ come intervallo e indica se $-3,0,2,3$ vi appartengono.

#### Suggerimento

Leggi separatamente il confronto da sinistra e quello da destra. Una parentesi quadra corrisponde a un'uguaglianza ammessa.

#### Soluzione

L'intervallo è $(-3,2]$. Il vincolo è stretto in $-3$, quindi quel punto è escluso. Zero è tra gli estremi, e $2$ è ammesso dall'uguaglianza. Il numero $3$ supera il limite superiore.

#### Verifica

Nei punti di confine, $x=-3$ rende falso $-3<x$ e $x=2$ rende vero $x\le2$. Il punto intermedio zero soddisfa entrambi i confronti. Le parentesi devono quindi avere due forme diverse.

### Esercizio 2. Sovrapporre due segmenti

Siano $A=[-1,3)$ e $B=(1,4]$. Trova $A\cap B$ e $A\cup B$.

#### Suggerimento

Sulla retta, segna gli estremi di entrambi gli intervalli. Per l'intersezione conserva solo ciò che è stato segnato due volte.

#### Soluzione

Per l'intersezione occorre rispettare insieme $-1\le x<3$ e $1<x\le4$. Le condizioni più restrittive danno $1<x<3$, quindi $A\cap B=(1,3)$. Per l'unione basta appartenere a uno dei due. Il primo include $-1$, il secondo include $4$, e l'intersezione copre il passaggio fra loro. L'unione è $[-1,4]$.

![Tre rette allineate mostrano gli intervalli A e B e, sotto, il tratto aperto fra uno e tre della loro intersezione.](/figures/fond-insiemi-intervalli.svg)

#### Verifica

I punti $1$ e $3$ sono nella loro unione ma non nell'intersezione. Il punto $1$ appartiene solo ad $A$, il punto $3$ solo a $B$. Il punto $2$ è in entrambi. Queste prove distinguono le parentesi aperte dell'intersezione dai confini inclusi dell'unione.

### Esercizio 3. Escludere un intervallo chiuso

Trova il complementare di $[-2,2]$ in $\mathbb R$ e spiegalo con il valore assoluto.

#### Suggerimento

Togli dalla retta un segmento con entrambi gli estremi inclusi. Per quali distanze da zero rimane ancora un punto?

#### Soluzione

Fuori da $[-2,2]$ si ha $x<-2$ oppure $x>2$. Nessuno dei due estremi resta incluso. Il complementare è $(-\infty,-2)\cup(2,+\infty)$. Siccome $|x|$ è la distanza di $x$ da zero, la stessa condizione è $|x|>2$.

#### Verifica

I valori $-2,0,2$ appartengono al segmento tolto e danno tutti $|x|\le2$. I valori $-3$ e $3$ restano e hanno distanza tre. Le due condizioni $|x|\le2$ e $|x|>2$ coprono la retta senza sovrapporsi.
