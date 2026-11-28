---
id: sintesi-combinatoria
area: digitale
title: "Sintesi combinatoria, multiplexer e ALU"
summary: "Trasforma requisiti in reti logiche verificabili e costruisci sommatori, selettori e unità aritmetico-logiche."
order: 1.4
prerequisites: ["binario-booleano","relazioni-ordini-reticoli"]
aliases: ["mintermine", "somma di prodotti", "Karnaugh", "MUX", "decoder", "sommatore completo", "ripple carry", "ALU", "overflow"]
objectives: ["Derivare e semplificare una funzione a partire dalla tabella di verità", "Comporre multiplexer, decoder e sommatori", "Distinguere bit di riporto e overflow con segno"]
sources:
  - title: "Harris e Harris, Digital Design and Computer Architecture RISC-V Edition, indice Elsevier"
    url: "https://shop.elsevier.com/books/digital-design-and-computer-architecture-risc-v-edition/harris/978-0-12-820064-3"
  - title: "MIT OpenCourseWare, Computation Structures"
    url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/syllabus/"
lab: circuit
preset: completo
---

## Dal requisito alla funzione

Un circuito combinatorio completo associa un'uscita precisa a ogni combinazione degli ingressi. Il modo più sicuro di iniziare è elencare le combinazioni in ordine binario e decidere il risultato riga per riga. Una riga con uscita $1$ produce un **mintermine**. Nella riga $a,b,c=1,0,1$ il mintermine è $a\land\neg b\land c$, vero esattamente in quella riga. L'OR di tutti i mintermini con uscita $1$ realizza la funzione. La forma canonica è spesso più lunga del necessario perché una stessa uscita può non dipendere da tutte le variabili in tutti i casi.

In particolare,
$$
(X\land y)\lor(X\land\neg y)=X\land(y\lor\neg y)=X.
$$
Una mappa di Karnaugh aiuta a trovare gruppi di celle con questa struttura. Disporre le colonne in codice Gray, per esempio $00,01,11,10$, fa sì che celle adiacenti orizzontalmente o verticalmente differiscano in una sola variabile. Bordi opposti sono adiacenti. Si coprono gli uno con gruppi rettangolari di $1,2,4,\ldots$ celle, senza includere zeri. In ogni gruppo restano le variabili costanti. Gruppi sovrapposti sono ammessi. Se una condizione è esplicitamente irrilevante, la puoi usare per allargare un gruppo senza doverla coprire.

## Selezione e decodifica

Il multiplexer $2:1$ restituisce l'ingresso $a$ quando $s=0$ e l'ingresso $b$ quando $s=1$.
$$
y=(\neg s\land a)\lor(s\land b).
$$
Un multiplexer $4:1$ può essere composto con tre multiplexer $2:1$. Il bit di selezione meno significativo sceglie all'interno di ciascuna coppia, quello più significativo sceglie la coppia. Un decoder $2:4$ produce invece quattro linee, delle quali si attiva solo quella corrispondente al codice di ingresso. Per $s_1s_0=10$ è attiva la linea $2$, descritta da $s_1\land\neg s_0$.

Questa distinzione è utile nella CPU. Il decoder fa scegliere un componente o abilita un'operazione. Il multiplexer sceglie quale valore si propaga su un collegamento di dati. Un comparatore di uguaglianza fra parole può essere composto confrontando i bit corrispondenti con XNOR e combinando le uscite con AND.

## Esempio svolto. Somma, riporto e segno

Un sommatore completo riceve $a,b,c_{\mathrm{in}}$. Scriviamo $p=a\oplus b$ e $g=a\land b$. La somma è $s=p\oplus c_{\mathrm{in}}$ e il riporto è
$$
c_{\mathrm{out}}=g\lor(p\land c_{\mathrm{in}}).
$$
Se $a=b=1$, la coppia genera già un riporto. Se i due bit sono diversi, la coppia propaga il riporto in ingresso. Connettendo il riporto di una posizione alla posizione successiva si forma un sommatore a propagazione seriale. L'ampiezza della parola limita i valori rappresentabili, e il ritardo del caso peggiore cresce con il numero di stadi attraversati.

