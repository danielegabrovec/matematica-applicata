---
id: trigonometria-esponenziali
area: basi
title: "Esponenziali, logaritmi e trigonometria"
summary: "Variazioni moltiplicative e fenomeni periodici, con domini e unità espliciti."
order: 5
prerequisites: ["funzioni-parabola"]
aliases: ["log","ln","logaritmo","esponenziale","seno","coseno","tangente","radianti","circonferenza goniometrica"]
objectives: ["Usare esponenziali e logaritmi come funzioni inverse","Passare da gradi a radianti e leggere la circonferenza unitaria","Collegare coefficienti e grafici di funzioni periodiche"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Tommei, Matematica di base, indice Apogeo"
    url: "https://fliphtml5.com/vaali/agrd/Catalogo_Apogeo_Education_2023/17/"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: graph
---

## Crescita moltiplicativa

Per $a>0$, $a\ne1$, la funzione $a^x$ ha dominio reale e immagine $(0,+\infty)$. È crescente per $a>1$ e decrescente per $0<a<1$. Il suo inverso è $\log_a x$, definito solo per $x>0$. L'identità $a^{u+v}=a^u a^v$ si traduce nella somma di logaritmi $\log_a(rs)=\log_a r+\log_a s$ per $r,s>0$. Il logaritmo naturale è $\ln x=\log_e x$.

## Il cerchio unitario

Un radiante è l'angolo al centro che sottende un arco lungo quanto il raggio. Un giro completo misura $2\pi$ radianti, cioè $360^\circ$. Sulla circonferenza unitaria il punto all'angolo $\theta$ ha coordinate $(\cos\theta,\sin\theta)$, quindi $\cos^2\theta+\sin^2\theta=1$. La tangente è il rapporto $\sin\theta/\cos\theta$ dove il denominatore è diverso da zero.

Per un triangolo rettangolo, seno e coseno di un angolo acuto sono i rapporti fra cateto opposto o adiacente e ipotenusa. Per triangoli qualsiasi, il teorema del coseno collega i lati $a,b,c$ e l'angolo $\gamma$ compreso fra $a$ e $b$: $c^2=a^2+b^2-2ab\cos\gamma$.

## Esempio guidato

Un campione cresce secondo $P(t)=800\cdot2^{t/6}$. Per sapere quando raggiunge $3200$ dividiamo per $800$, ottenendo $2^{t/6}=4=2^2$. Dall'iniettività dell'esponenziale segue $t/6=2$, quindi $t=12$ unità di tempo. Se la soglia fosse $2400$, useremmo $t=6\ln3/\ln2$.

In una funzione periodica $A\sin(\omega t+\phi)+d$, con $\omega\ne0$, l'ampiezza è $|A|$, la linea centrale è $d$ e il periodo è $2\pi/|\omega|$. La fase $\phi$ indica a quale punto del ciclo corrisponde $t=0$. Verifica con il grafico che una traslazione verticale cambi la linea centrale lasciando invariato il periodo.

## Trasformazioni del grafico e inversione

Per trasformare una sinusoide, porta l'argomento nella forma $\omega(t-h)$. Allora $h$ indica dove si trova il punto che la funzione di partenza assegnava all'argomento zero. Per esempio, in $\sin(2t-\pi/2)=\sin(2(t-\pi/4))$ quel punto passa da zero a $\pi/4$. L'argomento avanza di $2\pi$ quando $t$ aumenta di $\pi$, perciò il periodo è $\pi$. Moltiplicare tutta la sinusoide per $-1$ riflette le quote rispetto all'asse orizzontale prima di un'eventuale traslazione verticale.

Per trovare tutti gli angoli con un certo seno, individua sul cerchio unitario i punti con l'ordinata richiesta. Leggi i loro angoli prima in un solo giro e poi aggiungi multipli di $2\pi$ se ti servono soluzioni su tutta la retta. L'arcoseno sceglie un solo angolo in $[-\pi/2,\pi/2]$. L'arcoseno di $1/2$ restituisce $\pi/6$ e l'altro angolo nel primo giro, $5\pi/6$, si ricava per simmetria.

Se $0<a<1$, l'esponenziale è decrescente e invertire una disequazione cambia il verso. Per esempio, $(1/2)^x>1/8=(1/2)^3$ esattamente quando $x<3$.

## Esercizi

### Esercizio 1. Due logaritmi

Risolvi $\ln(x-1)+\ln(x+1)=\ln 8$.

#### Suggerimento

Richiedi che ciascun argomento sia positivo prima di applicare la regola del prodotto.

#### Soluzione

Entrambi gli argomenti devono essere positivi, quindi $x>1$. Sul dominio, il membro sinistro è $\ln((x-1)(x+1))$. L'iniettività del logaritmo dà $x^2-1=8$, da cui $x=\pm3$. Il dominio lascia $x=3$. In effetti $2\cdot4=8$.

#### Verifica

A $x=3$ gli argomenti sono $2$ e $4$ e il prodotto vale $8$. Il prodotto sarebbe positivo anche a $x=-3$, ma ognuno dei due logaritmi iniziali avrebbe argomento negativo.

### Esercizio 2. Periodo e primo massimo

Trova il periodo e il primo istante $t\ge0$ di massimo di $h(t)=2\sin(\pi t/3)+1$.

#### Suggerimento

Trova quanto deve cambiare $t$ per far avanzare l'argomento di un giro. Poi imponi al seno il suo valore massimo.

#### Soluzione

Il periodo vale $2\pi/(\pi/3)=6$. Il massimo è $3$ quando l'argomento della sinusoide è $\pi/2$ a meno di un multiplo di $2\pi$. Il primo istante non negativo è la soluzione di $\pi t/3=\pi/2$, cioè $t=3/2$.

#### Verifica

Dopo sei unità l'argomento aumenta di $2\pi$. A $t=3$ il grafico è sulla linea centrale, come in zero, ma ha appena iniziato a scendere anziché salire. Ritrovare una quota non basta per avere un periodo.

### Esercizio 3. Angoli con lo stesso seno

Risolvi $\sin x=1/2$ per $0\le x<2\pi$.

#### Suggerimento

Traccia una retta orizzontale alla quota $1/2$ sul cerchio unitario. Cerca i due lati del punto più alto.

#### Soluzione

L'ordinata $1/2$ sul cerchio unitario si raggiunge nel primo quadrante all'angolo $\pi/6$ e per simmetria nel secondo a $5\pi/6$. Nei quadranti inferiori il seno è non positivo, quindi le due soluzioni esauriscono l'intervallo richiesto.

#### Verifica

Entrambi gli angoli hanno ordinata $1/2$. Le loro ascisse sono $\sqrt3/2$ e $-\sqrt3/2$, quindi i punti sono distinti e sono le uniche intersezioni della retta con la circonferenza.

### Esercizio 4. Leggere ampiezza, fase e massimo

Per $g(x)=-3\cos(2(x-\pi/6))+1$, trova ampiezza, periodo, linea centrale e primo massimo per $x\ge0$.

#### Suggerimento

Il coefficiente del coseno è negativo. Cerca quando il coseno raggiunge il proprio minimo.

#### Soluzione

Il fattore $-3$ riflette il coseno e ne dà ampiezza $3$. La linea centrale è $1$ e il periodo è $2\pi/2=\pi$. La funzione raggiunge $4$ quando il coseno vale $-1$, cioè quando $2(x-\pi/6)=\pi+2k\pi$ con $k$ intero. Ne segue $x=2\pi/3+k\pi$. Il primo valore non negativo è $2\pi/3$.

#### Verifica

In $x=\pi/6$ l'argomento è zero e la quota è $-2$. Mezzo periodo più avanti, in $x=2\pi/3$, la quota vale $4$. Il massimo precedente è in $2\pi/3-\pi=-\pi/3$, fuori dal dominio richiesto.
