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

#### Soluzione

Poniamo $x=0{,}1666\ldots$. Allora $10x=1{,}666\ldots$ e $100x=16{,}666\ldots$. Le parti dopo la virgola coincidono e sottraendo membro a membro otteniamo $90x=15$. Dividendo per $90$ si trova $x=1/6$. La divisione di $10$ per $6$ produce una cifra $1$ con resto $4$, poi $40$ produce cifra $6$ e di nuovo resto $4$.

### Esercizio 3. Una pompa a portata costante

Una pompa trasferisce $18$ litri in $45$ secondi. Quanti litri trasferisce in due minuti? Per trasferire gli stessi $18$ litri in $30$ secondi, quale portata serve?

#### Soluzione

La portata originale è $18/45=0{,}4$ L/s. Due minuti valgono $120$ s: a portata fissa il volume è direttamente proporzionale al tempo e arriva a $0{,}4\cdot120=48$ L. Nella seconda domanda resta fisso il volume. La nuova portata è $18/30=0{,}6$ L/s. Il prodotto di portata e tempo dà ancora $18$ L e le unità di secondo si cancellano.

### Esercizio 4. Area su una planimetria

Una sala rettangolare in scala $1:200$ misura $3$ cm per $2$ cm sulla carta. Trova l'area reale in metri quadrati.

#### Soluzione

La scala agisce sulle lunghezze. I lati reali misurano $600$ e $400$ cm, cioè $6$ e $4$ metri. L'area è $24$ m². Possiamo controllare usando direttamente l'area sulla carta, $6$ cm². Il fattore d'area è $200^2=40000$, perciò si ottengono $240000$ cm². Dividendo per $10000$ si ritrovano i $24$ m².
