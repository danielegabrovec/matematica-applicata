# Matematica discreta, logica digitale e architettura

La verifica è partita dagli indici pubblicati per quattro manuali. Il percorso locale usa quegli indici per controllare la progressione e la copertura. Le spiegazioni, i problemi, i risultati numerici e i diagrammi del progetto sono originali.

## Indici e riferimenti verificati

- Giulia Maria Piacentini Cattaneo, *Matematica discreta e applicazioni*, Zanichelli. L'indice analitico permette di controllare insiemi e relazioni, divisibilità, induzione, combinatoria, strutture d'ordine, grafi e prime strutture algebriche. Il percorso usa la relazione di divisibilità come ponte fra ordini, MCD e mcm. [Indice PDF Zanichelli](https://staticmy.zanichelli.it/catalogo/assets/aC3.9788808068132.pdf)
- Kenneth H. Rosen, *Discrete Mathematics and Its Applications*, McGraw Hill. Il confronto con l'indice ha evidenziato la necessità di sviluppare relazioni, ordine, analisi di algoritmi, alberi e modelli di calcolo in lezioni dedicate. La probabilità discreta prosegue nella materia Probabilità e statistica. [Indice McGraw Hill](https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html)
- Sarah Harris e David Harris, *Digital Design and Computer Architecture, RISC-V Edition*, Elsevier. L'indice segue il filo dai livelli logici al progetto combinatorio e sequenziale, all'HDL, ai blocchi digitali, alla microarchitettura, alla memoria e all'I/O. Nel percorso locale questi concetti passano dalla mappa di Karnaugh alla ALU, al flip-flop e alla pipeline. [Indice Elsevier](https://shop.elsevier.com/books/digital-design-and-computer-architecture-risc-v-edition/harris/978-0-12-820064-3)
- David A. Patterson e John L. Hennessy, *Computer Organization and Design RISC-V Edition*, seconda edizione, Elsevier. L'indice orienta le lezioni dedicate al linguaggio macchina, al processore, alla gerarchia di memoria e ai processori paralleli. I dettagli delle istruzioni della base intera sono confrontati con la specifica. [Indice Elsevier](https://shop.elsevier.com/books/computer-organization-and-design-risc-v-edition/patterson/978-0-12-820331-6) · [Specifica ufficiale RV32I](https://docs.riscv.org/reference/isa/unpriv/rv32.html)

## Copertura del percorso

| Area | Capitoli aggiunti | Strumenti di verifica |
| --- | --- | --- |
| Relazioni e aritmetica | Equivalenze e partizioni, chiusura transitiva, Hasse, reticoli, Euclide e Bézout, equazioni diofantee, congruenze e compatibilità dei moduli | Diagramma di Hasse e risalita di Bézout |
| Algoritmi e modelli | Ricorrenze, invarianti, alberi di ricorsione, programmazione dinamica con ricostruzione, alberi ricoprenti minimi, percorsi euleriani, colorazione bipartita, DFA e stati prodotto | Albero dei costi, grafo di Kruskal e diagramma di stato con traccia |
| Logica digitale | Forme canoniche e mintermine, Karnaugh, multiplexer, decoder e ALU, sintesi di una FSM, descrizione RTL, setup e hold, soglie e CMOS statico | Karnaugh svolta, traccia dei due registri, scala delle soglie CMOS e laboratorio dei circuiti |
| Architettura | Istruzioni RV32I, datapath e flussi di controllo, pipeline, forwarding e stalli, cache diretta e associativa, TLB e pagine, coerenza, SIMD e Amdahl | Cronogramma della pipeline ed esito dei sei accessi in cache |

I dieci capitoli aggiunti hanno almeno tre esercizi ciascuno, con svolgimenti motivati, e almeno una soluzione con un diagramma SVG etichettato e una descrizione testuale. Cinque capitoli riguardano Matematica discreta e cinque Logica digitale e architettura.

## Uso e limiti del laboratorio

Il simulatore lavora con segnali ideali a un bit. Il pulsante «Avanza clock» produce un fronte comune a tutti i flip-flop. Ogni registro legge il dato precedente al fronte e aggiorna la propria uscita nello stesso turno degli altri. Lo stato iniziale Q è configurabile per ciascun registro. La modalità «Sequenza di prova» accetta da uno a 99 vettori completi e registra anche il tick zero con ingressi a zero, prima di campionare il primo vettore. Il caso guida dei due registri ha il suo vettore già compilato. I dati possono essere letti nella temporizzazione o esportati in CSV.

Lo schema evidenzia fili selezionati, pin senza sorgente e porte lungo i cicli combinatori rilevati. Un circuito con retroazione può funzionare se il percorso passa da un registro. La tabella di verità enumera fino a 10 ingressi delle reti combinatorie complete. I file di progetto JSON conservano posizione dei componenti, collegamenti, impostazioni iniziali, sonde e bozza dei vettori.

L'HDL e i livelli fisici sono trattati come argomenti di studio. La sintesi FPGA, il posizionamento fisico, le simulazioni analogiche SPICE, la verifica temporale con ritardi di libreria e il controllo di un processore RV32I completo richiedono strumenti e modelli dedicati. Il libro introduce le strutture d’ordine, l’aritmetica modulare e i modelli a stati finiti. Gruppi e anelli astratti, crittografia moderna, teoria della calcolabilità avanzata e protocolli completi di coerenza costituiscono approfondimenti specialistici.


La sezione sui codici è sviluppata nel [capitolo sulla correzione degli errori](../content/discreta/codici-hamming.md), con matrice di controllo, sindrome e interpretazione della distanza minima. La [traccia del processore](../content/digitale/cpu-traccia-memoria.md) collega invece ISA, invariante e simulazione di un ciclo.
