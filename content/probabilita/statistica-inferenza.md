---
id: statistica-inferenza
area: probabilita
title: "Statistica descrittiva, stima e inferenza"
summary: "Descrivere dati, quantificare l'incertezza campionaria e interpretare regressioni e test."
order: 3
prerequisites: ["variabili-distribuzioni","spazi-map-proiezioni"]
aliases: ["statistica","media","mediana","varianza campionaria","istogramma","TCL","intervallo di confidenza","p-value","regressione","massima verosimiglianza"]
objectives: ["Scegliere riassunti numerici e grafici per un campione","Spiegare errore standard, intervalli di confidenza e p-value","Distinguere associazione, predizione e causalità"]
sources:
  - title: "Politecnico di Milano, Probabilità e statistica per l'informatica"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=1647e33f3b10cfe08859cea4fc4d9e92&c_classe=888828&evn_default=evento&lang=IT"
  - title: "MIT OpenCourseWare, Probabilistic Systems Analysis"
    url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/pages/syllabus/"
lab: calculator
preset: regressione
---

## Descrivere un campione

La media riassume il bilanciamento dei valori, la mediana individua il centro dell'elenco ordinato. Con un valore estremo, la media reagisce più della mediana. Un istogramma mostra come si distribuiscono le osservazioni per intervalli: se le classi hanno ampiezze diverse, per confrontarle usa altezze tali che le aree rappresentino frequenze o proporzioni. La varianza campionaria corretta usa $\sum_i (x_i-\overline x)^2/(n-1)$ per $n>1$.

## Da dati a popolazione

Una stima puntuale è una funzione del campione. Per una Bernoulli, la proporzione osservata massimizza la verosimiglianza del parametro $p$: per $k$ successi su $n$, il logaritmo della verosimiglianza è $k\ln p+(n-k)\ln(1-p)$. Per $0<k<n$, annullando la derivata si ottiene $k/n$. Agli estremi l'ottimo è rispettivamente zero o uno.

La legge dei grandi numeri spiega perché la media campionaria si avvicina alla media teorica. Il teorema centrale del limite per campioni indipendenti e identicamente distribuiti con varianza finita dà una distribuzione approssimativamente normale per la media standardizzata a $n$ grande. Con deviazione standard $\sigma$ nota, l'errore standard della media è $\sigma/\sqrt n$. Un intervallo al $95\%$ costruito correttamente copre il vero parametro in circa il $95\%$ delle ripetizioni del procedimento. Il p-value è la probabilità, sotto il modello nullo, di ottenere una statistica almeno altrettanto estrema secondo il test scelto.

## Relazioni tra variabili

In una regressione lineare semplice scegliamo intercetta e pendenza per minimizzare la somma dei residui al quadrato. Il grafico dei residui rivela andamenti sistematici che il modello lineare non descrive. Un'associazione osservata può dipendere da fattori comuni o dal modo in cui è stato selezionato il campione: una conclusione causale richiede un disegno adeguato.

## Leggere insieme distribuzioni e dispersione

In un CSV, ogni colonna può avere una quantità diversa di dati validi. L’istogramma di una colonna include tutte le sue cellule numeriche. Una dispersione tra due colonne usa le sole righe che hanno entrambi i valori. L’analisi di una latenza può quindi usare cento letture, mentre la regressione della latenza sul carico si basa su ottantotto coppie se dodici letture di carico mancano.

Nel laboratorio scegli la colonna che vuoi descrivere. Controlla prima il numero delle celle vuote, quelle interpretate come testo e il numero delle coppie. Nella distribuzione osserva dove si trova la maggior parte dei dati. Nel diagramma dei residui ogni punto confronta un valore stimato con lo scarto osservato. Scarti sopra zero indicano sottostima. Più punti sopra zero alle estremità e sotto zero al centro suggeriscono una forma curva da verificare.

## Prova di sintesi

Un risultato aggregato racconta che cosa è successo nel campione che lo produce. Esplora quanto cambiano le conclusioni quando cambiano gli strati, il riepilogo scelto o la disponibilità delle misure.

## Esercizi


### Esercizio 1. Un valore estremo

Confronta media e mediana di $2,3,3,4,18$.

#### Suggerimento

I valori sono già ordinati. Per la mediana cerca la posizione centrale, per la media usa anche l'ultimo valore.

#### Soluzione

La somma è $30$, così la media è $6$. L'osservazione centrale è $3$. Cambiando $18$ in $8$ la media scende a $4$, mentre la mediana resta $3$. Il confronto mostra la sensibilità della media ai valori estremi.

