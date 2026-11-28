---
id: "equazioni-irrazionali"
area: "basi"
order: 7.7
title: "Equazioni con radicali e soluzioni estranee"
summary: "Usa dominio, segno e grafico per decidere quando elevare al quadrato conserva le soluzioni."
prerequisites: ["equazioni-disequazioni","potenze-polinomi"]
aliases: ["radice quadrata","equazione irrazionale","soluzione estranea","radicale"]
objectives: ["Tradurre una radice quadrata in condizioni equivalenti","Isolare due radicali in più passaggi","Interpretare una radice estranea nel piano cartesiano"]
sources: [{"title":"OpenStax, Intermediate Algebra 2e, Solve Radical Equations","url":"https://openstax.org/books/intermediate-algebra-2e/pages/8-6-solve-radical-equations"}]
---

## Perché un candidato può sparire

Un punto si trova all’intersezione tra la curva $y=\sqrt{x+2}$ e la retta $y=x$. Si potrebbe partire dal quadrato $x+2=x^2$, ottenendo $x=2$ e $x=-1$. Il secondo punto richiederebbe un’ordinata negativa. In realtà $( -1,1)$ appartiene alla curva e alla retta riflessa $y=-x$. Elevare al quadrato ha sovrapposto le due rette dove se ne voleva una sola.

La radice quadrata reale di un numero $a\ge0$ è, per definizione, l’unico numero **non negativo** il cui quadrato è $a$. Per espressioni reali $A(x)$ e $B(x)$ segue l’equivalenza

$$\sqrt{A(x)}=B(x)\quad\Longleftrightarrow\quad A(x)=B(x)^2\ \text{e}\ B(x)\ge 0.$$

Nel membro destro $A(x)\ge0$ segue già dall’uguaglianza. Vanno inoltre rispettati gli eventuali domini propri di $A$ e $B$, per esempio i denominatori. La dimostrazione nel verso diretto usa la definizione per ricavare entrambe le condizioni. Nel verso opposto $\sqrt{B^2}=|B|$ e il vincolo di segno permette di scrivere $|B|=B$. Alla base c’è il fatto che il quadrato è strettamente crescente su $[0,+\infty)$.

## Due radicali e due controlli di segno

Risolviamo $\sqrt{x+5}-\sqrt{x}=1$. Le radici chiedono $x\ge0$. Isoliamo $\sqrt{x+5}=1+\sqrt{x}$. Entrambi i membri sono non negativi, quindi il quadrato in questo passaggio conserva l’equivalenza. Sviluppando si ottiene $x+5=1+2\sqrt{x}+x$, ossia $\sqrt{x}=2$. Il secondo quadrato dà $x=4$. La verifica diretta è $3-2=1$. Il termine misto è essenziale: eliminarlo trasformerebbe un’uguaglianza dipendente da $x$ nella falsa uguaglianza costante $5=1$.

Per decidere se aspettarsi più soluzioni si può razionalizzare. Per $x\ge0$ la differenza equivale a $5/(\sqrt{x+5}+\sqrt{x})$. Il denominatore cresce strettamente, quindi la differenza decresce. Una sola intersezione con l’altezza uno è compatibile con questa informazione.

## Un modello di distanza

Un ricevitore si muove su una guida orizzontale. Ha coordinate $(x,0)$ e un riferimento fisso si trova in $(0,3)$, con lunghezze espresse in metri. La distanza è $d(x)=\sqrt{x^2+9}$. Un secondo sensore restituisce la lettura calibrata $x+1$. Per individuare una coincidenza delle letture si impone $\sqrt{x^2+9}=x+1$. Il sensore calibrato deve dare un valore non negativo. Il quadrato riduce l’uguaglianza a $9=2x+1$, quindi $x=4$. Entrambi gli strumenti indicano 5 metri. Se la guida fisica terminasse a 3 metri, il modello algebrico fornirebbe una posizione esterna al dispositivo. Il dominio geometrico va registrato insieme a quello dell’espressione.

## Esercizi

### Esercizio 1. Intersezione da verificare

Trova le intersezioni reali tra $y=\sqrt{x+6}$ e $y=x$. Spiega l’origine del candidato da scartare.

#### Suggerimento

Prima del quadrato annota da quale lato dell’asse orizzontale vive il grafico della radice.

#### Soluzione

Il dominio comune richiede $x\ge-6$ e l’intersezione con la radice impone inoltre $x\ge0$. Dal quadrato segue $x^2-x-6=(x-3)(x+2)=0$. Il candidato 3 soddisfa il vincolo e dà il punto $(3,3)$. Per $x=-2$ l’ordinata della radice vale 2 e l’ordinata della retta vale −2.

![La radice di x+6 incontra la retta y=x in (3,3). In x=−2 il valore 2 coincide invece con la retta riflessa.](/figures/opera-radicali.svg)

#### Verifica

Sostituendo nell’uguaglianza originale si trova $\sqrt9=3$. In $x=-2$ il grafico incontra invece la retta $y=-x$.

### Esercizio 2. Due radici e una differenza

Per $x\ge0$, risolvi $\sqrt{x+12}-\sqrt{x}=2$. Giustifica l’unicità.

#### Suggerimento

Isola la radice col radicando maggiore. Conserva il doppio prodotto nel quadrato.

#### Soluzione

Si ha $\sqrt{x+12}=2+\sqrt{x}$. I membri sono non negativi. Il primo quadrato dà $x+12=4+4\sqrt{x}+x$, quindi $\sqrt{x}=2$ e $x=4$. Razionalizzando, la differenza originale è $12/(\sqrt{x+12}+\sqrt{x})$, strettamente decrescente sul dominio.

#### Verifica

In 4 si ottiene 4−2=2. La stretta decrescenza esclude un secondo incontro con la stessa altezza.

### Esercizio 3. Segno dopo una divisione

Per quali reali vale $\sqrt{(x-1)^2}/(x-1)=-1$?

#### Suggerimento

Cerca prima il punto in cui il quoziente perde significato. Poi scrivi la radice come modulo.

#### Soluzione

Serve $x\ne1$. A sinistra compare $|x-1|/(x-1)$: se $x<1$ il numeratore vale $1-x$ e il rapporto è −1. Per $x>1$ il rapporto è 1. L’insieme soluzione è dunque $(-\infty,1)$.

#### Verifica

Con x=0 si ottiene −1, con x=2 si ottiene +1. Il punto di passaggio x=1 comporterebbe 0/0.
