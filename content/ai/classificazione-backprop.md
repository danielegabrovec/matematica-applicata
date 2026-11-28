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

## Una catena con due strati

Per un ingresso scalare costruisci $s=ux+c$, $a=\tanh(s)$, $z=va+b$ e $p=\sigma(z)$. Nel passaggio in avanti memorizzi $s,a,z,p$. Nel passaggio all’indietro, l’errore sul punteggio è $\delta_z=p-y$. La regola della catena dà

$$
\frac{\partial L}{\partial v}=\delta_z a,\quad
\frac{\partial L}{\partial b}=\delta_z,\quad
\delta_s=\delta_z v(1-a^2),\quad
\frac{\partial L}{\partial u}=\delta_s x,\quad
\frac{\partial L}{\partial c}=\delta_s.
$$

La derivata rispetto a $v$ dipende dall’attivazione $a$. Il gradiente verso $u$ dipende anche dal peso $v$ e dalla derivata di tanh. Se $|a|$ è vicino a uno, $1-a^2$ è piccolo e il contributo propagato a monte si attenua. In una rete con rami, ciascun ramo produce un contributo da sommare nel gradiente del nodo condiviso.

Per valutare la perdita logistica con score molto ampi puoi usare $\max(z,0)-yz+\log(1+e^{-|z|})$. Deriva da $\log(1+e^z)-yz$ raccogliendo $e^z$ quando $z>0$. L’esponenziale ha sempre argomento non positivo e rimane nel campo rappresentabile.

## Esercizi

### Esercizio 1. Gradiente a punteggio zero

Con $x=(2,-1)$, $w=(0,0)$, $b=0$ e $y=1$, trova perdita e gradiente rispetto a $w$.

#### Suggerimento

Calcola prima $z$ e $p$. Per il gradiente della perdita passa da $w$ a $z$, quindi da $z$ alla probabilità.

#### Soluzione

Il punteggio è zero, quindi $p=1/2$. La perdita è $\ln2$. Poiché $p-y=-1/2$, il gradiente è $(-1/2)(2,-1)=(-1,1/2)$. Un piccolo passo in verso opposto aumenta $w^\top x$ su questo esempio.

#### Verifica

Facendo un piccolo passo $-\eta\nabla_w L$, il nuovo punteggio sale a $5\eta/2$. Per l'etichetta positiva questo aumenta la probabilità assegnata alla classe corretta.

### Esercizio 2. Tre misure di qualità

Un classificatore ha $TP=12$, $FP=3$, $FN=8$ e $TN=77$. Trova precisione, richiamo e accuratezza.

#### Suggerimento

Per ogni misura scrivi prima il gruppo al denominatore: predetti positivi, positivi reali oppure tutte le osservazioni.

#### Soluzione

La precisione è $12/15=0{,}8$. Il richiamo è $12/20=0{,}6$. L'accuratezza è $(12+77)/100=0{,}89$. Sono rimasti fuori otto dei venti casi positivi.

#### Verifica

I $15$ positivi predetti contengono $3$ falsi allarmi, i $20$ positivi reali contengono $8$ casi persi e gli errori totali sono $11$ su $100$.

### Esercizio 3. Il gradiente attraversa uno strato nascosto

Usa la rete a due strati con $x=2$, $y=1$, $u=1/2$, $c=-1$, $v=3$ e $b=0$. Calcola la probabilità e le derivate rispetto a $u,c,v,b$.

#### Suggerimento

Nel passaggio in avanti calcola prima $ux+c$. Nel ritorno parti da $\delta_z=p-y$ e attraversa il peso $v$ e la derivata di tanh.

#### Soluzione

Nel passaggio in avanti $s=(1/2)2-1=0$, quindi $a=\tanh(0)=0$, $z=0$ e $p=1/2$. Nel passaggio indietro $\delta_z=-1/2$. All’uscita $\partial L/\partial v=0$ e $\partial L/\partial b=-1/2$. Verso lo strato nascosto $\delta_s=(-1/2)3(1-0^2)=-3/2$. Moltiplicare per $x=2$ dà $\partial L/\partial u=-3$, mentre $\partial L/\partial c=-3/2$. Il peso $v$ resta invariato al primo aggiornamento su questo esempio, anche se trasmette un contributo non nullo a $u$.

![Rete scalare con attivazione tanh. I valori in avanti sono 2, 0, 0, 0 e 1/2. Tornando indietro gli scarti sullo score e sul nodo nascosto sono meno 1/2 e meno 3/2.](/figures/rev-app-backprop.svg)

#### Verifica

Variando solo $v$ l'uscita non cambia perché $a=0$. Variando $u$ di $\varepsilon$ il punteggio cambia circa di $6\varepsilon$, che moltiplicato per $\delta_z=-1/2$ conferma $\partial L/\partial u=-3$.
