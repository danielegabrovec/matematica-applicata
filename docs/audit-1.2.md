# Revisione del manuale 1.2

La versione 1.1 conteneva 85 capitoli e 231 esercizi svolti. Solo tre esercizi offrivano un suggerimento distinto e otto una verifica esplicita. Lo studente poteva aprire lo svolgimento e segnare il ripasso, ma non conservare il proprio tentativo accanto al problema. Nel capitolo sui cammini pesati mancava un modo per confrontare BFS e Dijkstra sullo stesso grafo. La spiegazione di ISA e datapath si poteva seguire su carta, senza eseguire l’esempio.

| Materiale | 1.1 | 1.2 |
|---|---:|---:|
| Materie | 11 | 11 |
| Capitoli | 85 | 102 |
| Problemi editoriali dei capitoli | 231 | 328 |
| Varianti parametriche svolte | 0 | 6.592 |
| Consegne con un suggerimento separato | 3 | 6.920 |
| Consegne con una verifica separata | 8 | 6.920 |
| Controlli numerici interattivi | 0 | 4.692 |
| File SVG nel corredo grafico | 58 | 99 |
| Varianti con figura calcolata dai dati | 0 | 704 |
| Laboratori con progetti locali | 5 | 8 |

## Dal riscontro alla lezione

- La divisione dei polinomi e il metodo di Ruffini precedono ora una lezione sulle disequazioni razionali. Uno studio completo di funzione razionale collega dominio, asintoti, segni delle derivate e disegno. Nuovi capitoli trattano similitudine, sostituzione negli integrali, Jacobiano dei cambi di variabili, molteplicità degli autovalori e proiezione del residuo ai minimi quadrati. [Confronto con gli indici di fondamenti](audit-1.2-fondamenti.md)
- L’ordinamento topologico porta dai vincoli di precedenza al controesempio sui pesi negativi. Il laboratorio consente di modificare il grafo, scegliere il metodo e osservare frontiera, predecessori e cammino. [Confronto con gli indici di discreta](audit-1.2-algoritmi.md)
- Nella nuova lezione sulle catene di Markov si passa dalla rappresentazione a grafo a quella matriciale. Statistica, numerica, AI e robotica hanno ricevuto nuovi problemi e soluzioni illustrate. La regressione ora presenta insieme dati, retta e residui. [Revisione delle materie applicate](audit-1.2-applicazioni.md)
- Il capitolo sul processore parte da tre parole in memoria. L’invariante di ciclo spiega perché la somma le comprende tutte. Gli esercizi modificano un dato, un indirizzo e una condizione di salto. Il simulatore permette di verificare ogni previsione fino alla singola scrittura. [Capitolo CPU](../content/digitale/cpu-traccia-memoria.md) · [Specifica ufficiale RV32I](https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html)
- Nel capitolo sull’integrazione nel tempo, lo studente può scegliere un passo che rende instabile Eulero per un decadimento. Le traiettorie si confrontano sullo stesso grafico con Heun, RK4 e un riferimento modificabile. La tabella conserva i valori di ogni passo. [Capitolo sui metodi per ODE](../content/numerico/ode-impliciti-runge-kutta.md)

## Dalla raccolta di esercizi alla collana

Le 206 serie contengono 32 istanze ciascuna. Gli esercizi di una serie condividono un metodo e cambiano i dati del problema e i passaggi dello svolgimento. Una verifica globale confronta i testi di tutte le 6.592 consegne. L’[indice per capitolo](repertorio.md) rende visibili quantità e distribuzione. Alle serie si affiancano [11 prove di sintesi](prove-di-sintesi.md) con dimostrazioni, confutazioni, interpretazioni e scelte di modello.

Sei capitoli specifici estendono il percorso a equazioni irrazionali e soluzioni estranee, correzione degli errori di Hamming, quadratura di Gauss–Legendre, diffusione su griglia, attenzione con maschere e raggiungibilità e osservabilità. Ogni nuovo capitolo esplicita le ipotesi, contiene almeno un esempio ragionato e rimanda alle serie pertinenti.

Le figure statiche effettivamente richiamate nei capitoli sono 98. La [collana PDF](volumi.md) ripartisce il materiale in 11 volumi di teoria e 11 eserciziari. Nell’app il formulario è affiancato da 66 definizioni con esempio, un indice analitico alfabetico e schede di prova con seme riproducibile.

## Risolvere e controllare

Il quaderno salva i passaggi nel profilo locale. Ogni suggerimento si può aprire separatamente. I 116 controlli dei problemi editoriali coprono tutti i 102 capitoli. Si aggiungono 4.576 controlli nelle serie di allenamento. Ciascuno verifica un risultato particolare con aritmetica razionale o con la tolleranza esplicitata. Per una dimostrazione o un procedimento aperto lo studente confronta ipotesi, passaggi e verifica con la soluzione commentata. Le 27 schede del formulario spiegano quando applicare ciascuna formula e rimandano al punto preciso del manuale.

Il processore usa un sottoinsieme intero RV32I di 11 istruzioni, memoria dati separata di 256 byte e al massimo 512 istruzioni per traccia. Il modello conta istruzioni architetturali. Il capitolo sulla pipeline specifica le ipotesi aggiuntive necessarie per stimare i cicli. Il laboratorio sui grafi accetta i pesi di Dijkstra non negativi. L’esempio di Bellman–Ford con pesi negativi è svolto nel testo. Il laboratorio ODE integra problemi scalari a passo fisso. La curva di confronto viene fornita dall’utente e lo scarto acquisisce il significato di errore rispetto alla soluzione esatta solo quando quella curva risolve il problema iniziale.

## Verifica riproducibile

La build convalida i prerequisiti, i riferimenti delle figure, le espressioni KaTeX, le destinazioni del formulario e le chiavi che associano le risposte agli esercizi. I test degli algoritmi confrontano tracce e valori noti. Il collaudo dell’interfaccia scrive un tentativo, corregge una risposta, controlla la stampa, ripristina il quaderno e un progetto dopo il riavvio, segue il cammino da A a B, cambia il passo di Eulero ed esegue un ciclo sulla CPU simulata. Le istruzioni nel [README](../README.md) permettono di ripetere le prove.