![Entrambi i campioni conservano mediana 3. Lo spostamento dell'ultimo punto da 18 a 8 porta la media da 6 a 4.](/figures/rev-app-media-mediana.svg)

#### Verifica

Diminuire la sola ultima osservazione di $10$ fa scendere la media di $10/5=2$. L'ordine delle prime quattro osservazioni rimane uguale, quindi la mediana resta $3$.

### Esercizio 2. Precisione e campionamento

Per una popolazione con deviazione standard nota $12$, un campione indipendente di dimensione $36$ ha media $50$. Costruisci un intervallo normale approssimato al $95\%$.

#### Suggerimento

Usa la deviazione standard della media campionaria. Le due code della normale lasciano al centro il $95\%$ desiderato.

#### Soluzione

L'errore standard è $12/\sqrt{36}=2$. Usando il quantile $1{,}96$, il margine è $3{,}92$. Si ottiene $[46{,}08,53{,}92]$. La validità è esatta per campioni normali con varianza nota e approssimata quando il teorema centrale del limite giustifica il modello della media.

#### Verifica

Gli estremi sono equidistanti da $50$. La loro distanza è $7{,}84$, cioè il doppio del margine $1{,}96\cdot2$.

### Esercizio 3. Una tabella incompleta

In un registro, le righe $(x,y)$ sono $(1,2),(2,\text{vuoto}),(3,6),(4,\text{errore}),(\text{vuoto},10),(5,10)$. Trova le numerosità per i due istogrammi e per la regressione. Calcola le due medie colonna e la pendenza sulle coppie disponibili.

#### Suggerimento

Per ogni colonna conta separatamente le celle numeriche. Poi interseca le due liste di righe valide per la regressione.

#### Soluzione

I valori validi di $x$ sono $1,2,3,4,5$, quindi il primo istogramma mostra cinque osservazioni e la media vale $3$. I valori validi di $y$ sono $2,6,10,10$, quindi il secondo mostra quattro osservazioni e media $28/4=7$. La regressione usa solo $(1,2),(3,6),(5,10)$. La coppia finale del quinto record manca perché l’ascissa è vuota. Le tre coppie usate giacciono esattamente su $y=2x$, con pendenza $2$ e residui nulli. La media di $y$ sulle sole coppie è $6$: deriva da una domanda diversa rispetto alla media di tutte le celle numeriche della colonna.

#### Verifica

Nel laboratorio i conteggi devono essere cinque in $x$, quattro in $y$ e tre coppie. La differenza media fra $y$ osservato e $2x$ sulle tre coppie è zero, come ogni residuo.

### Esercizio 4. Prova di sintesi · Comporre mediane

Confuta «se due gruppi hanno lo stesso numero di osservazioni, la mediana del gruppo unito è la media delle loro mediane». Spiega perché lo stesso argomento non confuta la formula corrispondente per la media aritmetica.

#### Suggerimento

Tieni fissi i valori centrali dei gruppi e sposta un valore non centrale attraverso il centro della lista unita.

#### Soluzione

Prendo $A=(0,0,100)$ e $B=(10,100,100)$. Le mediane sono 0 e 100. La lista unita ordinata è $(0,0,10,100,100,100)$ e la sua mediana vale $(10+100)/2=55$, mentre la media delle mediane vale 50. Per la media aritmetica contano tutte le osservazioni attraverso una somma. Se ciascun gruppo ha $n$ elementi, la somma totale è $n\bar x_A+n\bar x_B$ e dividere per $2n$ dà $(\bar x_A+\bar x_B)/2$. La mediana dipende invece dalla posizione dopo l'ordinamento congiunto.

#### Verifica

Ordina esplicitamente la lista unita e usa la definizione di mediana per numerosità pari. La giustificazione della media deve valere per una coppia qualunque di gruppi equinumerosi.

### Esercizio 5. Prova di sintesi · Quando il totale cambia verso

Due procedure A e B sono state usate per casi semplici e complessi. Ogni cella è successi su tentativi.

| Casi | A | B |
| --- | --- | --- |
| Semplici | 9/10 | 72/90 |
| Complessi | 36/90 | 3/10 |

Spiega come cambiano i confronti entro gli strati e nel totale. Proponi un confronto per una popolazione bersaglio con metà casi semplici e metà complessi. Quale informazione manca per interpretarlo come effetto causale?

#### Suggerimento

Somma numeratori e denominatori per il totale. Per la popolazione bersaglio assegna invece lo stesso peso alle due frequenze condizionate.

#### Soluzione

A ottiene 90% contro 80% nei semplici e 40% contro 30% nei complessi. I totali danno A 45% e B 75%. A ha affrontato soprattutto casi complessi, B soprattutto semplici. Standardizzando con pesi $1/2,1/2$ si ottiene A 65% e B 55%, ossia un vantaggio di 10 punti percentuali. Per interpretarlo causalmente servirebbe una giustificazione della comparabilità entro strato, ad esempio assegnazione casuale all'interno di ogni strato. Difficoltà residua, selezione dei casi o differenze di misurazione possono influenzare le frequenze osservate.

#### Verifica

Controlla che le quattro percentuali usino i denominatori delle relative celle. Spiega con una frase perché i due tassi aggregati osservati usano pesi diversi.

### Esercizio 6. Prova di sintesi · Un esperimento con esiti mancanti

Un esperimento assegna 100 persone per gruppo. In A si osservano 45 successi fra 60 esiti disponibili. In B si osservano 56 successi fra 80 esiti disponibili. Costruisci un intervallo per la differenza dei tassi di successo $p_A-p_B$ fra le 200 persone assegnate, senza ipotesi sul motivo dei dati mancanti. Descrivi un dato aggiuntivo che restringerebbe quell'intervallo.

#### Suggerimento

Assegna tutti gli esiti mancanti prima a insuccesso e poi a successo. Per la differenza combina gli estremi di A e B in verso opposto.

#### Soluzione

In A il numero di successi è fra 45 e $45+40=85$. In B è fra 56 e $56+20=76$. Dividendo per 100 in ciascun gruppo si ottiene $p_A-p_B\in[-0{,}31,0{,}29]$. Gli estremi sono realizzabili assegnando esiti opposti ai mancanti dei due gruppi. Entrambi i segni restano possibili. Recuperare una parte degli esiti riduce il numero di casi liberi. Registrare le ragioni delle mancate risposte permette inoltre di valutare eventuali ipotesi per un'analisi di sensibilità. L'intervallo riguarda queste 200 persone e gli esiti mancanti. L'incertezza di campionamento per una popolazione più ampia richiede un'altra analisi.

#### Verifica

Costruisci un completamento dei dati per ciascuno dei due estremi e specifica il denominatore. La tua argomentazione deve separare dati mancanti e incertezza di campionamento.
