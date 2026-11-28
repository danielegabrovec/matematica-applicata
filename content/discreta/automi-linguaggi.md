---
id: automi-linguaggi
area: discreta
title: "Automi, linguaggi regolari e limiti dei modelli finiti"
summary: "Modella sequenze di eventi con automi deterministici, costruisci stati prodotto e distingui memoria finita da memoria non limitata."
order: 3.5
prerequisites: ["grafi-algoritmi","relazioni-ordini-reticoli"]
aliases: ["DFA", "automa finito", "linguaggio regolare", "espressione regolare", "stato pozzo", "prodotto di automi", "pumping lemma"]
objectives: ["Acquisire una semantica precisa di stato e accettazione", "Tradurre proprietà di stringhe in tabelle di transizione", "Usare stati prodotto e argomenti di memoria per confrontare modelli"]
sources:
  - title: "Rosen, Discrete Mathematics and Its Applications, indice McGraw Hill"
    url: "https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html"
  - title: "MIT OpenCourseWare, Automata, Computability, and Complexity"
    url: "https://ocw.mit.edu/courses/6-045j-automata-computability-and-complexity-spring-2011/"
---

## Che cosa ricorda uno stato

Un alfabeto $\Sigma$ è un insieme finito di simboli e una parola è una sequenza finita su quell'alfabeto. Indichiamo con $\varepsilon$ la parola vuota e con $\Sigma^*$ l'insieme di tutte le parole finite. Un linguaggio è un sottoinsieme di $\Sigma^*$. Per esempio, sull'alfabeto $\{0,1\}$ l'insieme delle parole che terminano con $01$ contiene $01$ e $11001$ e lascia fuori la parola vuota.

Un automa a stati finiti deterministico (DFA) contiene un insieme finito di stati $Q$, un alfabeto $\Sigma$, uno stato iniziale $s_0$, un insieme $F$ di stati accettanti e una funzione totale $\delta:Q\times\Sigma\to Q$. Per ciascuna coppia stato-simbolo esiste una sola transizione. L'automa legge tutta la parola da sinistra a destra, poi la accetta se lo stato finale appartiene a $F$. Un cerchio doppio indica uno stato accettante. Una freccia priva di stato sorgente indica lo stato iniziale.

Per riconoscere le parole che terminano con $01$ bastano tre stati. Definisci $S$ quando il suffisso rilevante è vuoto, $Z$ quando l'ultimo simbolo è $0$, $F$ quando gli ultimi due sono $01$. Lo stato $F$ è l'unico accettante.

| Stato | Legge 0 | Legge 1 |
| --- | --- | --- |
| $S$ | $Z$ | $S$ |
| $Z$ | $Z$ | $F$ |
| $F$ | $Z$ | $S$ |

Per giustificare la tabella, verifica l'invariante dichiarato dagli stati dopo ogni prefisso. Inizialmente vale $S$. Se l'ultimo simbolo appena letto è $0$, il nuovo stato è sempre $Z$. Se è $1$, si arriva in $F$ soltanto se in precedenza si era in $Z$. La tabella realizza esattamente queste regole.

## Operazioni sui linguaggi e prodotto

L'automa prodotto ricorda una coppia di stati $(p,q)$ e, a ogni simbolo, aggiorna entrambe le coordinate. Due condizioni devono valere insieme? La coppia è accettante quando lo sono entrambi i componenti. Basta invece che ne valga una se accetti la coppia con almeno un componente accettante. Per il complemento di un DFA completo si scambiano stati accettanti e non accettanti. Se mancano transizioni, prima si può introdurre uno stato pozzo di rifiuto che torna sempre a sé stesso.

Un'espressione regolare matematica denota un linguaggio costruito con unione, concatenazione e stella. La stella ammette zero o più ripetizioni. L'espressione $(0\mid1)^*01$ descrive il caso precedente. Molti motori di espressioni regolari offrono anche estensioni oltre il modello matematico, per esempio riferimenti a gruppi catturati. La definizione formale usa le tre operazioni qui descritte.

## Una memoria finita ha un limite

