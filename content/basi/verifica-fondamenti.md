---
id: verifica-fondamenti
area: basi
title: "Prova ragionata di matematica di base"
summary: "Quattro problemi cumulativi per scegliere il metodo, controllare le ipotesi e giustificare il risultato."
order: 9
prerequisites: ["equazioni-parametriche","complessi-forma-polare","modelli-progressioni"]
aliases: ["autovalutazione","prova d'esame","problemi misti","verifica fondamenti","sistema lineare"]
objectives: ["Decidere in autonomia quali rappresentazioni usare","Scrivere e verificare i passaggi di una soluzione completa","Riconoscere quali prerequisiti ripassare dagli errori"]
sources:
  - title: "Apogeo Education, indice di Matematica di base di Tommei"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Esculapio, indice di Matematica di base di Bigatti e Tamone"
    url: "https://drive.google.com/file/d/1KHKccNCU2cK6tBBpFVVYrC5C4PgL7OuW/view?usp=sharing"
lab: graph
---

## Prima di aprire le soluzioni

Per ogni problema, scrivi quali sono ingressi, incognite e valori ammessi. Fai poi una previsione qualitativa. Può essere un segno, una scala o il numero di soluzioni che ti aspetti. Anche se la previsione è approssimata, aiuta a individuare un'inversione di verso o un errore di unità.

## Controllare il metodo scelto

Una soluzione completa collega ogni trasformazione a una proprietà. In una frazione, annota dove il denominatore è diverso da zero. Dopo aver elevato al quadrato, sostituisci i candidati nell'espressione iniziale. In un problema applicato, restituisci il risultato con la sua unità e verifica che il valore abbia senso nel contesto.

## Esercizi

### Esercizio 1. Due tariffe sullo stesso piano

Una tariffa costa $8$ euro di base e $0{,}25$ euro a unità. Una seconda costa $2$ euro di base e $0{,}40$ euro a unità. Trova quando costano uguale e quale conviene per $50$ unità.

#### Suggerimento

Separa il costo fisso dal prezzo per unità. L'intersezione è il punto in cui la differenza fra le due tariffe si annulla.

#### Soluzione

Indichiamo il numero di unità con $n\ge0$. Ponendo $8+0{,}25n=2+0{,}40n$ troviamo $6=0{,}15n$ e quindi $n=40$. Il costo comune è $18$ euro. Per $50$ unità il primo costo è $20{,}50$ euro e il secondo è $22$ euro. Il primo resta più conveniente oltre la soglia perché cresce di meno per unità.

#### Verifica

La differenza fra i due costi è $6-0{,}15n$. A $n=40$ vale zero e a $n=50$ vale $-1{,}50$. La prima tariffa è quindi più bassa di un euro e cinquanta nel secondo caso.

### Esercizio 2. Una misura e il suo dominio

Un dispositivo dà la lettura $D(t)=t^2/(t+1)$ per un tempo $t\ge0$. Quando vale $4/3$?

#### Suggerimento

Prima controlla il segno del denominatore per i tempi ammessi. Dopo averlo eliminato, confronta ogni radice con il vincolo sul tempo.

#### Soluzione

Per $t\ge0$ il denominatore è positivo. Moltiplicando otteniamo $3t^2=4(t+1)$, ossia $(3t+2)(t-2)=0$. I candidati sono $-2/3$ e $2$. Il tempo deve essere non negativo, quindi scegliamo $2$. La verifica dà $D(2)=4/3$.

#### Verifica

Per $s>t\ge0$, la differenza delle letture ha numeratore $(s-t)(s+t+st)>0$ e denominatore positivo $(s+1)(t+1)$. La lettura cresce strettamente, quindi il tempo trovato è l'unico possibile.

### Esercizio 3. Incrocio di due condizioni

Risolvi $x+y=3$ e $2x-y=0$ contemporaneamente. Disegna le rette per verificare il numero di soluzioni.

#### Suggerimento

Isola $y$ nella seconda equazione e usa l'espressione nella prima. Per il grafico confronta le pendenze.

#### Soluzione

La seconda impone $y=2x$. Sostituendo nella prima otteniamo $3x=3$ e quindi $(x,y)=(1,2)$. Il punto verifica sia $1+2=3$ sia $2\cdot1-2=0$. La prima retta ha pendenza $-1$ e la seconda pendenza $2$, perciò il loro incrocio è unico.

![Due rette con pendenze opposte si incontrano nel punto uno due, soluzione del sistema.](/figures/fond-verifica-fondamenti.svg)

#### Verifica

Sommare le due equazioni elimina $y$ e produce direttamente $3x=3$. Il valore così ottenuto è coerente con la sostituzione e il punto cade su entrambe le rette.

### Esercizio 4. Un numero complesso alla terza

Calcola $(-1+i\sqrt3)^3$ e spiega perché il risultato è reale.

#### Suggerimento

Trova il modulo e l'angolo con i segni delle due coordinate. La terza potenza moltiplica l'angolo per tre.

#### Soluzione

Il modulo di $-1+i\sqrt3$ è $2$ e l'argomento è $2\pi/3$, nel secondo quadrante. Alla terza potenza il modulo diventa $8$ e l'argomento $2\pi$, congruente a zero. Il punto è sull'asse reale positivo e vale $8$. Il risultato si controlla anche moltiplicando, perché il quadrato è $-2-2i\sqrt3$.

#### Verifica

Moltiplicando $-2-2i\sqrt3$ per $-1+i\sqrt3$, la parte reale è $2+6=8$ e i due termini immaginari si cancellano.
