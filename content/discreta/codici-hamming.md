---
id: "codici-hamming"
area: "discreta"
order: 8.4
title: "Codici lineari e correzione di un errore"
summary: "Costruisci un codice di Hamming a sette bit, interpreta la sindrome e distingui correzione e rilevazione."
prerequisites: ["binario-booleano","euclide-congruenze"]
aliases: ["Hamming","sindrome","SECDED","parità","codici correttori","GF2"]
objectives: ["Codificare quattro bit con tre controlli","Ricavare la posizione errata dalla sindrome","Stabilire i limiti della correzione con più errori"]
sources: [{"title":"MIT OpenCourseWare 6.02, Coping with Bit Errors Using Error Correction Codes","url":"https://ocw.mit.edu/courses/6-02-introduction-to-eecs-ii-digital-communication-systems-fall-2012/1cc286051b660feded4d17650bd21d61_MIT6_02F12_chap05.pdf"}]
---

## Dalla parità a una posizione

Un bit di parità distingue un numero pari di uno da un numero dispari. Se si rovescia un solo bit, il controllo fallisce. Per correggere vogliamo anche sapere **quale** bit è cambiato. Etichettiamo le posizioni da 1 a 7, da sinistra a destra. Le loro scritture binarie su tre cifre sono tutte diverse e nessuna è zero. Costruiamo tre controlli: il controllo di peso 1 somma modulo due le posizioni con bit meno significativo uno, quello di peso 2 le posizioni con il secondo bit uno e quello di peso 4 quelle con il terzo bit uno.

| Peso del controllo | Posizioni che vi partecipano | Posizione del bit di parità |
|---|---|---|
| 1 | 1, 3, 5, 7 | 1 |
| 2 | 2, 3, 6, 7 | 2 |
| 4 | 4, 5, 6, 7 | 4 |

Le posizioni 3, 5, 6 e 7 contengono i dati. Ogni controllo deve restituire zero su una parola valida. Per trovare il bit di parità si fa XOR dei tre dati del suo gruppo. Ripetere l’addizione di uno stesso bit modulo due dà zero, perciò il gruppo completo ha parità pari.

## Perché la sindrome corregge

Sia $H$ la matrice binaria le cui colonne sono le etichette delle posizioni, con righe ordinate secondo i pesi 1, 2 e 4. Le parole del codice formano il nucleo di $H$ sul campo a due elementi. Una parola ricevuta $r=c+e_j$ differisce dalla parola corretta nella sola posizione $j$. Per linearità $Hr=Hc+He_j=0+H_j$. Il vettore dei tre controlli coincide proprio con la colonna che rappresenta la posizione errata. Convertendo i tre esiti in numero, $s=s_1+2s_2+4s_4$, si ottiene $j$. Correggere significa invertire il bit in quella posizione.

Per il messaggio 1011 i quattro dati valgono 1, 0, 1, 1. I controlli richiedono parità 0, 1 e 0 nelle posizioni 1, 2 e 4. La parola inviata è quindi 0110011. Se si inverte la posizione 6, i controlli di peso 2 e 4 cambiano, quello di peso 1 rimane corretto. La sindrome vale $2+4=6$ e indica come recuperare l’originale.

## Distanza minima e limiti

La **distanza di Hamming** conta le posizioni diverse tra due parole. Nessuna colonna è zero e nessuna coppia di colonne coincide. Perciò non esistono parole del codice di peso uno o due. Le colonne 1, 2 e 3 sommate modulo due danno zero, quindi esiste una parola di peso tre. La distanza minima è tre: le sfere di raggio uno attorno alle parole valide sono disgiunte. Due errori possono però portare più vicino a una parola valida diversa.

Un bit ulteriore di parità globale porta la distanza minima a quattro. Nell’ipotesi di al massimo due errori, una sindrome locale non nulla con parità globale alterata indica un errore singolo fra le sette posizioni. Una sindrome locale nulla con parità globale alterata individua il bit globale. Una sindrome locale non nulla e parità globale corretta segnala due errori. Questa è la distinzione operativa fra correzione singola e rilevazione doppia.

## Esercizi

### Esercizio 1. Un bit da localizzare

Arriva la parola 0110001, con la convenzione della tabella. Supponi un solo errore. Calcola la sindrome e recupera il messaggio.

#### Suggerimento

Numerare da sinistra evita di invertire il significato delle posizioni.

#### Soluzione

I gruppi di peso 1, 2 e 4 hanno rispettivamente due, tre e uno bit alti. Gli esiti sono 0, 1 e 1. La posizione errata è 6. Dopo averla invertita si ottiene 0110011. Leggendo 3, 5, 6 e 7 si ritrova 1011.

![Le colonne numerano le posizioni da uno a sette. I punti verdi più grandi mostrano quali controlli osservano ogni bit.](/figures/opera-hamming.svg)

#### Verifica

Sulla parola corretta i tre gruppi contengono rispettivamente due, quattro e due uno. Tutte e tre le parità sono pari.

### Esercizio 2. Due errori si mascherano

Parti da una parola valida e inverti contemporaneamente le posizioni 2 e 5. Che cosa farebbe un decodificatore che presume un solo errore?

#### Suggerimento

Somma con XOR le due colonne della matrice di controllo.

#### Soluzione

Le etichette 010 e 101 danno 111. La sindrome suggerisce la posizione 7. Invertirla lascia una parola diversa dall’originale nelle posizioni 2, 5 e 7. Le tre colonne hanno somma zero, quindi il decodificatore si ferma su un’altra parola valida.

#### Verifica

Aggiungendo un controllo globale di parità, due inversioni lo lasciano invariato. Insieme alla sindrome locale non nulla questo segnala l’errore doppio.

### Esercizio 3. Quanti bit di controllo servono?

Vogliamo proteggere otto bit di dati e distinguere assenza di errore e ogni possibile errore singolo. Qual è il minimo numero di controlli binari consentito dal conteggio?

#### Suggerimento

Con r controlli esistono due alla r sindromi e la parola contiene anche gli r bit di controllo.

#### Soluzione

Serve $2^r\ge 8+r+1$. Per $r=3$ le otto sindromi non bastano ai dodici casi. Per $r=4$ si hanno sedici sindromi per tredici casi. Quattro colonne di parità indipendenti e otto ulteriori colonne distinte non nulle costruiscono un codice abbreviato con la proprietà desiderata.

#### Verifica

Nelle quattro cifre binarie esistono quindici colonne non nulle. Se ne usano dodici e la sindrome zero resta disponibile per l’assenza di errore.
