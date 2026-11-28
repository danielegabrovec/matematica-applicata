---
id: decimali-scale
area: basi
order: 1.5
title: Decimali, divisioni e scale di misura
summary: Leggere il valore di una cifra, ricostruire una frazione e decidere come cambiano due grandezze collegate.
prerequisites: [numeri-proporzioni]
objectives: [Passare da una frazione a un decimale con la divisione, Distinguere decimali finiti e periodici, Riconoscere proporzionalità diretta e inversa con le unità]
aliases: [virgola, decimo, centesimo, divisione in colonna, decimali periodici, proporzione, conversione, scala]
sources:
  - title: OpenStax, Prealgebra 2e, capitoli su frazioni, decimali e rapporti
    url: https://openstax.org/details/books/prealgebra-2e
  - title: Giacomo Tommei, Matematica di base, seconda edizione
    url: https://www.maggiolieditore.it/matematica-di-base-2-edizione.html
lab: calculator
preset: razionali
---

## Dove cade la virgola

Un sensore ha tre letture in metri, $0{,}5$, $0{,}05$ e $0{,}50$. Per decidere quali coincidono, pensa a una striscia di un metro suddivisa in cento parti uguali. Ogni decimo ne occupa dieci e ogni centesimo una. Mezza striscia contiene cinque decimi, ossia cinquanta centesimi. Cinque centesimi occupano un decimo di quella lunghezza.

Allineando le virgole sommiamo unità dello stesso ordine. Ad esempio $2{,}4+0{,}35=2{,}40+0{,}35=2{,}75$. Nella moltiplicazione cambia il ragionamento. Il prodotto di tre decimi e quattro centesimi è dodici millesimi, perché $(3/10)(4/100)=12/1000$. L'ordine di grandezza offre un controllo immediato: moltiplicare un numero positivo per un fattore tra zero e uno lo riduce.

## Perché una divisione può ripetersi

Per dividere $3$ per $8$, l'intero è zero e il resto è $3$. Moltiplichiamo il resto per dieci per contare i decimi. In $30$ ci stanno tre gruppi da $8$ e avanzano $6$. In $60$ ci stanno sette gruppi e avanzano $4$. In $40$ ci stanno cinque gruppi e il resto diventa zero. Le cifre trovate sono $0{,}375$. La verifica $375\cdot8=3000$ restituisce i tre interi.

Quando dividiamo per $q>0$, ogni resto intero sta fra $0$ e $q-1$. Se il resto diventa zero, il decimale termina. Se ricompare un resto positivo, i passi successivi riproducono le stesse cifre. Prima o poi si verifica uno dei due casi perché i resti sono in numero finito.

Una frazione **ridotta** $p/q$ ha una scrittura decimale finita esattamente quando $q$ divide una potenza di $10$. Infatti una scrittura con $k$ cifre decimali è un intero diviso per $10^k$. Poiché $10^k=2^k5^k$, nel denominatore ridotto possono comparire soltanto i primi $2$ e $5$. Viceversa, se $q=2^a5^b$, basta scegliere $k$ almeno uguale al maggiore tra $a$ e $b$.

## Confrontare grandezze attraverso le unità

Se un nastro avanza a velocità costante $v$, in tempo $t$ percorre $s=vt$. Il rapporto $s/t$ rimane fisso: distanza e tempo sono direttamente proporzionali. Una retta passante per l'origine descrive i dati nel piano $(t,s)$. Un costo con quota fissa $C=3+2t$ è ancora una retta, ma raddoppiare il tempo da $1$ a $2$ porta il costo da $5$ a $7$.

Fissiamo ora il percorso $s=12$ metri. Il tempo richiesto è $t=12/v$ e il prodotto $vt$ rimane costante. Raddoppiare la velocità dimezza il tempo. In entrambi i casi l'unità di $v$ è metri al secondo. Per cambiare unità moltiplichiamo per rapporti uguali a uno. Ad esempio $72$ km/h equivalgono a $72\cdot1000/3600=20$ m/s. Il fattore per un'area si eleva al quadrato: un quadrato di lato $1$ m contiene $100\cdot100$ quadratini di lato $1$ cm.

## Dal valore indicato all’intervallo di misura

Se uno strumento mostra una cifra decimale in millimetri, la distanza tra due letture consecutive è $0{,}1\,\mathrm{mm}$. Assumiamo che arrotondi al valore più vicino e che, a metà esatta, scelga quello maggiore. Una lettura di $8{,}4\,\mathrm{mm}$ è compatibile con tutte le misure in $[8{,}35,8{,}45)\,\mathrm{mm}$. Il primo estremo si arrotonda a $8{,}4$, mentre il secondo si arrotonda a $8{,}5$. Il modello riguarda l’arrotondamento del display. Per includere l’errore dello strumento servono anche le sue specifiche.

Sia $x\in[a,b)$ e $y\in[c,d)$ con tutti gli estremi positivi. Allora $ac\le xy<bd$ perché il prodotto cresce al crescere di ciascun fattore positivo. Non occorre arrotondare ogni passaggio. Lavorando prima con i limiti esatti si può decidere alla fine come riportare il risultato. Se si arrotondano i limiti, conviene abbassare quello inferiore e alzare quello superiore, così da conservare una fascia che contenga tutte le misure possibili.

## Esercizi

### Esercizio 1. Sette ottavi di metro

Una striscia di un metro viene tagliata in otto parti uguali. Scrivi la lunghezza di sette parti in forma decimale, in metri e in centimetri.

#### Suggerimento

Inizia dividendo $70$ decimi per $8$. Tieni traccia del resto a ogni passo.

