---
id: errori-zeri
area: numerico
title: "Errori di calcolo e ricerca di zeri"
summary: "Rappresentazione finita, condizionamento, bisezione e Newton con criteri di arresto."
order: 1
prerequisites: ["derivate-taylor","matrici-gauss"]
aliases: ["IEEE 754","floating point","cancellazione","errore assoluto","errore relativo","bisezione","Newton","condizionamento","residuo"]
objectives: ["Distinguere errore di rappresentazione ed errore del metodo","Ottenere un intervallo che certifica una radice con la bisezione","Applicare Newton verificando convergenza e residuo"]
sources:
  - title: "MIT OpenCourseWare, Introduction to Numerical Analysis"
    url: "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/pages/syllabus/"
  - title: "MIT OpenCourseWare, Introduction to Numerical Methods"
    url: "https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/pages/syllabus/"
lab: calculator
preset: ricerca-zeri
---

## Approssimare con cifre finite

L'errore assoluto di un'approssimazione $\widehat x$ è $|\widehat x-x|$. Se $x\ne0$, l'errore relativo divide questa quantità per $|x|$. I numeri in virgola mobile binaria rappresentano un insieme finito. Anche $0{,}1$ ha sviluppo binario infinito, così molte operazioni implicano arrotondamento. La sottrazione di valori quasi uguali può rendere dominante l'errore relativo già presente negli operandi.

Il condizionamento riguarda la sensibilità della soluzione alle perturbazioni del dato. La stabilità di un algoritmo riguarda quanto esso amplifica errori introdotti durante il calcolo. Per esempio una matrice quasi singolare può avere soluzioni molto sensibili anche quando il metodo di calcolo è ben scelto. Conviene tenere d'occhio sia il residuo $\|A\widehat x-b\|$ sia l'effetto del condizionamento.

## Due metodi per una radice

Se $f$ è continua e agli estremi di $[a,b]$ ha segni opposti, esiste almeno uno zero nell'intervallo. La bisezione valuta il punto medio e conserva la metà col cambio di segno, a meno di aver trovato esattamente uno zero. Dopo $k$ dimezzamenti l'intervallo ha ampiezza $(b-a)/2^k$.

Newton consente passi più rapidi vicino a una radice semplice. Intersecando l'asse con la tangente nel punto attuale si ottiene $x_{k+1}=x_k-f(x_k)/f'(x_k)$. La derivata deve essere non nulla. Un punto iniziale lontano può produrre oscillazioni o uscire dalla regione valida. Nel calcolatore cerca uno zero di $x^2-2$ tra $1$ e $2$ con la bisezione. Confrontalo con un passo di Newton da $1$ e prova a spiegare perché il passo da $0$ non è definito.

## Esercizi

### Esercizio 1. Due passi di bisezione

Per $f(x)=x^2-2$ su $[1,2]$, trova l'intervallo dopo due dimezzamenti.

#### Suggerimento

Dopo ogni medio conserva l'unica metà con estremi di segno opposto. Puoi confrontare i quadrati con $2$ usando frazioni.

#### Soluzione

$f(1)<0$ e $f(2)>0$. Il primo medio $3/2$ dà $9/4-2=1/4>0$, quindi resta $[1,3/2]$. Il nuovo medio $5/4$ dà $25/16-2=-7/16<0$. L'intervallo finale è $[5/4,3/2]$, largo $1/4$.

![Due bisezioni preservano la radice e riducono la larghezza dell’intervallo da uno a un quarto.](/figures/lettura-bisezione.svg)

#### Verifica

Gli estremi finali danno $-7/16$ e $1/4$ e la loro distanza è un quarto dell'ampiezza iniziale, come richiesto da due dimezzamenti.

### Esercizio 2. Un passo di Newton

Da $x_0=3/2$, esegui un passo con $f(x)=x^2-2$ e confronta i residui.

#### Suggerimento

Per la tangente servono sia $f(x_0)$ sia $f'(x_0)=2x_0$. Sottrai il loro rapporto al punto iniziale.

#### Soluzione

$f(x_0)=1/4$ e $f'(x_0)=3$, quindi $x_1=3/2-1/12=17/12$. Il nuovo residuo è $(17/12)^2-2=289/144-288/144=1/144$, inferiore al precedente.

#### Verifica

Sviluppando il quadrato di $x_0-d$, con $d=f(x_0)/(2x_0)$, i primi termini si cancellano e rimane $d^2=1/144$.
