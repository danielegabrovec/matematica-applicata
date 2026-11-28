---
id: sostituzioni-integrali
area: analisi-1
title: "Sostituzioni negli integrali e scelte di ramo"
summary: "Cambiare variabile usando l'inversa della catena, gli estremi orientati e le identità trigonometriche."
order: 6.5
prerequisites: ["tecniche-integrali","trigonometria-esponenziali"]
aliases: ["sostituzione integrale","cambio di variabile","sostituzione trigonometrica","arcoseno","logaritmo della derivata","estremi"]
objectives: ["Riconoscere derivata interna, costante e nuovi estremi","Scegliere un ramo che consenta di togliere il valore assoluto","Verificare una primitiva derivandola nel suo dominio"]
sources:
  - title: "OpenStax, Calculus II, §3.3"
    url: "https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: calculator
preset: integrale
---

## Seguire la derivata interna

Se $F'=f$, allora $(F(g(x)))'=f(g(x))g'(x)$. La sostituzione usa la stessa regola al contrario. Cerca un blocco $g(x)$ e una sua derivata, eventualmente moltiplicata per una costante. Se scegli $u=g(x)$ in un integrale definito, scrivi subito $u_a=g(a)$ e $u_b=g(b)$. Quando la sostituzione è decrescente, gli estremi assumono l'ordine inverso, e il segno del differenziale o l'orientazione del nuovo intervallo ne tiene conto.

Per esempio, in $\int_0^1 x e^{-x^2}\,dx$ scegli $u=-x^2$. Si ottiene $du=-2x\,dx$ e si passa da $u=0$ a $u=-1$. La trasformazione corretta è $-\tfrac12\int_0^{-1}e^u\,du$.

## Ridurre una radice con un angolo

Se compare $\sqrt{a^2-x^2}$ con $a>0$, l'identità $1-\sin^2\theta=\cos^2\theta$ suggerisce $x=a\sin\theta$. La radice diventa $a|\cos\theta|$. Scegli $\theta\in[-\pi/2,\pi/2]$, dove il seno è iniettivo e il coseno non negativo, e usa $dx=a\cos\theta\,d\theta$. Per $\sqrt{a^2+x^2}$ una scelta analoga è $x=a\tan\theta$, perché $1+\tan^2\theta=1/\cos^2\theta$.

Quando torni a $x$ in una primitiva, usa l'inversa definita sul ramo scelto. Una primitiva ottenuta su un intervallo di definizione può richiedere una costante indipendente su un altro intervallo separato da una singolarità.

## Esercizi

### Esercizio 1. Estremi in ordine decrescente

Calcola $\int_0^1 x e^{-x^2}\,dx$ con $u=-x^2$.

#### Suggerimento

Il nuovo estremo finale è $-1$. Tieni anche il segno di $du/dx$.

#### Soluzione

Poiché $du=-2x\,dx$, l'integrale è $-\frac12[e^u]_0^{-1}=(1-e^{-1})/2$.

#### Verifica

Derivare $-e^{-x^2}/2$ restituisce $xe^{-x^2}$. Inoltre l'integrando è positivo all'interno e il risultato è positivo.

### Esercizio 2. Un arco da un integrale

Calcola $\int_0^1 (4-x^2)^{-1/2}\,dx$ usando un angolo.

#### Suggerimento

Poni $x=2\sin\theta$ e usa il ramo con coseno positivo.

#### Soluzione

Per $x\in[0,1]$ abbiamo $\theta\in[0,\pi/6]$. Il denominatore è $2\cos\theta$ e il differenziale è $2\cos\theta\,d\theta$. Resta $\int_0^{\pi/6}1\,d\theta=\pi/6$.

![Triangolo rettangolo di ipotenusa due e cateto opposto x, utilizzato per la sostituzione x uguale due seno di theta.](/figures/rev-fond-sostituzioni-integrali.svg)

#### Verifica

La derivata di $\arcsin(x/2)$ è $(1/2)/\sqrt{1-x^2/4}=1/\sqrt{4-x^2}$. I valori agli estremi sono $0$ e $\pi/6$.

### Esercizio 3. La derivata di un logaritmo dentro un rapporto

Calcola $\int_e^{e^2}1/(x\ln x)\,dx$.

#### Suggerimento

La derivata del logaritmo è già presente come fattore.

#### Soluzione

Ponendo $u=\ln x$ si ha $du=dx/x$ e i nuovi estremi sono $1,2$. Il risultato è $[\ln u]_1^2=\ln2$.

#### Verifica

Su $x>1$, la derivata di $\ln(\ln x)$ è $1/(x\ln x)$. Il controllo usa proprio il tratto in cui $\ln x$ è positivo.
