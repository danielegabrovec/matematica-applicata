---
id: livelli-logici-implementazione
area: digitale
title: "Dai livelli fisici alle porte CMOS"
summary: "Interpreta margini di rumore, transistor complementari e ritardi di propagazione per collegare reti booleane ed elettronica."
order: 4.4
prerequisites: ["binario-booleano","circuiti-analogici","stato-clock"]
aliases: ["CMOS", "NMOS", "PMOS", "inverter", "buffer", "livelli logici", "margine di rumore", "fan-out", "potenza dinamica", "tensione"]
objectives: ["Leggere i quattro livelli di specifica di un collegamento digitale", "Ricostruire il comportamento ideale di inverter, NAND e NOR CMOS", "Stimare l'effetto di capacità e commutazioni su ritardo e potenza"]
sources:
  - title: "Harris e Harris, Digital Design and Computer Architecture RISC-V Edition, indice Elsevier"
    url: "https://shop.elsevier.com/books/digital-design-and-computer-architecture-risc-v-edition/harris/978-0-12-820064-3"
  - title: "MIT OpenCourseWare, Computation Structures"
    url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/syllabus/"
---

## Una porta distingue intervalli di tensione

Un circuito digitale usa tensioni e correnti reali. La specifica di una famiglia logica garantisce un limite superiore $V_{\mathrm{OL,max}}$ per una tensione di uscita bassa e un limite inferiore $V_{\mathrm{OH,min}}$ per una tensione di uscita alta. All'ingresso del ricevitore, i valori fino a $V_{\mathrm{IL,max}}$ sono interpretati come bassi, e i valori da $V_{\mathrm{IH,min}}$ in su sono interpretati come alti. L'intervallo fra le soglie d'ingresso non ha interpretazione garantita. I margini nominali, in condizioni dichiarate di alimentazione e carico, sono
$$
NM_L=V_{\mathrm{IL,max}}-V_{\mathrm{OL,max}},\qquad
NM_H=V_{\mathrm{OH,min}}-V_{\mathrm{IH,min}}.
$$

Per collegare famiglie diverse occorre controllare le specifiche del dispositivo che guida il filo e di quello che lo legge. Il margine alto quantifica quanta tensione può perdere un'uscita appena conforme prima di violare la specifica del ricevitore. Il margine basso quantifica quanto può aumentare la tensione di un livello basso. Assieme alle soglie conta il riferimento di massa condiviso e la capacità del dispositivo di pilotare i carichi previsti.

## Da interruttori a inverter, NAND e NOR

Nel modello interruttore di un circuito CMOS statico, un NMOS conduce quando il suo ingresso è alto e un PMOS conduce quando è basso. Gli NMOS sono adatti a connettere il nodo di uscita alla massa tramite una rete *pull-down*. I PMOS lo connettono all'alimentazione tramite una rete complementare *pull-up*. Nell'inverter, con ingresso alto conduce l'NMOS e l'uscita va a zero. Con ingresso basso conduce il PMOS e l'uscita sale. La transizione fisica impiega tempo e durante un intervallo entrambi i rami possono condurre parzialmente.

Per una NAND a due ingressi si mettono due NMOS in serie in basso e due PMOS in parallelo in alto. La via alla massa si chiude soltanto per $A=B=1$. In tutti gli altri casi almeno un PMOS conduce e porta alta l'uscita. Per una NOR si inverte la struttura serie/parallelo. Basta un ingresso alto per chiudere un ramo verso massa, mentre la via alta richiede entrambi gli ingressi bassi. Disegnare prima la condizione di pull-down e poi trovare la rete complementare riduce gli errori di progetto sui livelli stazionari.

## Esempio svolto. Caricare una linea di uscita

Un modello del primo ordine rappresenta l'uscita come una resistenza efficace $R$ che carica una capacità equivalente $C$ del nodo. Dopo un cambiamento da zero all'alimentazione, la tensione cresce come $V(t)=V_{\mathrm{DD}}(1-e^{-t/(RC)})$. Il superamento della metà dell'escursione avviene a $t_{50}=RC\ln 2$. Con $R=2\,\mathrm{k}\Omega$ e $C=25$ pF, il prodotto $RC$ vale $50$ ns e $t_{50}$ vale circa $34.7$ ns. Il limite del modello è l'uso di una resistenza fissa e di una capacità aggregata. I tempi reali si leggono nelle specifiche per un carico dato.

