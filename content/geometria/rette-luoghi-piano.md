---
id: rette-luoghi-piano
area: geometria
title: "Coordinate, rette e coniche"
summary: "Tradurre appartenenza, distanza e intersezione in equazioni sul piano cartesiano."
order: 2
prerequisites: ["figure-costruzioni","funzioni-parabola"]
aliases: ["pendenza","circonferenza","ellisse","iperbole","parabola","luogo geometrico","focus","direttrice","coordinate polari"]
objectives: ["Determinare e intersecare rette tramite equazioni","Ricavare l'equazione della circonferenza e della parabola","Riconoscere le forme canoniche delle coniche"]
sources:
  - title: "CISIA, sillabo TOLC-I"
    url: "https://cisiaonline.it/tolc/tolc-i/struttura-della-prova-e-sillabo"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: geometry
preset: intersezioni
---

## Retta e distanza

Tra $P=(x_1,y_1)$ e $Q=(x_2,y_2)$ la distanza è $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$, per Pitagora. Una retta ha forma implicita $ax+by+c=0$ con $(a,b)\ne(0,0)$. Se $b\ne0$, isolando $y$ si legge la pendenza $-a/b$. La forma implicita include anche le rette verticali.

Un punto appartiene a una curva se le sue coordinate soddisfano l'equazione. L'intersezione si ottiene imponendo entrambe le equazioni. La distanza di $(u,v)$ dalla retta è $|au+bv+c|/\sqrt{a^2+b^2}$, cioè il valore assoluto dello scarto nella direzione della normale unitaria.

## Coniche come luoghi geometrici

Una circonferenza di centro $(h,k)$ e raggio $r>0$ è il luogo dei punti a distanza $r$, quindi $(x-h)^2+(y-k)^2=r^2$. Un'ellisse con assi paralleli a quelli cartesiani ha forma $(x-h)^2/a^2+(y-k)^2/b^2=1$ con $a,b>0$. Un'iperbole orizzontale sostituisce il secondo più con un meno. Nella forma centrata, i suoi asintoti sono $y=\pm(b/a)x$.

Una parabola è il luogo dei punti equidistanti da un fuoco e da una direttrice. Con fuoco $(0,p)$ e direttrice $y=-p$, $p>0$, confrontiamo $\sqrt{x^2+(y-p)^2}$ e $|y+p|$. Due valori non negativi sono uguali quando lo sono i quadrati. Sviluppando rimane $x^2=4py$.

## Prova di sintesi

Una retta o una circonferenza diventano strumenti di progetto quando se ne conosce il luogo geometrico. Collega i vincoli descritti a parole con equazioni e controlla quali conclusioni resistono a un cambio di coordinate.

## Esercizi


### Esercizio 1. Intersezioni a mano e nel laboratorio

Interseca la circonferenza $x^2+y^2=25$ con la retta $y=3$.

#### Suggerimento

Sostituisci la quota comune dei due punti nell'equazione della circonferenza. Ricorda che un quadrato positivo può venire da due valori opposti.

#### Soluzione

Sostituendo $y=3$ rimane $x^2=16$, con due radici $x=\pm4$. I punti sono $(-4,3)$ e $(4,3)$. Ognuno dista $5$ dall'origine. Nel laboratorio imposta il centro $A=(0,0)$, il punto $B=(5,0)$ sulla circonferenza e i punti $C=(-5,3)$ e $D=(5,3)$ sulla retta. Poi porta le due ordinate di $C,D$ prima a $5$ e poi a $6$: si passa da una tangenza in $(0,5)$ a nessuna intersezione.

![La corda a quota tre individua due triangoli rettangoli con cateti tre e quattro.](/figures/lettura-corda.svg)

#### Verifica

La distanza dal centro alla retta è tre e il raggio è cinque. In un triangolo rettangolo fra centro, piede sulla retta e intersezione, il cateto lungo la corda misura quattro. La corda intera misura quindi otto e ha centro $(0,3)$.

### Esercizio 2. Identità di distanze

Trova il fuoco e la direttrice di $y=x^2/8$.

#### Suggerimento

Metti l'equazione nella forma $x^2=4py$. Il parametro $p$ indica la distanza del fuoco dal vertice.

#### Soluzione

La forma è $x^2=8y=4py$, quindi $p=2$. Il fuoco è $(0,2)$ e la direttrice è $y=-2$. Per esempio $(4,2)$ appartiene alla curva e ha distanza $4$ sia dal fuoco sia dalla retta.

