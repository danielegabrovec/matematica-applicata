---
id: differenze-quadratura-adattiva
area: numerico
title: "Differenze finite e quadratura adattiva"
summary: "Misura come cambia l’errore al variare del passo e usa due risoluzioni per guidare il calcolo."
order: 6
prerequisites: ["interpolazione-simulazione","derivate-taylor","errori-zeri"]
aliases: ["differenza centrata","Richardson","Simpson adattivo","estrapolazione","errore di troncamento","roundoff"]
objectives: ["Derivare l’ordine della differenza centrata","Stimare l’errore di Simpson con il dimezzamento del passo","Riconoscere l’effetto di arrotondamenti e discontinuità"]
sources:
  - title: "Pearson, Timothy Sauer, Numerical Analysis, indice del capitolo sulla derivazione e integrazione numerica"
    url: "https://www.pearson.com/en-us/subject-catalog/p/Sauer-Numerical-Analysis-3rd-Edition/P200000006340?view=educator"
lab: calculator
preset: integrale
---

Una simulazione fornisce l’altezza di un segnale a intervalli discreti. Possiamo stimarne pendenza e area senza una formula chiusa. Dobbiamo però tenere conto sia del campionamento sia della precisione con cui leggiamo i valori.

## Una tangente stimata da due campioni

Con $h>0$, la differenza in avanti è $D^+_h=[f(x+h)-f(x)]/h$. Taylor attorno a $x$ mostra che $D^+_h=f'(x)+hf''(x)/2+O(h^2)$. Se abbiamo un campione a ciascun lato, le potenze pari dei due sviluppi si cancellano nel numeratore. Otteniamo

$$
D_h=\frac{f(x+h)-f(x-h)}{2h}=f'(x)+\frac{h^2}{6}f'''(x)+O(h^4),
$$

quando le derivate richieste sono sufficientemente regolari. Il termine dominante indica che dimezzare $h$ riduce di circa quattro volte l’errore di troncamento. Su dati rumorosi la sottrazione di due letture incerte e la divisione per $2h$ amplificano invece il disturbo. Se ciascuna lettura ha errore assoluto al più $\eta$, il solo contributo di lettura è al più $\eta/h$. Fare $h$ sempre più piccolo può peggiorare il risultato.

## Cancellare il termine dominante

Se $D_h=d+ch^2+O(h^4)$ e $D_{h/2}=d+ch^2/4+O(h^4)$, allora

$$
\widehat d=\frac{4D_{h/2}-D_h}{3}.
$$

La combinazione cancella $ch^2$ e mantiene $d$. È un’estrapolazione di Richardson. Per $f(x)=x^3$ in $x=1$ si ha $D_{0{,}2}=3{,}04$ e $D_{0{,}1}=3{,}01$. L’estrapolazione restituisce $3$, il valore esatto, perché per questo polinomio il resto superiore a $h^2$ è nullo.

Questa procedura stima una derivata in un punto interno di una regione regolare. Per $f(x)=|x|$ in $0$, $D_h=0$ per simmetria a ogni passo, mentre le differenze unilaterali sono $-1$ e $1$. L’accordo tra stime centrate è insufficiente da solo per dichiarare l’esistenza della derivata.

## Quadratura che raffina dove serve

Fissiamo $m=(a+b)/2$. Una stima di Simpson è $S=(b-a)[f(a)+4f(m)+f(b)]/6$. Calcoliamo anche la somma $S_2$ sulle due metà. A parità di regolarità l’errore dominante di $S_2$ è circa un sedicesimo di quello di $S$. La correzione è $(S_2-S)/15$. La sua grandezza può guidare un algoritmo che dimezza l’intervallo solo dove l’errore stimato supera la tolleranza locale.

Su un intervallo che contiene un salto, un picco stretto o una singolarità, il confronto può mancare la struttura se i campioni non la intercettano. Conviene separare i tratti noti, impostare limiti di raffinamento e confrontare il risultato con una scala fisica o una stima indipendente.

## Esempio guidato

Su $[0,1]$ con $f(x)=x^4$, Simpson a due sottointervalli dà $5/24$. Con quattro dà $77/384$. La differenza divisa per $15$ è $-1/1920$, quindi la stima corretta è $77/384-1/1920=1/5$, che qui coincide con il valore esatto. Il confronto permette anche di quantificare l’errore della seconda stima senza ricavare la primitiva.

![Quadratura di x alla quarta. I campioni iniziali a, m e b sono affiancati dai punti medi dei due pannelli della stima più fine.](/figures/app-quadratura.svg)

## Esercizi

### Esercizio 1. Sensibilità delle misure

Una funzione ha valore esatto sconosciuto ma ogni lettura ha incertezza assoluta al più $0{,}001$. Stima il massimo contributo di lettura alla differenza centrata con $h=0{,}01$ e con $h=0{,}1$.

#### Soluzione

I due errori possono avere segno opposto, quindi la differenza delle letture ha errore al più $0{,}002$. Con $h=0{,}01$ il contributo è al più $0{,}002/0{,}02=0{,}1$. Con $h=0{,}1$ è al più $0{,}002/0{,}2=0{,}01$. Il passo maggiore riduce di dieci volte questo contributo. Per scegliere davvero il passo serve valutare anche l’errore di troncamento.

### Esercizio 2. Derivata per estrapolazione

Per una funzione liscia si ottengono $D_{0{,}4}=1{,}64$ e $D_{0{,}2}=1{,}16$. Assumendo l’ordine quadratico, calcola la stima estrapolata e il modulo della sua differenza dall’ultima stima.

#### Soluzione

Moltiplichiamo la stima più fine per $4$ e sottraiamo la prima. Dividendo per $3$ si ottiene $(4\cdot1{,}16-1{,}64)/3=1$. La correzione rispetto a $1{,}16$ vale $-0{,}16$. Un successivo dimezzamento dovrebbe ridurre la differenza tra stime centrate verso un quarto se il termine quadratico continua a dominare.

### Esercizio 3. Un criterio di arresto locale

Su un pannello una stima di Simpson è $S=0{,}8800$, mentre le due metà sommano a $S_2=0{,}8725$. Calcola la correzione e decidi se basta una tolleranza locale di $0{,}001$.

#### Soluzione

$S_2-S=-0{,}0075$ e la correzione vale $-0{,}0075/15=-0{,}0005$. La stima corretta è $0{,}8720$. Poiché la correzione ha modulo $0{,}0005<0{,}001$, il criterio empirico accetta il pannello. Si tratta di una stima di errore condizionata alla regolarità, perciò la decisione ha senso solo se il campionamento ha visto il comportamento rilevante della funzione.
