---
id: trigonometria-triangoli
area: geometria
title: "Risolvere triangoli e usare coordinate polari"
summary: "Applicare seno e coseno alle misure, distinguere i casi ambigui e passare fra coordinate."
order: 4
prerequisites: ["trigonometria-esponenziali","figure-costruzioni","rette-luoghi-piano"]
aliases: ["teorema dei seni","teorema del coseno","triangolo obliquangolo","coordinate polari","radianti","triangolazione"]
objectives: ["Scegliere fra legge dei seni e legge del coseno","Verificare quando due triangoli soddisfano gli stessi dati","Convertire una posizione fra coordinate polari e cartesiane"]
sources:
  - title: "OpenStax, Precalculus 2e"
    url: "https://openstax.org/books/precalculus-2e/pages/preface"
  - title: "Zanichelli, Matematica di base di Bigatti e Robbiano"
    url: "https://staticmy.zanichelli.it/catalogo/assets/aC7.9788808720139.pdf"
lab: geometry
preset: triangolo
---

## Scegliere la relazione adatta

Indichiamo con $a,b,c$ i lati opposti agli angoli $A,B,C$. Tracciando un'altezza in due modi otteniamo $a/\sin A=b/\sin B=c/\sin C$. La legge dei seni è comoda quando conosci già una coppia lato e angolo opposto.

Se conosci due lati e l'angolo compreso, il teorema del coseno dà il terzo lato. Colloca $A$ nell'origine, un vertice in $(c,0)$ e l'altro in $(b\cos A,b\sin A)$. La distanza al quadrato vale $(b\cos A-c)^2+b^2\sin^2 A=b^2+c^2-2bc\cos A$. Questo dimostra la formula e include Pitagora quando $A=90^\circ$.

## Da distanza e angolo a un punto

In coordinate polari, una coppia $(r,\theta)$ con $r\ge0$ descrive un punto mediante $x=r\cos\theta$ e $y=r\sin\theta$. Il raggio si recupera con $\sqrt{x^2+y^2}$ e l'angolo con un'operazione che tiene conto di entrambi i segni, come $\operatorname{atan2}(y,x)$. I punti con stesso raggio formano una circonferenza. I punti con angolo fisso e raggio variabile appartengono a una semiretta.

Conoscere un lato e un angolo opposto e un altro lato può dare due soluzioni. Una stessa ordinata sul cerchio unitario individua due angoli supplementari, e ciascun angolo candidato va verificato sommando gli angoli interni.

## Esercizi

### Esercizio 1. Lato opposto a sessanta gradi

Due lati misurano $5$ e $7$ e formano un angolo di $60^\circ$. Trova il lato opposto.

#### Suggerimento

I due lati noti formano proprio l'angolo dato. Puoi ricavare direttamente il quadrato della distanza fra i loro estremi.

#### Soluzione

Il teorema del coseno dà $a^2=25+49-2\cdot5\cdot7\cdot(1/2)=39$. Quindi $a=\sqrt{39}\approx6{,}24$. Il valore cade fra la differenza $2$ e la somma $12$, come richiede la disuguaglianza triangolare.

#### Verifica

Colloca gli estremi dei lati in $(5,0)$ e $(7/2,7\sqrt3/2)$. La loro distanza al quadrato è $9/4+147/4=39$. Le coordinate confermano la lunghezza trovata con il teorema del coseno.

### Esercizio 2. Il caso ambiguo

Siano $A=30^\circ$, $a=4$ e $b=6$. Quanti triangoli soddisfano i dati?

#### Suggerimento

Il seno assume lo stesso valore per un angolo e per il suo supplementare. Controlla che entrambi lascino spazio al terzo angolo.

#### Soluzione

Per la legge dei seni $\sin B=b\sin A/a=3/4$. Si ottengono $B_1\approx48{,}59^\circ$ e $B_2\approx131{,}41^\circ$. Entrambi danno $C=180^\circ-A-B>0$. Per costruirli, fissa $A$ nell'origine e disponi $C=(3\sqrt3,3)$ lungo il raggio inclinato di trenta gradi. Il terzo vertice si trova sull'asse orizzontale e deve distare $4$ da $C$. Le ascisse sono $3\sqrt3\pm\sqrt7$, entrambe positive. I due punti producono i due triangoli.

![Il punto C è a distanza tre dall'asse orizzontale. I punti B₁ e B₂ sull'asse distano entrambi quattro da C e formano due triangoli diversi.](/figures/fond-trigonometria-triangoli.svg)

#### Verifica

Usando il teorema del coseno sull'angolo $A$, il lato $c$ soddisfa $c^2-6\sqrt3c+20=0$. Le due radici $3\sqrt3\pm\sqrt7$ sono positive e distinte. Ci sono quindi due possibili lunghezze della base.

### Esercizio 3. Rientrare nel secondo quadrante

Converti il punto $(-3,3\sqrt3)$ in coordinate polari con angolo fra zero e $2\pi$.

#### Suggerimento

Trova prima il raggio con Pitagora. Con il raggio noto, i segni delle due coordinate indicano il quadrante.

#### Soluzione

$r=\sqrt{9+27}=6$. Il coseno deve valere $-1/2$ e il seno $\sqrt3/2$. Il punto sta nel secondo quadrante e l'angolo è $2\pi/3$. La coppia è $(6,2\pi/3)$, che restituisce entrambe le coordinate originali.

#### Verifica

Ricostruendo dal risultato, $6\cos(2\pi/3)=6(-1/2)=-3$ e $6\sin(2\pi/3)=6(\sqrt3/2)=3\sqrt3$. Entrambi i segni e le due lunghezze sono quelli del punto di partenza.
