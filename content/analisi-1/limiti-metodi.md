---
id: limiti-metodi
area: analisi-1
title: "Strategie per limiti e asintoti"
summary: "Riconoscere la forma indeterminata, scegliere una trasformazione e verificare direzione e dominio."
order: 4
prerequisites: ["successioni-limiti","reali-completezza","potenze-polinomi"]
aliases: ["razionalizzazione","equivalenza asintotica","0/0","limite notevole","asintoto obliquo","confronto","termine dominante"]
objectives: ["Semplificare forme indeterminate con trasformazioni legittime","Dimostrare un limite elementare con il confronto","Ricavare asintoti obliqui tramite divisione polinomiale"]
sources:
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
  - title: "OpenStax, Calculus Volume 1"
    url: "https://openstax.org/books/calculus-volume-1/pages/preface"
lab: graph
preset: asintoto
---

## Semplificare in un intorno

Se una sostituzione produce $0/0$, occorre confrontare i due ordini di annullamento. Per razionali fattorizza e cancella solo sui punti del dominio. Per una differenza di radicali, moltiplicare per il coniugato trasforma una differenza di radici in una differenza di radicandi. Le due funzioni possono avere domini diversi nel punto escluso e lo stesso limite.

Vicino a zero, $\lim_{x\to0}\sin x/x=1$ per $x$ in radianti. Sul cerchio unitario, confrontare le aree di un triangolo interno, del settore e di un triangolo esterno dà $\sin x<x<\tan x$ per $0<x<\pi/2$. Dividendo otteniamo $\cos x<\sin x/x<1$. Per confronto il limite destro vale uno, e il sinistro coincide perché il rapporto è pari.

## Leggere l'infinito

Per un rapporto di polinomi, dividere per la massima potenza di $x$ al denominatore espone i termini dominanti per $|x|$ grande. Quando il grado del numeratore supera di uno quello del denominatore, la divisione polinomiale dà $mx+q$ più un resto che tende a zero. La retta $y=mx+q$ è allora un asintoto obliquo. Per i limiti laterali vicino a un polo, il segno va studiato separatamente prima e dopo il punto escluso.

L'equivalenza $f\sim g$ significa $f/g\to1$. È utile nei prodotti e rapporti. In una differenza, i termini dominanti possono cancellarsi. Per esempio, $x+1\sim x$ quando $x\to+\infty$, ma $(x+1)-x=1$ per ogni $x$.

## Esercizi

### Esercizio 1. Razionalizzare e conservare il foro

Calcola $\lim_{x\to0}(\sqrt{9+x}-3)/x$.

#### Suggerimento

Moltiplica per il coniugato della differenza di radicali. Cancella solo per $x\ne0$.

#### Soluzione

Per $x$ vicino a zero e diverso da zero moltiplichiamo per $(\sqrt{9+x}+3)/(\sqrt{9+x}+3)$. Il numeratore diventa $(9+x)-9=x$. Cancellato l'$x$ rimane $1/(\sqrt{9+x}+3)$. Questo si avvicina a $1/6$ per continuità. L'espressione iniziale resta indefinita in zero.

![La curva si avvicina sotto e sopra all'altezza un sesto. Un pallino vuoto segna il valore mancante in zero.](/figures/fond-limiti-metodi.svg)

#### Verifica

La frazione è il rapporto incrementale di $g(x)=\sqrt{9+x}$ in zero. La derivata è $g'(x)=1/(2\sqrt{9+x})$, quindi $g'(0)=1/6$.

### Esercizio 2. Limite notevole con due scale

Calcola $\lim_{x\to0}\sin(5x)/(2x)$.

#### Suggerimento

Prova a fare comparire lo stesso argomento del seno anche al denominatore, compensando con una costante.

#### Soluzione

Per $x\ne0$, riscriviamo $\sin(5x)/(2x)=\frac52\cdot\sin(5x)/(5x)$. Ponendo $u=5x$ abbiamo $u\to0$ e il secondo fattore tende a uno. Il limite vale $5/2$.

#### Verifica

Per $|x|$ abbastanza piccolo, il rapporto resta fra $(5/2)\cos(5x)$ e $5/2$, usando il confronto sul cerchio unitario. Entrambi gli estremi convergono alla stessa quota $5/2$.

### Esercizio 3. Due tipi di asintoto

Trova gli asintoti di $f(x)=(x^2+1)/(x-1)$.

#### Suggerimento

Dividi il polinomio del numeratore per $x-1$. Poi guarda soltanto il resto per capire da quale lato si avvicina al polo.

#### Soluzione

La divisione dà $f(x)=x+1+2/(x-1)$. Il resto tende a zero per $x\to\pm\infty$, quindi l'asintoto obliquo è $y=x+1$. Quando $x\to1^-$ il termine $2/(x-1)$ tende a meno infinito e da destra a più infinito. Ne segue l'asintoto verticale $x=1$.

#### Verifica

$f(x)-(x+1)=2/(x-1)$, quindi la curva resta sotto la retta per $x<1$ e sopra per $x>1$. Con $x=1\pm1/n$ la differenza è $\pm2n$, confermando i versi in cui si allontana presso il polo.
