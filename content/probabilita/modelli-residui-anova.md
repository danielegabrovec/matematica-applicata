---
id: modelli-residui-anova
area: probabilita
title: "Regressione, residui, chi-quadrato e ANOVA"
summary: "Leggi la variabilità nei dati continui e categoriali, scegliendo il modello in base alla domanda."
order: 6
prerequisites: ["intervalli-test-ipotesi","spazi-map-proiezioni"]
aliases: ["regressione OLS","residui","R2","r quadro","contingenza","chi quadro","chi quadrato","ANOVA","test F"]
objectives: ["Stimare una retta a partire da medie e covarianze","Leggere un grafico dei residui e distinguere stima e previsione","Calcolare una statistica chi-quadrato o F e spiegare le condizioni"]
sources:
  - title: "OpenStax, Introductory Statistics 2e, sommario di chi-quadrato, regressione e ANOVA"
    url: "https://openstax.org/books/introductory-statistics-2e/pages/preface"
  - title: "NIST Engineering Statistics Handbook, diagnostica grafica dei residui"
    url: "https://www.itl.nist.gov/div898/handbook/pri/section2/pri24.htm"
lab: calculator
preset: regressione
---

Una retta risponde a una domanda su una risposta numerica. Una tabella di contingenza riguarda categorie. L’ANOVA confronta medie di più gruppi usando una scala di variabilità comune. In tutti e tre i casi il modello definisce quali discrepanze contare.

## Una retta e il grafico dei residui

Per prevedere $y$ da $x$, scegliamo $a,b$ in modo da minimizzare $\sum_i (y_i-a-bx_i)^2$. Se gli $x_i$ non sono tutti uguali, annullare le derivate dà

$$
b=\frac{\sum_i(x_i-\overline x)(y_i-\overline y)}{\sum_i(x_i-\overline x)^2},
\qquad a=\overline y-b\overline x.
$$

Il residuo $r_i=y_i-\widehat y_i$ mantiene il segno della discrepanza. Se seguono una curva, aggiungere una trasformazione o una variabile esplicativa può essere più sensato che forzare una retta. Una dispersione crescente suggerisce varianza non costante. La somma dei quadrati residui misura l’errore nel campione e $R^2=1-\sum_i r_i^2/\sum_i(y_i-\overline y)^2$ confronta la retta con la media, quando il denominatore è positivo.

Per prevedere una nuova osservazione, oltre all’incertezza dei coefficienti entra la variabilità individuale. A parità di punto $x_0$ un intervallo di previsione è quindi più ampio dell’intervallo per la media condizionata a $x_0$. Per leggere un grafico di regressione, chiediti anche se $x_0$ è dentro il dominio dei dati.

## Categorie e chi-quadrato

In una tabella con $r$ righe e $c$ colonne, l’indipendenza produce attesi $E_{ij}=(\text{totale riga }i)(\text{totale colonna }j)/N$. La statistica di Pearson è

$$
\chi^2=\sum_{i,j}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}.
$$

Con osservazioni indipendenti e conteggi attesi sufficienti, si confronta con la coda destra della distribuzione con $(r-1)(c-1)$ gradi di libertà. In una tabella $2\times2$ con pochi casi è opportuno valutare un test esatto. Un valore grande indica discrepanza dall’indipendenza, poi i segni degli scarti chiariscono quali categorie contribuiscono.

## Più gruppi e variabilità interna

Per $k$ gruppi e $N$ osservazioni, scomponiamo la somma quadratica totale in una parte tra gruppi $SS_B=\sum_g n_g(\overline y_g-\overline y)^2$ e una dentro i gruppi $SS_W=\sum_g\sum_i(y_{gi}-\overline y_g)^2$. L’identità segue da $y_{gi}-\overline y=(y_{gi}-\overline y_g)+(\overline y_g-\overline y)$ e dalla somma nulla degli scarti rispetto alla media di gruppo. La statistica è $F=[SS_B/(k-1)]/[SS_W/(N-k)]$. Nel modello classico con errori indipendenti, normali e varianza comune positiva, il test confronta il valore osservato con la coda destra di $F_{k-1,N-k}$. Se emerge una differenza globale, i confronti fra coppie richiedono un controllo per la molteplicità.

