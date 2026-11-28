---
id: progetto-fsm-hdl
area: digitale
title: "Progettare e verificare macchine a stati"
summary: "Dalla specifica a registro, logica di transizione e test. Introduzione all'HDL e ai vincoli sincroni."
order: 2.4
prerequisites: ["stato-clock","sintesi-combinatoria","automi-linguaggi"]
aliases: ["macchina di Moore", "macchina di Mealy", "SystemVerilog", "HDL", "testbench", "reset", "setup hold", "metastabilità", "cammino critico"]
objectives: ["Derivare ingressi D e uscite da una tabella di stati", "Seguire una temporizzazione distinguendo ciclo e ritardo fisico", "Progettare vettori di prova per reset, transizioni e casi limite"]
sources:
  - title: "Harris e Harris, Digital Design and Computer Architecture RISC-V Edition, indice Elsevier"
    url: "https://shop.elsevier.com/books/digital-design-and-computer-architecture-risc-v-edition/harris/978-0-12-820064-3"
  - title: "MIT OpenCourseWare, Computation Structures"
    url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/syllabus/"
lab: circuit
preset: cascata
---

## Il registro separa due istanti

Una macchina sincrona usa un registro per lo stato $q_k$, una rete combinatoria per il prossimo stato $q_{k+1}=F(q_k,u_k)$ e una funzione per l'uscita. Il modello di Moore usa $y_k=G(q_k)$. Il modello di Mealy usa $y_k=G(q_k,u_k)$. I flip-flop aggiornano insieme il loro stato al fronte attivo. Per esempio, se due DFF sono in cascata e iniziano a zero, al primo fronte con ingresso $1$ la coppia diventa $(1,0)$. Il secondo stadio campiona l'uscita precedente del primo e raggiunge $1$ al fronte seguente, se l'aggiornamento è abilitato.

La tabella di transizione deve specificare cosa succede per tutte le combinazioni di stato e ingresso. Se una codifica usa tre stati e due bit, resta un codice libero. Puoi impostare il suo ritorno allo stato iniziale per recuperare da un errore, oppure sfruttarlo come irrilevante in un progetto che dimostri che quel codice è irraggiungibile. La differenza cambia il comportamento osservabile da uno stato anomalo.

## Esempio svolto. Riconoscere due uno consecutivi

Una linea invia un bit per ciclo. Vuoi accendere un indicatore dal fronte che completa una sequenza di almeno due uno consecutivi. Usi tre stati di Moore. In $S_0$ non c'è un uno in coda, in $S_1$ ce n'è uno solo, in $S_2$ ce ne sono almeno due. L'indicatore vale $1$ solo in $S_2$.

| Stato corrente | Ingresso 0 | Ingresso 1 | Indicatore |
| --- | --- | --- | --- |
| $S_0$ | $S_0$ | $S_1$ | 0 |
| $S_1$ | $S_0$ | $S_2$ | 0 |
| $S_2$ | $S_0$ | $S_2$ | 1 |
| Stato riservato | $S_0$ | $S_0$ | 0 |

Assegniamo $S_0=00$, $S_1=01$, $S_2=10$, con $11$ riservato. Per $x=1$, il bit alto del prossimo stato vale $1$ in $01$ e $10$, dove i due bit sono diversi. Quindi $D_1=x\land(q_1\oplus q_0)$. Il bit basso vale $1$ solo quando $x=1$ e lo stato è $00$, quindi $D_0=x\land\neg q_1\land\neg q_0$. L'uscita è $y=q_1\land\neg q_0$. Con i bit $0,1,1,1,0$, la traccia dopo ogni fronte è $00,01,10,10,00$, e l'uscita è $0,0,1,1,0$.

## Descrizione hardware e verifica

In un linguaggio di descrizione hardware (HDL), una descrizione RTL separa i registri dalla logica che calcola i prossimi valori. Il codice seguente mostra un registro D con reset sincrono. Il reset viene valutato al fronte positivo come il dato. L'assegnazione non bloccante consente ai vari registri nello stesso fronte di leggere i valori precedenti.

~~~systemverilog
module registro_d(input logic clock, reset, d, output logic q);
  always_ff @(posedge clock) begin
    if (reset) q <= 1'b0;
    else       q <= d;
  end
endmodule
~~~

Nel testbench conviene cambiare gli ingressi lontano dal fronte e confrontare le uscite dopo l'aggiornamento. Specifica stato iniziale, sequenza di ingressi e risultati attesi. Verifica il primo fronte, transizioni che mantengono lo stato, transizioni che lo cambiano, reset da uno stato non iniziale e casi con ingressi ripetuti. Il laboratorio usa clock manuale e livelli ideali deterministici. La simulazione HDL consente ulteriori modelli, stati incogniti e test automatici.

