---
id: derivate-taylor
area: analisi-1
title: "Derivate, studio di funzione e Taylor"
summary: "Dalla velocità istantanea alla retta tangente, alla monotonia e all'approssimazione locale."
order: 2
prerequisites: ["successioni-limiti"]
aliases: ["derivata","secante","tangente","Rolle","Lagrange","de l'Hôpital","Taylor","massimo","minimo","flesso"]
objectives: ["Calcolare derivate e scrivere rette tangenti","Studiare monotonia ed estremi con il segno della derivata","Usare un polinomio di Taylor e interpretarne l'errore"]
sources:
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
  - title: "Bigatti e Robbiano, indice Zanichelli"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: graph
---

## Dalla secante alla tangente

La derivata $f'(a)$ è il limite, se finito, del rapporto $(f(a+h)-f(a))/h$ per $h\to0$. La tangente ha equazione $y=f(a)+f'(a)(x-a)$. Per $f(x)=x^2$, il rapporto incrementale è $2a+h$, così la derivata è $2a$. Differenziare un prodotto dà $(fg)'=f'g+fg'$. Per una composizione, la regola della catena dà $(g\circ f)'(x)=g'(f(x))f'(x)$.

La derivabilità implica la continuità. La funzione $|x|$ è continua in zero e ha pendenza destra $1$ e sinistra $-1$. Questo punto angoloso illustra il ruolo dell'accordo fra limiti laterali.

## Dalla derivata al grafico

Il teorema del valor medio afferma che, se $f$ è continua su $[a,b]$ e derivabile su $(a,b)$, qualche $c$ interno soddisfa $f'(c)=(f(b)-f(a))/(b-a)$. Segue che una derivata positiva in un intervallo implica crescita stretta. Un massimo o minimo interno derivabile ha derivata nulla. Un punto stazionario diventa un massimo o minimo locale se il segno della derivata cambia nel verso corrispondente. Per problemi su intervalli chiusi controlla anche gli estremi e i punti di non derivabilità.

La derivata seconda misura la variazione della pendenza. Se è positiva su un intervallo, la funzione è convessa lì. Un flesso richiede un cambio di concavità. Per forme $0/0$ e $\infty/\infty$, la regola di de l'Hôpital può trasferire lo studio al rapporto delle derivate sotto le sue ipotesi di derivabilità e di limite del rapporto.

## Approssimazione locale

Quando $f$ ha derivate sufficienti vicino ad $a$, il polinomio di Taylor di ordine $n$ usa i coefficienti $f^{(k)}(a)/k!$. Per $e^x$ vicino a zero quello di ordine due è $1+x+x^2/2$. Il resto di Lagrange è $e^\xi x^3/6$ per qualche $\xi$ fra zero e $x$. Con $x=0{,}1$ l'errore assoluto è al più $e^{0{,}1}/6000$.

## Un errore garantito su tutto un intervallo

Il teorema di Taylor con resto di Lagrange precisa quanto ci si può fidare del polinomio. Se $f^{(n+1)}$ è continua sul segmento tra il centro $a$ e il punto $x$, allora

$$
f(x)-P_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}
$$

per un $\xi$ compreso tra $a$ e $x$. $\xi$ può dipendere da $x$. Per garantire l’errore su $|x-a|\le r$, prima trovi un unico maggiorante $M$ di $|f^{(n+1)}|$ su tutto il segmento $[a-r,a+r]$. Ottieni così $|f(x)-P_n(x)|\le Mr^{n+1}/(n+1)!$ per ogni punto della fascia.

Un coefficiente nullo può migliorare l’ordine del resto senza aggiungere un monomio. Per il seno centrato in zero, il coefficiente di quarto grado è nullo. Il polinomio di Taylor di grado al più quattro coincide con $x-x^3/6$, ma il resto di ordine cinque usa la quinta derivata $\cos x$, limitata in modulo da $1$. Gli argomenti trigonometrici qui sono espressi in radianti.

## Prova di sintesi

La derivata descrive variazioni locali, mentre il confronto fra candidati e bordi decide molti problemi globali. Questa prova mette insieme contatto locale, lettura di un tasso e ottimizzazione su un dominio fisico.

## Esercizi


### Esercizio 1. Tangente a una composizione

Trova la tangente a $f(x)=\sqrt{1+x^2}$ in $x=1$.

#### Suggerimento

Trova la quota in $x=1$ e separa la derivata della radice da quella del suo argomento.

#### Soluzione

Il radicando è strettamente positivo. La regola della catena dà $f'(x)=x/\sqrt{1+x^2}$. Poiché $f(1)=\sqrt2$ e $f'(1)=1/\sqrt2$, la tangente è $y=\sqrt2+(x-1)/\sqrt2$.

#### Verifica

Nel rapporto incrementale, razionalizzando otteniamo $(x+1)/(\sqrt{1+x^2}+\sqrt2)$ per $x\ne1$. Il suo limite è $1/\sqrt2$, la pendenza trovata con la regola della catena.

### Esercizio 2. Classificare i punti stazionari

Studia la monotonia di $g(x)=x^3-3x$ e trova gli estremi locali.

#### Suggerimento

Le radici di $g'$ separano intervalli. Leggi il segno di $g'$ prima e dopo ciascuna radice.

#### Soluzione

Si ha $g'(x)=3(x-1)(x+1)$. La derivata è positiva fuori da $[-1,1]$ e negativa in $(-1,1)$. Il grafico cresce fino a $-1$, decresce fino a $1$ e poi cresce. Il massimo locale è $g(-1)=2$, il minimo locale è $g(1)=-2$.

