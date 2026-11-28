---
id: induzione-combinatoria
area: discreta
title: "Induzione, conteggio e congruenze"
summary: "Contare senza enumerare, provare formule per ricorrenza e ragionare sui resti."
order: 2
prerequisites: ["logica-dimostrazioni","potenze-polinomi"]
aliases: ["induzione","induzione forte","combinazione","permutazione","binomiale","mod","congruenza","inclusione esclusione"]
objectives: ["Costruire una dimostrazione per induzione","Scegliere la regola di conteggio secondo ordine e ripetizione","Calcolare con le classi di resto"]
sources:
  - title: "MIT OpenCourseWare, Mathematics for Computer Science"
    url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/"
  - title: "ACM, IEEE-CS e AAAI, CS2023"
    url: "https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm"
---

## Induzione e ricorrenze

Per provare una proprietà $P(n)$ per ogni $n\ge n_0$, verifica $P(n_0)$ e dimostra $P(n)\Rightarrow P(n+1)$ sotto l'ipotesi che $n\ge n_0$. L'induzione forte permette di usare tutte le proprietà precedenti. In una ricorrenza servono sia le condizioni iniziali sia una regola che costruisca termini successivi: $a_{n+1}=2a_n$ con $a_0=3$ determina $a_n=3\cdot2^n$.

## Contare

Se le alternative sono disgiunte, somma le cardinalità. Se la scelta avviene in fasi con $a$ opzioni per la prima e $b$ opzioni per la seconda per ogni scelta iniziale, moltiplica $ab$. Ordinare $n$ oggetti distinti dà $n!$ possibilità. Scegliere $k$ oggetti distinti senza ordine tra $n$ dà

$$
\binom nk=\frac{n!}{k!(n-k)!}.
$$

Il numeratore ridotto $n!/(n-k)!$ conta sequenze distinte di lunghezza $k$. Ogni gruppo compare $k!$ volte, una per ciascun ordine. Se due insiemi si sovrappongono, $|A\cup B|=|A|+|B|-|A\cap B|$ compensa il doppio conteggio.

## Aritmetica modulare

Per $m>0$, $a\equiv b\pmod m$ significa che $m$ divide $a-b$. Possiamo sommare e moltiplicare rappresentanti e ridurre il risultato modulo $m$. Il numero $a$ ha un inverso modulo $m$ se e solo se $\gcd(a,m)=1$, perché un'identità $ax+my=1$ dà $ax\equiv1\pmod m$. Per esempio $3^{-1}\equiv5\pmod7$, poiché $3\cdot5=15\equiv1$.

## Esercizi

### Esercizio 1. Somma dei primi dispari

Dimostra che $\sum_{j=1}^n(2j-1)=n^2$ per $n\ge1$.

#### Soluzione

Per $n=1$ la somma è $1$. Assumiamo che la somma fino a $n$ valga $n^2$. Il termine successivo è $2(n+1)-1=2n+1$, così la nuova somma è $n^2+2n+1=(n+1)^2$. L'induzione conclude.

### Esercizio 2. Un gruppo con vincolo

Fra sette persone, quante terne contengono almeno una di due persone fissate?

#### Soluzione

Le terne totali sono $\binom73=35$. Evitare entrambe lascia cinque persone e $\binom53=10$ terne. Le terne richieste sono $35-10=25$. Le liste di tre partecipanti vanno intese senza ordine.

### Esercizio 3. Ultima cifra

Qual è l'ultima cifra decimale di $7^{23}$?

#### Soluzione

Modulo $10$, $7^2\equiv9$ e $7^4\equiv1$. Poiché $23=4\cdot5+3$, basta $7^3\equiv9\cdot7\equiv3$. L'ultima cifra è $3$.
