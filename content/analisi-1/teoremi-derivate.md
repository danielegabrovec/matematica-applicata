---
id: teoremi-derivate
area: analisi-1
title: "Da Rolle al teorema del valor medio"
summary: "Leggere le ipotesi dei teoremi sulle derivate e usarle per confronti, unicità e stime."
order: 5
prerequisites: ["derivate-taylor","limiti-metodi"]
aliases: ["Rolle","Lagrange","valor medio","derivata","stima errore","Lipschitz","punti estremanti","Fermat"]
objectives: ["Dimostrare Rolle e dedurre il teorema del valor medio","Usare i teoremi per dimostrare monotonia e unicità","Spiegare perché la derivabilità è un'ipotesi necessaria"]
sources:
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
  - title: "OpenStax, Calculus Volume 1"
    url: "https://openstax.org/books/calculus-volume-1/pages/preface"
lab: calculator
preset: derivata
---

## Perché un estremo interno annulla la derivata

Se $f$ è derivabile in un punto interno di massimo $c$, per $h>0$ il rapporto $(f(c+h)-f(c))/h$ è non positivo. Per $h<0$ è non negativo. I due limiti esistono e coincidono, quindi valgono zero. Per un minimo si invertono le disuguaglianze. Il teorema di Fermat si applica solo a punti interni derivabili. Un punto con derivata zero può anche essere un flesso, come per $f(x)=x^3$ in zero.

## Rolle e il valor medio

Se $f$ è continua su $[a,b]$, derivabile in $(a,b)$ e $f(a)=f(b)$, esiste un $c$ interno con $f'(c)=0$. Una funzione costante soddisfa la tesi in ogni punto. Se varia, almeno uno fra massimo e minimo cade all'interno, perché gli estremi hanno lo stesso valore e qualche valore lo supera o gli è inferiore. L'esistenza di questi estremi segue dal teorema di Weierstrass per intervalli chiusi e limitati.

Per il teorema del valor medio, sottrai a $f$ la retta secante. La differenza vale zero in $a$ e $b$. Rolle assicura che la sua derivata è nulla in un punto interno, cioè $f'(c)=(f(b)-f(a))/(b-a)$. Se $|f'|\le M$, ciò implica $|f(b)-f(a)|\le M|b-a|$. Un limite sulla velocità diventa un limite sullo spostamento.

## Esercizi

### Esercizio 1. Cercare il punto di Rolle

Applica Rolle a $f(x)=x(4-x)$ su $[0,4]$.

#### Suggerimento

Controlla le tre ipotesi prima di calcolare la derivata. Poi verifica che la soluzione di $f'(x)=0$ stia nell'intervallo aperto.

#### Soluzione

Il polinomio è continuo e derivabile, e $f(0)=f(4)=0$. La derivata $4-2x$ si annulla solo in $x=2$, all'interno dell'intervallo. Il grafico mostra che l'arco torna alla stessa quota e la tangente è orizzontale nel vertice.

![La parabola passa per zero e quattro a quota zero. La tangente orizzontale in x uguale due è disegnata a quota quattro.](/figures/fond-teoremi-derivate.svg)

#### Verifica

La forma $f(2+h)=4-h^2$ dà $(f(2+h)-f(2))/h=-h$ per $h\ne0$. Il rapporto tende a zero da entrambi i lati, confermando la tangente orizzontale senza usare la regola di derivazione del prodotto.

### Esercizio 2. Una cuspide infrange un'ipotesi

Spiega perché Rolle non garantisce una tangente orizzontale per $f(x)=|x|$ su $[-1,1]$.

#### Suggerimento

Le quote agli estremi coincidono. Controlla invece la pendenza a destra e a sinistra della cuspide.

#### Soluzione

La funzione è continua e ha lo stesso valore agli estremi. Per $x<0$ la derivata è $-1$ e per $x>0$ è $1$. In zero le derivate laterali differiscono. Manca quindi la derivabilità in tutto l'intervallo aperto e in effetti non esiste una derivata nulla.

#### Verifica

Il rapporto incrementale in zero è $|h|/h$. Lungo $h=1/n$ vale sempre uno, lungo $h=-1/n$ vale sempre meno uno. Il limite bilaterale manca, quindi viene meno l'ipotesi di derivabilità interna richiesta da Rolle.

### Esercizio 3. Uno zero solo

Mostra che $f(x)=x^3+x-1$ ha un solo zero in $\mathbb R$.

#### Suggerimento

Per l'esistenza trova due punti con segni opposti. Per l'unicità cerca una proprietà che impedisca un secondo incrocio.

#### Soluzione

Poiché $f(0)=-1$ e $f(1)=1$, la continuità garantisce almeno uno zero. Per ogni $x$ abbiamo $f'(x)=3x^2+1>0$. Per il valor medio, dati $a<b$, $f(b)-f(a)=f'(c)(b-a)>0$. La funzione è strettamente crescente, quindi ha al più uno zero.

#### Verifica

Per $b>a$, la differenza è $(b-a)(a^2+ab+b^2+1)$. Il fattore tra parentesi è positivo perché $a^2+ab+b^2=(a+b/2)^2+3b^2/4$. Anche algebricamente, $f(b)>f(a)$.
