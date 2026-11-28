---
id: intervalli-test-ipotesi
area: probabilita
title: "Intervalli di confidenza e test d’ipotesi"
summary: "Costruisci intervalli per medie e proporzioni e interpreta il rischio di decisione in un esperimento."
order: 5
prerequisites: ["campionamento-leggi-limite"]
aliases: ["Student","t test","Wilson","p-value","potenza","errore I tipo","errore II tipo","test bilaterale","AB test"]
objectives: ["Costruire un intervallo t per una media","Confrontare un p-value con una soglia prefissata","Interpretare l’intervallo di Wilson vicino ai limiti zero e uno"]
sources:
  - title: "OpenStax, Introductory Statistics 2e, intervalli di confidenza"
    url: "https://openstax.org/books/introductory-statistics-2e/pages/8-introduction"
  - title: "OpenStax, Introductory Statistics 2e, test d’ipotesi"
    url: "https://openstax.org/books/introductory-statistics-2e/pages/9-introduction"
  - title: "NIST Engineering Statistics Handbook, intervalli per una proporzione"
    url: "https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm"
---

Un intervallo di confidenza quantifica l’incertezza attorno alla stima puntuale. Un test confronta la differenza osservata con la variabilità attesa quando l’ipotesi nulla è vera.

## Stimare una media con varianza sconosciuta

Per un campione indipendente da una popolazione normale, la statistica 

$$
T=\frac{\overline X-\mu}{S/\sqrt n}
$$

ha distribuzione $t$ di Student con $n-1$ gradi di libertà. Usando il quantile positivo $t_{1-\alpha/2,n-1}$, l’intervallo bilaterale ha estremi $\overline x\pm t_{1-\alpha/2,n-1}s/\sqrt n$. Con campioni grandi la procedura può essere approssimativamente valida anche lontano dalla normalità, se il modello campionario e la forma delle code lo consentono. Con campioni piccoli, valori estremi o misure dipendenti richiedono un’analisi delle condizioni.

Ripetendo campionamento e costruzione dell’intervallo, una procedura al $95\%$ include il parametro in circa il $95\%$ delle ripetizioni. L’ampiezza riferisce precisione. Per un confronto con una soglia pratica, annota anche l’effetto minimo considerato importante.

## Decidere secondo una regola prefissata

Scegli $H_0$ e $H_1$ prima di vedere il risultato. Il livello $\alpha$ controlla la probabilità di rifiutare $H_0$ quando è vera. L’errore di secondo tipo, di probabilità $\beta$ a una specifica alternativa, consiste nel lasciare passare un’ipotesi nulla falsa. La potenza è $1-\beta$ e dipende dalla dimensione dell’effetto, dalla variabilità e dalla numerosità.

In un test bilaterale t con $H_0:\mu=\mu_0$, il p-value è $P_{H_0}(|T|\ge |t_{\mathrm{osservato}}|)$. Il rifiuto avviene quando il p-value è al più $\alpha$. Per lo stesso test e modello, il rifiuto a livello $\alpha$ equivale a trovare $\mu_0$ fuori dall’intervallo bilaterale al livello $1-\alpha$. Sono due modi di leggere lo stesso calcolo.

## Una proporzione vicina a un estremo

Con $k$ successi su $n$ prove binomiali e $\widehat p=k/n$, Wilson si ottiene invertendo il test di score della proporzione. Posto $z$ il quantile normale, gli estremi sono il centro $c$ più o meno il raggio $r$:

$$
c=\frac{\widehat p+z^2/(2n)}{1+z^2/n},\qquad
r=\frac{z}{1+z^2/n}\sqrt{\frac{\widehat p(1-\widehat p)}{n}+\frac{z^2}{4n^2}}.
$$

Se non si vedono successi, $c=r$ e l’estremo superiore resta positivo. Questa proprietà evita l’intervallo di ampiezza zero che si avrebbe sostituendo ingenuamente $\widehat p=0$ nella formula normale simmetrica.

