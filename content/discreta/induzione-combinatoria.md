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

## Esempio svolto. Contare in due modi

Cinque schede portano nomi distinti. Vuoi scegliere due schede e contrassegnarne esattamente una. Puoi scegliere prima la scheda contrassegnata in $5$ modi e la seconda fra le $4$ rimanenti, ottenendo $20$. Oppure scegli una coppia non ordinata in $\binom52=10$ modi e contrassegni una delle due, ottenendo di nuovo $20$. L'uguaglianza $5\cdot4=2\binom52$ conta gli stessi oggetti con due organizzazioni diverse. Il metodo aiuta a verificare se si sta distinguendo l'ordine nel modo richiesto.

Il **principio dei cassetti** afferma che, distribuendo più di $k$ oggetti in $k$ contenitori, almeno un contenitore riceve due oggetti. Altrimenti ogni cassetto contribuirebbe al più un oggetto, per un totale al più $k$. Con $37$ registrazioni distribuite sui dodici mesi, almeno un mese ne contiene almeno $4$, perché al più tre per mese basterebbero a contenerne solo $36$.

### Induzione forte e basi multiple

Nell'induzione forte, per arrivare a $P(n)$ puoi usare tutti i casi da $P(n_0)$ a $P(n-1)$. Se il passaggio riduce $n$ di tre, devi preparare tre casi iniziali consecutivi. Per esempio, se sai costruire le somme $8,9,10$ con blocchi di lunghezza $3$ o $5$, ogni intero successivo si riduce a uno già coperto togliendo un blocco di lunghezza $3$. Una sola base raggiungerebbe soltanto una delle tre classi di resto.

## Aritmetica modulare

Per $m>0$, $a\equiv b\pmod m$ significa che $m$ divide $a-b$. Possiamo sommare e moltiplicare rappresentanti e ridurre il risultato modulo $m$. Il numero $a$ ha un inverso modulo $m$ se e solo se $\gcd(a,m)=1$, perché un'identità $ax+my=1$ dà $ax\equiv1\pmod m$. Per esempio $3^{-1}\equiv5\pmod7$, poiché $3\cdot5=15\equiv1$.

## Esercizi

### Esercizio 1. Somma dei primi dispari

Dimostra che $\sum_{j=1}^n(2j-1)=n^2$ per $n\ge1$.

#### Suggerimento

Scrivi la somma fino a $n+1$ come la somma nota fino a $n$ più il nuovo termine. Confronta il risultato con il quadrato di $n+1$.

#### Soluzione

Per $n=1$ la somma è $1$. Assumiamo che la somma fino a $n$ valga $n^2$. Il termine successivo è $2(n+1)-1=2n+1$, così la nuova somma è $n^2+2n+1=(n+1)^2$. L'induzione conclude.

#### Verifica

Da $1+3+5+7=16$, il termine successivo è $9$. Si ottiene $25$, uguale a $5^2$. Il passaggio mostra anche che l’incremento atteso fra due quadrati consecutivi è dispari.

### Esercizio 2. Un gruppo con vincolo

Fra sette persone, quante terne contengono almeno una di due persone fissate?

#### Suggerimento

Conta il complemento dell'evento: quante terne si formano usando soltanto le altre cinque persone?

#### Soluzione

Le terne totali sono $\binom73=35$. Evitare entrambe lascia cinque persone e $\binom53=10$ terne. Le terne richieste sono $35-10=25$. Le liste di tre partecipanti vanno intese senza ordine.

#### Verifica

Per un controllo indipendente, separa le terne con una sola persona fissata da quelle con entrambe. Ottieni $2\binom52+\binom51=20+5=25$.

### Esercizio 3. Ultima cifra

Qual è l'ultima cifra decimale di $7^{23}$?

#### Suggerimento

Calcola le prime quattro potenze di $7$ modulo $10$. Cerca il primo esponente positivo il cui resto è $1$.

#### Soluzione

Modulo $10$, $7^2\equiv9$ e $7^4\equiv1$. Poiché $23=4\cdot5+3$, basta $7^3\equiv9\cdot7\equiv3$. L'ultima cifra è $3$.

#### Verifica

Moltiplicare per $7$ porta la sequenza dei resti attraverso $7,9,3,1$. L'esponente $23$ è congruente a $3$ modulo $4$, quindi si usa la terza posizione del ciclo.

### Esercizio 4. Coprire tutte le classi di resto

Disponi di blocchi da $3$ e da $5$, entrambi in quantità illimitata. Dimostra che ogni intero almeno $8$ si ottiene come somma di blocchi. Puoi ottenere $7$?

#### Suggerimento

Verifica le somme $8$, $9$ e $10$. Poi, per $n\ge11$, prova a costruire $n$ a partire da $n-3$.

#### Soluzione

Le basi sono $8=3+5$, $9=3+3+3$ e $10=5+5$. Per $n\ge11$ abbiamo $8\le n-3<n$. L'ipotesi induttiva permette di costruire $n-3$, e aggiungendo un blocco da $3$ si ottiene $n$. Il numero $7$ ammetterebbe al massimo un blocco da $5$. Con uno resta $2$, e con zero bisognerebbe ottenere $7$ usando solo multipli di $3$. Entrambe le possibilità falliscono.

#### Verifica

Per esempio $11$ si costruisce da $8$ aggiungendo $3$, $12$ da $9$ e $13$ da $10$. Tutte e tre le classi modulo $3$ continuano oltre le basi.
