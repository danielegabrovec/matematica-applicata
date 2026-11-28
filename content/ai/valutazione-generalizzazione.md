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

## Prova di sintesi

Un classificatore entra in un processo che attribuisce significati diversi a errori, probabilità e ritardi. Usa prove matematiche, conti sulle decisioni e un progetto di validazione coerente con l'uso previsto.

## Esercizi


### Esercizio 1. Trasformare dati fuori dal campione

In un fold i valori di addestramento sono $2,4,6$ e si usa la deviazione standard con divisore $n$. Trasforma la sola osservazione di validazione $8$ usando il modello di standardizzazione appreso.

#### Suggerimento

Stima centro e scala usando solo i tre valori di addestramento. Applica poi la trasformazione appresa al valore tenuto separato.

#### Soluzione

La media di addestramento è $4$ e la varianza è $(4+0+4)/3=8/3$. Il valore standardizzato è $(8-4)/\sqrt{8/3}=\sqrt6\approx2{,}449$. La trasformazione resta riferita alla distribuzione usata per apprendere. Inserire $8$ nel calcolo di media e deviazione legherebbe il preprocessing a un dato destinato alla verifica.

#### Verifica

La trasformazione applicata a $2,4,6$ dà media zero e varianza uno. Invertendola sullo score $\sqrt6$ si ritrova $4+\sqrt{8/3}\sqrt6=8$.

### Esercizio 2. Un evento diventa raro

Un classificatore ha sensibilità $0{,}9$ e specificità $0{,}95$ in una popolazione con prevalenza $0{,}02$. Con queste condizioni, qual è la precisione?

#### Suggerimento

La precisione condiziona su un risultato positivo. Calcola quindi le masse dei veri e dei falsi positivi a partire dalla prevalenza.

#### Soluzione

La probabilità di vero positivo è $0{,}9\cdot0{,}02=0{,}018$. Quella di falso positivo è $(1-0{,}95)(1-0{,}02)=0{,}049$. Tra tutte le predizioni positive, la proporzione vera è $0{,}018/(0{,}018+0{,}049)\approx0{,}269$. La sensibilità è alta, ma la frequenza di casi negativi produce più falsi allarmi che veri allarmi alle condizioni date.

#### Verifica

Su $10\,000$ casi il modello si aspetta $180$ veri allarmi e $490$ falsi allarmi. La frazione attesa di veri allarmi è $180/670\approx0{,}269$.

### Esercizio 3. Suddividere le sessioni

Ogni utente ha tre sessioni raccolte in date diverse. L’obiettivo è stimare prestazioni su utenti mai visti. Progetta addestramento, validazione e test.

#### Suggerimento

Parti dall'unità che deve essere nuova in produzione. Quella è l'unità a cui assegnare il gruppo nel disegno sperimentale.

#### Soluzione

Assegniamo interi utenti, con tutte e tre le sessioni, a gruppi disgiunti di addestramento, validazione e test. Scegliamo le trasformazioni usando solo gli utenti di addestramento e gli iperparametri con quelli di validazione. Il test finale usa altri utenti. Se il compito operativo riguarda anche un periodo futuro, separiamo i periodi oltre agli utenti e documentiamo eventuali differenze di copertura dovute alla doppia condizione. Le tre sessioni correlate di un utente non contano come tre utenti indipendenti.

![Schema della componente temporale della validazione. Ogni finestra di addestramento precede quella di verifica e il test finale resta separato.](/figures/app-validazione.svg)

#### Verifica

Confronta gli insiemi degli identificativi utente a due a due: le loro intersezioni devono essere vuote. Ogni utente assegnato compare con tutte le sue sessioni nella stessa parte.

### Esercizio 4. Prova di sintesi · Stessa accuratezza, probabilità diverse

Confuta «due classificatori con la stessa accuratezza alla soglia $1/2$ hanno la stessa qualità delle probabilità». Costruisci un esempio con dieci casi e confronta frequenza osservata per punteggio e log-loss, spiegando quale proprietà stai misurando.

#### Suggerimento

Usa otto positivi e due negativi. Entrambi i modelli possono prevedere sempre la classe positiva pur dichiarando livelli di fiducia diversi.

#### Soluzione

