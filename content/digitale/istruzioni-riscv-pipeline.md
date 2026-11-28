---
id: istruzioni-riscv-pipeline
area: digitale
title: "Istruzioni RISC-V, datapath e pipeline"
summary: "Segui valori e istruzioni dalla specifica RV32I al datapath e calcola l'effetto di dipendenze, forwarding e salti."
order: 3.4
prerequisites: ["architettura-calcolatori","sintesi-combinatoria","stato-clock"]
aliases: ["RISC-V", "RV32I", "datapath", "ISA", "assembly", "load-store", "CPI", "forwarding", "hazard", "branch", "pipeline"]
objectives: ["Seguire un breve programma a registri e memoria", "Distinguere stato architetturale, percorso dei dati e segnali di controllo", "Stimare cicli e prestazioni in una pipeline didattica"]
lab: cpu
preset: datapath
sources:
  - title: "Patterson e Hennessy, Computer Organization and Design RISC-V Edition, indice Elsevier"
    url: "https://shop.elsevier.com/books/computer-organization-and-design-risc-v-edition/patterson/978-0-12-820331-6"
  - title: "RISC-V International, specifica RV32I"
    url: "https://docs.riscv.org/reference/isa/unpriv/rv32.html"
---

## Che cosa vede il programma

L'ISA specifica istruzioni, registri e comportamento osservabile. In RV32I si hanno $32$ registri interi a $32$ bit. Il registro `x0` legge sempre zero. Il program counter (PC) indica l'indirizzo dell'istruzione corrente. Qui consideriamo le istruzioni base a $32$ bit, che occupano quattro byte. In assenza di un salto, il PC passa da $p$ a $p+4$. Il confronto fra progettazioni parte da questa regola osservabile e può essere svolto senza conoscere il numero di cicli scelto dal circuito.

RISC-V segue un'organizzazione load-store. `lw rd, offset(rs1)` legge una parola dall'indirizzo calcolato come registro base più offset in byte. `sw rs2, offset(rs1)` scrive una parola all'indirizzo così calcolato. Le operazioni aritmetiche come `add rd, rs1, rs2` usano registri. In `addi` il secondo operando è l'immediato con segno codificato nell'istruzione. `beq` confronta due registri e, se uguali, usa come nuovo PC la destinazione relativa all'istruzione di salto. Le tabelle ufficiali descrivono inoltre i formati di codifica, il campo opcode e come si ricompongono gli immediati.

## Datapath e controllo

Un **datapath** è il percorso dei valori attraverso componenti come file dei registri, ALU, memoria e multiplexer. Il controllo interpreta l'istruzione e abilita scritture e selezioni. Per `lw`, l'ALU somma base e immediato, si legge la memoria all'indirizzo, infine un multiplexer sceglie il dato letto per scriverlo in `rd`. Per `add`, gli operandi arrivano dai registri e il valore da scrivere proviene dall'ALU. Per `sw`, il calcolo dell'indirizzo è simile alla lettura, ma si abilita la scrittura in memoria e il file dei registri resta invariato.

Per esempio, con `x5=100`, `M[104]=9` e `x6=4`, la sequenza `lw x7,4(x5)`, `add x8,x7,x6`, `sw x8,8(x5)` scrive $13$ all'indirizzo $108$. La traccia esplicita sia l'indirizzo sia il dato trasferito. Confondere i due produrrebbe una previsione impossibile da riconciliare con l'istruzione.

## Esempio svolto. Dalla latenza al throughput

In una pipeline didattica a cinque stadi, IF preleva l'istruzione, ID la decodifica e legge i registri, EX calcola, MEM accede alla memoria e WB scrive il risultato. Dopo il riempimento, ciascuna istruzione indipendente conclude a ogni ciclo in condizioni ideali. Per $n$ istruzioni servono $n+4$ cicli. Il tempo di un gruppo è il numero di cicli moltiplicato per la durata del ciclo. Una singola istruzione continua ad attraversare cinque stadi.

