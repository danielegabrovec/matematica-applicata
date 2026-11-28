---
id: valutazione-generalizzazione
area: ai
title: "Generalizzazione, validazione e metriche"
summary: "Costruisci una valutazione che rispetta come arrivano nuovi dati e scegli una metrica coerente con l’uso."
order: 6
prerequisites: ["classificazione-backprop","intervalli-test-ipotesi","margini-svm-kernel"]
aliases: ["generalizzazione","overfitting","cross validation","validazione incrociata","data leakage","precision","recall","F1","prevalenza","sbilanciamento","calibrazione"]
objectives: ["Organizzare una validazione coerente con gruppi o tempo","Ricavare precisione, richiamo e F1 da una matrice di confusione","Spiegare come cambia una decisione quando varia la prevalenza"]
sources:
  - title: "Springer, James e altri, An Introduction to Statistical Learning, indice sul ricampionamento"
    url: "https://link.springer.com/book/10.1007/978-1-0716-1418-1"
  - title: "Scikit-learn, guida alla validazione incrociata"
    url: "https://scikit-learn.org/stable/modules/cross_validation.html"
  - title: "Scikit-learn, guida alla valutazione dei modelli"
    url: "https://scikit-learn.org/stable/modules/model_evaluation.html"
---

Un modello può riprodurre i dettagli di un archivio e sbagliare sui prossimi dati. La valutazione deve imitare il modo in cui useremo il modello: nuovi soggetti, nuovi lotti, nuove finestre temporali o una combinazione di questi casi.

## Costruire una prova credibile

Sul campione di addestramento stimiamo i parametri. Usiamo la validazione per scegliere iperparametri, trasformazioni e soglia. Sul test finale stimiamo le prestazioni dopo aver congelato queste scelte. Se il campione è piccolo, la validazione incrociata ripete l’addestramento in più partizioni. Per una stima che includa la selezione degli iperparametri, la validazione annidata esegue la scelta nei fold interni e valuta la procedura sui fold esterni.

Stima imputazione, standardizzazione e selezione delle variabili dentro ogni fold di addestramento. Se misure dello stesso soggetto sono distribuite fra train e test, l’algoritmo potrebbe riconoscere il soggetto in entrambi. Raggruppa per soggetto quando il compito è prevedere soggetti nuovi. Per previsioni nel tempo, addestra su periodi anteriori e valuta su periodi successivi.

## Prestazione come insieme di domande

Indichiamo con $TP$ i veri positivi, con $FP$ i falsi positivi, con $FN$ i falsi negativi e con $TN$ i veri negativi. La **precisione** $TP/(TP+FP)$ misura quanti allarmi risultano corretti. Il **richiamo** o sensibilità $TP/(TP+FN)$ misura quanti eventi effettivi vengono trovati. Quando i denominatori sono positivi, la media armonica dà $F_1=2TP/(2TP+FP+FN)$. La specificità è $TN/(TN+FP)$.

Con uno score continuo si può muovere la soglia per scambiare richiami con falsi allarmi. La curva ROC confronta il richiamo con il tasso di falsi positivi. La curva precisione–richiamo mostra direttamente la qualità degli allarmi e spesso è informativa quando gli eventi sono rari. L’area e una singola soglia rispondono a domande diverse: registra entrambe insieme al costo relativo degli errori.

Una probabilità calibrata indica una frequenza osservata coerente: tra casi a cui si assegna circa $0{,}2$ ci si aspetta una quota positiva vicina a $0{,}2$ su gruppi sufficientemente grandi e stabili. Un modello può ordinare bene gli esempi e assegnare probabilità troppo estreme. Una buona validazione controlla anche la calibrazione quando lo score è usato come rischio.

## Esempio guidato

Su $1000$ casi ci sono $50$ eventi. Un modello produce $TP=30$, $FN=20$, $FP=70$, $TN=880$. Accuratezza $=910/1000=0{,}91$, precisione $=30/100=0{,}3$, richiamo $=30/50=0{,}6$ e $F_1=60/150=0{,}4$. Una regola che dichiara tutti negativi raggiunge accuratezza $0{,}95$ ma richiamo zero. La scelta pratica dipende dal valore di intercettare gli eventi e dal costo dei falsi allarmi.

## Esercizi

### Esercizio 1. Trasformare dati fuori dal campione

In un fold i valori di addestramento sono $2,4,6$ e si usa la deviazione standard con divisore $n$. Trasforma la sola osservazione di validazione $8$ usando il modello di standardizzazione appreso.

#### Soluzione

La media di addestramento è $4$ e la varianza è $(4+0+4)/3=8/3$. Il valore standardizzato è $(8-4)/\sqrt{8/3}=\sqrt6\approx2{,}449$. La trasformazione resta riferita alla distribuzione usata per apprendere. Inserire $8$ nel calcolo di media e deviazione legherebbe il preprocessing a un dato destinato alla verifica.

### Esercizio 2. Un evento diventa raro

Un classificatore ha sensibilità $0{,}9$ e specificità $0{,}95$ in una popolazione con prevalenza $0{,}02$. Con queste condizioni, qual è la precisione?

#### Soluzione

La probabilità di vero positivo è $0{,}9\cdot0{,}02=0{,}018$. Quella di falso positivo è $(1-0{,}95)(1-0{,}02)=0{,}049$. Tra tutte le predizioni positive, la proporzione vera è $0{,}018/(0{,}018+0{,}049)\approx0{,}269$. La sensibilità è alta, ma la frequenza di casi negativi produce più falsi allarmi che veri allarmi alle condizioni date.

### Esercizio 3. Suddividere le sessioni

Ogni utente ha tre sessioni raccolte in date diverse. L’obiettivo è stimare prestazioni su utenti mai visti. Progetta addestramento, validazione e test.

#### Soluzione

Assegniamo interi utenti, con tutte e tre le sessioni, a gruppi disgiunti di addestramento, validazione e test. Scegliamo le trasformazioni usando solo gli utenti di addestramento e gli iperparametri con quelli di validazione. Il test finale usa altri utenti. Se il compito operativo riguarda anche un periodo futuro, separiamo i periodi oltre agli utenti e documentiamo eventuali differenze di copertura dovute alla doppia condizione. Le tre sessioni correlate di un utente non contano come tre utenti indipendenti.

![Schema della componente temporale della validazione. Ogni finestra di addestramento precede quella di verifica e il test finale resta separato.](/figures/app-validazione.svg)
