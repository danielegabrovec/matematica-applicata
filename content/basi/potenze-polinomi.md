---
id: potenze-polinomi
area: basi
title: "Potenze, radicali e polinomi"
summary: "Riscrivere espressioni senza perdere il dominio, scomporre polinomi e usare il piano complesso."
order: 2
prerequisites: ["numeri-proporzioni"]
aliases: ["radicale","potenza","prodotti notevoli","Ruffini","numero complesso","i","valore assoluto"]
objectives: ["Applicare le regole delle potenze con le ipotesi necessarie","Scomporre polinomi e semplificare espressioni razionali","Calcolare modulo e coniugato di numeri complessi"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
  - title: "Università di Pisa, materiali per i precorsi"
    url: "https://pagine.dm.unipi.it/gobbino/Home_Page/AD_Precorsi.html"
lab: calculator
preset: complessi
---

## Potenze e radici

Per un intero positivo $n$, $a^n$ è il prodotto di $n$ copie di $a$. Se $a\ne0$, poniamo $a^0=1$ e $a^{-n}=1/a^n$. Moltiplicare due potenze con la stessa base somma gli esponenti. Elevare una potenza a un'altra li moltiplica. Queste regole discendono dal conteggio dei fattori e dall'inversione per esponenti negativi.

Per $x\ge0$, $\sqrt x$ è l'unico numero non negativo il cui quadrato è $x$. Di conseguenza $\sqrt{x^2}=|x|$ per ogni reale $x$. La radice cubica reale è definita anche sui negativi. Con esponenti razionali su base positiva, $a^{p/q}=\sqrt[q]{a^p}$ quando $q>0$.

## Polinomi ed espressioni razionali

Prima di trasformare un'espressione con denominatori o radici, scrivi l'insieme dei valori consentiti. Un polinomio in $x$ è una somma finita di termini $a_kx^k$ con $k$ intero non negativo. Il grado di un polinomio non nullo è il massimo indice con coefficiente non nullo.

Due scomposizioni frequenti sono $(a+b)^2=a^2+2ab+b^2$ e $a^2-b^2=(a-b)(a+b)$. Il teorema del resto dice che la divisione di $p(x)$ per $x-c$ lascia resto $p(c)$. Se $p(c)=0$, la divisione produce un fattore esatto. Per esempio, $p(x)=x^3-4x$ ha $p(2)=0$ e si scompone in $x(x-2)(x+2)$.

## Esempio guidato

Considera $(x^2-9)/(x-3)$. Il denominatore impone $x\ne3$. Scomponendo il numeratore otteniamo $(x-3)(x+3)$. Per ogni $x\ne3$ il rapporto vale $x+3$. La retta riassume i valori, con un punto escluso in $(3,6)$: una semplificazione algebrica conserva il dominio originario.

## Numeri complessi

Introduciamo $i$ con $i^2=-1$. Ogni complesso si scrive $z=a+bi$ con $a,b$ reali. Nel piano complesso corrisponde al punto $(a,b)$. Il coniugato è $\overline z=a-bi$ e il modulo è $|z|=\sqrt{a^2+b^2}$. Vale $z\overline z=|z|^2$, perciò nella divisione per un complesso non nullo moltiplicare numeratore e denominatore per il coniugato rende reale il denominatore.

## Dalla regola al calcolo

In $(-2)^4$, la parentesi indica che la base è $-2$ e il risultato è $16$. In $-2^4$, la potenza si calcola prima del segno esterno e il risultato è $-16$. Un esponente negativo inverte il valore della potenza. Per esempio, $2^{-3}=1/8$. Per ogni $x$ reale vale $\sqrt{x^2}=|x|$, perché la radice quadrata sceglie il valore non negativo.

Per scomporre un polinomio cerca prima un fattore comune, come in $6x^3-9x^2=3x^2(2x-3)$. Per $6x^2+7x-3$, cerca invece due interi con somma $7$ e prodotto $6(-3)=-18$. Troviamo $9$ e $-2$ e riscriviamo il termine centrale. Il raggruppamento fa emergere un fattore comune.

$$
6x^2+9x-2x-3=3x(2x+3)-(2x+3)=(3x-1)(2x+3).
$$

Sviluppando l'ultimo prodotto ritroviamo $6x^2+7x-3$. Se i fattori interi non emergono, puoi usare il discriminante nel capitolo sulle equazioni per cercare le radici reali.

## Esercizi

### Esercizio 1. Dominio e semplificazione

Semplifica $(x^2-4)/(x^2+x-6)$ registrando il dominio.

#### Suggerimento

Scomponi prima il denominatore e annota gli zeri. Solo dopo confronta i fattori con quelli del numeratore.

#### Soluzione

Il denominatore si scompone in $(x+3)(x-2)$, quindi $x\ne-3$ e $x\ne2$. Il numeratore è $(x-2)(x+2)$. Sul dominio possiamo cancellare $x-2$ e otteniamo $(x+2)/(x+3)$. In particolare a $x=2$ la forma ridotta avrebbe un valore, mentre la forma di partenza resta indefinita.

#### Verifica

A $x=0$ entrambe le forme valgono $2/3$. Invece a $x=2$ la forma iniziale richiede $0/0$, anche se la ridotta darebbe un valore. Conservare questo punto escluso è parte della risposta.

### Esercizio 2. Radice di un quadrato

Calcola $\sqrt{(t-4)^2}$ per $t=1$ e per $t=7$.

#### Suggerimento

Il risultato di una radice quadrata principale è non negativo in entrambi i casi.

#### Soluzione

La radice principale è sempre non negativa: l'espressione è $|t-4|$. Nei due casi otteniamo $|-3|=3$ e $|3|=3$.

#### Verifica

Sia $t=1$ sia $t=7$ distano tre da quattro. In entrambi i casi il numero cercato è non negativo e il suo quadrato vale nove.

### Esercizio 3. Dividere nel piano complesso

Scrivi $(3+i)/(1-i)$ in forma $a+bi$.

#### Suggerimento

Scegli un fattore che renda reale il denominatore senza cambiare il valore del rapporto.

#### Soluzione

Il coniugato del denominatore è $1+i$. Il numeratore dopo la moltiplicazione è $(3+i)(1+i)=2+4i$ e il denominatore è $(1-i)(1+i)=2$. Il risultato è $1+2i$. Moltiplicando per $1-i$ ritroviamo $3+i$.

#### Verifica

Il modulo del rapporto vale $\sqrt{10}/\sqrt2=\sqrt5$. Il numero $1+2i$ ha proprio modulo $\sqrt{1+4}=\sqrt5$.

### Esercizio 4. Un quadrato al numeratore

Semplifica $(4x^2-12x+9)/(2x-3)$ nel suo dominio.

#### Suggerimento

Confronta primo e ultimo termine con un quadrato di binomio, poi controlla il termine misto.

#### Soluzione

Il denominatore è nullo in $x=3/2$, quindi escludiamo quel punto. Riconosciamo al numeratore $(2x-3)^2$, perché il termine misto è $-2\cdot2x\cdot3=-12x$. Per $x\ne3/2$, cancelliamo un fattore e otteniamo $2x-3$. In $x=3/2$, la frazione iniziale resta indefinita.

#### Verifica

Nel dominio il prodotto fra la forma ridotta e il denominatore è $(2x-3)^2$, il numeratore iniziale. A $x=3/2$ questo prodotto si annulla e non autorizza a definire la frazione.
