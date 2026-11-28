---
id: minimi-quadrati-residui
area: algebra-lineare
title: "Minimi quadrati, residui e unicità"
summary: "Ricavare un adattamento lineare, calcolarlo con QR e capire quando più parametri danno le stesse previsioni."
order: 8
prerequisites: ["spazi-map-proiezioni","ortogonalita-gram-schmidt","matrici-gauss"]
aliases: ["minimi quadrati","residuo ortogonale","equazioni normali","QR","regressione lineare","pseudoinversa","rango carente"]
objectives: ["Giustificare le equazioni normali con l'ortogonalità","Calcolare un adattamento a due parametri e controllare i residui","Descrivere gli effetti del rango carente sui parametri e sulle previsioni"]
sources:
  - title: "Strang, Introduction to Linear Algebra, 6ª edizione, §§4 e 6"
    url: "https://math.mit.edu/~gs/linearalgebra/preface.pdf"
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
lab: calculator
preset: decomposizione-qr
---

## Perché la distanza migliore è ortogonale

Per approssimare $b$ con $Az$, chiama $r=b-Az$ il residuo. Se $r$ ha un contributo lungo una direzione nello spazio delle colonne, spostarsi in quella direzione riduce la distanza. Se invece $r$ è ortogonale a tutte le colonne, per ogni correzione $h$ vale $\|b-A(z+h)\|^2=\|r\|^2+\|Ah\|^2$ per Pitagora. Questa identità dimostra il criterio di minimo. Scrivere l'ortogonalità in componenti dà $A^\top r=0$ e le equazioni normali $A^\top A z=A^\top b$.

Il vettore previsto $Az$ è la proiezione ortogonale di $b$ e risulta unico. I parametri $z$ sono unici quando il nucleo di $A$ è nullo. Se esiste un $h\ne0$ con $Ah=0$, i due parametri $z$ e $z+h$ producono le stesse previsioni. La soluzione di norma minima è quella ortogonale al nucleo, perché ogni componente lungo il nucleo aumenta la norma senza migliorare la previsione.

## Usare i fattori della matrice originale

Con colonne indipendenti, poni $A=QR$ con $Q^\top Q=I$ e $R$ triangolare superiore. La proiezione è $QQ^\top b$, quindi $Rz=Q^\top b$. Calcolare QR e poi risolvere per sostituzione a ritroso evita di formare $A^\top A$, che amplifica gli effetti del condizionamento. Quando verifichi il risultato, usa comunque $A^\top (b-Az)$ e osserva la scala del residuo.

## Minimi quadrati con misure di precisione diversa

Siano $A_i$ la riga $i$ del modello, $y_i$ la misura e $w_i>0$ un peso che ne rappresenta l’affidabilità relativa. Per penalizzare di più un errore dove il peso è grande si minimizza

$$
J(x)=\sum_i w_i(y_i-A_ix)^2
=\left\|W^{1/2}(y-Ax)\right\|^2,\qquad W=\operatorname{diag}(w_i).
$$

Si possono usare gli algoritmi ordinari su $W^{1/2}A$ e $W^{1/2}y$. Occorre moltiplicare ogni riga e dato per la radice del peso, così il quadrato fa comparire $w_i$ una sola volta. Il residuo $r=y-Ax$ cade nel complemento ortogonale delle colonne di $A$ per il prodotto scalare pesato $\langle u,v\rangle_W=u^TWv$. In formule, $A^TWr=0$.

La condizione è anche sufficiente. Se vale per $x$ e si prova un altro vettore $x+h$, il quadrato si sviluppa come $J(x+h)=J(x)-2h^TA^TWr+\|W^{1/2}Ah\|^2$. Il termine misto sparisce e ciò che si aggiunge è non negativo. Con pesi positivi e colonne indipendenti è positivo per ogni $h\ne0$, motivo dell’unicità. Con errori di misura indipendenti e varianze note, i reciproci delle varianze sono una scelta di pesi che tiene conto delle differenti precisioni.

## Esercizi

### Esercizio 1. Una retta con intercetta e pendenza

