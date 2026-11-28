---
id: integrali-serie
area: analisi-1
title: "Integrali, aree e serie numeriche"
summary: "Accumulo continuo, primitive e somme infinite con criteri di convergenza."
order: 3
prerequisites: ["derivate-taylor"]
aliases: ["integrale","∫","Riemann","primitiva","serie geometrica","serie armonica","convergenza","improprio"]
objectives: ["Interpretare l'integrale come limite di somme","Collegare primitive e integrali definiti","Determinare la convergenza di serie e integrali impropri elementari"]
sources:
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: calculator
preset: integrale
---

## Accumulo con segno

Una somma di Riemann approssima l'integrale $\int_a^b f(x)\,dx$ con rettangoli di larghezza $\Delta x_i$ e altezza $f(\xi_i)$. Per $f$ continua, facendo tendere a zero il massimo delle larghezze si ottiene l'integrale. Le parti sotto l'asse contribuiscono con segno negativo. Per l'area geometrica fra curva e asse, integra $|f(x)|$.

Se $f$ è continua su $[a,b]$, la funzione $A(x)=\int_a^x f(t)\,dt$ ha derivata $f(x)$ nell'interno. Per ogni primitiva $F$ si ha $\int_a^b f(x)\,dx=F(b)-F(a)$. Per integrare un prodotto si può invertire la regola di derivazione del prodotto:

$$
\int_a^b u(x)v'(x)\,dx=[u(x)v(x)]_a^b-\int_a^b u'(x)v(x)\,dx.
$$

Con una composizione, la sostituzione inverte la regola della catena: per esempio, posto $t=1+x^2$, $\int 2x/(1+x^2)\,dx=\ln(1+x^2)+C$.

## Limiti di integrali e di somme

Per un integrale su $[1,\infty)$ si studia $\lim_{b\to\infty}\int_1^b f(x)\,dx$. Su una singolarità interna, si separano i lati e si richiede che ciascun limite converga. La serie $\sum_{n=0}^\infty a_n$ converge se le somme parziali $S_N=\sum_{n=0}^N a_n$ hanno limite finito. Una condizione necessaria è che $a_n=S_n-S_{n-1}\to0$. La serie armonica mostra che la condizione da sola è insufficiente. Per una geometrica di ragione $r$ con $|r|<1$, la formula della somma parziale dà $\sum_{n=0}^\infty r^n=1/(1-r)$. Per termini non negativi, confronto con una serie nota e criterio del rapporto sono strumenti frequenti.

## Esercizi

### Esercizio 1. Integrale e area

Calcola $\int_{-1}^2 x\,dx$ e l'area fra $y=x$ e l'asse sullo stesso intervallo.

#### Suggerimento

Fai due disegni mentali. L'area sopra l'asse ha segno positivo nell'integrale, quella sotto entra col segno opposto.

#### Soluzione

Una primitiva è $x^2/2$, perciò l'integrale vale $2-1/2=3/2$. Per l'area spezziamo in zero. La parte a sinistra è un triangolo di area $1/2$, quella a destra ha area $2$. Il totale è $5/2$.

#### Verifica

Su $[-1,1]$ le due parti si cancellano nell'integrale perché $x$ è dispari. Rimane il trapezio su $[1,2]$ di area $(1+2)/2=3/2$. Per l'area geometrica si riaggiungono le due metà unitarie, di area complessiva uno.

![A sinistra dello zero il triangolo da mezzo ha segno negativo. A destra il triangolo da due ha segno positivo.](/figures/rev-fond-aree-con-segno.svg)

### Esercizio 2. Coda di una serie

Calcola $\sum_{n=3}^\infty 2^{-n}$.

#### Suggerimento

Scrivi i primi tre termini a partire da $n=3$. Da quale termine e con quale fattore comincia questa coda?

#### Soluzione

Il primo termine è $1/8$ e ogni termine successivo si ottiene moltiplicando per $1/2$. La formula geometrica vale perché $|1/2|<1$. La somma è $(1/8)/(1-1/2)=1/4$.

#### Verifica

Chiamando $S$ la coda convergente, $S/2$ è la stessa coda privata del primo termine. Perciò $S-S/2=1/8$, che dà $S=1/4$.

### Esercizio 3. Integrale su un intervallo illimitato

Determina se $\int_1^\infty x^{-2}\,dx$ converge.

#### Suggerimento

Conserva l'estremo superiore finito fino a dopo aver calcolato la primitiva.

#### Soluzione

Per $b>1$ l'integrale parziale è $[-1/x]_1^b=1-1/b$. Al crescere di $b$, il limite è $1$, quindi l'integrale improprio converge.

#### Verifica

La sostituzione $u=1/x$ dà $x^{-2}\,dx=-du$. Fra $x=1$ e $x=b$ l'integrale diventa $\int_{1/b}^1 du$. Il limite quando $b$ cresce è la lunghezza dell'intervallo da zero a uno.
