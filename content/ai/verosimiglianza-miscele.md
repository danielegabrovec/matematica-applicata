---
id: verosimiglianza-miscele
area: ai
title: "Verosimiglianza, modelli latenti e miscele"
summary: "Stima parametri e osserva come un modello probabilistico attribuisce responsabilità a componenti invisibili."
order: 4
prerequisites: ["eventi-bayes","campionamento-leggi-limite","ottimizzazione-regressione"]
aliases: ["MLE","MAP","massima verosimiglianza","log likelihood","modello latente","GMM","EM","expectation maximization","responsabilità"]
objectives: ["Ricavare una stima di massima verosimiglianza","Calcolare le responsabilità di una miscela","Eseguire un aggiornamento EM e riconoscere la sensibilità all’inizializzazione"]
sources:
  - title: "Cambridge University Press, Mathematics for Machine Learning, indice su modelli probabilistici e miscele gaussiane"
    url: "https://www.cambridge.org/highereducation/books/mathematics-for-machine-learning/5EE57FD1CFB23E6EB11E130309C7EF98/contents/5168CA74A7C19E811EC2032DBF41BC70"
---

Una macchina misura due tipi di pezzi riuniti nello stesso contenitore. Possiamo leggere una lunghezza, mentre l’etichetta del tipo manca. Un modello di miscela assegna un grado di appartenenza a ogni componente e usa queste attribuzioni per migliorare le stime.

## Verosimiglianza e prior

Se le osservazioni $x_1,\ldots,x_n$ sono indipendenti nel modello con parametro $\theta$, la verosimiglianza è $L(\theta)=\prod_i p(x_i\mid\theta)$. Con dati continui si sostituisce alla probabilità puntuale la densità. Lavoriamo con $\ell(\theta)=\sum_i\log p(x_i\mid\theta)$, che ha gli stessi massimizzatori e permette di sommare contributi piccoli.

Con $k$ successi binomiali, $\ell(p)=k\log p+(n-k)\log(1-p)$. Per $0<k<n$ la derivata si annulla in $\widehat p=k/n$ e la seconda derivata è negativa. Un modello bayesiano moltiplica $L(p)$ per la densità a priori. La stima MAP individua il massimo della densità a posteriori, mentre la distribuzione completa conserva l’incertezza sul parametro.

## Una somma di componenti

Un indicatore nascosto $Z$ seleziona la componente $j$ con probabilità $\pi_j$. Se $f_j$ è la sua densità, il marginale è $p(x)=\sum_j\pi_jf_j(x)$. A osservazione nota, Bayes dà la responsabilità

$$
r_{ij}=P(Z_i=j\mid x_i)=\frac{\pi_j f_j(x_i)}{\sum_l\pi_l f_l(x_i)}.
$$

La normalizzazione fa sì che $\sum_j r_{ij}=1$. Il peso di una componente combina la sua frequenza a priori e quanto bene spiega l’osservazione. In un calcolo numerico, quando i pesi sono molto piccoli, si lavora con log-pesi $a_j$ e si estrae il massimo $m=\max_j a_j$ prima di calcolare $\log\sum_j e^{a_j}=m+\log\sum_j e^{a_j-m}$.

## L’algoritmo EM

Nel passo E calcoliamo le responsabilità usando i parametri correnti. Nel passo M aggiorniamo i parametri massimizzando il logaritmo della verosimiglianza completa atteso rispetto a quelle responsabilità. Per una miscela gaussiana univariata, con $N_j=\sum_i r_{ij}>0$, otteniamo

$$
\pi_j^{\mathrm{nuovo}}=\frac{N_j}{n},\qquad
\mu_j^{\mathrm{nuovo}}=\frac{\sum_i r_{ij}x_i}{N_j},\qquad
(\sigma_j^2)^{\mathrm{nuovo}}=\frac{\sum_i r_{ij}(x_i-\mu_j^{\mathrm{nuovo}})^2}{N_j}.
$$

