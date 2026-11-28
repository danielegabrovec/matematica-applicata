---
id: classificazione-backprop
area: ai
title: "Classificazione, derivate e generalizzazione"
summary: "Probabilità logistica, entropia incrociata e regola della catena applicata a una perdita."
order: 3
prerequisites: ["ottimizzazione-regressione","eventi-bayes"]
aliases: ["logistica","sigmoide","softmax","entropia incrociata","backpropagation","generalizzazione","precision","recall","overfitting"]
objectives: ["Calcolare probabilità logistica e perdita","Derivare la perdita con la regola della catena","Distinguere addestramento, validazione e test"]
sources:
  - title: "Stanford, CS229 Machine Learning"
    url: "https://cs229.stanford.edu/summer2022/syllabus.html"
  - title: "Deisenroth, Faisal e Ong, Mathematics for Machine Learning"
    url: "https://mml-book.github.io/book/mml-book.pdf"
lab: graph
---

## Dallo score alla probabilità

La regressione logistica costruisce $z=w^\top x+b$ e $p=\sigma(z)=1/(1+e^{-z})$. Per $y\in\{0,1\}$, la log-loss è $-y\ln p-(1-y)\ln(1-p)$. Una previsione vicina a zero quando $y=1$ ha perdita alta. La scelta della classe richiede poi una soglia, che può dipendere dal costo dei due tipi di errore.

Con più classi, la softmax normalizza i punteggi come $p_j=e^{z_j}/\sum_i e^{z_i}$. Sottrarre a tutti lo stesso valore lascia invariati i rapporti. Sottrarre il massimo evita esponenziali di argomento positivo molto grande.

## Derivare e valutare

La derivata della sigmoide è $p(1-p)$. Usando la catena con la perdita si ottiene $\partial L/\partial z=p-y$. Inoltre $\partial z/\partial w_j=x_j$, quindi $\partial L/\partial w_j=(p-y)x_j$. La retropropagazione applica lo stesso ragionamento in una rete, attraversando le operazioni in ordine inverso e sommando i contributi di più percorsi verso lo stesso parametro.

I dati di addestramento stimano i parametri, i dati di validazione orientano le scelte del modello e il test finale stima la qualità su dati tenuti da parte. Fra le predizioni positive, la precisione è $TP/(TP+FP)$. Fra i positivi reali, il richiamo è $TP/(TP+FN)$. Con classi sbilanciate l'accuratezza complessiva può nascondere un richiamo basso.

## Esercizi

### Esercizio 1. Gradiente a punteggio zero

Con $x=(2,-1)$, $w=(0,0)$, $b=0$ e $y=1$, trova perdita e gradiente rispetto a $w$.

#### Soluzione

Il punteggio è zero, quindi $p=1/2$. La perdita è $\ln2$. Poiché $p-y=-1/2$, il gradiente è $(-1/2)(2,-1)=(-1,1/2)$. Un piccolo passo in verso opposto aumenta $w^\top x$ su questo esempio.

### Esercizio 2. Tre misure di qualità

Un classificatore ha $TP=12$, $FP=3$, $FN=8$ e $TN=77$. Trova precisione, richiamo e accuratezza.

#### Soluzione

La precisione è $12/15=0{,}8$. Il richiamo è $12/20=0{,}6$. L'accuratezza è $(12+77)/100=0{,}89$. Sono rimasti fuori otto dei venti casi positivi.
