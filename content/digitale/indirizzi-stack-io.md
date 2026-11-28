---
id: indirizzi-stack-io
area: digitale
title: "Rappresentazioni in memoria, stack e I/O"
summary: "Leggere byte e indirizzi, seguire una chiamata di funzione e capire come la CPU comunica con le periferiche."
order: 5
prerequisites: ["architettura-calcolatori"]
aliases: ["endianness","byte","little endian","big endian","stack","call","ret","interrupt","polling","DMA","I/O","fixed point"]
objectives: ["Ricostruire un valore multibyte dal suo ordine in memoria","Seguire gli indirizzi di ritorno tra più chiamate","Distinguere polling, interrupt e DMA"]
sources:
  - title: "ACM, IEEE-CS e AAAI, CS2023"
    url: "https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm"
  - title: "MIT OpenCourseWare, Computation Structures"
    url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/"
---

## Byte, allineamento e scala

La memoria indirizzabile a byte assegna un indirizzo a ogni gruppo di otto bit. Un valore a $32$ bit usa quattro indirizzi consecutivi. In little-endian il byte meno significativo occupa l'indirizzo minore, in big-endian il maggiore. Gli accessi allineati usano indirizzi multipli di una dimensione dettata dall'architettura e dall'istruzione.

La virgola fissa rappresenta un valore come intero memorizzato moltiplicato per $2^{-q}$. Con $q=3$ la risoluzione è $1/8$ e l'intero $13$ rappresenta $13/8$. Aumentare $q$ dà più passi tra due interi e riduce l'intervallo di valori rappresentabili a parità di bit.

## Una chiamata vista dall'hardware

Quando una funzione ne chiama un'altra, il sistema conserva l'indirizzo di ritorno. Alcune ISA lo salvano in un registro, altre lo scrivono sullo stack. La convenzione di chiamata stabilisce dove passare argomenti, quali registri preservare e come restituire il risultato. Lo stack funziona in ordine ultimo entrato, primo uscito. Può ospitare indirizzi di ritorno, registri salvati e dati locali. Il registro SP indica la posizione corrente secondo la convenzione dell'architettura.

## Scambiare dati con periferiche

Nel polling il programma legge periodicamente uno stato. Con un interrupt, il dispositivo può chiedere l'esecuzione di un gestore quando si verifica un evento. L'hardware e il software conservano il contesto necessario a riprendere il programma. Con DMA un controllore trasferisce direttamente un blocco tra periferica e memoria dopo che la CPU ha predisposto l'operazione. Il completamento può generare un interrupt.

## Esercizi

### Esercizio 1. Quattro byte

I byte a quattro indirizzi crescenti sono **78 56 34 12** in esadecimale. Quale intero senza segno rappresentano in little-endian e in big-endian?

#### Suggerimento

Isola le quattro coppie di cifre esadecimali. In little endian l’indirizzo più basso contiene il byte di peso minore.

#### Soluzione

In little-endian il primo byte ha peso $2^0$ e l'ultimo ha peso $2^{24}$, quindi l'intero è **0x12345678**. In big-endian il primo è il più significativo e l'intero è **0x78563412**. Cambiano i pesi assegnati agli stessi byte.

#### Verifica

Riassegna ai quattro byte letti i pesi 1, 256, 256² e 256³. La parola ricostruita in esadecimale è 0x12345678.

### Esercizio 2. Due chiamate annidate

$A$ chiama $B$, che prima di finire chiama $C$. In che ordine si usano gli indirizzi di ritorno?

#### Suggerimento

Segna il punto a cui si deve tornare per ogni chiamata e ordina i ritorni dal più recente.

#### Soluzione

La chiamata da $A$ salva dove riprendere in $A$. La chiamata da $B$ salva dove riprendere in $B$. Quando $C$ finisce, torna all'indirizzo di $B$ salvato per ultimo. Quando $B$ finisce, usa l'indirizzo salvato da $A$. L'ordine segue la struttura a pila.

#### Verifica

Dopo il primo ritorno il controllo è in B, dopo il secondo in A. Ogni frame viene rimosso una sola volta.
