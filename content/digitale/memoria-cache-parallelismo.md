---
id: memoria-cache-parallelismo
area: digitale
title: "Gerarchia di memoria, cache e parallelismo"
summary: "Interpreta tracce di accesso, misura il costo dei miss, distingui cache e traduzione di indirizzo e quantifica i limiti del parallelismo."
order: 5.4
prerequisites: ["architettura-calcolatori","indirizzi-stack-io","istruzioni-riscv-pipeline"]
aliases: ["località", "AMAT", "miss rate", "cache associativa", "linea di cache", "miss obbligatorio", "miss di capacità", "miss di conflitto", "rimpiazzo LRU", "pagina", "TLB", "SIMD", "GPU", "legge di Amdahl", "false sharing"]
objectives: ["Scomporre indirizzi e seguire hit e miss riproducibili", "Distinguere TLB, page fault e cache miss", "Stimare tempi medi di accesso e speedup con ipotesi esplicite"]
sources:
  - title: "Patterson e Hennessy, Computer Organization and Design RISC-V Edition, indice Elsevier"
    url: "https://shop.elsevier.com/books/computer-organization-and-design-risc-v-edition/patterson/978-0-12-820331-6"
  - title: "Harris e Harris, Digital Design and Computer Architecture RISC-V Edition, indice Elsevier"
    url: "https://shop.elsevier.com/books/digital-design-and-computer-architecture-risc-v-edition/harris/978-0-12-820064-3"
  - title: "Mark D. Hill e Alan Jay Smith, Evaluating Associativity in CPU Caches, IEEE Transactions on Computers, 1989"
    url: "https://pages.cs.wisc.edu/~markhill/papers/toc89_cpu_cache_associativity.pdf"
---

## Perché una gerarchia può accelerare

La località temporale si osserva quando si accede di nuovo a un dato entro poco tempo, per esempio un accumulatore in un ciclo. La località spaziale si osserva quando accessi vicini nel codice si rivolgono a indirizzi vicini. Una cache trasferisce e conserva linee, ognuna contenente più byte. Il primo accesso a un blocco appena utilizzato può mancare, mentre gli accessi ai byte successivi della stessa linea possono essere hit.

Per una cache con linee da $B$ byte e $S$ insiemi, l'indirizzo in byte $a$ assegna blocco $b=\lfloor a/B\rfloor$, offset $a\bmod B$ e insieme $b\bmod S$. Il tag è $\lfloor b/S\rfloor$. Se $B$ e $S$ sono potenze di due, offset e indice occupano rispettivamente $\log_2B$ e $\log_2S$ bit. In una cache a mappatura diretta ogni insieme ha una via. In una cache associativa a più vie, più blocchi con stesso indice possono coesistere. Occorre una regola di rimpiazzo quando tutte le vie candidate sono occupate.

La politica write-through propaga la scrittura al livello successivo e spesso si accompagna a un buffer di scrittura. Con write-back si marca la linea come modificata e la si scrive al livello successivo quando viene rimpiazzata, se necessario. La politica di allocazione alla scrittura governa invece se un write miss porta o meno il blocco nella cache. Sono due scelte distinte.

## Esempio svolto. Calcolare il tempo medio di accesso

Supponi che una cache richieda $1$ ns per verificare e servire un hit. Nel $5\%$ dei casi avviene un miss, che aggiunge $40$ ns al costo di verifica. Il tempo medio (AMAT, *average memory access time*) è
$$
T_{\mathrm{medio}}=T_{\mathrm{hit}}+p_{\mathrm{miss}}T_{\mathrm{penalita}}=1+0.05\cdot40=3\,\mathrm{ns}.
$$
La penalità va definita come costo aggiuntivo. Se invece i $40$ ns includono già la consultazione della cache, si usa la media pesata $0.95\cdot1+0.05\cdot40=2.95$ ns. Il numero serve a confrontare modelli con le stesse convenzioni. In un processore reale alcuni ritardi possono sovrapporsi.

