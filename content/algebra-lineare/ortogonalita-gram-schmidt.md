---
id: ortogonalita-gram-schmidt
area: algebra-lineare
title: "Complementi ortogonali e Gram–Schmidt"
summary: "Costruire una base ortonormale e distinguere gli spazi delle colonne, delle righe e i rispettivi nuclei."
order: 7
prerequisites: ["spazi-map-proiezioni","determinanti-inverse"]
aliases: ["Gram–Schmidt","Gram Schmidt","complemento ortogonale","row space","column space","null space","QR"]
objectives: ["Dimostrare la relazione fra nucleo e spazio delle righe","Costruire una base ortonormale sottraendo proiezioni","Verificare un residuo ai minimi quadrati"]
sources:
  - title: "Gilbert Strang, Introduction to Linear Algebra, indice della sesta edizione"
    url: "https://math.mit.edu/~gs/linearalgebra/preface.pdf"
  - title: "MIT OpenCourseWare, Linear Algebra"
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/"
lab: calculator
preset: decomposizione-qr
---

## Quattro spazi, due domini

Per una matrice $A$ di dimensione $m\times n$, lo spazio delle righe sta in $\mathbb R^n$. Il nucleo di $A$ raccoglie $x$ per cui il prodotto scalare con ogni riga è zero. Dunque $\ker A$ è il complemento ortogonale dello spazio delle righe. Lo stesso ragionamento applicato alla trasposta mostra che $\ker A^\top$ è il complemento ortogonale dello spazio delle colonne in $\mathbb R^m$. Per ogni sottospazio, dimensione e dimensione del suo complemento ortogonale sommano alla dimensione ambiente.

## Dalla base obliqua alla base ortonormale

Gram–Schmidt parte da una lista indipendente $b_1,\ldots,b_k$. Normalizza $b_1$ in $q_1$. Al passo $j$, calcola

$$
v_j=b_j-\sum_{i<j}(q_i\cdot b_j)q_i,\qquad q_j=\frac{v_j}{\|v_j\|}.
$$

Il residuo è ortogonale ai precedenti perché i $q_i$ sono ortonormali. È non nullo perché la lista iniziale è indipendente. Sottraendo e poi riaggiungendo le proiezioni, si vede che lo spazio generato dai primi $j$ vettori rimane lo stesso. Raggruppando i $q_i$ in $Q$ e le coordinate triangolari in $R$ otteniamo la fattorizzazione $A=QR$.

## Esercizi

### Esercizio 1. Una direzione da togliere

Ortonormalizza $b_1=(2,0)$ e $b_2=(3,2)$.

#### Suggerimento

Prima normalizza $b_1$. Poi sottrai a $b_2$ soltanto la sua componente lungo la prima direzione unitaria.

#### Soluzione

Normalizziamo $b_1$ in $q_1=(1,0)$. La proiezione di $b_2$ su $q_1$ è $3q_1=(3,0)$. Il residuo è $(0,2)$, di norma due. Normalizzandolo otteniamo $q_2=(0,1)$. I due versori hanno prodotto scalare zero e generano il piano.

![La proiezione orizzontale di tre due è tre zero. Il residuo verticale zero due diventa il secondo versore dopo la normalizzazione.](/figures/fond-ortogonalita-gram-schmidt.svg)

#### Verifica

I due versori ricostruiscono i dati come $b_1=2q_1$ e $b_2=3q_1+2q_2$. I coefficienti corrispondenti formano un triangolare superiore, come deve accadere in una fattorizzazione QR.

### Esercizio 2. Quel vettore è nel nucleo?

Per $A=\begin{pmatrix}1&2&1\\0&1&1\end{pmatrix}$, trova una base del nucleo.

#### Suggerimento

Risolvi le due equazioni omogenee e scegli come parametro una variabile che resta libera.

#### Soluzione

La seconda equazione dà $x_2=-x_3$. La prima diventa $x_1-2x_3+x_3=0$, quindi $x_1=x_3$. Il nucleo è generato da $(1,-1,1)$. I prodotti scalari con le due righe sono $1-2+1=0$ e $-1+1=0$, coerenti con il complemento ortogonale.

#### Verifica

La prima e la seconda colonna sono indipendenti, quindi il rango è due. Con tre incognite il nucleo ha dimensione uno e il vettore trovato, essendo un elemento non nullo del nucleo, lo genera.

### Esercizio 3. La misura migliore lungo una colonna

Stima il parametro $u$ che approssima $(5,2,1)$ con $u(1,1,1)$.

#### Suggerimento

Trova il coefficiente della proiezione di $(5,2,1)$ sulla retta generata da $(1,1,1)$.

#### Soluzione

Il coefficiente della proiezione è il rapporto $(5+2+1)/(1+1+1)=8/3$. Il residuo è $(7/3,-2/3,-5/3)$ e la somma delle componenti è zero. Il residuo è quindi ortogonale alla colonna. Ogni ulteriore spostamento lungo la colonna aggiunge il suo quadrato alla distanza per Pitagora.

#### Verifica

Espandendo direttamente la somma degli errori quadratici otteniamo $3u^2-16u+30=3(u-8/3)^2+26/3$. Questa forma canonica mostra lo stesso minimo.
