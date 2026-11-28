---
id: binario-booleano
area: digitale
title: "Binario, codici e algebra booleana"
summary: "Rappresentare dati con bit, valutare porte logiche e derivare una rete combinatoria."
order: 1
prerequisites: ["logica-dimostrazioni","induzione-combinatoria"]
aliases: ["bit","binario","esadecimale","complemento a due","overflow","AND","OR","NOT","XOR","De Morgan","ALU"]
objectives: ["Convertire interi fra basi e interpretare il complemento a due","Scrivere la tabella di verità di una funzione booleana","Costruire un sommatore da porte elementari"]
sources:
  - title: "MIT OpenCourseWare, Computation Structures"
    url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/"
  - title: "ACM, IEEE-CS e AAAI, CS2023"
    url: "https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm"
lab: circuit
preset: completo
---

## Rappresentazioni

In base due, un bit in posizione $k$ pesa $2^k$. Per esempio $10110_2=16+4+2=22$. Raggruppare i bit in quartetti semplifica la conversione esadecimale. Con $n$ bit senza segno si rappresentano gli interi da zero a $2^n-1$. In complemento a due il bit più significativo ha peso $-2^{n-1}$ e gli altri pesi sono positivi. L'intervallo è da $-2^{n-1}$ a $2^{n-1}-1$. Per negare un numero si invertono i bit e si aggiunge uno, lavorando modulo $2^n$.

## Porte e reti combinatorie

Una funzione booleana assegna un'uscita $0$ o $1$ a ogni configurazione d'ingresso. AND vale uno se entrambi gli ingressi valgono uno. OR vale uno se almeno uno vale uno. XOR vale uno quando i due ingressi sono diversi. NOT inverte un bit. Le leggi di De Morgan danno $\neg(A\land B)=\neg A\lor\neg B$ e $\neg(A\lor B)=\neg A\land\neg B$.

Un semisommatore usa $A\oplus B$ per il bit somma e $A\land B$ per il riporto. Per sommare anche un riporto in ingresso $C$, la somma è $A\oplus B\oplus C$ e il riporto in uscita è uno quando almeno due dei tre ingressi sono uno. Collegando i riporti si estende la somma a più bit. Uno strumento può mostrare la propagazione partendo dal bit meno significativo.

## Laboratorio

Apri il sommatore completo e consulta la tabella di verità. Per ciascuna riga somma gli ingressi come interi e controlla se il risultato è pari al bit di somma più due volte il riporto. Poi ricostruisci la somma usando due porte XOR.

## Esercizi

### Esercizio 1. Gli stessi bit, due valori

Interpreta $1101_2$ a quattro bit prima senza segno e poi in complemento a due.

#### Suggerimento

Scrivi i pesi delle quattro posizioni. In complemento a due il peso del bit più significativo cambia segno.

#### Soluzione

Senza segno, il valore è $8+4+1=13$. In complemento a due il primo peso è $-8$, dunque $-8+4+1=-3$. Per conferma, in quattro bit $3=0011_2$, invertire e aggiungere uno dà $1100_2+1=1101_2$.

![Sotto ogni bit è riportato il suo peso. Cambia il peso del bit più significativo.](/figures/lettura-pesi-bit.svg)

#### Verifica

Aggiungi al valore con segno il modulo 16. Ritrovi 13, la lettura senza segno degli stessi quattro bit.

### Esercizio 2. Somma e riporto

Per $A=1$, $B=0$, $C=1$ trova i due bit in uscita da un sommatore completo.

#### Suggerimento

Somma in base dieci i due ingressi e il riporto entrante. Separa la cifra delle unità dal peso due.

#### Soluzione

Ci sono due ingressi a uno. La somma numerica è $2=10_2$, così somma a bassa posizione $S=0$ e riporto $C_{\rm out}=1$. La regola $\oplus$ dà $1\oplus0\oplus1=0$.

#### Verifica

Ricostruisci il totale come due volte il riporto uscente più il bit di somma. Deve valere 2.