## Distinguere miss obbligatori, di conflitto e di capacità

Nelle tracce di sola lettura con cache inizialmente vuota e senza prefetch, il primo accesso a un blocco è un **miss obbligatorio**. Per classificare i miss successivi, usa come riferimento una cache completamente associativa con lo stesso numero di linee, la stessa dimensione di blocco e rimpiazzo LRU. LRU sostituisce il blocco usato meno recentemente. Se nel riferimento l’accesso è un hit, la mappatura in insiemi della cache studiata ha causato un **miss di conflitto**, nell’ipotesi che anche la cache studiata usi LRU quando applicabile. Se manca anche nel riferimento, lo si classifica come **miss di capacità**. Per esempio, in quattro linee completamente associative con LRU, la traccia di blocchi $0,1,2,3,4,0$ perde il blocco 0 al quinto accesso e quindi manca quando ricompare 0.

### Esempio svolto. Stessa capacità, due modi di assegnare le linee

Confronta una cache a mappatura diretta con quattro insiemi e una cache a due vie con due insiemi. Entrambe sono inizialmente vuote e hanno quattro linee da otto byte, per un totale di 32 byte di dati. Considera gli indirizzi in byte $0,32,0,32,8,40,8,40$. Dividendo per otto si ottengono i blocchi $0,4,0,4,1,5,1,5$. Nella cache diretta l’insieme è il resto del blocco modulo quattro. Nella cache a due vie è il resto modulo due.

| Indirizzo (byte) | Blocco | Insieme diretto | Esito diretto | Insieme a due vie | Esito a due vie |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | Miss | 0 | Miss |
| 32 | 4 | 0 | Miss | 0 | Miss |
| 0 | 0 | 0 | Miss | 0 | Hit |
| 32 | 4 | 0 | Miss | 0 | Hit |
| 8 | 1 | 1 | Miss | 1 | Miss |
| 40 | 5 | 1 | Miss | 1 | Miss |
| 8 | 1 | 1 | Miss | 1 | Hit |
| 40 | 5 | 1 | Miss | 1 | Hit |

Nella cache diretta le coppie $(0,4)$ e $(1,5)$ si rimpiazzano a ogni alternanza. Nella cache a due vie ciascuna coppia convive nello stesso insieme. La cache completamente associativa di riferimento può trattenere tutti e quattro i blocchi, quindi i quattro miss aggiuntivi della cache diretta sono conflitti. In questo esempio bastano due vie per evitarli.

![Traccia degli otto indirizzi con otto miss a mappatura diretta e quattro miss a due vie. Sotto sono indicate le linee finali dei due modelli.](/figures/rev-practice-dig-associativita.svg)

Supponi ora di pagare sempre 1 ns di consultazione nella cache diretta e 2 ns in quella a due vie, con una penalità aggiuntiva di 24 ns a ogni miss e accessi serviti in sequenza. I tempi medi misurati su questa traccia sono $1+1\cdot24=25$ ns e $2+\tfrac{4}{8}\cdot24=14$ ns. La riduzione della probabilità di miss vale $12$ ns per accesso. Tenendo fisse le altre condizioni, l’organizzazione a due vie pareggerebbe quella diretta con una consultazione di $1+12=13$ ns. Su una traccia con meno riusi nello stesso insieme il risparmio può essere inferiore.

## Traduzione di indirizzo e coerenza

Con pagine da $4$ KiB, un indirizzo virtuale a byte ha $12$ bit di offset. Il numero di pagina virtuale viene tradotto in numero di pagina fisica tramite tabelle. Un TLB conserva traduzioni recenti. Un TLB miss richiede di recuperare una traduzione. Se la pagina è valida e residente si può completare l'operazione senza caricare dati da disco. Un page fault segnala invece una condizione che deve gestire il sistema operativo, per esempio una pagina assente o un accesso che viola i permessi. Un cache miss riguarda la presenza di una linea e può avvenire a traduzione già nota.

