---
id: stato-clock
area: digitale
title: "Registri, clock e macchine a stati"
summary: "Memoria ad aggiornamento discreto, transizioni, contatori e temporizzazione."
order: 2
prerequisites: ["binario-booleano","grafi-algoritmi"]
aliases: ["flip-flop","registro","clock","FSM","Mealy","Moore","latenza","contatore","setup","hold"]
objectives: ["Distinguere circuito combinatorio e sequenziale","Descrivere una macchina a stati e una traccia di esecuzione","Spiegare come i ritardi limitino la frequenza di clock"]
sources:
  - title: "MIT OpenCourseWare, Computation Structures"
    url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/"
  - title: "ACM, IEEE-CS e AAAI, CS2023"
    url: "https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm"
lab: circuit
preset: flip-flop
---

## Circuiti con memoria

La rete combinatoria calcola l'uscita dagli ingressi del momento. In una rete sequenziale l'uscita dipende anche dallo stato memorizzato. Un flip-flop di tipo D campiona l'ingresso $D$ al fronte attivo di clock e conserva in uscita il valore $Q$ sino al fronte successivo. Un registro raggruppa più flip-flop aggiornati nello stesso istante di riferimento.

Una macchina a stati finiti descrive l'aggiornamento $s_{k+1}=F(s_k,u_k)$ e l'uscita. In un modello di Moore l'uscita dipende dallo stato, in uno di Mealy anche dall'ingresso corrente. Per costruire il circuito, assegna codici binari agli stati, scrivi una tabella di transizione e ricava la logica che alimenta i registri.

## Tempo di propagazione

I segnali impiegano tempo ad attraversare le porte. Perché il risultato arrivi in tempo al registro seguente, il periodo di clock deve coprire il ritardo dall'uscita del primo registro, il percorso combinatorio più lento e il tempo di setup del secondo. La condizione di hold richiede che il dato resti stabile per un intervallo dopo il fronte. Frequenza e latenza vanno misurate in unità coerenti.

## Esercizi

### Esercizio 1. Un contatore con abilitazione

Un contatore a due bit parte da $00$. A ogni fronte con ingresso $e=1$ aumenta di uno modulo $4$, altrimenti conserva il valore. Trova gli stati dopo gli ingressi $1,1,0,1,1$.

#### Suggerimento

Crea una colonna per il valore prima del fronte e una dopo. Quando l’abilitazione vale zero copia il valore precedente.

#### Soluzione

Partendo da zero, i conteggi sono $1,2,2,3,0$. In binario la traccia è $01,10,10,11,00$. L'ultimo incremento viene ridotto modulo $4$ perché il registro ha soltanto due bit.

#### Verifica

Controlla il terzo fronte, che lascia fermo il contatore, e l’ultimo, dove il conteggio a due bit riparte da zero.

### Esercizio 2. Frequenza nominale

Un percorso ha ritardo in uscita del registro $1$ ns, logica fino a $7$ ns e setup $2$ ns. Trova la frequenza limite in un modello senza ulteriori margini.

#### Suggerimento

Converti i nanosecondi in secondi prima di calcolare il reciproco del periodo.

#### Soluzione

Il periodo minimo è $1+7+2=10$ ns. La frequenza massima nominale è $1/(10^{-8}\,\mathrm s)=10^8$ Hz, cioè $100$ MHz. Il modello considera la condizione di setup del percorso descritto.

#### Verifica

Il prodotto tra 100 milioni di cicli al secondo e 10 miliardesimi di secondo per ciclo vale uno.
