---
id: euclide-congruenze
area: discreta
title: "Divisibilità, Euclide e congruenze"
summary: "Risolvi equazioni intere e sistemi di congruenze con divisione, Bézout e aritmetica modulare."
order: 2.2
prerequisites: ["induzione-combinatoria","equazioni-disequazioni"]
aliases: ["algoritmo di Euclide", "Bézout", "MCD", "equazione diofantea", "resto cinese", "inverso modulare", "numeri primi"]
objectives: ["Calcolare MCD e coefficienti di Bézout", "Determinare esistenza e soluzioni di una congruenza lineare", "Combinare due condizioni modulari distinguendo coprimalità e compatibilità"]
sources:
  - title: "Piacentini Cattaneo, Matematica discreta e applicazioni, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC3.9788808068132.pdf"
  - title: "Rosen, Discrete Mathematics and Its Applications, indice McGraw Hill"
    url: "https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html"
---

## Problemi interi e divisione con resto

Scriviamo $d\mid a$ se $a=dk$ per qualche intero $k$. Quando $b>0$, la divisione euclidea esprime ogni intero come $a=qb+r$ con $0\le r<b$. Il quoziente è $\lfloor a/b\rfloor$, quindi anche i dividendi negativi hanno resto non negativo. Per esempio, $-17=(-4)\cdot5+3$. La fattorizzazione in primi è unica a meno dell'ordine per ogni intero positivo maggiore di uno. Può servire a riconoscere divisori di numeri piccoli. Per il MCD, l'algoritmo di Euclide evita di doverli fattorizzare.

Se $a=qb+r$, ogni divisore comune di $a$ e $b$ divide anche $a-qb=r$. Viceversa, ogni divisore di $b$ e $r$ divide $qb+r=a$. Ne segue $\gcd(a,b)=\gcd(b,r)$. I resti diminuiscono strettamente fino a zero e l'ultimo resto positivo è il MCD. Se $a>0$ e $b=0$, il risultato è $a$.

## Identità di Bézout e inverse modulari

Risostituendo le equazioni dell'algoritmo si ottiene $ax+by=\gcd(a,b)$. L'equazione $ax+by=c$ ha soluzioni intere se e solo se $\gcd(a,b)$ divide $c$. La necessità segue dalla divisibilità dei due termini. Per la sufficienza si moltiplica l'identità di Bézout per $c/\gcd(a,b)$. Nota una soluzione $(x_0,y_0)$, con $d=\gcd(a,b)>0$ le altre sono
$$
x=x_0+\frac b d k,\qquad y=y_0-\frac a d k,\qquad k\in\mathbb Z.
$$

La congruenza $ax\equiv b\pmod m$ equivale a $ax+my=b$ per qualche intero $y$. Ponendo $d=\gcd(a,m)$, esistono soluzioni se $d\mid b$. La riduzione divide $a,b,m$ per $d$ e porta a una sola classe modulo $m/d$. Quando $d=1$, l'identità $ax+my=1$ dice che $x$ è l'inverso di $a$ modulo $m$. Dalla congruenza $2x\equiv 2\pmod6$ si ricava $x\equiv1\pmod3$. Due rappresentanti distinti modulo sei, $1$ e $4$, soddisfano l'equazione iniziale.

## Esempio svolto. Contatore con due fasi

Due operazioni programmate scattano quando il contatore $x$ soddisfa rispettivamente $x\equiv1\pmod6$ e $x\equiv5\pmod8$. Poniamo $x=1+6k$ e sostituiamo nella seconda equazione. Ricaviamo $6k\equiv4\pmod8$, quindi $3k\equiv2\pmod4$. L'inverso di $3$ modulo $4$ è $3$, perciò $k\equiv6\equiv2\pmod4$. Le due condizioni avvengono insieme per $x=13+24j$. Il periodo $24$ coincide con $\operatorname{mcm}(6,8)$.

In generale due condizioni $x\equiv a\pmod m$ e $x\equiv b\pmod n$ sono compatibili se $\gcd(m,n)$ divide $b-a$. Sostituire $x=a+mk$ riconduce alla congruenza $mk\equiv b-a\pmod n$. Se i moduli sono coprimi, la compatibilità è automatica e il periodo è $mn$. Lo svolgimento per sostituzione fornisce anche un metodo costruttivo.

## Esercizi

### Esercizio 1. Risalire dai resti

Trova il MCD di $198$ e $78$, scrivi una combinazione lineare che lo produce e usa il risultato per decidere se $198x+78y=30$ è risolvibile.

#### Suggerimento

Calcola i resti finché compare zero, poi isola l'ultimo resto non nullo e risostituisci le equazioni a ritroso.

#### Soluzione

L'algoritmo dà $198=2\cdot78+42$, $78=42+36$, $42=36+6$ e $36=6\cdot6$. L'ultimo resto positivo è $6$. Risalendo, $6=42-36=2\cdot42-78=2\cdot198-5\cdot78$. Poiché $30=5\cdot6$, moltiplichiamo i due coefficienti per cinque e otteniamo $x=10$, $y=-25$. La verifica restituisce $1980-1950=30$.

![Schema delle quattro divisioni di Euclide e risalita del resto 6 fino ai coefficienti 2 e meno 5](/figures/dig-euclide-risalita.svg)

#### Verifica

Il valore $6$ divide entrambi i numeri, con quozienti $33$ e $13$. Ogni divisore comune deve dividere anche $2\cdot198-5\cdot78=6$.

### Esercizio 2. Tre rappresentanti

Risolvi $15x\equiv9\pmod{21}$ e indica tutte le soluzioni fra $0$ e $20$.

#### Suggerimento

Dividi prima coefficiente, termine noto e modulo per il loro fattore comune $3$. Risolvi la congruenza ridotta nel modulo risultante.

#### Soluzione

Il MCD di $15$ e $21$ è $3$ e divide $9$. Si riduce a $5x\equiv3\pmod7$. Poiché $5\cdot3=15\equiv1\pmod7$, segue $x\equiv9\equiv2\pmod7$. I rappresentanti desiderati sono $2,9,16$. I valori $15x-9$ sono $21,126,231$, tutti multipli di $21$.

#### Verifica

I tre rappresentanti distano $7$ l'uno dall'altro. Il precedente sarebbe $-5$ e il successivo $23$, entrambi esclusi dall'intervallo richiesto.

### Esercizio 3. Segnali incompatibili

Un primo evento avviene per $x\equiv2\pmod6$ e il secondo per $x\equiv3\pmod{10}$. Spiega perché non possono avvenire insieme. Cambia la seconda fase a $4$ e trova il primo incontro non negativo.

#### Suggerimento

Confronta le parità richieste. Dopo la correzione, scrivi $x=2+6k$ e sostituisci nella seconda condizione.

#### Soluzione

$\gcd(6,10)=2$, ma la differenza iniziale $3-2=1$ è dispari. Sostituendo la fase a $4$ otteniamo $x=2+6k$ e $6k\equiv2\pmod{10}$. Dopo la divisione per due, $3k\equiv1\pmod5$. L'inverso di $3$ è $2$ modulo $5$, dunque $k=2+5j$ e $x=14+30j$. Il primo incontro non negativo è $14$.

#### Verifica

Con $14$ ottieni resto $2$ nella divisione per $6$ e resto $4$ nella divisione per $10$. Tornare indietro di un periodo di $30$ dà $-16$.
