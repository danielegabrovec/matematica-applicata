---
id: architettura-calcolatori
area: digitale
title: "Architettura dei calcolatori"
summary: "Regole dell'ISA, percorso dati, pipeline, indirizzi e memoria visti da chi programma."
order: 3
prerequisites: ["stato-clock","grafi-algoritmi"]
aliases: ["CPU","ISA","RISC","assembly","cache","pipeline","memoria","ALU","indirizzo","I/O","località"]
objectives: ["Seguire l'esecuzione di una semplice istruzione","Spiegare pipeline, dipendenze e gerarchia di memoria","Scomporre un indirizzo secondo dimensione delle linee e della cache"]
sources:
  - title: "MIT OpenCourseWare, Computation Structures"
    url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/"
  - title: "ACM, IEEE-CS e AAAI, CS2023"
    url: "https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm"
lab: circuit
preset: alu
---

## Il contratto tra programma e CPU

L'ISA definisce istruzioni, registri visibili, rappresentazione dei dati e comportamento osservabile. La microarchitettura implementa quelle regole. Un'istruzione che somma due registri può leggere gli operandi, calcolare il risultato nella ALU e scrivere la destinazione. Un'istruzione di caricamento calcola un indirizzo, accede alla memoria e scrive il valore letto. Il contatore di programma indirizza l'istruzione successiva o la destinazione di un salto.

Una pipeline sovrappone fasi di istruzioni diverse. Dopo il riempimento può migliorare il numero di istruzioni completate per unità di tempo. Una dipendenza, come il bisogno di leggere un risultato appena prodotto, può richiedere inoltro o attesa. Un salto può cambiare l'indirizzo del flusso e invalidare istruzioni già avviate.

## La memoria è organizzata per località

Registri e cache avvicinano i dati alla CPU. Una linea di cache contiene più byte consecutivi. La località spaziale favorisce accessi vicini, quella temporale favorisce il riutilizzo di dati recenti. In una cache a mappatura diretta, l'indice sceglie una sola linea e il tag identifica quale blocco è presente. L'offset sceglie il byte nel blocco. L'associatività permette più linee candidate per indice, con un criterio di sostituzione.

## Esercizi

### Esercizio 1. Traccia dati

I registri iniziali sono $r_1=4$, $r_2=7$. Una CPU esegue prima $r_3\gets r_1+r_2$, poi $r_4\gets 2r_3$. Trova il risultato e indica la dipendenza.

#### Soluzione

La ALU calcola $r_3=11$ e poi $r_4=22$. La seconda istruzione legge $r_3$ prodotto dalla prima. Se fosse letta prima che il valore corretto sia disponibile, il risultato dipenderebbe dal vecchio contenuto. La pipeline deve fornire il valore tramite inoltro o ritardare la lettura.

### Esercizio 2. Tag, indice e offset

Una cache a mappatura diretta da $1024$ byte di dati ha linee da $16$ byte. Scomponi un indirizzo lungo $16$ bit.

#### Soluzione

I $16$ byte per linea richiedono $\log_2 16=4$ bit di offset. Le linee sono $1024/16=64$, quindi l'indice richiede $6$ bit. Restano $16-4-6=6$ bit di tag. Due indirizzi con stesso indice e tag diversi competono per la stessa linea.