## Setup, hold e segnali esterni

In un modello a clock ideale senza disallineamenti, una condizione semplificata per il periodo è $T\ge t_{\mathrm{cq,max}}+t_{\mathrm{comb,max}}+t_{\mathrm{setup}}$. La condizione di hold coinvolge invece il percorso breve, $t_{\mathrm{cq,min}}+t_{\mathrm{comb,min}}\ge t_{\mathrm{hold}}$. Allungare il periodo facilita il setup ma lascia invariati i ritardi subito dopo lo stesso fronte. Se l'ingresso è asincrono, un circuito può attraversare uno stato analogico intermedio quando si viola la finestra di campionamento. In un progetto reale un sincronizzatore a due stadi riduce la probabilità che il problema si propaghi. La stima dipende dalla tecnologia e dall'intervallo di assestamento.

## Laboratorio

Apri il modello dei due registri in cascata. Nella temporizzazione espandi «Sequenza di prova» ed esegui i quattro bit preimpostati. Confronta la traccia con il primo esercizio. Prova anche il modello «Flip-flop» con retroazione e fai avanzare almeno quattro fronti. Osserva $Q$ e attiva una sonda sull'uscita NOT. Il NOT fornisce il valore $D$ da campionare al fronte successivo. Usa la traccia per descrivere l'alternanza senza introdurre una scala in nanosecondi.

## Esercizi

### Esercizio 1. Un registro in cascata

Due flip-flop partono con $Q_1=Q_2=0$. Il primo campiona l'ingresso $x$ e il secondo campiona $Q_1$. Calcola la traccia per $x=1,0,1,1$.

#### Suggerimento

Prima del fronte fotografa entrambi i registri. Usa quella fotografia per scrivere la riga successiva.

#### Soluzione

Al primo fronte $Q_1$ prende $1$, ma $Q_2$ legge il vecchio $Q_1=0$. Al secondo fronte la coppia è $(0,1)$, al terzo $(1,0)$ e al quarto $(1,1)$. Il secondo segnale è una copia dell'ingresso ritardata di un fronte ulteriore. Nel diagramma gli scalini sono disegnati subito dopo ciascun fronte, come in un modello ideale.

![Temporizzazione a gradini per ingresso x e due registri in cascata con gli stati da tick zero a quattro](/figures/dig-clock-cascata.svg)

#### Verifica

La colonna di uscita del secondo registro deve essere la colonna del primo traslata di un fronte.

### Esercizio 2. Un periodo insufficiente

Un registro ha $t_{\mathrm{cq,max}}=1.2$ ns e $t_{\mathrm{cq,min}}=0.4$ ns. Il percorso combinatorio ha estremi $0.3$ ns e $4.5$ ns. Il registro ricevente richiede setup $1.0$ ns e hold $0.9$ ns. Controlla il periodo $6$ ns e la condizione di hold.

#### Suggerimento

Disegna su due righe il percorso massimo per il setup e quello minimo per l’hold. Solo il primo comprende il periodo tra due fronti.

#### Soluzione

Per il setup servono $1.2+4.5+1.0=6.7$ ns, quindi $6$ ns sono insufficienti. Per l'hold il margine è $0.4+0.3-0.9=-0.2$ ns. Aumentare il periodo a $7$ ns può risolvere il primo problema in questo modello. Per risolvere il secondo occorre aumentare di almeno $0.2$ ns il ritardo minimo considerato o modificare il progetto del cammino.

#### Verifica

Il vincolo di setup richiede almeno 6,7 ns. Portare il periodo a questo valore lascia ancora da recuperare 0,2 ns sul percorso minimo.

### Esercizio 3. Verificare il rientro da un codice libero

Per il rilevatore di due uno consecutivi, supponi di iniziare nello stato riservato $11$ e di leggere $1,1,1$. Trova le tre uscite dopo i fronti e spiega il ruolo della riga riservata.

#### Suggerimento

Parti dal codice riservato e tratta il primo fronte separatamente. Solo dopo il recupero usa la tabella di funzionamento ordinaria.

#### Soluzione

Dallo stato riservato il primo ingresso riporta a $00$ e l'uscita vale $0$. Il secondo uno porta a $01$, ancora con uscita $0$. Il terzo porta a $10$, con uscita $1$. La riga di recupero rende deterministico il ritorno da un codice inatteso e ritarda l'accensione fino a quando la macchina ha registrato due uno validi.

#### Verifica

Segui tre fronti con ingresso alto. I codici di arrivo devono essere nell’ordine 00, 01 e 10.
