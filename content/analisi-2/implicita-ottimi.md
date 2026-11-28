---
id: implicita-ottimi
area: analisi-2
title: "Funzioni implicite e ottimi vincolati"
summary: "Quando un'equazione definisce localmente un grafico e come trovare gli estremi su una frontiera."
order: 6
prerequisites: ["superfici-gradiente","curve-parametriche","matrici-gauss"]
aliases: ["funzione implicita","teorema della funzione implicita","Dini","funzione inversa","Jacobiano","moltiplicatori di Lagrange","vincolo"]
objectives: ["Calcolare la derivata di una curva definita implicitamente","Controllare il significato locale della condizione sul Jacobiano","Trovare e confrontare candidati vincolati e interni"]
sources:
  - title: "Politecnico di Milano, Analisi matematica II"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=90a659a6411d3792028453979caa3f7f&c_classe=889075&evn_default=evento&lang=IT"
  - title: "OpenStax, Calculus Volume 3"
    url: "https://openstax.org/books/calculus-volume-3/pages/preface"
  - title: "MIT OpenCourseWare, Multivariable Calculus"
    url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/syllabus/"
lab: graph
preset: superficie
---

## Una relazione può definire una funzione locale

L'equazione $F(x,y)=0$ descrive un luogo. Se $F$ ha derivate parziali continue vicino a $(a,b)$, $F(a,b)=0$ e $F_y(a,b)\ne0$, il teorema della funzione implicita permette di scrivere localmente $y=g(x)$ con $g$ derivabile. La regola della catena applicata a $F(x,g(x))=0$ dà

$$
g'(x)=-\frac{F_x(x,g(x))}{F_y(x,g(x))}.
$$

La condizione è locale. La circonferenza $x^2+y^2=1$ ha in generale due rami per una stessa ascissa interna. Vicino a un punto sul ramo superiore, la condizione su $F_y$ seleziona quel ramo. Se $F_y=0$ ma $F_x\ne0$, si può provare a risolvere per $x$ in funzione di $y$. Per una trasformazione $\mathbb R^n\to\mathbb R^n$ continuamente differenziabile, un Jacobiano invertibile dà analogamente un'inversa locale, con derivata pari all'inversa del Jacobiano valutato nel punto corrispondente.

## Estremi lungo una curva

Lungo un vincolo regolare $g(x,y)=0$, il gradiente $\nabla g$ è normale alla tangente. A un estremo vincolato, la variazione di $f$ lungo la tangente è zero. Quindi $\nabla f$ è parallelo a $\nabla g$ e si cerca un valore $\lambda$ per cui $\nabla f=\lambda\nabla g$. Il metodo produce candidati. Vanno controllati a parte i punti in cui $\nabla g=0$, gli angoli di una frontiera e gli eventuali estremi interni quando il vincolo è una disuguaglianza.

## Esercizi

### Esercizio 1. Una tangente senza isolare y

Trova la tangente alla circonferenza unitaria in $(3/5,4/5)$ usando l'equazione implicita.

#### Suggerimento

Deriva l'equazione della circonferenza rispetto a $x$ tenendo conto che $y$ dipende da $x$.

#### Soluzione

Con $F(x,y)=x^2+y^2-1$, abbiamo $F_y=2y=8/5\ne0$. La pendenza è $-2x/(2y)=-3/4$. La tangente è $y-4/5=-\frac34(x-3/5)$, equivalente a $3x+4y=5$. Il raggio $(3/5,4/5)$ è parallelo alla normale $(3,4)$, come previsto.

![La tangente alla circonferenza nel punto tre quinti, quattro quinti scende con pendenza meno tre quarti.](/figures/fond-implicita-ottimi.svg)

#### Verifica

La distanza dall'origine alla retta $3x+4y=5$ vale $5/\sqrt{3^2+4^2}=1$. La retta ha quindi un solo punto comune con il cerchio unitario e il punto dato la soddisfa.

### Esercizio 2. Recuperare il ramo nel punto estremo

Come si descrive localmente la circonferenza unitaria vicino a $(1,0)$?

#### Suggerimento

Controlla quale derivata parziale è non nulla e isola quella variabile, scegliendo il ramo che passa dal punto.

#### Soluzione

Qui $F_y=0$, quindi la condizione per risolvere per $y$ fallisce. A sinistra di $1$ appaiono due valori di $y$ arbitrariamente vicini a zero, perciò un solo grafico $y=g(x)$ non rappresenta tutta la curva locale. Visto che $F_x=2$, possiamo isolare $x$ e scegliere il ramo positivo $x=\sqrt{1-y^2}$. La derivata in zero è nulla e la tangente nel piano originale è verticale.

#### Verifica

Per ogni $y$ vicino a zero, il ramo positivo soddisfa $x^2+y^2=1$ e passa da $(1,0)$. I valori $y=\pm1/10$ danno la stessa ascissa $\sqrt{99}/10$. Ciò mostra concretamente perché provare a isolare $y$ dà due rami nei pressi del punto.

### Esercizio 3. Due estremi su un disco

Trova massimo e minimo di $f(x,y)=x+2y$ sul disco $x^2+y^2\le1$.

#### Suggerimento

Cerca prima punti critici interni. Per il bordo, il gradiente della funzione deve risultare parallelo alla normale.

#### Soluzione

Il gradiente $(1,2)$ non si annulla, quindi gli estremi sono sul bordo. Lagrange dà $(1,2)=2\lambda(x,y)$. I candidati sono $\pm(1,2)/\sqrt5$. Sostituendo troviamo massimo $\sqrt5$ e minimo $-\sqrt5$. Il disco è compatto e $f$ continua, quindi gli estremi esistono. Cauchy–Schwarz conferma $|x+2y|\le\sqrt5$ sul disco.

#### Verifica

$(x+2y)^2+(2x-y)^2=5(x^2+y^2)\le5$. Le due quote estreme sono raggiungibili proprio quando il secondo quadrato è zero e siamo sul bordo, cioè nei due punti trovati.
