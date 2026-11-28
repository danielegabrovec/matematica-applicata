# Audit 1.2 di matematica di base, geometria, analisi e algebra lineare

## Riscontro sul corpus 1.1

Nell'edizione da 85 capitoli, le cinque aree esaminate comprendevano 40 capitoli e 116 esercizi svolti. Il lettore riconosceva due blocchi **Suggerimento** e sei blocchi **Verifica**. Le soluzioni spesso contenevano un controllo nel testo. Renderlo distinto permette di tentare prima l'esercizio e di consultare il controllo separatamente.

La ricognizione ha individuato alcuni passaggi senza un'esercitazione completa. Il capitolo sui polinomi enunciava il teorema del resto, mentre la divisione in colonna e l'uso della tabella di Ruffini erano impliciti. Le disequazioni fratte usavano due fattori semplici, lasciando da distinguere fattori pari, fori e poli. Dominio, limiti e derivate comparivano in capitoli diversi e mancava uno studio di funzione che li collegasse dall'equazione al disegno.

In geometria, la similitudine era enunciata e utilizzata per le misure. Un percorso basato sulle altezze ora esplicita le corrispondenze angolari che giustificano le relazioni. Nell'algebra lineare, la diagonalizzazione era illustrata con autovalori distinti e l'ortogonalità con una proiezione su una retta. Autovalori ripetuti, carenza di rango e adattamento con due parametri richiedevano esempi che facessero vedere le conseguenze di queste condizioni.

Gli indici hanno guidato la scelta dei temi. I calcoli, gli esempi, le soluzioni e le illustrazioni sono originali.

- Divisione, fattorizzazione e frazioni polinomiali compaiono nell'indice di Bigatti–Robbiano. Il precorso di Bigatti–Tamone distingue le equazioni e le disequazioni razionali. La divisione e i segni sostengono anche i prerequisiti di ingresso per ingegneria. [Indice Bigatti–Robbiano, §3.2](https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf) · [Matematica Zero, capp. 9–10](https://staticmy.zanichelli.it/catalogo/assets/a01.9788808620262.pdf) · [CISIA TOLC-I](https://www.cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo)
- La geometria elementare è nell'indice del precorso di Tommei. Lo studio di funzione è un gruppo autonomo nell'indice degli esercizi svolti di Bigatti–Tamone. La progressione delle tecniche segue il passaggio da grafici e derivate a sostituzioni trigonometriche e cambi multipli. [Indice Apogeo, Tommei](https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/) · [Indice Esculapio, Bigatti–Tamone](https://drive.google.com/file/d/1KHKccNCU2cK6tBBpFVVYrC5C4PgL7OuW/view?usp=sharing) · [OpenStax, forma del grafico](https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph) · [OpenStax, sostituzioni trigonometriche](https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution) · [OpenStax, cambi multipli](https://openstax.org/books/calculus-volume-3/pages/5-7-change-of-variables-in-multiple-integrals)
- Il riferimento di Strang separa proiezioni, minimi quadrati, fattorizzazione QR, autovettori e diagonalizzazione. Le nuove lezioni seguono questa distinzione provando sui dati quando i parametri sono unici e quando manca una base propria. [Strang, indice della sesta edizione, capp. 4 e 6](https://math.mit.edu/~gs/linearalgebra/preface.pdf) · [MIT 18.06](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/)

## Lezioni aggiunte

| Passaggio | Lezione e prova |
| --- | --- |
| Quoziente e resto | [Divisione e Ruffini](../content/basi/divisione-ruffini.md) ricava l'algoritmo dai coefficienti e verifica un divisore con coefficiente guida diverso da uno. |
| Prodotti e rapporti a segno variabile | [Disequazioni razionali](../content/basi/disequazioni-razionali.md) lavora su confronti tra frazioni e su una tabella con zero ammesso, foro e polo. |
| Similitudine e Pitagora | [Dimostrazioni nei triangoli](../content/geometria/prove-triangoli-simili.md) ricava le due relazioni di Euclide e verifica una ricostruzione con due formule per l'area. |
| Studio di funzione | [Dall'equazione al grafico](../content/analisi-1/studio-funzione-razionale.md) lega dominio, asintoti, monotonia e concavità. Gli estremi dei due rami vengono ricontrollati per via algebrica. |
| Sostituzioni e rami | [Sostituzioni negli integrali](../content/analisi-1/sostituzioni-integrali.md) tratta orientazione degli estremi, sostituzione trigonometrica e dominio del logaritmo. |
| Regioni e Jacobiano | [Cambi negli integrali multipli](../content/analisi-2/cambi-variabili-multipli.md) confronta due ordini d'integrazione, una trasformazione affine e un volume in coordinate sferiche. |
| Molteplicità e base propria | [Autospazi e diagonalizzabilità](../content/algebra-lineare/autospazi-molteplicita.md) distingue una ripetizione che lascia una base da quella che ne riduce la dimensione. |
| Residui e rango | [Minimi quadrati](../content/algebra-lineare/minimi-quadrati-residui.md) risolve una retta con intercetta, un adattamento con QR e un sistema con parametri non unici. |

## Misura dell'intervento

| Misura nel perimetro delle cinque aree | Prima | Dopo |
| --- | ---: | ---: |
| Capitoli | 40 | 48 |
| Esercizi con soluzione | 116 | 140 |
| Esercizi con un suggerimento separato | 2 | 140 |
| Esercizi con una verifica separata | 6 | 140 |

Gli otto capitoli aggiungono 24 esercizi con soluzione, suggerimento mirato e verifica. L'intervento aggiorna anche 115 dei 116 esercizi preesistenti in tutti i 40 capitoli originari. Ogni esercizio delle cinque aree offre ora entrambi i blocchi. Fra i controlli alternativi compaiono la ricostruzione della scala a ritroso, il rapporto incrementale ottenuto razionalizzando, il calcolo di un volume con dischi e gusci, la geometria della tangente, il residuo ortogonale e il rango del sistema. Dieci nuove figure mostrano i passaggi in cui la posizione, l'orientazione o il segno fanno parte della soluzione.

Il parser del lettore riconosce tutti i 140 testi e le 140 soluzioni. KaTeX in modalità rigorosa accetta le 2.960 espressioni trovate nel perimetro. I prerequisiti esistono e il grafo è aciclico. I dieci riferimenti illustrati risolvono a SVG locali con titolo e descrizione. Tutti sono stati renderizzati in Edge e le etichette rientrano nel riquadro. Sono stati verificati a parte identità di divisione, segni su intervalli campione, lunghezze e aree, valori integrali e residui dei minimi quadrati.
