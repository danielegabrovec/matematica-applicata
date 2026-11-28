---
id: ode-impliciti-runge-kutta
area: numerico
title: "Runge–Kutta, metodi impliciti e rigidità"
summary: "Simula l’evoluzione di un sistema e distingui l’ordine di accuratezza dalla stabilità rispetto al passo."
order: 7
prerequisites: ["interpolazione-simulazione","equazioni-dinamica"]
aliases: ["ODE","Heun","Runge-Kutta","RK4","Eulero implicito","stiff","rigidità","stabilità assoluta"]
objectives: ["Eseguire un passo di Heun e descrivere RK4","Confrontare stabilità esplicita e implicita","Separare un errore locale da uno accumulato"]
lab: ode
preset: stabilita
sources:
  - title: "Pearson, Timothy Sauer, Numerical Analysis, indice sui metodi per problemi a valori iniziali"
    url: "https://www.pearson.com/en-us/subject-catalog/p/Sauer-Numerical-Analysis-3rd-Edition/P200000006340?view=educator"
  - title: "MIT OpenCourseWare, Introduction to Numerical Analysis"
    url: "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/pages/syllabus/"
---

Per integrare $\dot y=f(t,y)$ partiamo dal valore noto $y(t_0)$. Con lo stesso passo possiamo ottenere traiettorie molto diverse a seconda di quali pendenze misuriamo e di come le combiniamo. Conviene misurare accuratezza e stabilità separatamente.

## Pendenze dentro il passo

Heun usa $k_1=f(t_n,y_n)$ e $k_2=f(t_n+h,y_n+hk_1)$. La nuova quota è $y_{n+1}=y_n+h(k_1+k_2)/2$. Il primo passaggio predice l’estremo con Eulero, il secondo aggiorna la pendenza usando la previsione. Sotto ipotesi regolari l’errore di un singolo passo avviato dal valore esatto è $O(h^3)$ e l’errore globale a tempo finale fissato è $O(h^2)$.

Il classico RK4 pesa quattro pendenze:

$$
\begin{aligned}
k_1&=f(t_n,y_n),&
k_2&=f(t_n+h/2,y_n+hk_1/2),\\
k_3&=f(t_n+h/2,y_n+hk_2/2),&
k_4&=f(t_n+h,y_n+hk_3),\\
y_{n+1}&=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4).
\end{aligned}
$$

Se la soluzione è liscia e l’accumulo degli errori rimane controllato, dimezzare il passo riduce l’errore globale di circa sedici volte. RK4 richiede quattro valutazioni di $f$ per passo: per confrontare metodi misura errore e numero totale di valutazioni.

## Stabilità assoluta e rigidità

Usiamo l’equazione campione $\dot y=\lambda y$ con $\lambda<0$. La soluzione esatta decade. Eulero esplicito la moltiplica per $R(z)=1+z$, con $z=h\lambda$. Per il decadimento numerico serve $|R(z)|<1$, equivalente a $-2<z<0$. Eulero implicito impone $y_{n+1}=y_n+hf(t_{n+1},y_{n+1})$. Sullo stesso modello dà il fattore $R(z)=1/(1-z)$, di modulo minore di uno per ogni $z<0$. Per un sistema non lineare serve risolvere un’equazione ad ogni passo.

In un sistema rigido alcune componenti decadono molto più rapidamente di altre. Le componenti veloci possono imporre un passo esplicito piccolo anche quando il comportamento osservato è dominato dalla componente lenta. Stabilità significa che il modo non esploda artificialmente. Rappresentare bene il suo valore richiede un controllo distinto dell’errore.

## Esempio guidato

Per $\dot y=-10y$, $y(0)=1$ e $h=0{,}3$, Eulero esplicito ha fattore $-2$ e dopo due passi produce $4$. Eulero implicito ha fattore $1/4$ e produce $1/16=0{,}0625$. Il valore vero $e^{-6}\approx0{,}00248$ è assai più piccolo. L’implicito riproduce il decadimento qualitativo, mentre per stimare bene il valore occorre affinare il passo.

