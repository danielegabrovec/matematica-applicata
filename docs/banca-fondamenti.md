# Trattazione ed esercizi di fondamenti

La banca di [fondamenti](../src/practice/foundations.ts) aggiunge due famiglie a ogni capitolo preesistente di basi, geometria, Analisi I, Analisi II e algebra lineare. Ogni famiglia sviluppa una competenza con 32 tracce originali generate a partire da dati coerenti. Per ciascuna traccia sono disponibili un suggerimento, i passaggi con i dati sostituiti e un controllo del risultato. Le serie affiancano gli esercizi fissi del manuale e le famiglie dei capitoli nuovi.

| Area | Capitoli | Famiglie | Tracce |
| --- | ---: | ---: | ---: |
| Basi | 14 | 28 | 896 |
| Geometria | 6 | 12 | 384 |
| Analisi I | 10 | 20 | 640 |
| Analisi II | 9 | 18 | 576 |
| Algebra lineare | 9 | 18 | 576 |
| **Totale** | **48** | **96** | **3.072** |

Le famiglie affiancano obiettivi diversi nello stesso capitolo. Per esempio, chi studia il piano di una superficie trova sia una linearizzazione con stima esatta del resto, sia una derivata direzionale lungo un vettore da normalizzare. Nei sistemi lineari, una famiglia usa due pivot per trovare un’unica soluzione, mentre un’altra richiede di riconoscere il vincolo di compatibilità per righe dipendenti. Le verifiche usano strumenti come sostituzione nell’equazione originale, confronto di segni, una costruzione geometrica, confronto con un controesempio o un secondo calcolo.

L’app verifica automaticamente 1.056 risposte numeriche. Sono disponibili 256 diagrammi parametrici costruiti dai dati del quesito, tra cui corda di una circonferenza, distanze dal fuoco e dalla direttrice, rotazione attorno a un perno e residui di regressione.

## Nuova teoria nel manuale

| Capitolo | Trattazione aggiunta e problema illustrato |
| --- | --- |
| [Decimali e scale](../content/basi/decimali-scale.md) | Dalla risoluzione dello strumento all’intervallo di lettura, estremi inclusi o esclusi, propagazione dell’intervallo al prodotto e verifica di una tolleranza. |
| [Trasformazioni e quadriche](../content/geometria/trasformazioni-quadriche.md) | Proiezione del centro sulla superficie di taglio, raggio della sezione di sfera, condizioni di tangenza e disgiunzione. |
| [Derivate e Taylor](../content/analisi-1/derivate-taylor.md) | Stima uniforme del resto, coefficienti nulli e approssimazione del seno con una tolleranza certificata. |
| [Cambi di variabili in più dimensioni](../content/analisi-2/cambi-variabili-multipli.md) | Scelta di un cambio non lineare a partire dal bordo, ramo dell’inversa, calcolo del determinante e un’integrazione alternativa di controllo. |
| [Minimi quadrati e residui](../content/algebra-lineare/minimi-quadrati-residui.md) | Pesi, trasformazione con la radice del peso, condizione di ortogonalità pesata, unicità e confronto fra due stimatori. |

## Controlli eseguiti

- Generazione di tutte le 3.072 tracce, controllo di metadati e parti richieste, assenza di ripetizioni testuali, valori numerici e coordinate finite. Le 31.120 formule della banca superano KaTeX in modalità rigorosa.
- Riproduzione di 448 risultati di 14 famiglie con un secondo metodo, fra cui quadratura numerica, soluzione per determinanti, controllo ai due lati di una soglia, aree da coordinate, integrazione lungo il bordo e ortogonalità.
- Compilazione TypeScript del progetto e controllo dei cinque capitoli ampliati, delle formule e dei loro collegamenti alle figure SVG.