#### Soluzione

In $70$ ci sono otto gruppi da $8$ e rimane $6$. Passando ai centesimi otteniamo $60=7\cdot8+4$. Passando ai millesimi otteniamo $40=5\cdot8$. La misura è $0{,}875$ m. Un metro contiene $100$ cm e quindi la misura è $87{,}5$ cm.

![Sette delle otto porzioni sono colorate. L’ultima divisione segnata corrisponde a 87,5 centimetri.](/figures/lettura-ottavi.svg)

#### Verifica

Un ottavo di metro misura $12{,}5$ cm. Togliendolo da $100$ cm restano $87{,}5$ cm.

### Esercizio 2. Ritrovare una frazione

Esprimi $0{,}1\overline{6}$ come frazione ridotta. Spiega perché moltiplicare per dieci e per cento è utile.

#### Suggerimento

Sposta la virgola una volta e poi una seconda volta. Cerca in quale coppia di numeri le code decimali si allineano esattamente.

#### Soluzione

Poniamo $x=0{,}1666\ldots$. Allora $10x=1{,}666\ldots$ e $100x=16{,}666\ldots$. Le parti dopo la virgola coincidono e sottraendo membro a membro otteniamo $90x=15$. Dividendo per $90$ si trova $x=1/6$. La divisione di $10$ per $6$ produce una cifra $1$ con resto $4$, poi $40$ produce cifra $6$ e di nuovo resto $4$.

#### Verifica

Confronta la frazione con due decimali consecutivi al millesimo. Vale $6\cdot0{,}166=0{,}996<1$ e $6\cdot0{,}167=1{,}002>1$. Quindi $1/6$ inizia effettivamente con $0{,}166$.

### Esercizio 3. Una pompa a portata costante

Una pompa trasferisce $18$ litri in $45$ secondi. Quanti litri trasferisce in due minuti? Per trasferire gli stessi $18$ litri in $30$ secondi, quale portata serve?

#### Suggerimento

Prima mantieni costante la portata. Nella seconda domanda mantieni costante il volume e chiediti se un tempo minore richiede una portata più alta.

#### Soluzione

La portata originale è $18/45=0{,}4$ L/s. Due minuti valgono $120$ s: a portata fissa il volume è direttamente proporzionale al tempo e arriva a $0{,}4\cdot120=48$ L. Nella seconda domanda resta fisso il volume. La nuova portata è $18/30=0{,}6$ L/s. Il prodotto di portata e tempo dà ancora $18$ L e le unità di secondo si cancellano.

#### Verifica

Quindici secondi sono un terzo di $45$, quindi la pompa trasferisce $6$ litri ogni $15$ secondi. Due minuti contengono otto di quei blocchi e danno $8\cdot6=48$ litri. Ridurre da $45$ a $30$ secondi richiede invece una portata moltiplicata per $45/30=1{,}5$.

### Esercizio 4. Area su una planimetria

Una sala rettangolare in scala $1:200$ misura $3$ cm per $2$ cm sulla carta. Trova l'area reale in metri quadrati.

#### Suggerimento

Scala entrambi i lati del rettangolo prima di moltiplicare. Se parti dall'area, pensa a quante volte agisce il fattore lineare.

#### Soluzione

La scala agisce sulle lunghezze. I lati reali misurano $600$ e $400$ cm, cioè $6$ e $4$ metri. L'area è $24$ m². Possiamo controllare usando direttamente l'area sulla carta, $6$ cm². Il fattore d'area è $200^2=40000$, perciò si ottengono $240000$ cm². Dividendo per $10000$ si ritrovano i $24$ m².

#### Verifica

Su una planimetria in scala $1:200$, un quadrato di lato un centimetro rappresenta un quadrato di lato due metri, cioè quattro metri quadrati. Il rettangolo sulla carta ha sei quadrati unitari e ne rappresenta $6\cdot4=24$.

### Esercizio 5. Verificare una tolleranza sull’area

Un rettangolo ha larghezza visualizzata $7{,}2\,\mathrm{mm}$ e lunghezza visualizzata $12{,}8\,\mathrm{mm}$. Lo strumento usa la regola di arrotondamento del capitolo. Si vuole certificare un’area strettamente inferiore a $93\,\mathrm{mm}^2$. La lettura basta?

#### Suggerimento

Trasforma ciascuna lettura in un intervallo. Per decidere se la certificazione è possibile, confronta il prodotto più grande con la soglia.

#### Soluzione

La larghezza varia in $[7{,}15,7{,}25)$ e la lunghezza in $[12{,}75,12{,}85)$. Per gli estremi d’area vale

$$
91{,}1625=7{,}15\cdot12{,}75
\le A < 7{,}25\cdot12{,}85=93{,}1625\,\mathrm{mm}^2.
$$

La soglia di $93\,\mathrm{mm}^2$ è dentro la fascia. Dai soli valori mostrati non si può certificare il requisito. Il prodotto delle due letture centrali, $92{,}16\,\mathrm{mm}^2$, rappresenta una sola coppia possibile.

![Intervalli semiaperti compatibili con le due letture](/figures/bank-fond-arrotondamento.svg)

#### Verifica

I lati $7{,}249\,\mathrm{mm}$ e $12{,}849\,\mathrm{mm}$ si arrotondano alle letture visualizzate. Il loro prodotto è $93{,}142401\,\mathrm{mm}^2$ e supera la soglia. I lati pari alle letture aventi prodotto $92{,}16\,\mathrm{mm}^2$ danno invece un rettangolo ammissibile.
