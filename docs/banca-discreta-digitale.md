# Banca di esercizi per matematica discreta e digitale

Tutti i 9 capitoli di Discreta e gli 11 di Digitale hanno due famiglie originali da 32 varianti. In totale sono 576 esercizi di Discreta e 704 di Digitale. Ogni variante comprende consegna, suggerimento, svolgimento, verifica ragionata e una risposta numerica. Il richiamo teorico è comune alle varianti che condividono lo stesso metodo. Le cifre cambiano fra le istanze in modo riproducibile.

Cinque famiglie hanno un grafico calcolato sugli stessi dati della soluzione, per 160 figure parametriche. I grafici illustrano i costi per livello in una ricorrenza, il minimo di gettoni per importo, l’effetto della ripetizione di un ciclo negativo, il transitorio RC e il limite di Amdahl. I due capitoli approfonditi conservano figure vettoriali proprie.

| Area | Approfondimento nel capitolo | Cosa si verifica |
| --- | --- | --- |
| Discreta | Dipendenze, ordinamento topologico e cammini con costi negativi | Equivalenza per mutua raggiungibilità, algoritmo di Kosaraju, correttezza della scelta in ordine inverso di fine, DAG condensato calcolato su sei vertici. |
| Digitale | Gerarchia di memoria, cache e parallelismo | Miss obbligatori, di capacità e di conflitto, traccia di due cache a pari capacità, quattro conflitti evitati e confronto in nanosecondi con un costo di hit diverso. |

La prova in src/practice/computing.test.ts verifica l’unicità delle 1.280 consegne, la copertura per capitolo, la presenza dei quattro blocchi di ogni variante, il rendering delle formule e i valori finiti dei grafici. Confronta inoltre il primo risultato di ciascuna famiglia con un calcolo indipendente e copre alcuni casi limite, fra cui cammini a pari costo, sovrapposizione di impulsi e accessi disallineati.

Le ipotesi dei modelli sono esplicite nelle consegne. I conti di timing usano un clock ideale comune, il confronto delle cache usa letture sequenziali e memoria inizialmente vuota, la potenza CMOS considera il contributo dinamico. Gli esercizi che richiedono più risultati permettono di controllare uno scalare e mostrano gli altri passaggi nella soluzione.

Gli indici di riferimento e la mappa di copertura del manuale sono raccolti in [Indici di discreta, digitale e architettura](indici-discreta-digitale.md).