Quando più core mantengono copie di una linea, un protocollo di coerenza coordina le scritture e le osservazioni di quella linea. Dati indipendenti ma nella stessa linea possono causare traffico se due core li modificano di continuo. È il *false sharing*. Staccare i dati per core o riordinare gli accessi può diminuire il costo, da misurare sul carico reale.

## Quantificare il parallelismo

In SIMD una sola istruzione applica la stessa operazione a più elementi. Una GPU usa molte unità di esecuzione per elaborare gruppi di dati. Divisione del lavoro, accessi alla memoria e trasferimenti possono limitare il vantaggio. Se la parte seriale del lavoro ha frazione $f$, la legge di Amdahl nel modello ideale con $p$ esecutori dà $S(p)=1/(f+(1-f)/p)$. Questa stima tratta la dimensione del problema come fissata e trascura i costi di coordinamento. Per $f>0$, il limite aumentando $p$ è $1/f$.

## Esercizi

### Esercizio 1. Traccia di una cache diretta

Una cache inizialmente vuota ha quattro insiemi e linee da otto byte. Segui gli indirizzi in byte $0,4,32,0,8,12$. Indica hit o miss, insieme e tag.

#### Suggerimento

Per ogni indirizzo ricava numero di blocco e indice. Aggiorna il tag della sola linea coinvolta, anche dopo un conflitto.

#### Soluzione

Gli indirizzi $0,4$ sono nel blocco $0$, insieme $0$, tag $0$. Il primo è miss e il secondo hit. $32$ appartiene al blocco $4$, ancora nell'insieme $0$ ma con tag $1$, quindi rimpiazza il blocco $0$. Il successivo $0$ manca e rimette tag $0$ in quell'insieme. Infine $8$ e $12$ appartengono al blocco $1$, insieme $1$, tag $0$. Il primo è miss, il secondo è hit. I miss sono quattro su sei.

![Traccia della cache con le sei richieste, tag e insieme, alternanza dei tag nell'insieme zero e due hit](/figures/dig-cache-traccia.svg)

#### Verifica

Nella sequenza 0, 4, 32, 0, 8, 12 le letture 4 e 12 riusano un blocco presente. Restano quattro miss su sei.

### Esercizio 2. Indirizzi virtuali e pagine

Con pagine da $4$ KiB, scomponi $0x12345$ in numero di pagina e offset. Se la pagina virtuale si traduce nella pagina fisica $0xAB$, qual è l'indirizzo fisico?

#### Suggerimento

Isola i bit di offset prima di consultare la tabella delle pagine. La traduzione cambia soltanto il numero di pagina.

#### Soluzione

Il fondo di un indirizzo è l'offset entro la pagina. Dodici bit equivalgono a tre cifre esadecimali, quindi il numero di pagina è $0x12$ e l'offset è $0x345$. La traduzione sostituisce il numero di pagina, lascia invariato l'offset e dà $0xAB345$.

#### Verifica

L’indirizzo fisico 0xAB345 conserva le ultime tre cifre esadecimali, pari ai dodici bit di offset.

### Esercizio 3. Sei volte più veloce?

In un calcolo il $20\%$ del tempo è seriale. Calcola lo speedup ideale con otto esecutori e spiega se uno speedup di sei volte è possibile aumentando ancora il numero di esecutori.

#### Suggerimento

Normalizza il tempo iniziale a uno e suddividilo in frazione seriale e frazione accelerabile.

#### Soluzione

Il tempo relativo è $0.2+0.8/8=0.3$. Lo speedup è $1/0.3=10/3$, circa $3.33$. Anche con un numero arbitrariamente grande di esecutori il tempo seriale resta $0.2$ del totale originale, da cui il limite di $5$. Per avvicinarsi a sei occorre ridurre la frazione seriale o modificare il modello del problema.

#### Verifica

Il nuovo tempo pari a 0,3 giustifica un fattore 10/3. Anche annullando la parte parallela resterebbe il tempo seriale 0,2.
