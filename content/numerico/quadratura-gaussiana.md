---
id: "quadratura-gaussiana"
area: "numerico"
order: 8.2
title: "Quadratura gaussiana e grado di esattezza"
summary: "Scegli nodi e pesi imponendo i momenti esatti, poi misura il primo errore su un polinomio di quarto grado."
prerequisites: ["differenze-quadratura-adattiva","sostituzioni-integrali"]
aliases: ["Gauss-Legendre","quadratura gaussiana","momenti","nodi","grado di esattezza"]
objectives: ["Derivare la regola gaussiana a due nodi","Trasportare una regola su un intervallo arbitrario","Costruire un controesempio al grado successivo"]
sources: [{"title":"NIST Digital Library of Mathematical Functions, §3.5 Quadrature","url":"https://dlmf.nist.gov/3.5"}]
---

## Scegliere dove misurare

Un sensore virtuale restituisce $f(x)$ e ogni valutazione costa tempo. Con due misure possiamo stimare l’integrale su $[-1,1]$. Nel trapezio i nodi sono gli estremi. Qui ci concediamo di scegliere anche la loro posizione. Cerchiamo una regola simmetrica $Q(f)=w[f(-a)+f(a)]$. Diciamo che ha **grado di esattezza** $d$ se integra esattamente ogni polinomio di grado al più $d$ e fallisce per almeno un polinomio del grado successivo.

Le funzioni dispari hanno integrale nullo sull’intervallo simmetrico. I due campioni di $x$ e $x^3$ si cancellano qualunque sia $a$. Restano due parametri e due condizioni. Per $f=1$ il valore esatto è 2, perciò $2w=2$. Per $f=x^2$ il valore esatto è $2/3$, perciò $2wa^2=2/3$. Ne segue $w=1$ e $a=1/\sqrt3$. Poiché sia l’integrale sia $Q$ sono lineari, l’accordo sui quattro monomi $1,x,x^2,x^3$ basta per tutti i polinomi cubici.

## Dove finisce l’esattezza

Per $x^4$ le due valutazioni danno complessivamente $2/9$ mentre l’integrale vale $2/5$. Un solo controesempio stabilisce il limite del grado. Si può anche capire perché **nessuna** scelta di due nodi reali prefissati può integrare tutti i polinomi quartici su un intervallo di lunghezza positiva. Dati i nodi $a,b$, il polinomio $(x-a)^2(x-b)^2$ vale zero in entrambi ed è positivo salvo al più due punti. Ogni somma pesata dei due campioni dà zero, mentre l’integrale è positivo.

Il nome Gauss–Legendre indica qui peso continuo uguale a uno. I nodi trovati sono precisamente gli zeri del polinomio di Legendre $P_2(x)=(3x^2-1)/2$. La costruzione generale sfrutta l’ortogonalità per ottenere con $n$ nodi un grado di esattezza $2n-1$.

## Intervalli e costo

Su $[u,v]$ con $v>u$ poniamo $m=(u+v)/2$ e $h=(v-u)/2$. La sostituzione $x=m+ht$ porta l’intervallo in $[-1,1]$ e introduce il fattore $h$. I nodi diventano $m-h/\sqrt3$ e $m+h/\sqrt3$, con peso $h$ ciascuno. Il fattore davanti ha le unità di $x$. Dimenticarlo può passare inosservato quando la lunghezza dell’intervallo è due.

Per esempio, per $f(x)=(x-3)^2$ su $[1,5]$ si ha $m=3,h=2$. Entrambi i valori campionati sono $4/3$. Moltiplicando la loro somma per due si trova $16/3$, che è anche il valore dato dalla primitiva. Quando $f$ ha un angolo, una discontinuità o una singolarità, il grado di esattezza polinomiale da solo dice poco sull’errore. Conviene esaminare l’integrando e, se si conosce il punto problematico, dividere l’intervallo.

## Esercizi

### Esercizio 1. Un cubo traslato

Calcola con due nodi l’integrale di $1+(x-2)^2+(x-2)^3$ su $[0,4]$.

#### Suggerimento

Usa simmetria rispetto a 2 per eliminare le potenze dispari nei valori dei nodi.

#### Soluzione

Il centro è 2 e la semilunghezza è 2. Nei nodi $x-2=\pm2/\sqrt3$. Sommando le due valutazioni il cubo scompare, le costanti danno 2 e i quadrati danno $8/3$. Il peso 2 moltiplica $14/3$, dunque l’integrale è $28/3$.

#### Verifica

Per integrazione diretta la costante contribuisce 4, il quadrato $16/3$ e il cubo zero. La somma è $28/3$.

### Esercizio 2. Un integrando invisibile

Trova $Q(f)$ e l’integrale esatto per $f(x)=(x^2-1/3)^2$ su $[-1,1]$.

#### Suggerimento

Prima valuta nei nodi. Per l’integrale espandi il quadrato e usa i momenti pari.

#### Soluzione

I due nodi azzerano il primo fattore e danno $Q(f)=0$. Integriamo $x^4-(2/3)x^2+1/9$. Risulta $2/5-4/9+2/9=8/45$.

![La curva non negativa tocca lo zero nei due nodi gaussiani e racchiude una superficie positiva.](/figures/opera-gauss.svg)

#### Verifica

Il risultato esatto deve essere positivo perché il quadrato è positivo in un intervallo attorno allo zero.

### Esercizio 3. Un punto angoloso

Applica la regola a $|x|$ su $[-1,1]$. Poi ripetila separatamente su $[-1,0]$ e $[0,1]$.

#### Suggerimento

Su ciascun semintervallo il valore assoluto coincide con una funzione affine.

#### Soluzione

La prima stima è $2/\sqrt3$, circa 1,155. Dividendo nell’origine si integrano esattamente $-x$ e $x$, ciascuna con area $1/2$. La stima composta è dunque 1.

#### Verifica

Il grafico racchiude due triangoli rettangoli di base e altezza unitarie. Le aree sommate restituiscono 1.