Il linguaggio $\{0^n1^n:n\ge0\}$ richiede che prima arrivino tutti gli zeri, poi un numero esattamente uguale di uno. Se un DFA avesse $m$ stati, gli $m+1$ prefissi $\varepsilon,0,\ldots,0^m$ dovrebbero occupare almeno due volte lo stesso stato. Siano $0^i$ e $0^j$ con $i<j$ questi prefissi. Se si aggiunge $1^i$ a entrambi, il DFA percorre la stessa sequenza di stati finali a partire dallo stato comune. Eppure $0^i1^i$ deve essere accettata e $0^j1^i$ rifiutata. La contraddizione mostra che il linguaggio non è regolare. Una pila o un contatore non limitato permettono di esprimere memoria ulteriore.

## Esercizi

### Esercizio 1. Un numero pari di uno

Costruisci un DFA che accetta stringhe binarie con numero pari di simboli $1$. Eseguilo sulla parola $10110$ e sulla parola vuota.

#### Suggerimento

Per ogni simbolo, chiediti se la parità cambia oppure resta uguale. Il conteggio prima del primo simbolo è zero.

#### Soluzione

Bastano gli stati $P$ e $D$ perché l'informazione necessaria è la parità. $P$ è iniziale e accettante. Lo $0$ lascia invariato lo stato, l'$1$ lo cambia. La traccia per $10110$ è $P\to D\to D\to P\to D\to D$. Lo stato finale è $D$, quindi la parola è rifiutata. La parola vuota lascia l'automa nello stato iniziale $P$ e viene accettata.

![Automa a due stati per la parità con transizioni etichettate e traccia della parola 10110](/figures/dig-automa-parita.svg)

#### Verifica

Nella parola $10110$ si contano tre simboli $1$. Il numero è dispari, come indica lo stato finale $D$. Con la parola vuota gli uno sono zero e lo stato resta $P$.

### Esercizio 2. Due condizioni simultanee

Costruisci il prodotto che impone parità degli uno e suffisso $01$. Verifica con la tabella se $101$ e $11101$ sono accettate. Qual è la sola coppia accettante?

#### Suggerimento

Per ogni bit aggiorna entrambe le componenti dello stato. La coppia accettante deve rispettare entrambe le condizioni.

#### Soluzione

Gli stati sono le sei coppie fra $\{P,D\}$ e $\{S,Z,F\}$. La coppia iniziale è $(P,S)$ e l'unica accettante è $(P,F)$. Per $101$, la traccia è $(P,S)\to(D,S)\to(D,Z)\to(P,F)$, quindi la parola è accettata. Per $11101$ ci sono quattro uno e il suffisso è $01$. La traccia è $(P,S)\to(D,S)\to(P,S)\to(D,S)\to(D,Z)\to(P,F)$. Anche la seconda parola è accettata.

#### Verifica

Le due parole terminano in $01$ e contengono rispettivamente due e quattro uno. Per confronto, $1101$ ha lo stesso suffisso e tre uno, quindi il prodotto la rifiuta.

### Esercizio 3. Rifiutare una coppia adiacente

Costruisci un automa che accetta tutte le parole prive della sottostringa $11$. Spiega perché uno stato di rifiuto, una volta raggiunto, deve restare tale per ogni simbolo successivo.

#### Suggerimento

Distingui tre situazioni: ultimo simbolo diverso da $1$, ultimo simbolo uguale a $1$ e violazione già osservata.

#### Soluzione

Usa lo stato iniziale $A$, in cui non c'è un $1$ finale, e lo stato $B$, in cui l'ultimo simbolo è $1$. Entrambi sono accettanti. Da $A$, con $0$ si resta in $A$ e con $1$ si va a $B$. Da $B$, con $0$ si torna ad $A$ e con $1$ si va allo stato pozzo $X$. $X$ ricorda che è già comparsa una coppia $11$. Aggiungere altri simboli lascia la coppia all'interno della parola, quindi ogni transizione da $X$ torna a $X$.

#### Verifica

La parola $1010$ alterna $A,B,A,B,A$ e viene accettata. Con $110$ si entra in $X$ al secondo simbolo e lo zero finale non cambia l'esito.