Aggiungere ingressi a un'uscita può aumentare la capacità da caricare e rendere il fronte più lento. La potenza dinamica in prima approssimazione è $P_{\mathrm{din}}\approx\alpha C V_{\mathrm{DD}}^2 f$, con $\alpha$ numero medio di transizioni da basso ad alto per ciclo, $f$ frequenza di riferimento e $C$ capacità commutata. Una porta può avere anche potenza statica e corrente transitoria. Nel confronto fra due configurazioni di una stessa porta, mantenere esplicite le condizioni consente di capire quali termini si semplificano.

## Esercizi

### Esercizio 1. Soglie compatibili

Una sorgente garantisce $V_{\mathrm{OL,max}}=0.35$ V e $V_{\mathrm{OH,min}}=2.6$ V. Il ricevitore garantisce $V_{\mathrm{IL,max}}=0.8$ V e $V_{\mathrm{IH,min}}=2.0$ V. Calcola i margini. Un disturbo additivo di intensità al più $0.5$ V può portare un livello basso garantito fuori specifica?

#### Suggerimento

Per ogni livello abbina il valore peggiore della sorgente alla soglia corrispondente del ricevitore.

#### Soluzione

Il margine basso è $0.8-0.35=0.45$ V. Il margine alto è $2.6-2.0=0.6$ V. Un disturbo positivo di $0.5$ V può spingere il peggior livello basso a $0.85$ V, oltre $0.8$ V. Nel caso alto, un disturbo di $-0.5$ V lascia almeno $2.1$ V, quindi ancora sopra $2.0$ V. Il disegno separa gli intervalli non garantiti del ricevitore dai margini del collegamento.

![Soglie a 0,35, 0,8, 2 e 2,6 volt con margini basso 0,45 e alto 0,60 volt](/figures/dig-soglie-cmos.svg)

#### Verifica

Alla soglia bassa il caso estremo arriva a 0,85 V, oltre il limite di 0,8 V. Ripeti per il livello alto sottraendo lo stesso disturbo.

### Esercizio 2. La via verso massa

In una NAND CMOS a due ingressi, segui lo stato dei rami per $A=1,B=0$. Ripeti per $A=1,B=1$.

#### Suggerimento

Traccia separatamente le due vie, quella verso massa e quella verso l’alimentazione. Una serie conduce solo con entrambi i dispositivi accesi.

#### Soluzione

Con $A=1$ conduce il primo NMOS, ma con $B=0$ il secondo NMOS è interdetto. La serie verso massa resta aperta. Il PMOS comandato da $B$ conduce e l'uscita sale a $1$. Con entrambi gli ingressi alti, entrambi gli NMOS conducono e i PMOS sono interdetti. L'uscita scende a $0$. I due casi rispettano la tabella di NAND.

#### Verifica

Con 10 il ramo verso massa è interrotto. Con 11 è continuo. Le uscite uno e zero coincidono con la tabella NAND.

### Esercizio 3. Cambiare carico e alimentazione

Una porta commuta con la stessa frequenza e attività di prima. La capacità vista raddoppia e la tensione passa da $1.2$ V a $0.9$ V. Qual è il rapporto di potenza dinamica secondo il modello? Se $R$ restasse uguale, come cambierebbe $t_{50}$?

#### Suggerimento

Scrivi il rapporto fra le due potenze prima di sostituire i dati. Controlla quali grandezze si semplificano.

#### Soluzione

Il rapporto è $2(0.9/1.2)^2=2(0.75)^2=1.125$. Il modello prevede un aumento del $12.5\%$, perché il raddoppio di capacità in questo caso supera il beneficio del quadrato della tensione. Con resistenza immutata il prodotto $RC$ raddoppia e così $t_{50}$. In un dispositivo reale una variazione dell'alimentazione può cambiare la resistenza efficace, quindi l'ultima risposta vale per l'ipotesi formulata.

#### Verifica

Il rapporto di tensione vale 3/4. Moltiplica il suo quadrato per due e confronta con 1. Per il ritardo, raddoppiare C raddoppia RC a R costante.
