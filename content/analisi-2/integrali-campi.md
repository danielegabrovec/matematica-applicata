---
id: integrali-campi
area: analisi-2
title: "Integrali multipli e campi vettoriali"
summary: "Integrare su regioni, curve e superfici. Leggere flusso e circolazione."
order: 2
prerequisites: ["integrali-serie","superfici-gradiente"]
aliases: ["integrale doppio","integrale triplo","Jacobian","campo vettoriale","divergenza","rotore","Green","Gauss","Stokes","flusso"]
objectives: ["Impostare un integrale doppio da una regione geometrica","Calcolare il fattore di area in coordinate polari","Distinguere circolazione, flusso, divergenza e rotore"]
sources:
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
  - title: "MIT OpenCourseWare, Multivariable Calculus"
    url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/syllabus/"
lab: graph
preset: superficie
---

## Accumulo su regioni

Un integrale doppio $\iint_D f(x,y)\,dA$ somma valori pesati per piccole aree. Se $f\ge0$, misura il volume sotto il grafico sopra $D$. Per un dominio con $a\le x\le b$ e $g(x)\le y\le h(x)$, integra prima lungo il segmento verticale e poi in $x$. Su un rettangolo e per funzioni continue, Fubini permette entrambi gli ordini. Su domini diversi occorre riscrivere correttamente i limiti.

In coordinate polari $x=r\cos\theta$, $y=r\sin\theta$, il determinante jacobiano in valore assoluto è $r$. Un settore sottile approssima un rettangolo di lati $dr$ e $r\,d\theta$. Le coordinate cilindriche aggiungono $z$ mantenendo il fattore $r$. Un integrale triplo somma su elementi di volume.

## Lungo una curva e attraverso una superficie

Un campo vettoriale $F$ assegna un vettore a ogni punto. L'integrale di linea $\int_C F\cdot dr$ somma la componente tangenziale lungo una curva orientata. Con parametrizzazione $r(t)$ vale $\int F(r(t))\cdot r'(t)\,dt$. Il flusso attraverso una superficie orientata somma invece la componente normale $\iint_S F\cdot n\,dS$.

La divergenza $\nabla\cdot F$ misura la tendenza a espandersi localmente. Il rotore $\nabla\times F$ descrive la circolazione locale orientata. Per campi regolari e domini con bordo regolare, Gauss lega il flusso uscente alla divergenza integrata sul volume. Stokes lega la circolazione sul bordo di una superficie al flusso del rotore attraverso la superficie. Nel piano, Green esplicita la stessa relazione tra integrale sul contorno e derivata nell'area. Il verso del contorno deve corrispondere alla normale scelta.

## Esercizi

### Esercizio 1. Volume sul disco

Calcola il volume sotto $z=1-x^2-y^2$ sul disco unitario.

#### Suggerimento

Le coordinate polari rendono la quota dipendente soltanto da $r$. Ricorda il fattore $r$ nell'area.

#### Soluzione

In polari il disco è dato da $0\le r\le1$, $0\le\theta\le2\pi$ e la quota è $1-r^2$. L'integrale è $2\pi\int_0^1(r-r^3)\,dr=2\pi(1/2-1/4)=\pi/2$. È positivo e minore del cilindro di base $\pi$ e altezza $1$.

#### Verifica

Taglia il solido a quota $z$ tra zero e uno. Il disco ha raggio $\sqrt{1-z}$ e area $\pi(1-z)$. L'integrale delle aree rispetto a $z$ dà ancora $\pi/2$.

### Esercizio 2. Circolazione su una circonferenza

Calcola la circolazione di $F(x,y)=(-y,x)$ sulla circonferenza unitaria in verso antiorario.

#### Suggerimento

Parametrizza la circonferenza con l'angolo crescente da zero a $2\pi$. Confronta il campo e il vettore tangente.

#### Soluzione

Usiamo $r(t)=(\cos t,\sin t)$ per $0\le t\le2\pi$. Abbiamo $F(r(t))=(-\sin t,\cos t)=r'(t)$, dunque l'integrando è $\sin^2t+\cos^2t=1$. La circolazione vale $2\pi$. Anche Green dà lo stesso valore perché $\partial_xF_y-\partial_yF_x=2$ e il disco ha area $\pi$.

#### Verifica

Lungo il cerchio unitario, $F$ vale ovunque il versore tangente nel verso antiorario. La circolazione coincide quindi con la lunghezza del cerchio. Nel verso orario cambierebbe segno, diventando $-2\pi$.
