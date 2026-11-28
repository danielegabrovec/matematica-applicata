---
id: serie-funzioni
area: analisi-2
title: "Serie di funzioni e convergenza uniforme"
summary: "Distinguere convergenza punto per punto e su un intero dominio, e studiare il raggio delle serie di potenze."
order: 4
prerequisites: ["successioni-limiti","integrali-serie"]
aliases: ["convergenza puntuale","convergenza uniforme","serie di funzioni","serie di potenze","criterio di Weierstrass","raggio di convergenza"]
objectives: ["Dimostrare la convergenza uniforme tramite una stima indipendente dal punto","Fornire un controesempio alla conservazione della continuità puntuale","Calcolare il raggio delle serie di potenze e studiare gli estremi"]
sources:
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
  - title: "MIT OpenCourseWare, Introduction to Numerical Analysis"
    url: "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/pages/syllabus/"
lab: graph
---

## Come cambia la soglia

Una successione di funzioni $f_n$ converge puntualmente a $f$ se, per ogni $x$ fissato e ogni $\varepsilon>0$, si può trovare $N$ con $|f_n(x)-f(x)|<\varepsilon$ per $n\ge N$. La soglia può dipendere da $x$. La convergenza uniforme richiede invece una soglia che funziona contemporaneamente per tutti i punti del dominio.

Su $[0,1]$, le funzioni $f_n(x)=x^n$ tendono a zero per $x<1$ e restano uno per $x=1$. Il limite ha un salto all'estremo, quindi la convergenza non è uniforme. Infatti un limite uniforme di funzioni continue è continuo. Scelto un termine che approssima il limite con errore minore di $\varepsilon/3$ ovunque, la continuità di quel termine assicura che un piccolo spostamento cambi il suo valore di meno di $\varepsilon/3$. Sommando gli errori ai due punti si ottiene uno scarto totale minore di $\varepsilon$.

## Sommare funzioni e serie di potenze

Una serie $\sum_{n=0}^\infty g_n(x)$ converge uniformemente quando lo fanno le somme parziali. Se per ogni $x$ vale $|g_n(x)|\le M_n$ e la serie numerica $\sum_n M_n$ converge, le code sono piccole con una soglia indipendente da $x$. Questo è il criterio di Weierstrass. Su un intervallo chiuso finito, la convergenza uniforme di funzioni integrabili permette di scambiare limite e integrale.

Una serie di potenze $\sum_n a_n(x-a)^n$ converge assolutamente per $|x-a|<R$ e diverge per $|x-a|>R$. Se il rapporto $|a_n/a_{n+1}|$ tende a un limite, questo dà il raggio $R$ nei casi in cui il rapporto sia definito da un certo indice in poi. Gli estremi vanno controllati uno alla volta. All'interno del raggio si può derivare e integrare termine per termine.

## Esercizi

### Esercizio 1. Una restrizione sufficiente

Mostra che $x^n$ converge uniformemente a zero su $[0,0{,}9]$.

#### Suggerimento

Per avere una stima uniforme, usa il valore consentito più grande di $x$ e ottieni un limite che non dipende dal punto scelto.

#### Soluzione

Per ogni $x$ dell'intervallo, $0\le x^n\le(0{,}9)^n$. Scegliamo $N$ con $(0{,}9)^N<\varepsilon$, che esiste perché la base è minore di uno. La stessa soglia vale per tutti gli $x$ e tutti gli $n\ge N$.

#### Verifica

Il massimo dello scarto sull'intero intervallo è $(0{,}9)^n$, perché per ogni $n\ge1$ la potenza cresce con $x$ su $[0,0{,}9]$. Questo massimo tende a zero, certificando che la soglia vale anche nel punto peggiore.

### Esercizio 2. Raggio ed estremi

Determina dove converge $\sum_{n=1}^\infty x^n/n$.

#### Suggerimento

Per $|x|\ne1$ confronta il rapporto dei moduli consecutivi con uno. Gli estremi richiedono due criteri separati.

#### Soluzione

Il rapporto tra i moduli di termini consecutivi tende a $|x|$ per $x\ne0$. Converge assolutamente se $|x|<1$ e diverge se $|x|>1$. In $x=1$ otteniamo la serie armonica, che diverge. In $x=-1$ abbiamo una serie alternata con moduli $1/n$ decrescenti a zero, quindi converge. L'intervallo completo è $[-1,1)$.

#### Verifica

All'interno, $|x|^n/n\le|x|^n$ e la geometrica converge. Se $|x|=1+r$ con $r>0$, lo sviluppo binomiale dà $|x|^n/n\ge(n-1)r^2/2$ per $n\ge2$. Quindi fuori dall'intervallo il termine non tende a zero.
