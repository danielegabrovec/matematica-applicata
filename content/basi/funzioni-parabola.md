---
id: funzioni-parabola
area: basi
title: "Funzioni e parabole"
summary: "Leggere dominio, immagine e grafico. Collegare forma canonica, vertice, radici e discriminante."
order: 4
prerequisites: ["equazioni-disequazioni"]
aliases: ["funzione","dominio","immagine","parabola","vertice","asse di simmetria","inversa","composizione","quadratica"]
objectives: ["Descrivere una funzione tramite legge, dominio e grafico","Distinguere composizione e funzione inversa","Usare il grafico di una parabola per spiegare le sue radici"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Tommei, Matematica di base, indice Apogeo"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: graph
preset: parabola
---

## Legge, dominio e grafico

Una funzione $f:A\to B$ assegna a ogni elemento del dominio $A$ un solo valore in $B$. L'insieme dei valori assunti è l'immagine $f(A)$, che può essere più piccola del codominio $B$. Il grafico di una funzione reale è l'insieme delle coppie $(x,f(x))$ con $x$ nel dominio. Un'intersezione con l'asse orizzontale corrisponde a una soluzione di $f(x)=0$.

Se $f(x)=x^2$ ha dominio $\mathbb R$, per ogni valore positivo ci sono due controimmagini, e l'inversa, come funzione, si ottiene restringendo il dominio. Su $[0,+\infty)$ l'inversa è $\sqrt x$. Comporre $g$ con $f$ significa invece inserire $f(x)$ come ingresso di $g$. Se $f(x)=x^2$ e $g(x)=x+1$, si ha $(g\circ f)(x)=x^2+1$ e $(f\circ g)(x)=(x+1)^2$.

## Trasformare una parabola

Nella forma $f(x)=a(x-h)^2+k$ con $a\ne0$, il vertice è $(h,k)$ e l'asse di simmetria è $x=h$. Il contributo quadratico si annulla nel vertice. Se $a>0$ è non negativo ovunque e il vertice è un minimo. Se $a<0$ il vertice è un massimo. Il modulo di $a$ scala verticalmente il grafico, mentre $h$ e $k$ lo traslano.

Consideriamo la famiglia $f_p(x)=x^2-2x+p$. Completare il quadrato mostra che il grafico ha vertice $(1,p-1)$:

$$
f_p(x)=(x-1)^2+p-1.
$$

Le intersezioni con l'asse orizzontale soddisfano $(x-1)^2=1-p$. Per $p<1$ ci sono due radici, per $p=1$ le radici coincidono, per $p>1$ il grafico resta sopra l'asse. Il discriminante $\Delta=4-4p$ ha lo stesso segno di $1-p$.

## Laboratorio

Nel laboratorio la formula usa il parametro `a` per indicare $p$. Prova $p=-3$, $p=1$, $p=2$. Prima di muovere il parametro, prevedi vertice e numero di radici. In $p=-3$ le radici sono $-1$ e $3$: i punti sono simmetrici rispetto a $x=1$. Annota cosa cambia nelle coordinate ed esplicita perché l'asse di simmetria resta fisso.

## Costruire l'inversa e controllarla

Per trovare l'inversa di $f(x)=2x-6$, chiamiamo $y$ l'uscita e risolviamo $y=2x-6$ rispetto all'ingresso. Otteniamo $x=(y+6)/2$. Scriviamo dunque $f^{-1}(t)=(t+6)/2$ per un ingresso $t$ dell'inversa. Verifichiamo $f(f^{-1}(t))=2(t+6)/2-6=t$ e $f^{-1}(f(x))=((2x-6)+6)/2=x$. Il reciproco, scritto $1/f(x)$, si ottiene dividendo uno per il valore della funzione dove è diverso da zero.

In una composizione, l'uscita della prima funzione deve essere un ingresso valido per la seconda. Con $g(x)=x-1$ e $h(x)=\sqrt{x}$, $h(g(x))=\sqrt{x-1}$ richiede $x\ge1$. Nell'ordine inverso $g(h(x))=\sqrt{x}-1$ richiede $x\ge0$. Se disegni il grafico di una funzione invertibile, il grafico della sua inversa si ottiene riflettendo i punti rispetto alla bisettrice $y=x$, perché scambia ascisse e ordinate.

## Prova di sintesi

Il modello di una parabola fornisce informazioni diverse a seconda del dominio e dei dati disponibili. In questa prova dovrai distinguere le conclusioni garantite dalla formula dalle scelte che spettano a chi usa il modello.

## Esercizi


### Esercizio 1. Costruire da un punto

Determina $p$ affinché $f_p(4)=0$ e trova l'altra radice.

#### Suggerimento

Prima usa l'ascissa data per fissare $p$. Poi osserva che le intersezioni con l'asse sono simmetriche rispetto all'asse della parabola.

#### Soluzione

Sostituiamo $x=4$: $16-8+p=0$, dunque $p=-8$. Riscrivendo $f_{-8}(x)=(x-1)^2-9$, gli zeri sono $1\pm3$, cioè $4$ e $-2$.

![Le intersezioni si trovano a tre unità dall’asse verticale passante per il vertice.](/figures/lettura-radici.svg)

#### Verifica

La media delle radici è l'ascissa $1$ del vertice. Nel grafico porta il parametro a $-8$ e controlla entrambe le intersezioni con l'asse.

### Esercizio 2. Dominio e valori raggiunti

Trova dominio e immagine di $g(x)=\sqrt{4-x}$.

#### Suggerimento

Trova dove il radicando è non negativo. Per l'immagine, chiediti quale ingresso produce un'uscita fissata $t\ge0$.

#### Soluzione

La radice reale impone $4-x\ge0$, quindi $x\le4$. Ogni valore assunto è non negativo. Per un qualunque $t\ge0$, scegliamo $x=4-t^2$, che è nel dominio. Allora $g(x)=\sqrt{t^2}=t$. L'immagine è esattamente $[0,+\infty)$.

#### Verifica

In $x=4$ otteniamo zero. La funzione è continua sul dominio e cresce senza limite quando $x$ va verso meno infinito. Tra questi due comportamenti si incontrano tutti i valori non negativi.

### Esercizio 3. Parabola su intervallo

Trova minimo e massimo di $f_{-3}$ su $[0,4]$.

#### Suggerimento

Riscrivi la funzione in forma canonica. Confronta le distanze del vertice dai due estremi dell'intervallo.

#### Soluzione

La forma canonica è $(x-1)^2-4$. La distanza da $1$ è minima nel vertice $x=1$, quindi il minimo vale $-4$. Nell'intervallo la distanza maggiore da $1$ si ottiene in $x=4$, dove vale $3$. Il massimo è $3^2-4=5$.

#### Verifica

Su $[0,4]$ vale $-1\le x-1\le3$. Il quadrato è compreso fra zero e nove, e i due estremi sono raggiunti in $1$ e $4$. Sottraendo quattro otteniamo precisamente le quote $-4$ e $5$.

### Esercizio 4. Scegliere il ramo della parabola

Trova l'inversa di $f(x)=(x-1)^2$ sul dominio $[1,+\infty)$ e calcolala in $9$.

#### Suggerimento

Isola $x-1$ e usa il vincolo $x\ge1$ per scegliere il segno dopo la radice.

#### Soluzione

Scriviamo $y=(x-1)^2$. Poiché $x-1\ge0$, possiamo prendere la radice ottenendo $x-1=\sqrt y$. Ogni $y\ge0$ produce esattamente un valore $x\ge1$, quindi $f^{-1}(y)=1+\sqrt y$ su $[0,+\infty)$. In $y=9$ otteniamo $4$ e verifichiamo $(4-1)^2=9$.

#### Verifica

Le due composizioni sono $f(1+\sqrt y)=y$ per $y\ge0$ e $1+\sqrt{(x-1)^2}=x$ per $x\ge1$. Il secondo vincolo spiega perché l'altro ramo non si può aggiungere all'inversa.

### Esercizio 5. Prova di sintesi · Quando si può invertire la misura

Un sensore restituisce $f(x)=(x-c)^2$ a partire dalla posizione $x$. Dimostra o confuta l'affermazione «qualunque intervallo di lavoro si può usare per ricostruire univocamente $x$». Caratterizza gli intervalli ammissibili e descrivi cosa succede quando $c$ è un estremo.

#### Suggerimento

Fattorizza $f(a)-f(b)$. Cerca una coppia di punti simmetrici quando $c$ è interno all'intervallo.

#### Soluzione

L'uguaglianza delle letture equivale a $(a-b)(a+b-2c)=0$. Le due possibili posizioni distinte sono simmetriche rispetto a $c$. Se $c$ è interno, una coppia $c-h,c+h$ con $h>0$ piccolo appartiene all'intervallo. La ricostruzione allora è ambigua. Ogni intervallo contenuto in $(-\infty,c]$ oppure in $[c,+\infty)$ esclude invece coppie distinte simmetriche. Il punto $c$ può esserne un estremo e la lettura zero identifica la sola posizione $c$. Il ramo sinistro usa $x=c-\sqrt{f(x)}$ e quello destro $x=c+\sqrt{f(x)}$.

#### Verifica

La tua argomentazione deve trattare entrambi i versi della caratterizzazione e spiegare perché includere $c$ come estremo conserva l'unicità.

### Esercizio 6. Prova di sintesi · Tre misure e una previsione

Una testa di stampa ha le seguenti quote (in mm) in funzione della posizione $x$ (in cm).

| $x$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| $y$ | 1 | 2 | 5 |

Una collega afferma che a $x=3$ la quota sarà certamente 10 mm. Spiega quale ipotesi renderebbe corretta la previsione, costruisci una curva regolare alternativa che passi per le tre misure e discuti quale misura aggiuntiva discrimina meglio le tue due curve tra $x=1$ e $x=4$.

#### Suggerimento

Parti da $g(x)=x^2+1$. Quale polinomio non nullo vale zero in tutte e tre le posizioni misurate?

#### Soluzione

Se si assume un modello quadratico esatto, tre ascisse distinte fissano i tre coefficienti. Qui si ottiene $g(x)=x^2+1$. La curva $h(x)=g(x)+x(x-1)(x-2)$ coincide con le misure e vale 16 mm in $x=3$. Fra $1$ e $2$ il fattore $|x(x-1)(x-2)|$ è al più $2\cdot1\cdot1=2$. Nell'intervallo $[2,4]$ i tre fattori sono non negativi e crescenti, quindi la separazione è massima in $x=4$, dove vale 24 mm. Quella posizione distingue la coppia scelta se la risoluzione del sensore è adeguata.

#### Verifica

Le due curve devono coincidere in tutte e tre le ascisse e separarsi in almeno una non osservata. La tua scelta della misura va giustificata dalla separazione fra le curve e dalla precisione disponibile.

### Esercizio 7. Prova di sintesi · Progettare il passaggio sotto un arco

Il profilo interno di un arco, in metri, è $y=3-(x-2)^2/2$ sopra il terreno $y=0$. Un veicolo rettangolare è alto $2{,}5$ m e largo $1{,}6$ m. Calcola dove può passare il centro del veicolo, discutendo la possibilità di includere i limiti. Indica quali dati aggiungeresti prima di usare il risultato in un progetto.

#### Suggerimento

Risali dalla sommità del veicolo alle ascisse ammesse a quella quota. Tieni conto della semilarghezza su entrambi i lati del centro.

#### Soluzione

La quota minima dell'arco sull'ingombro del veicolo si trova in uno degli spigoli superiori, perché il profilo è concavo. Risolvendo $3-(x-2)^2/2\ge 2{,}5$ si ottiene $1\le x\le 3$. Per il centro $p$, la fascia $[p-0{,}8,p+0{,}8]$ deve stare in $[1,3]$, quindi $p\in[1{,}8,2{,}2]$. Con contatto vietato si prendono le disuguaglianze strette. Una tolleranza positiva riduce la fascia e può annullarla. Misurerei profilo reale, sobbalzi del veicolo e scostamento laterale prima di fissare quel margine.

![Sezione dell’arco con fascia sopra quota 2,5 m e due spigoli superiori del veicolo centrato.](/figures/sintesi-arco.svg)

#### Verifica

Riesamina il centro $p=2{,}3$. Il bordo a destra deve uscire dalla fascia ammissibile, pur essendo il centro sotto l'arco. Specifica la tua regola sul contatto.
