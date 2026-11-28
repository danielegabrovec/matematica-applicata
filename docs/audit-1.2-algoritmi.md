# Matematica discreta e algoritmi su grafi

Gli otto capitoli di discreta contenevano 22 esercizi con soluzione. La revisione ha aggiunto un suggerimento mirato e una verifica a tutti e 22. Ha anche ampliato le lezioni fondative di logica, induzione e grafi e aggiunto il capitolo su ordinamento topologico e costi negativi. Il totale è ora di nove capitoli e 28 esercizi con suggerimento, soluzione e verifica.

## Fonti dell’audit

- L’indice di Piacentini Cattaneo ha guidato la verifica di logica, relazioni, ordine, induzione, combinatoria, divisibilità e grafi. La revisione inserisce la tabella di verità, un confronto fra implicazione e conversa, un esempio di conteggio doppio e un’induzione forte con più casi iniziali. [Indice Zanichelli](https://staticmy.zanichelli.it/catalogo/assets/aC3.9788808068132.pdf)
- L’indice di Rosen include strutture discrete, algoritmi, tecniche di conteggio, relazioni, grafi, alberi, algebra booleana e modelli di calcolo. Il percorso locale sviluppa queste idee nelle lezioni di discreta e rinvia probabilità discreta e algebra booleana alle rispettive materie. [Indice McGraw Hill](https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html)
- L’indice di Cormen, Leiserson, Rivest e Stein separa rappresentazioni, BFS, DFS, ordinamento topologico, alberi ricoprenti e cammini minimi. Le lezioni MIT OpenCourseWare esplicitano l’ordine di studio fra BFS, DFS, cammini pesati, Bellman–Ford e Dijkstra. Per il percorso pratico sono stati aggiunti il confronto visuale fra numero di archi e costo e un controesempio con peso negativo. [Indice MIT Press, quarta edizione](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/4e_toc.pdf) · [MIT OpenCourseWare, lezioni 9–13](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)

## Laboratorio

| Modello | Cosa si può verificare |
| --- | --- |
| Pochi archi o poco peso | BFS sceglie A → B con un arco di peso 8. Dijkstra migliora il costo attraverso C da 8 a 5. |
| Visita e vertice isolato | BFS visita per livelli e raggiunge E attraverso C. DFS segue da A il ramo B, D, E. F è irraggiungibile. |
| Pesi zero e parità di costo | Una connessione di peso zero e distanze uguali mettono alla prova la priorità. A parità di peso il primo predecessore resta valido. |
| Grafo vuoto | Aggiunta, rinomina e spostamento dei vertici, inserimento e modifica dei pesi, rimozione di archi e selezione di partenza e destinazione. |

La traccia include inizializzazione, ingresso o estrazione di un vertice, esame di un arco, aggiornamento, chiusura della lista di adiacenza e fine. Il lettore può tornare indietro, saltare a un passo qualsiasi o visualizzare il risultato della visita completa. In DFS la distanza in tabella è la profondità nell’albero prodotto dalla visita. In Dijkstra un cammino verso una destinazione ancora in frontiera è provvisorio.

Convenzioni del laboratorio. I nomi dei vertici sono univoci. I pareggi si risolvono nell’ordine dei vertici nel progetto. I limiti sono 18 vertici, 60 archi e pesi interi da −9999 a 9999. Sono ammessi cappi e coppie di archi opposti nei grafi orientati. Dijkstra richiede pesi non negativi. Il file JSON del progetto conserva grafo, layout, algoritmo, partenza e destinazione. La traccia si ricostruisce dal progetto.

Il nuovo capitolo spiega Kahn, cammini in un DAG e Bellman–Ford con esercizi verificabili a mano. La simulazione interattiva copre BFS, DFS e Dijkstra. La revisione di Kosaraju tratta anche componenti fortemente connesse e condensazione. Flussi, abbinamenti e cammini fra tutte le coppie restano approfondimenti distinti.

## Riscontro su formulario e controlli numerici

Sono state ricalcolate tutte le 43 risposte dei controlli a partire dai testi degli esercizi e, dove necessario, dalla definizione introdotta nel capitolo. I risultati corrispondono ai valori attesi. Il transitorio RC ammette l’arrotondamento ai centesimi. Le altre risposte accettano frazioni o decimali esatti equivalenti.

Le 27 schede del formulario sono state verificate per formula, condizioni ed esempio. Sono stati precisati, fra gli altri, i due denominatori impliciti nella formula di Bayes, l’esistenza dei coefficienti di Bézout, il campo degli indici nella convoluzione, la differenziabilità usata per gradiente e Jacobiano e il modello di misura della correzione di Kalman.