## Esempio guidato

Un campione di $16$ esecuzioni ha tempo medio $53$ ms e deviazione standard $8$ ms. L’errore standard è $2$ ms. Al $95\%$, usando $t_{0{,}975,15}=2{,}131$, otteniamo $[48{,}738;\,57{,}262]$ ms. Con $H_0:\mu=50$ ms, $t=1{,}5$ cade fra $-2{,}131$ e $2{,}131$, quindi il test bilaterale non rifiuta $H_0$. L’intervallo mostra anche che i dati sono compatibili con differenze di diversi millisecondi.

![Test bilaterale t di Student. La statistica 1,5 cade nella zona centrale compresa tra le due code di rifiuto.](/figures/app-test.svg)

## Esercizi

### Esercizio 1. Intervallo e decisione

Dieci misure indipendenti e normali hanno $\overline x=21$, $s=3$. Usa il quantile t $2{,}262$ per costruire l’intervallo al $95\%$ e verifica se $18$ è compatibile al medesimo livello.

#### Suggerimento

Dividi $s$ per la radice di $n$ prima di moltiplicarlo per il quantile. Centra l'intervallo sulla media osservata.

#### Soluzione

$s/\sqrt n=3/\sqrt{10}\approx0{,}9487$. Il margine è $2{,}262\cdot0{,}9487\approx2{,}146$. L’intervallo è circa $[18{,}854;\,23{,}146]$. Il valore $18$ è esterno e il test bilaterale rifiuta $\mu=18$ al $5\%$. Per verifica, la statistica è $3/0{,}9487\approx3{,}162$, maggiore del quantile.

#### Verifica

Il valore nullo $18$ è più lontano di $2{,}262$ errori standard dalla media: il rapporto è circa $3{,}16$. La decisione coincide con quella ricavata dagli estremi.

### Esercizio 2. Nessun evento osservato

In $20$ prove binomiali si osservano zero eventi. Trova l’estremo superiore di Wilson al $95\%$ usando $z=1{,}96$.

#### Suggerimento

Sostituisci $\widehat p=0$ nel centro e nel raggio di Wilson. Confronta le due quantità prima di sommarle.

#### Soluzione

Con $\widehat p=0$ la formula dà $c=r=z^2/(2(n+z^2))$. L’estremo inferiore vale zero e quello superiore è $z^2/(n+z^2)=3{,}8416/23{,}8416\approx0{,}1611$. Una proporzione positiva resta compatibile con un campione così piccolo.

#### Verifica

L'estremo superiore risolve $n p/(1-p)=z^2$. Sostituendo $p=z^2/(n+z^2)$, numeratore e denominatore si semplificano esattamente.

### Esercizio 3. Confrontare due tassi sperimentali

Due gruppi indipendenti da $100$ unità danno $58$ e $40$ successi. Sotto l’ipotesi di proporzioni uguali usa la proporzione aggregata per ricavare lo z-score bilaterale e confrontalo con $1{,}96$.

#### Suggerimento

Stima una sola proporzione dai due gruppi uniti. La varianza della differenza usa la somma delle due inverse delle numerosità.

#### Soluzione

La proporzione aggregata è $(58+40)/200=0{,}49$. L’errore standard nullo è $\sqrt{0{,}49\cdot0{,}51(1/100+1/100)}\approx0{,}07070$. La differenza è $0{,}18$, quindi $z\approx2{,}546$ e supera $1{,}96$. Le frequenze attese di successi e insuccessi sono almeno $49$ per gruppo e rendono plausibile l’approssimazione normale. La dimensione osservata dell’effetto è di 18 punti percentuali.

#### Verifica

Il divario nullo critico in unità originali è circa $1{,}96\cdot0{,}07070=0{,}139$. Il divario osservato di $0{,}18$ lo supera.