Un risultato di ALU tipicamente diventa disponibile prima di WB. Con **forwarding**, il risultato può raggiungere direttamente lo stadio EX di un'istruzione dipendente. Una lettura dalla memoria rende invece disponibile il dato più tardi, alla fine di MEM nel modello qui usato. Un’operazione subito successiva che usa il dato ha bisogno di un ciclo di attesa. Le altre categorie di conflitto includono una risorsa occupata da due stadi e un salto la cui destinazione utile diventa nota dopo aver prelevato istruzioni successive. Un modello di previsione sbagliata può annullare il lavoro già in corso.

Per $100$ istruzioni, $6$ cicli di attesa e due errori di previsione da tre cicli, il totale è $100+4+6+6=116$. Il CPI osservato per il gruppo è $1.16$. Con periodo $0.8$ ns, il gruppo impiega $92.8$ ns.

## Esercizi

### Esercizio 1. Il dato arriva un ciclo dopo

Traccia la sequenza già discussa con `lw`, `add`, `sw`, supponendo forwarding da MEM verso EX e dal risultato di ALU al dato dello store. Indica dove serve un'attesa e quando finisce lo store, contando anche WB come attraversamento didattico.

#### Suggerimento

Segna il ciclo in cui la load rende disponibile il dato e quello in cui la add lo richiede in EX.

#### Soluzione

La lettura segue IF, ID, EX, MEM e WB ai cicli da $1$ a $5$. Il dato letto arriva dopo MEM, quindi `add` non può usarlo in EX al ciclo $4$. Resta un ciclo in ID, va in EX al $5$ e in WB al $7$. Lo store procede in EX al $6$, usa il dato inoltrato quando arriva in MEM al $7$ e attraversa lo slot WB inattivo al ciclo $8$. Il totale è $3+4+1=8$.

![Cronogramma con IF ID EX MEM WB per tre istruzioni e uno stallo dovuto al dato della load](/figures/dig-pipeline-load-use.svg)

#### Verifica

Tre istruzioni in cinque stadi danno sette cicli ideali. L’unica bolla porta la fine del gruppo al ciclo otto.

### Esercizio 2. Seguire il PC e i registri

Il PC è $0x100$. Le tre istruzioni in indirizzi consecutivi sono `addi x4,x0,7`, `addi x6,x4,-2`, `beq x6,x4,meta`. Quali sono i valori di `x4`, `x6` e del PC appena dopo il salto condizionale?

#### Suggerimento

Cerca i due valori letti dal confronto e annota sia l’indirizzo del salto sia quello sequenziale.

#### Soluzione

Il primo `addi` calcola $0+7=7$ e il secondo calcola $7-2=5$. L'istruzione `beq` è in $0x108$ e confronta $5$ con $7$. La condizione è falsa, quindi il nuovo PC sequenziale è $0x10C$. I valori dei registri restano invariati durante il confronto.

#### Verifica

Con x4 uguale a 7 e x6 uguale a 5 il confronto di uguaglianza è falso. Quattro byte dopo 0x108 si trova 0x10C.

### Esercizio 3. Quando la pipeline vince

Confronta due processori che eseguono $24$ istruzioni identiche. Il primo ha CPI $1$ e periodo $4$ ns. Il secondo ha cinque stadi, periodo $1.2$ ns e $9$ cicli di attesa complessivi. Includi il riempimento iniziale.

#### Suggerimento

Separa le unità. Conta prima i cicli, poi moltiplica il totale per il periodo di quella specifica macchina.

#### Soluzione

Il primo impiega $24\cdot4=96$ ns. Il secondo richiede $24+4+9=37$ cicli, quindi $37\cdot1.2=44.4$ ns. Il rapporto dei tempi è circa $2.16$. Il CPI osservato della pipeline è $37/24$, maggiore di $1$. Il vantaggio deriva qui dal periodo più corto, tenendo conto anche degli stalli.

#### Verifica

Il confronto temporale è fra 44,4 ns e 96 ns. Dividere i due tempi deve dare lo stesso rapporto ottenuto da cicli per periodo.