I passi E e M esatti fanno crescere o lasciare invariata la verosimiglianza osservata. Il risultato può dipendere dall’inizializzazione. Nel modello gaussiano libero una componente può far collassare la propria varianza su un datapoint, rendendo la densità arbitrariamente alta. Vincoli sulla varianza e inizializzazioni multiple sono contromisure comuni.

## Esempio guidato

Una lettura ha densità $f_1(x)=0{,}10$ e $f_2(x)=0{,}30$ con pesi $0{,}60$ e $0{,}40$. I contributi sono $0{,}06$ e $0{,}12$, quindi le responsabilità valgono $1/3$ e $2/3$. La seconda componente ha peso a priori più basso, ma a questa lunghezza è tre volte più densa e spiega meglio il dato.

![Schema di una miscela. Alla lettura indicata, i valori delle componenti pesate si sommano per ottenere la densità della miscela.](/figures/app-miscela.svg)

## Esercizi

### Esercizio 1. Massa dei dati e prior

Su $8$ prove Bernoulli trovi $6$ successi. Calcola l’MLE e la MAP con prior Beta$(2,2)$, la cui densità è proporzionale a $p(1-p)$.

#### Suggerimento

Per MLE conta successi e insuccessi. Per MAP moltiplica la verosimiglianza per la densità a priori prima di cercarne il massimo.

#### Soluzione

La verosimiglianza è proporzionale a $p^6(1-p)^2$, quindi l’MLE è $6/8=0{,}75$. La densità a posteriori è proporzionale a $p^7(1-p)^3$. La derivata del logaritmo vale $7/p-3/(1-p)$. Si azzera quando $7(1-p)=3p$, cioè a $0{,}7$. La concavità stretta del logaritmo garantisce il massimo interno. La prior simmetrica avvicina la stima al centro.

#### Verifica

Nel posterior la derivata logaritmica vale $7/0{,}7-3/0{,}3=0$, e la seconda derivata è strettamente negativa. Per il solo campione vale $6/0{,}75-2/0{,}25=0$.

### Esercizio 2. Aggiornare le medie

Per i dati $(-2,0,2)$, le responsabilità della componente uno sono $(0{,}9,0{,}5,0{,}1)$. La seconda riceve i complementi. Calcola i nuovi pesi e le nuove medie.

#### Suggerimento

Somma le responsabilità per ottenere la massa di ciascuna componente. Per la sua media usa quella massa come denominatore.

#### Soluzione

Ciascuna componente riceve massa $1{,}5$, quindi entrambi i pesi valgono $1/2$. La somma pesata per la prima è $-2(0{,}9)+2(0{,}1)=-1{,}6$, da dividere per $1{,}5$: $\mu_1=-16/15$. Per la seconda la somma pesata è $-2(0{,}1)+2(0{,}9)=1{,}6$ e $\mu_2=16/15$. La simmetria dei dati e dei pesi spiega il segno opposto.

#### Verifica

Pesi uguali e medie opposte danno media complessiva zero, come il campione. Le due medie restano comprese fra $-2$ e $2$, essendo medie pesate con pesi positivi.

### Esercizio 3. Probabilità in scala logaritmica

Due componenti hanno log-pesi $a_1=-800$, $a_2=-802$. Esprimi la responsabilità della prima senza esponenziali di modulo prossimo a $800$.

#### Suggerimento

Riporta il log-peso maggiore a zero sottraendolo da entrambi. Le responsabilità non cambiano se i pesi sono moltiplicati per lo stesso fattore.

#### Soluzione

Dividiamo numeratore e denominatore per $e^{-800}$. Otteniamo $1/(1+e^{-2})\approx0{,}8808$. Il complemento vale circa $0{,}1192$. L’operazione conserva il rapporto fra pesi e evita che il software arrotondi entrambi a zero. Il logaritmo della loro somma è $-800+\log(1+e^{-2})$.

#### Verifica

Il rapporto fra le due responsabilità è $e^2$, come il rapporto tra i pesi originari. Le approssimazioni $0{,}8808$ e $0{,}1192$ sommano a uno.