## Esempio guidato

Con osservazioni $(0,2),(1,3),(2,7)$, $\overline x=1$ e $\overline y=4$. Il numeratore della pendenza è $5$, il denominatore $2$, così $b=2{,}5$ e $a=1{,}5$. I residui sono $0{,}5,-1,0{,}5$ e sommano a zero, proprietà della stima con intercetta. La somma quadratica residua è $1{,}5$ e quella totale $14$, dunque $R^2=1-1{,}5/14=25/28$. Con tre osservazioni la forma dei residui rimane difficile da valutare.

![Retta stimata e residui. A sinistra le tre osservazioni e gli scarti verticali. A destra gli scarti 0,5, meno 1 e 0,5 riferiti alla linea zero.](/figures/app-residui.svg)

## Esercizi

### Esercizio 1. Seguire il segno del residuo

Una retta $\widehat y=1+2x$ è usata sui punti $(1,2),(2,5),(3,8),(4,10)$. Calcola i residui e spiega il loro andamento.

#### Suggerimento

Per ogni riga calcola la previsione alla sua ascissa. Usa sempre la convenzione osservazione meno previsione.

#### Soluzione

I valori previsti sono $3,5,7,9$. Sottraendoli agli osservati si ottiene $-1,0,1,1$. La retta sovrastima al primo punto e sottostima ai due più grandi. La somma dei quadrati degli scarti è $1+0+1+1=3$. Il passaggio da residui negativi a positivi suggerisce di verificare un errore sistematico nella pendenza. Servono altri dati per distinguere tendenza e fluttuazione.

#### Verifica

Aggiungendo a $3,5,7,9$ i residui trovati si ricostruiscono $2,5,8,10$. La somma dei residui è $1$: la retta era assegnata, non stimata su queste righe.

### Esercizio 2. Due metodi e due esiti

Un gruppo dà $30$ esiti positivi e $10$ negativi. L’altro dà $20$ positivi e $40$ negativi. Calcola il chi-quadrato di Pearson e confrontalo con $3{,}841$ al $5\%$.

#### Suggerimento

Calcola i marginali e ricostruisci prima la tabella degli attesi sotto indipendenza. Usa l'atteso anche nel denominatore di ogni termine.

#### Soluzione

I totali di riga sono $40$ e $60$, quelli di colonna entrambi $50$, con $N=100$. Gli attesi sono $(20,20)$ e $(30,30)$. Ogni scarto ha modulo $10$, quindi $\chi^2=100/20+100/20+100/30+100/30=50/3\approx16{,}667$. I gradi di libertà sono $(2-1)(2-1)=1$. Il valore supera $3{,}841$, quindi si rifiuta l’indipendenza se è valido il disegno campionario. Nel primo gruppo la proporzione positiva è $30/40$ contro $20/60$ nel secondo.

#### Verifica

Gli attesi preservano entrambi i totali di riga e colonna. Il primo gruppo ha più positivi di quanto atteso, il secondo ne ha altrettanti in meno.

### Esercizio 3. Tre livelli di trattamento

I dati sono $A=(1,2,3)$, $B=(4,5,6)$ e $C=(7,8,9)$. Calcola $F$ e confronta col valore critico $5{,}143$.

#### Suggerimento

Separa gli scarti delle medie di gruppo dalla media globale dagli scarti delle singole osservazioni rispetto alle medie di gruppo.

#### Soluzione

Le medie sono $2,5,8$, la media generale $5$. Tra gruppi si ottiene $SS_B=3(2-5)^2+3(5-5)^2+3(8-5)^2=54$. Dentro ogni gruppo gli scarti sono $-1,0,1$, con somma dei quadrati $2$. Pertanto $SS_W=6$. I gradi di libertà sono $2$ e $6$, quindi $F=(54/2)/(6/6)=27$. Il valore supera $5{,}143$ e dà evidenza contro l’uguaglianza simultanea delle medie nelle ipotesi del modello.

#### Verifica

Direttamente rispetto alla media globale $5$, la somma degli scarti quadrati dei numeri da $1$ a $9$ vale $60$. È uguale a $54+6$ della scomposizione.