Adatta $y=a+mx$ ai dati $(0,1),(1,3),(2,4)$.

#### Suggerimento

Le colonne della matrice sono il vettore dei tre uno e il vettore delle ascisse. Imponi che il residuo sia ortogonale a entrambi.

#### Soluzione

Le equazioni normali sono $3a+3m=8$ e $3a+5m=11$. Sottraendole ricaviamo $m=3/2$ e poi $a=7/6$. Le previsioni sono $7/6,8/3,25/6$. Sottraendole dalle misure si ottiene il residuo $(-1/6,1/3,-1/6)$.

![Una retta stimata attraversa la nuvola di tre dati. I segmenti verticali fra le misure e i corrispondenti valori della retta rappresentano i residui.](/figures/rev-fond-minimi-quadrati-residui.svg)

#### Verifica

La somma dei residui è zero e la somma pesata con le ascisse è $0+1/3-2/6=0$. Queste due condizioni verificano l'ortogonalità e, per Pitagora, il minimo globale. La matrice ha colonne indipendenti.

### Esercizio 2. Risolvere con una base ortonormale

Usa QR per adattare $b=(1,2,2)$ alla matrice $A=\begin{pmatrix}1&0\\1&1\\0&1\end{pmatrix}$.

#### Suggerimento

Normalizza la prima colonna. Sottrai alla seconda la sua proiezione lungo la prima e poi normalizza il residuo.

#### Soluzione

Si ottengono $q_1=(1,1,0)/\sqrt2$ e $q_2=(-1,1,2)/\sqrt6$. I coefficienti del triangolare sono $r_{11}=\sqrt2$, $r_{12}=1/\sqrt2$, $r_{22}=\sqrt6/2$. Sul lato destro $Q^\top b=(3/\sqrt2,5/\sqrt6)$. Dalla seconda riga troviamo $z_2=5/3$ e dalla prima $z_1=2/3$.

#### Verifica

$Az=(2/3,7/3,5/3)$ e il residuo $(1/3,-1/3,1/3)$ ha prodotto scalare zero con ciascuna colonna di $A$.

### Esercizio 3. Parametri diversi con la stessa previsione

Le colonne di $A$ sono entrambe $(1,2)$. Per $b=(1,3)$ trova tutti i minimi e quello di norma minima.

#### Suggerimento

Le previsioni dipendono dalla somma dei parametri. Proietta prima $b$ sulla retta generata da una colonna.

#### Soluzione

La proiezione ha coefficiente $(1+6)/(1+4)=7/5$. Tutti i minimi soddisfano $z_1+z_2=7/5$. Per questa somma fissata, $z_1^2+z_2^2=((7/5)^2+(z_1-z_2)^2)/2$ è minima per $z_1=z_2=7/10$.

#### Verifica

La previsione comune è $(7/5,14/5)$. Il residuo $(-2/5,1/5)$ è ortogonale a $(1,2)$. La coppia $(7/10,7/10)$ è ortogonale a $(1,-1)$, che genera il nucleo.

### Esercizio 4. Stimare una costante con due strumenti

Due strumenti misurano la stessa costante. Le letture sono $1$ e $4$, con pesi rispettivi $4$ e $1$. Stima la costante ai minimi quadrati e confrontala con la stima a pesi uguali.

#### Suggerimento

Il modello della previsione è $(c,c)$. Per l’ortogonalità pesata, la somma pesata dei residui deve essere zero.

#### Soluzione

La derivata di $J(c)=4(c-1)^2+(c-4)^2$ è $10c-16$. Il minimo è $c=8/5=1{,}6$. La media a pesi uguali sarebbe $(1+4)/2=2{,}5$. Il peso maggiore sposta la stima verso $1$.

![Confronto delle due perdite e posizione dei rispettivi minimi](/figures/bank-fond-minimi-pesati.svg)

#### Verifica

Espandendo e completando il quadrato si trova $J(c)=5(c-8/5)^2+36/5$. Il termine quadratico è sempre non negativo e si annulla solo nella stima ottenuta. Sostituendo la media ordinaria nella perdita pesata si ricava $45/4$, superiore al minimo $36/5$.
