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

## Prova di sintesi

Le prestazioni di un sistema di memoria dipendono sia dall'organizzazione sia dalla sequenza concreta degli accessi. Usa tracce e semplici modelli di latenza per separare le due cause.

## Esercizi


### Esercizio 1. Traccia dati

I registri iniziali sono $r_1=4$, $r_2=7$. Una CPU esegue prima $r_3\gets r_1+r_2$, poi $r_4\gets 2r_3$. Trova il risultato e indica la dipendenza.

#### Suggerimento

Annota per ogni istruzione i registri letti e il registro scritto. Trasferisci il nuovo valore alla riga successiva.

#### Soluzione

La ALU calcola $r_3=11$ e poi $r_4=22$. La seconda istruzione legge $r_3$ prodotto dalla prima. Se fosse letta prima che il valore corretto sia disponibile, il risultato dipenderebbe dal vecchio contenuto. La pipeline deve fornire il valore tramite inoltro o ritardare la lettura.

#### Verifica

Dividi il risultato finale per due. Ritrovi il valore intermedio 11, che deve coincidere con la somma dei due registri iniziali.

### Esercizio 2. Tag, indice e offset

Una cache a mappatura diretta da $1024$ byte di dati ha linee da $16$ byte. Scomponi un indirizzo lungo $16$ bit.

#### Suggerimento

Parti dal numero di byte per linea, poi dal numero di linee. Conta i bit necessari a selezionare ciascuno dei due.

#### Soluzione

I $16$ byte per linea richiedono $\log_2 16=4$ bit di offset. Le linee sono $1024/16=64$, quindi l'indice richiede $6$ bit. Restano $16-4-6=6$ bit di tag. Due indirizzi con stesso indice e tag diversi competono per la stessa linea.

#### Verifica

I campi occupano in totale 6+6+4=16 bit. Cambiare soltanto uno dei quattro bit meno significativi mantiene la stessa linea.

### Esercizio 3. Prova di sintesi · Una percentuale di hit migliore

Confuta «fra due cache è sempre più veloce quella con percentuale di hit maggiore». Assumi accessi seriali, lookup sempre pagato e penalità aggiuntiva identica di 40 cicli per ogni miss. Costruisci due cache con percentuali e costi di lookup compatibili con il controesempio e indica quando basterebbe confrontare le percentuali.

#### Suggerimento

Scrivi i cicli medi come costo pagato sempre più il costo pagato solo nei miss. Lascia che il lookup costi di più nella cache con più hit.

#### Soluzione

La cache A ha un hit rate del 95% e costo iniziale di 4 cicli, per una media $4+0{,}05\cdot40=6$. La cache B ha il 90% e costa inizialmente 1 ciclo, per $1+0{,}10\cdot40=5$. Il costo aggiuntivo per miss è lo stesso e A ha più hit, ma B è mediamente più veloce. A pari lookup e pari penalità positiva, la media decresce con la percentuale di hit, quindi lì il confronto basta. Una misura su una CPU che sovrappone gli accessi richiederebbe un modello ulteriore.

#### Verifica

Controlla che la penalità sia aggiuntiva e venga sommata soltanto nei miss. Verifica che il controesempio rispetti la stessa penalità e la condizione sugli accessi.

### Esercizio 4. Prova di sintesi · Leggere l'espulsione dalla traccia

Una cache diretta di quattro righe usa indice $b\bmod4$ per il blocco $b$. Una cache alternativa ha due insiemi e due vie ciascuno, con indice $b\bmod2$ e LRU. Entrambe sono vuote all'inizio.

| Accesso | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Blocco | 0 | 4 | 0 | 4 | 1 | 1 |

Ricostruisci hit e miss delle due cache e spiega quale comportamento è dovuto ai conflitti e quale al primo accesso.

#### Suggerimento

Tieni una lista con etichetta di blocco per ogni riga o via. I blocchi 0 e 4 condividono indice in entrambe ma occupano un numero diverso di posti disponibili.

#### Soluzione

Nella cache diretta 0 e 4 si espellono a vicenda dalla riga 0. La sequenza è M, M, M, M, M, H. Nella cache a due vie i blocchi 0 e 4 coesistono nell'insieme 0, per M, M, H, H, M, H. Il blocco 1 entra in una posizione diversa e al secondo accesso è presente in entrambe. I primi accessi a 0, 4 e 1 sono miss obbligati. I miss ulteriori di 0 e 4 nella cache diretta sono dovuti al conflitto d'indice: una cache pienamente associativa con la stessa capacità li avrebbe evitati.

#### Verifica

Mostra lo stato dopo i primi quattro accessi e conta separatamente i miss obbligati e quelli aggiuntivi. I due modelli devono avere la stessa capacità in blocchi.

### Esercizio 5. Prova di sintesi · Scegliere la misura per una memoria

Un'applicazione alterna scansioni sequenziali di immagini grandi e aggiornamenti ripetuti su un piccolo insieme di pixel. Il sistema offre un cambio di layout delle immagini e una cache con più vie ma stesso numero totale di blocchi. Progetta un esperimento per decidere se usare una o entrambe le modifiche, distinguendo località spaziale, riuso temporale e conflitti.

#### Suggerimento

Dividi il carico in fasi, misura anche configurazioni singole e scegli tracce che cambino una proprietà per volta. Conserva un riferimento comune.

#### Soluzione

Confronto quattro casi: layout originale e nuovo, ciascuno con l'associatività di base e quella maggiore. Tengo fissi algoritmo, dimensioni, blocchi e dati all'interno della coppia di confronto. Nelle scansioni confronto righe contigue e passi larghi del layout per evidenziare quanti elementi utili usa ogni blocco. Negli aggiornamenti confronto un insieme piccolo ben distribuito con uno di uguale dimensione che si concentra su pochi indici. Registro miss per fase, traffico e tempo totale, ripetendo sia a cache fredda sia a regime. Il miss che scompare con più vie a capacità fissa indica conflitto nella traccia controllata. Il calo di miss della scansione con accessi contigui è evidenza di migliore località spaziale. Decido sul carico rappresentativo misurando anche la latenza di lookup, che potrebbe compensare il beneficio delle vie.

#### Verifica

Il tuo piano deve consentire di attribuire separatamente gli effetti e includere una metrica di tempo. Descrivi almeno un risultato che ti farebbe mantenere la configurazione iniziale.
