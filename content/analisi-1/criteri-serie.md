---
id: criteri-serie
area: analisi-1
title: "Criteri di convergenza delle serie"
summary: "Decidere tra confronto, rapporto, radice e alternanza e stimare l'errore di troncamento."
order: 7
prerequisites: ["integrali-serie","limiti-metodi","modelli-progressioni"]
aliases: ["convergenza assoluta","convergenza condizionata","criterio del rapporto","criterio della radice","criterio integrale","Leibniz","resto serie"]
objectives: ["Scegliere un criterio in base alla forma dei termini","Distinguere convergenza assoluta e condizionata","Fissare un numero di termini da una tolleranza"]
sources:
  - title: "Politecnico di Milano, Analisi matematica I"
    url: "https://onlineservices.polimi.it/schedaincarico/schedaincarico/controller/scheda_pubblica/SchedaPublic.do?__pj0=0&__pj1=0dcf738c6df2d453595ccca9a167075e&c_classe=787626&evn_default=evento"
  - title: "OpenStax, Calculus Volume 2"
    url: "https://openstax.org/books/calculus-volume-2/pages/preface"
lab: graph
---

## Termini positivi e confronti

Prima controlla che $a_n\to0$. È una condizione necessaria. La serie armonica mostra che non basta. Per i termini non negativi, se $a_n\le b_n$ da un certo punto in poi e $\sum b_n$ converge, le somme parziali di $\sum a_n$ sono crescenti e limitate, quindi convergono. La serie $\sum n^{-p}$ converge per $p>1$ e diverge per $p\le1$. Per $p>0$ si giustifica confrontando somme e integrali di $x^{-p}$ con rettangoli sopra e sotto il grafico decrescente. Per $p\le0$ fallisce già il limite dei termini.

Per fattoriali o potenze usa il rapporto $|a_{n+1}/a_n|$ o la radice $|a_n|^{1/n}$. Se il limite è minore di uno prevale una geometrica convergente. Se è maggiore di uno i termini non tendono a zero. Se è uno, serve un altro criterio. Nel rapporto, i termini al denominatore devono essere non nulli da un certo indice.

## Serie a segno alterno

Se $b_n\ge0$ decresce a zero, le somme parziali di $\sum(-1)^{n+1}b_n$ si dividono in pari crescenti e dispari decrescenti. Le due famiglie si avvicinano perché la distanza tra due somme consecutive è $b_{n+1}\to0$. Il limite è fra esse, perciò, dopo $N$ termini, l'errore assoluto è al più $b_{N+1}$. Se anche la serie dei moduli converge, la convergenza è assoluta. Nel caso armonico alternato la serie converge e la serie dei moduli diverge, quindi la convergenza è condizionata.

## Esercizi

### Esercizio 1. Scegliere il confronto

Studia $\sum_{n=1}^\infty 1/(n^2+n)$.

#### Suggerimento

Per la convergenza confronta il termine con $1/n^2$. Per il valore osserva che il denominatore è il prodotto di due interi consecutivi.

#### Soluzione

Per ogni $n\ge1$ vale $1/(n^2+n)\le1/n^2$, e la serie maggiorante converge. Qui si può anche trovare la somma. L'identità $1/(n(n+1))=1/n-1/(n+1)$ fa cancellare i termini nelle somme parziali, che valgono $1-1/(N+1)$. Il limite è uno.

#### Verifica

Per esempio, i primi quattro termini sommano $1/2+1/6+1/12+1/20=4/5$. Più in generale, dopo $N$ termini la parte mancante è $1/(N+1)$. Il controllo usa l'indice iniziale uno, da cui parte la cancellazione.

### Esercizio 2. Quante iterazioni bastano

Quanti termini sono sufficienti per approssimare la serie armonica alternata con errore garantito al più $0{,}01$?

#### Suggerimento

Per una serie alternata con moduli decrescenti, qual è il primo termine che non hai incluso dopo $N$ passi?

#### Soluzione

I moduli $1/n$ decrescono a zero. L'errore dopo $N$ termini è al più $1/(N+1)$. Per averlo al più $1/100$ basta $N+1\ge100$, cioè $N\ge99$. La figura mostra il meccanismo di delimitazione nelle prime iterazioni. Il valore limite è $\ln 2$. Infatti la somma parziale è $\int_0^1 \sum_{k=0}^{N-1}(-x)^k\,dx$. La somma geometrica vale $(1-(-x)^N)/(1+x)$ e il termine di resto ha integrale in modulo al più $\int_0^1 x^N\,dx=1/(N+1)$. Rimane $\int_0^1 (1+x)^{-1}\,dx=\ln 2$.

![I punti delle somme parziali pari salgono verso il limite. I punti dispari scendono e il limite resta compreso fra le due sequenze.](/figures/fond-criteri-serie.svg)

#### Verifica

$S_{99}$ e $S_{100}$ differiscono di $1/100$. Una somma è sopra il limite e l'altra sotto, quindi già $S_{99}$ dista dal limite al più $1/100$. Non occorre sapere quanto vale il limite per fare questo controllo.

### Esercizio 3. Potenza contro fattoriale

Studia $\sum_{n=1}^\infty 3^n/n!$.

#### Suggerimento

Nel rapporto fra due termini consecutivi, cancella il fattoriale più corto prima di passare al limite.

#### Soluzione

Il rapporto è $(3^{n+1}/(n+1)!)/(3^n/n!)=3/(n+1)\to0$. Da un certo indice è minore di $1/2$. I termini successivi sono dominati da una geometrica di ragione $1/2$, dunque la serie converge assolutamente.

#### Verifica

Per $n\ge3$ vale $n!\ge6\cdot4^{n-3}$, perché tutti i fattori aggiunti dopo $3!$ sono almeno quattro. Quindi $3^n/n!\le(27/6)(3/4)^{n-3}$. Questa maggiorazione geometrica fornisce un controllo indipendente.
