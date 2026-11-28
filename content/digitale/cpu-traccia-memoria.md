---
id: cpu-traccia-memoria
area: digitale
order: 3.5
title: "Dal programma alla traccia di una CPU"
summary: "Prevedi il contenuto dei registri e della memoria attraversando un ciclo RISC-V, poi confronta ogni passaggio con il simulatore."
prerequisites: [istruzioni-riscv-pipeline]
aliases: [CPU, RISC-V, RV32I, invariante di ciclo, assembly, memoria, branch, offset]
objectives: [Seguire puntatore e contatore in una scansione, Ricostruire un salto relativo al PC, Riconoscere un errore di allineamento]
lab: cpu
preset: accumulo
sources:
  - title: "RISC-V International, RV32I Base Integer Instruction Set"
    url: "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html"
---

## Come si somma un vettore in memoria

La memoria iniziale contiene le parole con segno 4, −2 e 7 agli indirizzi 0, 4 e 8. Vogliamo scriverne la somma all’indirizzo 12. Nel programma teniamo separati quattro ruoli. `x1` è l’indirizzo della prossima lettura, `x2` è il numero di parole ancora da visitare, `x3` conserva il dato letto e `x4` accumula la somma. Tutti i registri partono da zero in questo laboratorio.

~~~asm
addi x1,x0,0
addi x2,x0,3
ciclo: lw x3,0(x1)
add x4,x4,x3
addi x1,x1,4
addi x2,x2,-1
bne x2,x0,ciclo
sw x4,12(x0)
~~~

La prima lettura porta 4 in `x3`. La somma diventa 4. Il puntatore passa a 4, il contatore scende a 2 e il salto torna alla lettura. Nel secondo giro si legge −2, quindi la somma scende a 2. Nel terzo arriva 7. Ora il contatore vale zero e lo store deposita 9 all’indirizzo 12.

## Perché il ciclo funziona

Dopo $k$ giri completi, il puntatore vale $4k$, il contatore vale $3-k$ e l’accumulatore contiene la somma delle prime $k$ parole. Questa affermazione è un **invariante**. Prima del primo giro vale perché la somma vuota vale zero. Supponiamola vera all’inizio del giro con $k<3$. La load legge la parola di indice $k$, la add la unisce alla somma precedente e le due addizioni immediate aggiornano puntatore e contatore per il giro $k+1$. Alla terza iterazione il contatore raggiunge zero. Il programma ha letto esattamente le tre parole previste.

Contare le istruzioni richiede di contare anche il salto dell’ultimo giro, sebbene quel salto prosegua in sequenza. Le due inizializzazioni, i cinque passi per ciascuno dei tre giri e lo store finale danno $2+3\cdot5+1=18$ istruzioni. Per usare lo stesso schema con un vettore vuoto servirebbe controllare la lunghezza prima della prima lettura.

## Indirizzi e osservazione nel laboratorio

Nel modello il PC parte da `0x100` e ogni istruzione occupa quattro byte. Il PC della lettura è `0x108`. Il branch si trova a `0x118`. Tornare alla lettura richiede uno spostamento di −16 byte rispetto all’indirizzo del branch. Se il confronto fallisce, il PC passa a `0x11C`. L’offset nella load, invece, si somma al registro base e indica un indirizzo **dei dati**.

Apri una copia nel laboratorio ed esegui sette istruzioni. Il PC è tornato a `0x108` con una somma di 4. Fai un passo indietro. Il PC riporta al branch e permette di riesaminare il confronto che ha deciso il salto. Ogni passo rappresenta una istruzione architetturale. Per contare i cicli di clock occorrono le ipotesi sulla pipeline del [capitolo precedente](#/capitolo/istruzioni-riscv-pipeline).

## Esercizi

### Esercizio 1. Una somma con segno

Modifica la parola all’indirizzo 4 portandola da −2 a −6. Prima di eseguire, predici le tre somme parziali e la parola finale all’indirizzo 12.

#### Suggerimento

Annota il valore di x4 subito dopo ogni add. Le istruzioni che aggiornano puntatore e contatore lasciano intatto l’accumulatore.

#### Soluzione

Il primo giro parte da zero e aggiunge 4, ottenendo 4. Il secondo carica −6 nella stessa posizione temporanea e dà $4-6=-2$. Il terzo aggiunge 7 e porta l’accumulatore a 5. Lo store copia 5 da x4 alla parola con indirizzo 12.

![Tabella grafica dei tre giri con indirizzi 0, 4 e 8, addendi 4, −6 e 7 e somme parziali 4, −2 e 5.](/figures/rev-cpu-accumulo.svg)

#### Verifica

Nel laboratorio sostituisci solo la seconda riga della memoria con `4: -6`. Avanza fino alla fine. Nella tabella della memoria cerca l’indirizzo 12 e confronta il valore con x4. Un controllo aritmetico indipendente consiste nel sommare prima i positivi, poi sottrarre 6.

### Esercizio 2. Un indirizzo nel mezzo di una parola

Nel programma originale sostituisci l’incremento del puntatore 4 con 2. Quale istruzione incontra il primo errore e quante istruzioni sono già terminate?

#### Suggerimento

La memoria dati del laboratorio ammette load di parole su indirizzi multipli di quattro. Distingui il momento in cui il puntatore cambia dal momento in cui si usa il suo valore.

#### Soluzione

Le due inizializzazioni riescono. Nel primo giro l’indirizzo 0 è allineato, la somma diventa 4, x1 passa a 2 e il salto torna all’etichetta. Tutte e cinque le istruzioni di quel giro sono terminate. La load all’inizio del secondo giro tenta di leggere una parola all’indirizzo 2. Il simulatore la ferma prima di scrivere x3. La traccia contiene sette istruzioni concluse.

#### Verifica

Esegui il programma modificato. Controlla che l’avviso indichi l’indirizzo non allineato e che x3 conservi il dato 4. Ripristina l’incremento originale e lo stesso accesso torna valido.

### Esercizio 3. Saltare oltre il ciclo

Riscrivi solo l’istruzione di salto sostituendo `bne` con `beq`. Predici il contenuto finale della parola 12 e spiega perché il numero di passi cambia.

#### Suggerimento

Alla prima decisione confronta il contatore appena decrementato con il registro costante x0. Prendi la decisione prima di immaginare il secondo giro.

#### Soluzione

Il primo giro somma 4, porta l’indirizzo a 4 e lascia due parole ancora da elaborare. Il confronto di uguaglianza tra 2 e 0 è falso. L’istruzione successiva è quindi lo store, che scrive la somma parziale 4. Le due inizializzazioni, le cinque istruzioni del giro e lo store danno otto passi.

#### Verifica

Nel progetto duplicato cambia il solo mnemonico. Dopo il settimo passo controlla che il PC punti allo store a 0x11C. Nell’ultimo passo la memoria 12 prende il valore di x4.