![Confronto sul decadimento. La curva esatta scende verso zero. Eulero esplicito alterna segno e cresce in modulo, mentre Eulero implicito resta fra zero e uno.](/figures/app-ode.svg)

## Laboratorio di stabilità

Apri l’esempio e osserva la soluzione di $y'=-10y$ per $y(0)=1$. Con otto passi da 0 a 2 si ha $h=0.25$. Eulero moltiplica il valore a ogni passo per $1-10h=-1.5$. Il segno oscilla e il modulo cresce mentre il riferimento $e^{-10t}$ scende verso zero. Porta il numero di passi a 16. Il fattore diventa $-0.25$ e ora il modulo diminuisce. Con 40 passi il fattore è $0.5$: osserva che ora anche il segno è conservato. Confronta separatamente gli scarti dei tre metodi al tempo finale e la forma delle traiettorie durante l’intero intervallo.

## Esercizi

### Esercizio 1. Due pendenze

Esegui un passo di Heun per $\dot y=t+y$, $y(0)=1$, $h=1/2$. Confronta con Eulero esplicito.

#### Suggerimento

Esegui la previsione di Eulero. Rivaluta $t+y$ al nuovo tempo con il valore previsto e fai la media delle due pendenze.

#### Soluzione

La pendenza iniziale è $k_1=0+1=1$. La previsione esplicita vale $1+(1/2)\cdot1=3/2$. Nel punto previsto $k_2=1/2+3/2=2$. Heun restituisce $1+(1/2)(1+2)/2=7/4$. Eulero restituisce $3/2$. Heun incorpora l’aumento di pendenza osservato durante il passo.

#### Verifica

La soluzione esatta del problema è $2e^t-t-1$. A $t=1/2$ vale circa $1{,}7974$, più vicina alla stima di Heun che a quella di Eulero.

### Esercizio 2. Un passo di RK4

Con $y'=y$ e $y(0)=1$ esegui un passo RK4 di ampiezza uno e confronta con $e\approx2{,}718282$.

#### Suggerimento

Ogni pendenza coincide con il valore provvisorio di $y$. La seconda e la terza usano mezzo passo e hanno peso doppio.

#### Soluzione

Le pendenze sono $1$, $3/2$, $7/4$ e $11/4$. La media pesata è $(1+3+7/2+11/4)/6=41/24$. Sommando il valore iniziale otteniamo $65/24\approx2{,}708333$. L’errore assoluto è circa $0{,}00995$. La formula coincide qui con i primi cinque termini di Taylor della funzione esponenziale.

#### Verifica

Somma i termini di Taylor di $e^1$ fino a $1/4!$: ottieni la stessa frazione $65/24$. I termini successivi sono positivi.

### Esercizio 3. Scale molto diverse

Due modi indipendenti hanno $\lambda_1=-1$ e $\lambda_2=-80$. Confronta Eulero esplicito e implicito con $h=0{,}05$. Quale vincolo sul passo viene dal modo veloce?

#### Suggerimento

Calcola $z=h\lambda$ per ciascun modo. Per giudicare il decadimento confronta con uno il modulo dei fattori esplicito e implicito.

#### Soluzione

Il modo lento produce fattori esplicito e implicito $0{,}95$ e $1/1{,}05\approx0{,}95238$. Nel modo veloce $z=-4$, perciò i fattori sono $-3$ e $1/5$. Il modo esplicito diverge e richiede $0<h<2/80=0{,}025$. Quello implicito decade con $0{,}05$, ma il vero fattore veloce $e^{-4}\approx0{,}0183$ mostra che un passo stabile può ancora dare una stima quantitativa imprecisa.

#### Verifica

Con $h=0{,}025$ il modo veloce esplicito ha fattore $-1$ e non decade. La disuguaglianza sul passo deve quindi essere stretta.
