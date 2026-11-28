---
id: complessi-forma-polare
area: basi
title: "Numeri complessi in forma polare"
summary: "Passare da coordinate cartesiane a modulo e angolo, quindi calcolare potenze e radici."
order: 7
prerequisites: ["potenze-polinomi","trigonometria-esponenziali"]
aliases: ["De Moivre","argomento","modulo","forma polare","Euler","radici dell'unità","piano di Argand"]
objectives: ["Determinare modulo e argomento con il quadrante corretto","Moltiplicare complessi usando moduli e argomenti","Costruire e verificare tutte le radici complesse"]
sources:
  - title: "Zanichelli, indice Bigatti e Robbiano"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
  - title: "OpenStax, Precalculus 2e"
    url: "https://openstax.org/books/precalculus-2e/pages/preface"
lab: calculator
preset: complessi
---

## Un raggio e una direzione

Per $z=x+iy\ne0$, poni $r=|z|=\sqrt{x^2+y^2}$. Scegli $\theta$ con $x=r\cos\theta$ e $y=r\sin\theta$. Possiamo scrivere $z=r(\cos\theta+i\sin\theta)$, o $re^{i\theta}$ nella notazione di Eulero. L'angolo è definito a meno di multipli di $2\pi$. Per $z=0$ il modulo è zero e non si fissa alcuna direzione.

In $z=-1+i$ il rapporto $y/x$ è $-1$. La tangente da sola non distingue gli angoli che differiscono di $\pi$. L'ascissa è negativa e l'ordinata positiva, quindi siamo nel secondo quadrante e possiamo scegliere $\theta=3\pi/4$. Il modulo è $\sqrt2$.

## Moltiplicare, dividere e calcolare radici

Sviluppando il prodotto di $\cos\alpha+i\sin\alpha$ e $\cos\beta+i\sin\beta$, raccogliamo la parte reale $\cos\alpha\cos\beta-\sin\alpha\sin\beta$ e l'immaginaria $\sin\alpha\cos\beta+\cos\alpha\sin\beta$. Sono il coseno e il seno di $\alpha+\beta$. I moduli si moltiplicano e gli argomenti si sommano. Nel rapporto fra due moduli positivi si dividono i moduli e si sottraggono gli angoli. La formula di De Moivre, $(re^{i\theta})^n=r^ne^{in\theta}$, segue ripetendo il prodotto.

Per trovare $w$ con $w^n=z\ne0$, risolviamo due condizioni. Il suo modulo deve essere $r^{1/n}$. Il suo angolo moltiplicato per $n$ può valere $\theta+2k\pi$ con $k$ intero. Per $k=0,\ldots,n-1$ troviamo $n$ angoli distinti modulo $2\pi$. Gli altri valgono ripetizioni.

## Esercizi

### Esercizio 1. Il quadrante corretto

Scrivi $-\sqrt3-i$ in forma esponenziale con argomento tra zero e $2\pi$.

#### Suggerimento

Prima trova il modulo. Scegli il quadrante usando entrambi i segni e parti dall'angolo acuto formato con il semiasse reale negativo.

#### Soluzione

Il modulo è $\sqrt{3+1}=2$. I rapporti fra coordinate e modulo sono $-\sqrt3/2$ e $-1/2$. Entrambi sono negativi e l'angolo di riferimento è $\pi/6$, quindi l'argomento nel terzo quadrante è $7\pi/6$. Il risultato è $2e^{i7\pi/6}$.

#### Verifica

Il complesso $-\sqrt3+i$ ha argomento $5\pi/6$. Coniugarlo riflette il punto rispetto all'asse reale e dà l'argomento $2\pi-5\pi/6=7\pi/6$. Il modulo resta due.

### Esercizio 2. Radici dell'unità

Trova tutte le soluzioni di $z^4=1$ e disegnale.

#### Suggerimento

In forma polare, imponi separatamente una condizione sul modulo e una sull'argomento. Conta gli angoli diversi in un unico giro.

#### Soluzione

Il modulo è $1$. Per l'argomento, $4\theta$ deve essere un multiplo di $2\pi$, quindi $\theta=k\pi/2$. Prendiamo $k=0,1,2,3$ e otteniamo $1,i,-1,-i$. Tutte le loro quarte potenze valgono $1$. I quattro punti sono equispaziati sulla circonferenza unitaria, per cui formano un quadrato.

![Le radici 1, i, meno 1 e meno i occupano le intersezioni degli assi reale e immaginario con la circonferenza unitaria.](/figures/fond-complessi-forma-polare.svg)

#### Verifica

Per via algebrica, $z^4-1=(z^2-1)(z^2+1)$. Il primo fattore dà $1,-1$ e il secondo dà $i,-i$. La fattorizzazione esaurisce tutti i casi.

### Esercizio 3. Potenza senza sviluppare il binomio

Calcola $(1+i)^6$.

#### Suggerimento

La parte reale e quella immaginaria sono positive e uguali. Usa quest'informazione per riconoscere l'argomento prima di elevarlo alla sesta.

#### Soluzione

$1+i=\sqrt2\,e^{i\pi/4}$ perché ha coordinate positive uguali. Elevando alla sesta otteniamo modulo $(\sqrt2)^6=8$ e argomento $6\pi/4=3\pi/2$. A quell'angolo il coseno vale zero e il seno vale $-1$. Il risultato è $-8i$.

#### Verifica

Sviluppando solo il quadrato troviamo $(1+i)^2=2i$. La sesta potenza è $(2i)^3=8i^3=-8i$.
