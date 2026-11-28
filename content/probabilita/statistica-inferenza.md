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

## Esercizi

### Esercizio 1. Un valore estremo

Confronta media e mediana di $2,3,3,4,18$.

#### Soluzione

La somma è $30$, così la media è $6$. L'osservazione centrale è $3$. Cambiando $18$ in $8$ la media scende a $4$, mentre la mediana resta $3$. Il confronto mostra la sensibilità della media ai valori estremi.

### Esercizio 2. Precisione e campionamento

Per una popolazione con deviazione standard nota $12$, un campione indipendente di dimensione $36$ ha media $50$. Costruisci un intervallo normale approssimato al $95\%$.

#### Soluzione

L'errore standard è $12/\sqrt{36}=2$. Usando il quantile $1{,}96$, il margine è $3{,}92$. Si ottiene $[46{,}08,53{,}92]$. La validità è esatta per campioni normali con varianza nota e approssimata quando il teorema centrale del limite giustifica il modello della media.