Sui medesimi dieci casi, A assegna sempre $p=0{,}8$ e B sempre $p=0{,}99$. Entrambi etichettano tutti i casi come positivi, quindi l'accuratezza è $0{,}8$. L'unico gruppo di punteggio ha frequenza osservata $0{,}8$. Nel campione A è allineato con quella frequenza, B sovrastima. La perdita media è $-0{,}8\log(p)-0{,}2\log(1-p)$, circa $0{,}500$ per A e $0{,}929$ per B. I casi negativi penalizzano fortemente la fiducia $0{,}99$. Con dieci osservazioni questo è un confronto empirico. La calibrazione fuori campione va stimata su dati ulteriori.

#### Verifica

Calcola prima le classi previste e poi le perdite usando la stessa base logaritmica. Distingui la frequenza misurata da una garanzia sulla popolazione.

### Esercizio 5. Prova di sintesi · Valutare due politiche di allerta

Un sensore segnala 20 guasti effettivi e 980 casi regolari nel campione di validazione. Due soglie hanno i risultati seguenti.

| Soglia | Guasti rilevati | Falsi allarmi |
| --- | --- | --- |
| Alta | 12 | 9 |
| Bassa | 17 | 28 |

Calcola e interpreta precisione e richiamo. Se un guasto mancato costa $c$ volte un falso allarme, trova quando preferire ciascuna soglia. Spiega cosa ricontrolleresti se i guasti diventassero più rari.

#### Suggerimento

Completa la matrice di confusione di ciascuna soglia. Il cambio di soglia evita cinque mancate rilevazioni al prezzo di diciannove nuovi falsi allarmi.

#### Soluzione

La soglia alta ha precisione $12/21\approx0{,}571$ e richiamo $12/20=0{,}60$. Quella bassa ha precisione $17/45\approx0{,}378$ e richiamo $17/20=0{,}85$. I costi sono $9+8c$ e $28+3c$. La soglia bassa conviene per $c>19/5$, mentre l'alta conviene per $c<19/5$. I costi coincidono al valore di soglia. Se a tassi condizionati invariati diminuisce la prevalenza, la precisione cala perché una quota maggiore degli allarmi viene dalla classe regolare. Rifarei la stima con la nuova frequenza e verificherei su nuovi dati anche l'ipotesi che i tassi condizionati restino stabili.

#### Verifica

Con $c=1$ deve convenire la soglia alta e con $c=10$ quella bassa. Controlla che la precisione usi il numero di allarmi e il richiamo il numero di guasti effettivi.

### Esercizio 6. Prova di sintesi · Validare su dispositivi nuovi e mesi futuri

I dati provengono da venti dispositivi osservati ogni minuto per un anno. Il sistema sarà usato su dispositivi appena installati e in periodi successivi. Progetta una validazione che distingua questi due cambiamenti e permetta di scegliere una soglia senza contaminare il risultato finale. Descrivi come trattare sensori che cambiano taratura.

#### Suggerimento

Prepara confronti separati per nuovi dispositivi, mesi futuri e combinazione dei due. Ogni trasformazione che apprende numeri dai dati rispetta lo stesso confine del modello.

#### Soluzione

Riservo interi dispositivi e un intervallo finale prima di fare scelte. Durante lo sviluppo uso solo il blocco rimanente, con validazioni per gruppi e ordine temporale. Stimo normalizzazione, imputazione e modello sul training, e calibrazione e soglia su validazione. Valuto una sola volta sui casi previsti, distinguendo nuovi dispositivi in finestre comparabili, mesi futuri su dispositivi già noti e mesi futuri su dispositivi nuovi. Escludo dal training campioni adiacenti a una separazione se le finestre delle variabili li sovrappongono. Registro versione e data della taratura e riporto risultati per versione quando i dati lo consentono. Per una valutazione operativa misuro richiamo dei guasti a un limite di falsi allarmi per dispositivo e settimana. La nuova taratura può richiedere ricalibrazione con dati etichettati separati e una successiva validazione.

#### Verifica

Verifica che nessun campione di una finestra di test contribuisca a una caratteristica o statistica appresa. Il piano deve permettere di attribuire un calo al tempo, ai dispositivi nuovi o alla combinazione dei due.
