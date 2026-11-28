# Audit e revisione 1.2 delle applicazioni

## Lettura dei dati e regressione

Il laboratorio mostrava una dispersione quando era disponibile una retta. Una colonna costante, poche coppie complete o celle vuote potevano lasciare il lettore senza contesto. In alcuni CSV con intestazioni multicolonna, una riga irregolare faceva ricadere il rilevamento in un’interpretazione a colonna singola.

| Controllo | Comportamento della revisione |
| --- | --- |
| Struttura del CSV | Virgola, punto e virgola o tabulazione. Le intestazioni guidano il rilevamento. Un file multicolonna deve conservare il numero dei campi per record. Separazioni ambigue e virgolette malformate producono un messaggio specifico. Una colonna singola può contenere valori con virgola decimale. |
| Celle e righe | Le celle vuote esplicite e i campi con testo hanno conteggi separati. I record vuoti senza delimitatori e senza virgolette sono ignorati. Le tabelle numerano i record dati dopo l’intestazione, includendo eventuali campi con ritorni a capo come parte dello stesso record. |
| Distribuzioni | Ogni istogramma usa tutte le celle numeriche della propria colonna. Le classi sono equispaziate alla precisione disponibile, con fino a 16 intervalli secondo la regola di Sturges. Un campione costante ha una sola frequenza. L’ultimo intervallo include il massimo. |
| Retta e residui | La regressione con intercetta usa solo coppie complete. I dati sono centrati e riscalati prima dei prodotti per preservare gli scarti. Il fit è esteso entro le ascisse osservate. Per ascisse costanti la dispersione resta visibile e la pendenza non è identificata. Con ordinata costante la retta è orizzontale e Pearson e R² sono indefiniti. |
| Lettura ed esportazione | I grafici hanno titoli e assi accessibili, legenda, descrizioni e una linea a zero nei residui. La tabella e il CSV mantengono i record disponibili. Per campioni ampi l’anteprima dei punti è deterministica e preserva gli estremi. L’SVG mantiene titoli, assi e legenda. |

Con campioni di scale estreme, risultati come la varianza possono superare il campo dell’aritmetica a 64 bit. Il laboratorio chiede allora di riscalare le grandezze. La diagnosi dei residui è descrittiva: gli scarti si riferiscono al fit sul campione. Intervalli di previsione e test vanno costruiti a partire dalle ipotesi del modello spiegate nel testo. [RFC 4180, formato CSV](https://datatracker.ietf.org/doc/html/rfc4180) · [NIST, diagnostica dei residui](https://www.itl.nist.gov/div898/handbook/pri/section2/pri24.htm)

## Argomenti e problemi rivisti

- **Probabilità.** Il richiamo a Markov nelle distribuzioni aveva un solo paragrafo. Una lezione autonoma lega grafo e matrice, confronta stazionarietà e periodicità, mostra le equazioni di assorbimento e usa quattro esercizi completi. Il capitolo introduttivo alla statistica ora collega le frequenze ai casi completi di un dataset e illustra la sensibilità della media a un estremo. [MIT, catene di Markov](https://courses.csail.mit.edu/6.856/current/Notes/n25-markov-chains.html)
- **Numerica.** Il capitolo su interpolazione e quadratura deriva le basi di Lagrange, confronta interpolazione globale e lineare a tratti e mostra le due aree di trapezio sull’esempio svolto. Un esercizio aggiunge la griglia non uniforme.
- **AI.** Il capitolo di classificazione segue valori e gradienti attraverso uno strato nascosto, include una forma stabile della log-loss e illustra l’aggiornamento del nuovo esercizio.
- **Robotica.** Il capitolo sui riferimenti distingue punti e vettori in coordinate omogenee, mostra come controllare il verso di una posa e risolve la composizione di due pose con un controllo a due passaggi.

## Verifiche mirate

Le prove di regressione controllano righe irregolari, separatori ambigui, campi su più righe, celle vuote, conteggio di bordo degli intervalli, dati mancanti, colonne costanti e ascisse di scala molto piccola o fortemente traslate. La verifica dei capitoli controlla i prerequisiti, le formule e la presenza dei cinque SVG delle nuove soluzioni illustrate. Ogni esercizio delle quattro aree ha un suggerimento orientato al metodo e una verifica distinta dallo svolgimento. Sono 76 esercizi, 68 già presenti nella 1.1 e otto aggiunti in questa revisione.

## Esercitazioni e derivazioni avanzate

Le quattro aree contribuiscono con 58 famiglie e 1.856 quesiti distinti. Due famiglie coprono ciascuno dei 28 capitoli assegnati inizialmente. Ulteriori esercitazioni accompagnano attenzione scalata e osservabilità. Ogni quesito include teoria, suggerimento, passaggi legati ai dati, verifica e un controllo numerico. In 256 varianti la geometria, l’evoluzione o il fit sono rappresentati anche da un grafico costruito dai valori del quesito.

| Approfondimento | Derivazione e controllo |
| --- | --- |
| Calcolo numerico | Dal residuo al limite sull’errore relativo. Due direzioni di una matrice diagonale danno amplificazioni diverse a parità di residuo. |
| Probabilità | Ricorrenza chiusa per due stati. Il segno del fattore produce convergenza monotona, oscillazioni smorzate o alternanza periodica. |
| AI | La proiezione minimizza il residuo quadratico. La decomposizione spettrale della covarianza identifica l’asse che minimizza lo scarto sul campione. |
| Robotica | Le equazioni normali dello smorzamento hanno soluzione unica anche a Jacobiano singolare. Un esempio confronta norma del comando e scarto cartesiano. |

Il controllo automatico verifica unicità dei testi, formule KaTeX, risposte numeriche e coordinate finite per tutti i grafici parametrici.
