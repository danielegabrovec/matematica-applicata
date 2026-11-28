---
id: tecniche-integrali
area: analisi-1
title: "Tecniche e applicazioni dell'integrale"
summary: "Usare sostituzione, parti e fratti semplici, ricavare volumi con sezioni e trattare gli estremi impropri."
order: 6
prerequisites: ["integrali-serie","teoremi-derivate"]
aliases: ["teorema fondamentale","integrazione per parti","sostituzione","fratti semplici","volume di rotazione","dischi","integrale improprio"]
objectives: ["Scegliere la tecnica di integrazione dalla forma dell'integrando","Costruire e integrare l'area di una sezione","Sostituire un estremo improprio con un limite giustificato"]
sources:
  - title: "OpenStax, Calculus Volume 1"
    url: "https://openstax.org/books/calculus-volume-1/pages/preface"
  - title: "OpenStax, Calculus Volume 2"
    url: "https://openstax.org/books/calculus-volume-2/pages/preface"
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
lab: calculator
preset: integrale
---

## Perché la derivata annulla l'accumulo

Per $f$ continua, la funzione $F(x)=\int_a^x f(t)\,dt$ ha derivata $f(x)$. Infatti il rapporto incrementale di $F$ è il valore medio di $f$ fra $x$ e $x+h$. Per continuità, su un intervallo abbastanza corto tutti quei valori sono vicini a $f(x)$. Il rapporto converge a $f(x)$ da entrambi i lati.

Se riconosci una composizione insieme a un multiplo della derivata interna, usa la sostituzione. Nell'integrale $\int_0^2 x(1+x^2)^3\,dx$ poni $u=1+x^2$, $du=2x\,dx$. I nuovi estremi sono $1$ e $5$, quindi il risultato è $\tfrac12[u^4/4]_1^5=78$. Dopo aver sostituito anche gli estremi, conserva la nuova variabile fino alla fine.

## Separare termini e sommare sezioni

Nel prodotto $xe^x$, l'integrazione per parti con $u=x$ e $dv=e^x\,dx$ lascia l'integrale più semplice di $e^x$. Nei razionali propri con denominatore fattorizzato, scrivi la somma di fratti con denominatori più semplici. Per esempio, $1/(x^2-1)=\tfrac12/(x-1)-\tfrac12/(x+1)$. Si trova mettendo a denominatore comune e accordando i coefficienti.

Un integrale di volume somma aree di sezione. Se una figura sotto $y=f(x)\ge0$ ruota intorno all'asse $x$, ogni fettina perpendicolare all'asse è un disco di raggio $f(x)$. Una regione compresa fra due curve positive genera corone circolari e si sottrae l'area del disco interno.

## Esercizi

### Esercizio 1. Fratti semplici e logaritmi

Calcola $\int_2^3 (x^2-1)^{-1}\,dx$.

#### Soluzione

Usiamo la scomposizione precedente. Su $[2,3]$ entrambi i fattori del denominatore sono positivi. Una primitiva è $\frac12\ln((x-1)/(x+1))$. A tre il rapporto vale $1/2$, a due $1/3$. La differenza è $\frac12\ln(3/2)$, positiva come l'integrando.

### Esercizio 2. Generare un volume con dischi

Ruota attorno all'asse $x$ la regione sotto $y=\sqrt x$ fra $x=0$ e $x=4$. Calcola il volume.

#### Soluzione

La sezione in posizione $x$ ha area $\pi(\sqrt x)^2=\pi x$. Integrando, $V=\pi[x^2/2]_0^4=8\pi$. Il volume è metà di quello del cilindro lungo quattro e con raggio massimo due. Questo è coerente con il fatto che l'area di sezione cresce linearmente da zero a $4\pi$.

![Il profilo superiore e quello inferiore delimitano il solido di rotazione. Dischi trasversali mostrano il raggio radice di x e l'area pi greco per x.](/figures/fond-tecniche-integrali.svg)

### Esercizio 3. Singolarità all'estremo

Determina se $\int_0^1 x^{-1/2}\,dx$ converge e calcolalo.

#### Soluzione

La funzione è illimitata vicino a zero. Per $\varepsilon>0$ l'integrale da $\varepsilon$ a uno vale $[2\sqrt x]_\varepsilon^1=2-2\sqrt\varepsilon$. Inviando $\varepsilon$ a zero da destra otteniamo il limite finito $2$. L'illimitatezza dell'altezza è compatibile con un'area finita.
