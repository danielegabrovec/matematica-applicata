---
id: ottimizzazione-monte-carlo
area: numerico
title: "Ottimizzazione numerica e Monte Carlo"
summary: "Criteri di arresto per un minimo numerico e stime riproducibili tramite campionamento."
order: 5
prerequisites: ["fattorizzazioni-stabilita","superfici-gradiente","statistica-inferenza"]
aliases: ["ottimizzazione numerica","Newton","Monte Carlo","seed","seme","errore standard","gradiente proiettato","arresto"]
objectives: ["Descrivere il passo di Newton per minimizzare una funzione","Spiegare come una proiezione mantenga un vincolo","Quantificare l'errore campionario di una stima Monte Carlo"]
sources:
  - title: "MIT OpenCourseWare, Introduction to Numerical Methods"
    url: "https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/pages/syllabus/"
  - title: "Boyd e Vandenberghe, Convex Optimization"
    url: "https://web.stanford.edu/~boyd/cvxbook/"
  - title: "MIT OpenCourseWare, Probabilistic Systems Analysis"
    url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/pages/syllabus/"
lab: calculator
preset: monte-carlo
---

## Scegliere una direzione e fermarsi

Per minimizzare una funzione differenziabile, il gradiente indica la direzione di crescita locale. Il metodo di Newton approssima l'obiettivo con una quadratica attorno al punto attuale. Se l'Hessiana è definita positiva, il minimo del modello si trova risolvendo $H d=-\nabla f$ per la correzione $d$. Calcolare quella direzione richiede più lavoro di un passo di gradiente, ma può dare più informazioni sulle diverse scale di curvatura. Ridurre il passo quando l'obiettivo aumenta aiuta a restare in una regione dove il modello è utile.

Con un vincolo semplice come $x\in[a,b]$, la proiezione sostituisce un tentativo $z$ con $\min(b,\max(a,z))$. Si può arrestare un metodo quando la variazione e un indicatore di ottimalità sono piccoli secondo tolleranze dichiarate, oppure quando si raggiunge un limite di iterazioni. Un limite raggiunto da solo non certifica il minimo.

## Integrare campionando

Se $U$ è uniforme in $[a,b]$, il valore atteso di $(b-a)f(U)$ è $\int_a^b f(x)\,dx$. La media di $n$ campioni indipendenti stima quindi l'integrale. Con varianza finita, l'errore standard scala come $1/\sqrt n$. Quadruplicare il numero di campioni lo dimezza. Un seme registrato rende ripetibile la sequenza pseudocasuale, mentre ripetizioni con semi diversi mostrano la variabilità.

Per stimare $\pi$, estrai punti uniformi in $[0,1]^2$. La frazione con $x^2+y^2\le1$ stima l'area $\pi/4$ del quarto di disco. Moltiplicando per quattro ottieni una stima di $\pi$. Nel laboratorio confronta due esecuzioni con lo stesso seme, poi cambia seme a parità di campioni.

## Esercizi

### Esercizio 1. Minimo al bordo

Minimizza $f(x)=(x-3)^2$ su $[0,2]$ e calcola un passo di gradiente proiettato da $x_0=1$ con passo $1/2$.

#### Suggerimento

Calcola il passo senza vincoli. Poi proiettalo sul punto consentito più vicino dell'intervallo.

#### Soluzione

La distanza da $3$ è minima nel punto ammesso più vicino, $x=2$. La derivata in $1$ vale $-4$, quindi il tentativo è $1-(1/2)(-4)=3$. La proiezione lo porta a $2$. In quel punto la derivata è ancora negativa, ma muoversi nel verso di discesa violerebbe il vincolo.

#### Verifica

Ogni spostamento ammissibile da $2$ va verso sinistra. In $2-\varepsilon$, con $0<\varepsilon\le2$, la perdita vale $(1+\varepsilon)^2>1$.

### Esercizio 2. Costo per guadagnare precisione

Una stima Monte Carlo usa $400$ campioni e mostra errore standard $0{,}06$. Quanti campioni servono per scendere a $0{,}02$, mantenendo la stessa varianza per campione?

#### Suggerimento

Esprimi il rapporto fra i due errori standard in funzione delle radici delle numerosità campionarie.

#### Soluzione

L'errore deve diventare un terzo. Poiché scala come $1/\sqrt n$, la radice di $n$ deve triplicare e $n$ va moltiplicato per nove. Servono $3600$ campioni. L'errore standard descrive la dispersione del procedimento e non impone un valore esatto all'errore di una singola esecuzione.

#### Verifica

Con $3600$ campioni il rapporto è $\sqrt{400/3600}=1/3$, che moltiplicato per $0{,}06$ restituisce $0{,}02$.