Con quattro bit, $0111+0001=1000$. Come non segnati, $7+1=8$ rientra nella capacità e non c'è riporto finale. In complemento a due, il risultato atteso $+8$ supera il massimo $7$, e $1000$ rappresenta $-8$. C'è overflow con segno perché gli addendi hanno segno uguale e il risultato segno diverso. Equivalentemente, il riporto entrante nel bit del segno è diverso da quello uscente.

## Laboratorio

Carica il sommatore completo e identifica il primo XOR, i due modi di generare il riporto e le uscite. Attiva la sonda sull'uscita intermedia $a\oplus b$ e registra un fronte per ogni scelta di $c_{\mathrm{in}}$. Passa poi all'ALU. Nella tabella di verità controlla che i selettori $00$, $01$, $10$, $11$ impostino rispettivamente AND, OR, XOR e somma. Il riporto è abilitato nella somma.

## Esercizi

### Esercizio 1. Maggioranza a tre

L'uscita è $1$ se almeno due fra $a,b,c$ sono $1$. Scrivi i mintermini, ricava la forma semplificata e controlla la riga $a,b,c=0,1,0$.

#### Suggerimento

Raggruppa i casi della tabella in base al numero di ingressi a uno. Cerca quali coppie bastano per accendere l’uscita.

#### Soluzione

Le righe attive sono $011,101,110,111$. La cella $111$ si accoppia rispettivamente con $011$, $101$ e $110$. I tre implicanti sono $bc$, $ac$ e $ab$, dove il prodotto indica AND. Otteniamo $y=ab\lor ac\lor bc$. Ogni termine richiede una coppia di uno. Sulla riga $010$ ogni prodotto contiene almeno un fattore zero e $y=0$.

![Mappa di Karnaugh della maggioranza a tre con i gruppi che producono ab, ac e bc](/figures/dig-karnaugh-maggioranza.svg)

#### Verifica

Prova gli otto ingressi possibili. I tre casi con due bit alti e il caso 111 danno uno.

### Esercizio 2. Selezionare senza duplicare logica

Un multiplexer a due vie riceve $a=x$ e $b=\neg x$. Quale funzione di $x$ e $s$ calcola? Dimostralo dai casi del selettore.

#### Suggerimento

Fissa il segnale di selezione prima a zero e poi a uno. In ciascun caso resta una funzione del solo ingresso libero.

#### Soluzione

Per $s=0$ l'uscita vale $x$. Per $s=1$ vale $\neg x$. Sono esattamente i due casi di $x\oplus s$. Si può verificarlo anche nella forma canonica $\neg s\land x\lor s\land\neg x$.

#### Verifica

Confronta l’uscita del multiplexer nei quattro casi con XOR. L’uscita deve cambiare se si inverte un solo ingresso.

### Esercizio 3. Lo stesso sommatore in due rappresentazioni

Calcola $1111+0001$ con quattro bit e il riporto uscente. Interpreta il risultato sia per interi senza segno sia in complemento a due, segnalando eventuale overflow.

#### Suggerimento

Esegui una sola somma binaria e leggi separatamente il riporto finale, il segno e l’intervallo rappresentabile.

#### Soluzione

La somma estesa è $1\,0000$, quindi i quattro bit sono $0000$ e il riporto vale $1$. Senza segno $15+1=16$ è fuori dall'intervallo $0$–$15$, e il registro contiene il resto modulo $16$. In complemento a due, $1111=-1$ e $0001=1$, quindi il risultato $0$ è esatto. Gli addendi hanno segno diverso e l'overflow con segno è assente.

#### Verifica

Due addendi con segno uguale che producono un risultato con segno opposto rivelano overflow con segno. Controlla il caso senza segno usando il riporto.