#### Verifica

Per un punto generico, le due distanze al quadrato sono $x^2+(y-2)^2$ e $(y+2)^2$. L'uguaglianza, sviluppata, equivale a $x^2=8y$. Si ricostruisce così l'intera parabola, non solo un suo punto.

### Esercizio 3. Prova di sintesi · Tre punti alla stessa distanza

Confuta la regola «tre punti distinti ammettono sempre un punto del piano equidistante da tutti». Dimostra poi che per tre punti non allineati quel punto esiste ed è unico, senza assumere il teorema della circonferenza per tre punti.

#### Suggerimento

Per due punti imposta l'uguaglianza delle distanze al quadrato e identifica il suo luogo. Confronta gli assi dei segmenti che partono dallo stesso vertice.

#### Soluzione

Per $A=(-1,0)$, $B=(0,0)$ e $C=(1,0)$, essere equidistante da $A$ e $B$ impone $x=-1/2$, mentre essere equidistante da $B$ e $C$ impone $x=1/2$. Il sistema è impossibile. In generale $\|P-A\|^2=\|P-B\|^2$ elimina $\|P\|^2$ e dà $2 P\cdot(B-A)=\|B\|^2-\|A\|^2$. È una retta per il punto medio, con normale $B-A$. Se $A,B,C$ non sono allineati, i vettori $B-A,C-A$ non sono paralleli. Le due rette hanno una sola intersezione e lì le distanze coincidono per transitività.

#### Verifica

Indica le due condizioni incompatibili nel controesempio e spiega perché la non collinearità garantisce sia esistenza sia unicità.

### Esercizio 4. Prova di sintesi · Localizzazione con due antenne

Due antenne, nelle posizioni $A=(0,0)$ e $B=(4,0)$, stimano entrambe distanza $\sqrt5$ da un trasmettitore. Usa la figura per individuare le posizioni candidate e ricavale con calcolo esatto. Proponi una singola informazione che selezioni una posizione e spiega come cambierebbe il quadro se le due distanze fossero entrambe uguali a 2.

![Due cerchi di uguale raggio con centri a quattro unità, due intersezioni sopra e sotto l'asse orizzontale.](/figures/sintesi-antenne.svg)

#### Suggerimento

Sottrai le due equazioni per cancellare il termine quadratico comune. Guarda poi quali coordinate hanno segno diverso.

#### Soluzione

La figura suggerisce due posizioni simmetriche. Sottraendo $x^2+y^2=5$ e $(x-4)^2+y^2=5$ rimane $8x-16=0$, quindi $x=2$ e $y^2=1$. Sapere che il trasmettitore è a nord dell'asse, ossia $y>0$, sceglie $(2,1)$. Se entrambi i raggi sono 2, l'asse comune resta $x=2$, ma ora $y^2=0$. Si ha una tangenza nel punto medio.

#### Verifica

Sostituisci ogni candidato in entrambe le equazioni. La tua informazione aggiuntiva deve essere vera per un solo candidato, con tolleranze compatibili con la misura.

### Esercizio 5. Prova di sintesi · Distanza di sicurezza lungo un cavo

Un cavo rettilineo va da $A=(0,0)$ a $B=(6,0)$ e deve restare ad almeno 2 m da un pilastro in $C=(4,1)$. Il capocantiere ha controllato solo le estremità. Verifica il progetto e descrivi come controllare lo stesso vincolo per un tracciato con più segmenti e pilastri.

#### Suggerimento

Parametrizza un punto del segmento come $A+t(B-A)$ con $t\in[0,1]$ e minimizza il quadrato della distanza.

#### Soluzione

Le distanze delle estremità sono $\sqrt{17}$ e $\sqrt5$, entrambe maggiori di 2 m. Lungo il segmento, $d^2(t)=(6t-4)^2+1$: il minimo cade per $t=2/3$ e dà 1 m. Il progetto viola il vincolo. In generale si parte dalla proiezione $t_*=\frac{(C-A)\cdot(B-A)}{\|B-A\|^2}$ e la si limita a $[0,1]$ prima di calcolare la distanza. Per segmenti con estremi coincidenti basta una distanza punto-punto. Ripeti il test per tutte le coppie segmento-pilastro e conserva la minima distanza con l'identità del tratto, così si sa dove intervenire.

#### Verifica

La tua procedura deve trovare il minimo interno in questo caso e funzionare anche quando la proiezione cade oltre un estremo.
