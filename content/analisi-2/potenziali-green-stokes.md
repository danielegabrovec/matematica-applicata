---
id: potenziali-green-stokes
area: analisi-2
title: "Potenziali, Green, Stokes e Gauss"
summary: "Scegliere fra calcolo lungo il bordo e integrazione nel dominio, controllando orientazione e singolarità."
order: 7
prerequisites: ["integrali-campi","curve-parametriche","implicita-ottimi"]
aliases: ["campo conservativo","potenziale","indipendenza dal cammino","Green","Stokes","Gauss","rotore","divergenza","bordo orientato"]
objectives: ["Verificare l'indipendenza dal cammino tramite un potenziale","Tradurre la circolazione del bordo in un integrale di rotore","Controllare regolarità, orientazione e applicabilità dei teoremi"]
sources:
  - title: "MIT OpenCourseWare, Multivariable Calculus"
    url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/syllabus/"
  - title: "OpenStax, Calculus Volume 3"
    url: "https://openstax.org/books/calculus-volume-3/pages/preface"
---

## Il potenziale accorcia il calcolo

Se $F=\nabla\phi$ e $r$ è una curva da $A$ a $B$, la regola della catena dà $F(r(t))\cdot r'(t)=d(\phi(r(t)))/dt$. L'integrale di linea è dunque $\phi(B)-\phi(A)$. In particolare ogni circuito chiuso ha circolazione zero. Per trovare un potenziale in due variabili, integra la prima componente rispetto a $x$, aggiungi una funzione ignota di $y$, poi usa la seconda componente per determinarla.

Un rotore nullo è necessario per un campo gradiente con regolarità sufficiente. Per un dominio semplicemente connesso aperto è anche sufficiente per un campo con derivate prime continue. Verifica il dominio. Un foro può permettere cammini chiusi che circondano una singolarità.

## Scegliere la superficie o il bordo

Green afferma, per un bordo piano positivo e dati regolari, che $\oint_{\partial D} P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA$. Per il bordo esterno positivo si percorre il contorno in senso antiorario. Stokes estende la relazione a una superficie orientata, con verso di contorno dato dalla mano destra, e usa il flusso del rotore. Il teorema della divergenza collega invece il flusso uscente da una superficie chiusa alla divergenza integrata nel volume. In tutti i casi il campo deve avere la regolarità richiesta anche nella regione utile al teorema.

## Esercizi

### Esercizio 1. Restituire un lavoro dal potenziale

Calcola il lavoro di $F(x,y)=(2xy,x^2+1)$ da $(0,0)$ a $(2,3)$ lungo un cammino regolare qualsiasi.

#### Suggerimento

Integra la prima componente rispetto a $x$ lasciando una funzione ignota di $y$. Imponi poi la seconda componente.

#### Soluzione

Da $\phi_x=2xy$ otteniamo $\phi=x^2y+h(y)$. Poi $\phi_y=x^2+h'(y)=x^2+1$ impone $h(y)=y+C$. La differenza di potenziale è $2^2\cdot3+3-0=15$. L'argomento tramite la catena giustifica che ogni cammino regolare fra gli stessi estremi dia il medesimo valore.

#### Verifica

Sul segmento $r(t)=(2t,3t)$ con $0\le t\le1$, l'integrando diretto $F(r(t))\cdot r'(t)$ vale $36t^2+3$. L'integrale è $12+3=15$, come la differenza del potenziale.

### Esercizio 2. Due modi di calcolare una circolazione

Calcola la circolazione di $F(x,y)=(0,x)$ sul rettangolo $[0,2]\times[0,1]$ percorso in senso antiorario.

#### Suggerimento

Per Green calcola la derivata rispetto a $x$ della seconda componente. Se integri sul bordo, considera separatamente i lati verticali e quelli orizzontali.

#### Soluzione

Green integra $\partial_x x-\partial_y0=1$ su un'area di $2$, dando $2$. Direttamente, i lati orizzontali contribuiscono zero perché $dy=0$. Il lato sinistro contribuisce zero perché $x=0$. Sul destro $x=2$ e si sale da zero a uno, quindi $\int_0^1 2\,dy=2$.

![Il rettangolo è orientato in senso antiorario e il lato destro, unico contributo, è evidenziato con valore due.](/figures/fond-potenziali-green-stokes.svg)

#### Verifica

La forma $d(xy)=x\,dy+y\,dx$ ha integrale zero lungo il bordo chiuso. Il contributo di $y\,dx$ viene solo dal lato superiore orientato da destra verso sinistra e vale $-2$. Di conseguenza quello di $x\,dy$ vale $2$.

### Esercizio 3. Flusso su sei facce

Calcola il flusso uscente del campo tridimensionale $F=(x,y,z)$ dal cubo $[0,1]^3$.

#### Suggerimento

La superficie è chiusa. Usa il teorema che collega il flusso uscente con un integrale sul volume, poi controlla le normali delle facce.

#### Soluzione

La divergenza è $1+1+1=3$. Il cubo ha volume uno, quindi il flusso vale $3$. Nelle facce a quota zero la componente normale è zero. Nelle tre facce con una coordinata uguale a uno la componente normale vale uno e ciascuna ha area uno. La somma diretta dà lo stesso risultato.

#### Verifica

Dividi il cubo in otto cubi di lato $1/2$. Su ciascuno il flusso è $3/8$ per il volume. Sulle facce interne le normali opposte danno contributi che si cancellano. Resta il flusso esterno $8\cdot3/8=3$.