![Il cambio di segno della derivata distingue il massimo locale dal minimo locale.](/figures/lettura-estremi.svg)

#### Verifica

La derivata seconda è $6x$. Vale $-6$ in $-1$, confermando il massimo locale, e $6$ in $1$, confermando il minimo. Le classificazioni concordano con il cambio del segno della derivata prima.

### Esercizio 3. Approssimare il seno con una soglia garantita

Verifica che $P(x)=x-x^3/6$ approssimi $\sin x$ con errore minore di $0{,}0003$ per ogni $x$ in $[-1/2,1/2]$.

#### Suggerimento

Rileggi $P$ come Taylor fino al quarto grado. La quinta derivata del seno è limitata da $1$.

#### Soluzione

Per ogni $x$ della fascia,

$$
|\sin x-P(x)|\le \frac{|x|^5}{120}
\le \frac{(1/2)^5}{120}=\frac{1}{3840}<0{,}0003.
$$

La prima disuguaglianza dà una fascia che si stringe verso zero. La seconda sceglie un unico limite superiore valido in tutto l’intervallo.

![L’errore effettivo è racchiuso tra i due limiti del resto](/figures/bank-fond-resto-seno.svg)

#### Verifica

Nella serie del seno, per $|x|\le1/2$ i termini diminuiscono in modulo perché il rapporto fra due moduli consecutivi è $x^2/((2k+2)(2k+3))$. La stima del resto per serie alternate dà il modulo del primo monomio omesso, $|x|^5/5!$. Per $x<0$ si usa la disparità del seno e del polinomio.

### Esercizio 4. Prova di sintesi · Ordine del contatto e tipo di estremo

Confuta «se $f'(0)=0$, allora $0$ è un estremo». Poi assumi l'espansione $f(x)-f(0)=a x^m+o(x^m)$ con $a\ne0$ e intero $m\ge2$. Spiega come parità e segno determinano il comportamento a destra e a sinistra.

#### Suggerimento

Per $x\ne0$ vicino a zero, raccogli $x^m$ e giustifica perché il coefficiente tra parentesi ha segno costante.

#### Soluzione

La funzione $x^3$ ha derivata nulla in zero e attraversa il livello zero. Per l'espansione data, $f(x)-f(0)=x^m(a+r(x))$ con $r(x)\to0$. Scegli un intorno dove $|r(x)|<|a|/2$. Il fattore $a+r(x)$ ha sempre segno di $a$. Se $m$ è pari, si ha minimo stretto per $a>0$ e massimo stretto per $a<0$. Se $m$ è dispari, la differenza prende segni opposti sui due lati, quindi zero non è un estremo.

#### Verifica

Il controesempio deve soddisfare l'ipotesi. Per la conclusione generale devi controllare il segno del resto in un intorno, oltre a osservare la parità.

### Esercizio 5. Prova di sintesi · Che cosa si legge da un tasso

La figura mostra $f'(t)=t-1$ su $[0,3]$. Stabilisci dove $f$ scende e sale, confronta $f(0)$, $f(1)$ e $f(3)$ e descrivi un'informazione che il grafico non determina. Motiva il confronto con aree orientate.

![Il tasso è una retta crescente che taglia lo zero in t uguale a 1. I triangoli prima e dopo lo zero sono evidenziati.](/figures/sintesi-tasso.svg)

#### Suggerimento

Il segno del tasso determina la monotonia. La differenza tra due quote è l'area orientata sotto il tasso, con unità pari al prodotto delle due scale.

#### Soluzione

Il tasso è negativo su $[0,1)$ e positivo su $(1,3]$, quindi il minimo cade in $t=1$. Il primo triangolo dà $f(1)-f(0)=-1/2$. Il secondo dà $f(3)-f(1)=2$. Segue $f(1)<f(0)<f(3)$. Aggiungere una costante a $f$ conserva la derivata, quindi non si può ricavare la quota assoluta $f(0)$ senza almeno un altro dato.

#### Verifica

Calcola le due basi e altezze, assegna il segno corretto alle aree e confronta gli estremi usando la variazione netta $3/2$.

### Esercizio 6. Prova di sintesi · Una scatola ricavata da una lamiera

Da una lamiera ideale da $12\times 8$ cm si tagliano quattro quadrati uguali e si ripiegano i bordi. Proponi un modello e determina il taglio che massimizza il volume. Spiega perché ogni candidato va confrontato sul dominio fisico e indica un fattore costruttivo che cambierebbe il modello.

#### Suggerimento

Trova le tre dimensioni della scatola a partire dal lato $t$ del taglio. Usa $[0,4]$ come chiusura del dominio e tratta i bordi come volumi degeneri.

#### Soluzione

Il volume è $V(t)=t(12-2t)(8-2t)=96t-40t^2+4t^3$. Per $0<t<4$, i lati della base restano positivi. Gli zeri di $V'=96-80t+12t^2$ sono $(10\pm2\sqrt7)/3$. Solo il minore, circa $1{,}57$ cm, appartiene al dominio. La derivata passa da positiva a negativa in quel punto, mentre entrambi i bordi danno volume nullo. Il massimo è quindi globale. Spessore, raggio di piega e giunzioni modificano le dimensioni interne e possono imporre un taglio minimo costruibile.

#### Verifica

Sostituisci entrambe le radici nell'intervallo prima di decidere. Confronta anche i volumi al bordo e controlla le unità in centimetri cubi.
