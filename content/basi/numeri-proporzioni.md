---
id: numeri-proporzioni
area: basi
title: "Numeri, frazioni e proporzioni"
summary: "Insiemi numerici, operazioni esatte e misure. Dalle percentuali ai controlli di unità."
order: 1
prerequisites: []
aliases: ["N","ℕ","Q","ℚ","R","ℝ","frazione","percentuale","MCD","mcm","notazione scientifica"]
objectives: ["Distinguere interi, razionali e reali","Calcolare con frazioni, proporzioni e percentuali","Verificare le unità e riconoscere le approssimazioni"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Tommei, Matematica di base, indice Apogeo"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Università di Pisa, materiali per i precorsi"
    url: "https://pagine.dm.unipi.it/gobbino/Home_Page/AD_Precorsi.html"
lab: calculator
preset: razionali
---

## Che cosa rappresenta un numero

I naturali $\mathbb N=\{0,1,2,\ldots\}$ contano. Gli interi $\mathbb Z$ includono i loro opposti. Un razionale è un rapporto $p/q$ tra interi con $q\ne0$. La stessa quantità si può scrivere come $3/4$, $0{,}75$ oppure $75\%$. I reali comprendono anche numeri irrazionali come $\sqrt 2$ e $\pi$. Per una misura, scrivere l'unità accanto al valore permette di distinguere $0{,}75$ metri da $0{,}75$ secondi.

L'ordine colloca i reali sulla retta. Il valore assoluto $|x|$ misura la distanza da zero e $|x-y|$ quella tra due numeri. Per esempio, tra $-3$ e $2$ ci sono $|-3-2|=5$ unità. L'intervallo $[-3,2)$ contiene il primo estremo ed esclude il secondo.

## Operazioni e fattori

Per sommare frazioni usiamo un denominatore comune. Con denominatori positivi, il minimo comune multiplo riduce i conti. Per moltiplicare si moltiplicano numeratori e denominatori. Si divide per una frazione non nulla moltiplicando per il suo reciproco.

$$
\frac{a}{b}+\frac{c}{d}=\frac{ad+bc}{bd},\qquad
\frac{a/b}{c/d}=\frac{ad}{bc}\quad(b,c,d\ne0).
$$

La scomposizione in fattori primi distingue divisibilità e dimensione. Per esempio, $84=2^2\cdot3\cdot7$ e $60=2^2\cdot3\cdot5$. Il massimo comune divisore prende i fattori comuni con esponente minimo e vale $12$. Il minimo comune multiplo prende tutti i fattori con esponente massimo e vale $420$.

## Esempio guidato

Un carrello percorre $3/2$ metri in $5/4$ secondi. La velocità media è il rapporto tra distanza e tempo: $(3/2)/(5/4)=6/5$ m/s. In tre secondi a quella stessa velocità percorre $18/5$ metri. Moltiplicando m/s per s otteniamo m, come richiesto. In notazione scientifica $6/5$ m/s si può scrivere $1{,}2\cdot10^0$ m/s.

Una percentuale agisce sulla base a cui si riferisce. Un aumento del $20\%$ moltiplica per $1{,}2$. Uno sconto del $20\%$ sul risultato moltiplica per $0{,}8$. Il prodotto $0{,}96$ corrisponde a una riduzione del $4\%$ rispetto al valore iniziale.

## Segni, precedenze e denominatori

La sottrazione $a-b$ equivale ad aggiungere $-b$. Per esempio, $-3-(-5)=-3+5=2$. Nei prodotti e nei rapporti, due segni uguali danno un risultato positivo e due segni diversi uno negativo. In una somma fra numeri di segno opposto, confronta invece le distanze da zero. Il valore con modulo maggiore determina il segno.

Per sommare $-1/6$ e $3/4$, scegliamo $12$ come denominatore comune. Moltiplichiamo per $2/2$ la prima frazione e per $3/3$ la seconda, ottenendo $-2/12+9/12=7/12$. Il denominatore indica la grandezza dei pezzi e solo i numeratori contano quanti pezzi dello stesso tipo sommare. Per verificare il segno, osserva che $3/4$ è maggiore di $1/6$.

Calcola prima parentesi e potenze, poi prodotti e divisioni, infine somme e sottrazioni. In $-1/2+(3/4)\div(-3/2)$, il rapporto è $(3/4)(-2/3)=-1/2$. La somma finale è $-1$.

## Esercizi

### Esercizio 1. Somma e confronto

Somma $5/6$ e $7/15$ e stabilisci fra quali interi consecutivi cade il risultato.

#### Suggerimento

Cerca un numero che sia multiplo sia di $6$ sia di $15$. Prima di fare il calcolo esatto, confronta $7/15$ con ciò che manca a $5/6$ per arrivare a uno.

#### Soluzione

Il minimo comune multiplo fra $6$ e $15$ è $30$. Portiamo entrambe le frazioni al denominatore comune: $5/6=25/30$ e $7/15=14/30$. Il risultato è $39/30=13/10$. Poiché $10<13<20$, la somma è fra $1$ e $2$.

![Venticinque trentesimi più quattordici trentesimi. Dopo l’intero restano nove celle su trenta.](/figures/lettura-frazioni.svg)

#### Verifica

Poiché $7/15>1/6$, la somma supera $5/6+1/6=1$. Poiché ciascuna frazione è minore di uno, la somma resta sotto due.

### Esercizio 2. Prezzo iniziale

Un prezzo scende del $15\%$ e poi aumenta del $10\%$. Dopo le due variazioni è $187$ euro. Trova il prezzo prima delle variazioni.

#### Suggerimento

Rappresenta ogni variazione con un fattore. Il secondo fattore si applica al prezzo già scontato.

#### Soluzione

Se $P$ è il prezzo iniziale, dopo lo sconto vale $0{,}85P$. L'aumento si applica a questo importo, perciò il prezzo finale è $1{,}1\cdot0{,}85P=0{,}935P$. Dividiamo $187$ per $0{,}935$ e otteniamo $200$ euro. Si verifica in avanti: lo sconto porta a $170$ e l'aumento di $17$ porta a $187$.

![I tre prezzi sulla stessa scala. L’aumento si applica alla seconda barra.](/figures/lettura-prezzo.svg)

#### Verifica

La differenza fra $200$ e $187$ è $13$ euro. È il $6{,}5\%$ di $200$, coerente con il fattore complessivo $1-0{,}065=0{,}935$.

### Esercizio 3. Scala e unità

Una pianta usa la scala $1:250$. Un tratto misura $4{,}8$ cm sul foglio. Quanto misura nella realtà in metri?

#### Suggerimento

Mantieni la stessa unità ai due lati della scala, poi converti la misura reale in metri.

#### Soluzione

Un centimetro sulla pianta rappresenta $250$ cm reali. Perciò $4{,}8\cdot250=1200$ cm. Ogni metro contiene $100$ cm, quindi il tratto misura $1200/100=12$ m.

#### Verifica

Tornando dalla realtà alla pianta, $12$ m valgono $1200$ cm e la divisione per $250$ dà esattamente $4{,}8$ cm.

### Esercizio 4. Prima il prodotto

Calcola $-2/3+(5/6)(3/5)$ come frazione ridotta.

#### Suggerimento

Calcola il prodotto prima della somma. Nel prodotto puoi semplificare il $5$ comune ai due fattori.

#### Soluzione

Il prodotto vale $15/30=1/2$. Trasformiamo $-2/3$ in $-4/6$ e $1/2$ in $3/6$. La somma è $-1/6$. Il segno è coerente con il fatto che stiamo sommando un mezzo a un numero più piccolo di $-1/2$.

#### Verifica

Se il risultato è $-1/6$, togliere il primo addendo restituisce $-1/6+2/3=1/2$, proprio il prodotto dei due fattori.
