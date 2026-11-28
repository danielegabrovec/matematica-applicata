---
id: "attenzione-softmax"
area: "ai"
order: 8
title: "Attenzione, softmax e maschere causali"
summary: "Ricostruisci a mano una riga di attenzione, ne dimostri le proprietà e misuri il costo al crescere della sequenza."
prerequisites: ["classificazione-backprop","matrici-gauss"]
aliases: ["attention","query","key","value","Transformer","softmax","maschera causale"]
objectives: ["Verificare forme e prodotti delle matrici di attenzione","Calcolare softmax in modo stabile","Spiegare media pesata e dipendenza causale"]
sources: [{"title":"Vaswani e altri, Attention Is All You Need, sezione 3.2","url":"https://arxiv.org/abs/1706.03762"}]
---

## Una misura che dipende dal contesto

Tre istanti forniscono letture di un sensore. Per stimare la lettura utile al secondo istante vogliamo scegliere quanto fidarci di ciascuna. Nell’attenzione il peso è calcolato confrontando una richiesta, detta **query**, con una **key** associata a ciascun istante. I dati da combinare sono i **value**. Il vettore usato per stabilire la compatibilità e il dato restituito possono avere dimensioni diverse: un confronto può usare due caratteristiche pur restituendo una sola temperatura.

Con $n$ posizioni, $Q,K\in\mathbb R^{n\times d_k}$ e $V\in\mathbb R^{n\times d_v}$, i punteggi sono $S=QK^\top/\sqrt{d_k}$. Il prodotto confronta ciascuna query con ciascuna key e produce una matrice $n\times n$. Se le componenti dei due vettori fossero indipendenti, centrate e con varianza uno, la varianza del prodotto scalare crescerebbe come $d_k$. La divisione per $\sqrt{d_k}$ controlla quella scala nel modello ipotizzato. Nel modello le matrici di proiezione di query e key sono parametri appresi. I coefficienti di attenzione si calcolano dai punteggi a ogni ingresso. Le ipotesi statistiche servono a motivare la scala scelta.

## Dai punteggi a una media

Per una riga $s$, sia $a_j=\exp(s_j)/\sum_i\exp(s_i)$. Ogni peso è positivo e la somma vale uno. La riga di uscita $z=\sum_j a_j v_j$ è una combinazione convessa dei valori. Per valori scalari l’uscita rimane fra minimo e massimo. Per vettori rimane nel loro inviluppo convesso.

Aggiungere la stessa costante a tutti i punteggi lascia i pesi invariati: il fattore esponenziale comune si cancella fra numeratore e denominatore. Ponendo $m=\max s_j$ possiamo quindi valutare $\exp(s_j-m)$. Gli argomenti diventano non positivi e almeno un esponenziale vale uno. Questa forma evita l’overflow delle grandi esponenziali e permette di distinguere un problema numerico da un cambiamento del modello.

Consideriamo i punteggi $(0,\log 2,\log 3)$, dove il logaritmo è naturale. Gli esponenziali valgono 1, 2, 3 e i pesi sono $(1,2,3)/6$. Con valori $(4,7,2)$ l’uscita è $(4+14+6)/6=4$. La normalizzazione va eseguita per ciascuna query. Il risultato di una riga non impone la somma di una colonna.

## Il vincolo causale e il costo

In previsione autoregressiva l’uscita in posizione $i$ può usare solo valori con $j\le i$. Per la seconda posizione dell’esempio si esclude il terzo punteggio **prima** della normalizzazione. Restano pesi $(1/3,2/3,0)$ e l’uscita diventa 6. Azzerare un peso dopo softmax conservando gli altri darebbe una somma minore di uno. Una riga priva di qualunque posizione ammessa ha denominatore nullo e richiede una scelta esplicita di gestione.

Per l’attenzione densa, i due prodotti richiedono lavoro dell’ordine di $n^2d_k$ e $n^2d_v$. Se si conserva esplicitamente l’intera matrice dei punteggi occorrono $n^2$ celle per testa. La triangolarità causale riduce il numero di coppie ammesse a $n(n+1)/2$. Un’implementazione che costruisce comunque una matrice piena paga ancora il costo di quella allocazione.

## Esercizi

### Esercizio 1. Una lettura causale

I punteggi sono $(\log 3,0,\log 2)$ e i valori $(2,10,8)$. Trova l’uscita della seconda query con e senza maschera causale.

#### Suggerimento

Trasforma prima i punteggi in pesi non normalizzati. Segna i termini ammessi in ciascun caso.

#### Soluzione

Senza maschera i pesi sono $(3,1,2)/6$ e l’uscita $(6+10+16)/6=16/3$. Con la maschera della seconda posizione si conservano i primi due termini, con pesi $(3/4,1/4)$. L’uscita è $(6+10)/4=4$.

![Le barre confrontano i pesi della seconda query prima e dopo la maschera causale.](/figures/opera-attenzione.svg)

#### Verifica

Il risultato causale è tra 2 e 10 ed è più vicino al valore di peso tre. Cambiando solo il terzo valore, l’uscita causale resta invariata.

### Esercizio 2. Quando le esponenziali traboccano

Una softmax riceve $(1000,1000+\log 4)$. Ricava i pesi senza valutare direttamente $e^{1000}$ e dimostra che coincidono con quelli simbolici.

#### Suggerimento

Sottrai il punteggio massimo a entrambi.

#### Soluzione

I punteggi traslati sono $(-\log 4,0)$ e i rispettivi esponenziali $1/4$ e 1. Dividendo per $5/4$ si ottengono $1/5$ e $4/5$. Nell’espressione originaria basta raccogliere $e^{1000}$ per trovare lo stesso rapporto.

#### Verifica

I pesi sommano uno e il secondo è quattro volte il primo. Entrambe le proprietà si leggono dai punteggi originali.

### Esercizio 3. Memoria di una maschera

Una sequenza ha 128 posizioni. Quante coppie restano nella maschera causale che include la diagonale? Una matrice piena di float32 per una testa quanti KiB occupa?

#### Suggerimento

Somma le lunghezze delle righe causali. Per i KiB conta separatamente le celle effettivamente allocate.

#### Soluzione

Le righe della regione valida hanno lunghezze da 1 a 128. La somma è $128\cdot129/2=8256$. Una matrice piena ha $128^2=16384$ celle. Quattro byte per cella danno 65536 byte, cioè 64 KiB.

#### Verifica

La regione causale contiene esattamente metà delle celle fuori diagonale più tutta la diagonale. La stima di memoria si riferisce alla sola matrice dei punteggi.
