# Matematica Applicata

Manuale e laboratorio desktop offline in italiano per informatica, intelligenza artificiale e robotica. **Autore: Daniele Gabrovec.** L’edizione 0.1.0 comprende **102 capitoli, 6.920 esercizi con svolgimento e 8 laboratori**. I 328 problemi dei capitoli comprendono 11 prove di sintesi con 33 problemi aperti. Altri 6.592 esercizi sono varianti di 206 serie parametriche, con dati, passaggi e verifiche propri. I capitoli presentano 98 figure statiche originali. In 704 varianti anche il grafico è calcolato dai dati del quesito.

![Schermata della panoramica con i percorsi e la superficie matematica esplorabile](preview/Matematica-Applicata.png)

## Avviare su Windows 11 x64

| Distribuzione | Uso |
|---|---|
| [Installer Windows x64](https://github.com/danielegabrovec/matematica-applicata/releases/download/v0.1.0/Matematica-Applicata-0.1.0-Windows-x64.exe) | Avvia il file e scegli la cartella di installazione. Successivamente apri **Matematica Applicata** dal menu Start. |
| [Eseguibile portatile](https://github.com/danielegabrovec/matematica-applicata/releases/download/v0.1.0/Matematica-Applicata-Portatile.exe) | Avvia direttamente il file. I progetti e l’avanzamento sono conservati nel profilo locale del computer. |
| [Collana completa in PDF](https://github.com/danielegabrovec/matematica-applicata/releases/download/v1.2.0/Matematica-Applicata-1.2.0-Volumi-PDF.zip) | Estrai l’archivio per leggere offline gli 11 volumi di teoria e gli 11 eserciziari con consegne, suggerimenti, svolgimenti e verifiche. |
| [Impronte SHA-256](https://github.com/danielegabrovec/matematica-applicata/releases/download/v0.1.0/SHA256SUMS.txt) | Confronta l’impronta del download con quella corrispondente nella release. |

Entrambi gli eseguibili includono Chromium, formule, caratteri, figure e motori di calcolo. Sul computer del lettore basta uno dei due file. L’installazione e lo studio funzionano offline. Gli eseguibili di questa edizione sono distribuiti senza firma digitale.

~~~powershell
Get-FileHash .\Matematica-Applicata-0.1.0-Windows-x64.exe -Algorithm SHA256
~~~

## Studiare e ripassare

- **Inizia dalle basi** apre il capitolo sulle frazioni. Alla visita successiva **Riprendi lo studio** riapre l’ultimo capitolo. I percorsi Fondamenti, Informatica, AI e Robotica collegano le materie; l’indice completo lascia scegliere liberamente.
- **Ctrl+K** cerca capitoli, teoria, formule, figure, esercizi e soluzioni per testo o simbolo, ad esempio `∇`, `\nabla` o «gradiente». Le anteprime delle soluzioni lasciano nascosto il risultato.
- Nell’**Eserciziario** scegli materia e argomento, oppure limita i risultati ai problemi con soluzione illustrata. Apri prima il quesito, prova a risolverlo, poi consulta lo svolgimento. **Segna come ripassato** aggiorna il filtro di avanzamento.
- Apri **Prova nel quaderno** per conservare i passaggi accanto a ciascun esercizio. Per le 116 domande dei capitoli e le 4.576 varianti con **Controllo numerico**, prova un numero decimale o una frazione. Il filtro **Con i miei tentativi** riunisce il lavoro svolto. Puoi esportarlo in testo semplice.
- Nelle **Serie di allenamento** scegli materia, capitolo e difficoltà e passa fra le 32 varianti del metodo. Dalle **Schede di prova** estrai 4, 8, 12 o 20 quesiti. Il seme e i filtri rendono riproducibile la scheda nella stessa edizione. La stampa può includere gli svolgimenti.
- Nell’**Indice completo** apri il **Glossario e indice analitico**. Le 66 definizioni con esempio sono affiancate dall’indice alfabetico dei termini di tutti i capitoli.
- Il **Formulario** raccoglie 27 schede con ipotesi, formula, esempio e collegamento al paragrafo di teoria. La ricerca accetta anche simboli come ∇. Dal fondo del capitolo scegli **Stampa capitolo** e decidi se includere suggerimenti e soluzioni.
- Nel lettore puoi ingrandire una figura, cambiare la dimensione del testo, consultare i prerequisiti e aggiungere il capitolo ai preferiti. Premi **Esc** per chiudere una figura ingrandita o la ricerca.
- I laboratori salvano automaticamente i progetti sul dispositivo. **Esporta JSON** e **Importa JSON** permettono di portarli su un altro computer. L’importazione crea una copia. Nel lettore trovi anche **Apri una copia nel laboratorio**.

## Contenuti

| Materia | Capitoli | Problemi dei capitoli | Serie | Varianti svolte |
|---|---:|---:|---:|---:|
| [Matematica di base](content/basi) | 15 | 57 | 30 | 960 |
| [Geometria e trigonometria](content/geometria) | 6 | 19 | 12 | 384 |
| [Analisi I](content/analisi-1) | 10 | 32 | 20 | 640 |
| [Algebra lineare](content/algebra-lineare) | 9 | 28 | 18 | 576 |
| [Matematica discreta e algoritmi](content/discreta) | 10 | 34 | 20 | 640 |
| [Analisi II ed equazioni differenziali](content/analisi-2) | 10 | 30 | 20 | 640 |
| [Probabilità e statistica](content/probabilita) | 7 | 23 | 14 | 448 |
| [Calcolo numerico, ottimizzazione e segnali](content/numerico) | 9 | 26 | 18 | 576 |
| [Logica digitale e architettura](content/digitale) | 11 | 31 | 22 | 704 |
| [Matematica per l’AI](content/ai) | 8 | 26 | 17 | 544 |
| [Matematica per la robotica](content/robotica) | 7 | 22 | 15 | 480 |

Il [repertorio completo](docs/repertorio.md) dà gli stessi conteggi per ciascuno dei 102 capitoli. Sono disponibili anche l’[indice delle prove di sintesi](docs/prove-di-sintesi.md) e la [guida allo studio](docs/guida-studio.md).

Gli indici dei tre manuali indicati, insieme ad altri indici editoriali e universitari, sono messi in corrispondenza con le lezioni. Ogni confronto documenta anche la profondità raggiunta. Le stesse schede sono consultabili offline da **Informazioni e licenze**.

- [Fondamenti, geometria, analisi e algebra lineare](docs/indici-fondamenti.md)
- [Discreta, circuiti digitali e architettura dei calcolatori](docs/indici-discreta-digitale.md)
- [Calcolo numerico, segnali, statistica, AI e robotica](docs/indici-applicazioni.md)

La [revisione della versione 1.2](docs/audit-1.2.md) descrive i capitoli aggiunti, le lacune riscontrate nella versione precedente, i controlli sui risultati e i limiti degli strumenti.

## Laboratori

| Laboratorio | Cosa puoi fare |
|---|---|
| Grafici 2D e 3D | Traccia più funzioni o superfici, varia parametri e dominio, misura una secante, esplora sezioni e curve di livello. La superficie di copertina si apre come modello modificabile. |
| Geometria dinamica | Sposta punti, interseca rette e circonferenze, costruisci vettori, rette e piani nello spazio. |
| Calcolo e dati | Usa frazioni esatte e conversioni di unità, risolvi sistemi, calcola decomposizioni, approssima derivate e integrali, analizza campioni e regressioni da CSV con istogrammi, retta dei minimi quadrati e grafico dei residui. |
| Equazioni differenziali | Scrivi $y'=f(t,y)$, imposta dato iniziale e passo e confronta Eulero, Heun e RK4 con una curva di riferimento. Esporta traiettorie e tabella. |
| Algoritmi su grafi | Costruisci un grafo, cambia i pesi, segui coda o pila e confronta BFS, DFS e Dijkstra. Salva lo schema SVG e il progetto JSON. |
| Processore passo per passo | Scrivi un programma con 11 istruzioni RV32I, osserva la codifica a 32 bit ed esegui avanti o indietro seguendo PC, registri e memoria. |
| Circuiti digitali | Collega ingressi, porte, multiplexer, sonde e flip-flop. Costruisci il sommatore, avanza il clock, leggi le tabelle di verità e verifica le sequenze di prova con i diagrammi temporali. |
| Robotica 3D | Configura giunti e limiti, confronta le pose di un braccio, esplora il Jacobiano, l’inversa e le traiettorie. |

![Confronto dei cammini su un grafo pesato](preview/Algoritmi-su-grafi.png)

![Una soluzione illustrata ingrandita nel lettore](preview/Soluzione-illustrata.png)

## Sviluppo e collaudo

Sono stati usati Node.js 24 e npm. Il progetto usa Electron, React, TypeScript, Vite, KaTeX, MiniSearch, IndexedDB e Three.js. Per il primo scaricamento delle dipendenze e per la prima compilazione dell’installer serve una connessione.

~~~powershell
git clone https://github.com/danielegabrovec/matematica-applicata.git
cd matematica-applicata
npm ci
npm run dev
~~~

Per i controlli e la build desktop esegui dalla cartella del progetto:

~~~powershell
npm run build
npm test
npm run test:e2e
npm run dist:win
~~~

Il collaudo browser usa Microsoft Edge installato sul computer. Il comando `dist:win` produce installer e portatile in `release/`. Per avviare Electron in sviluppo, esegui `npm run build` e `npm run desktop`. Per provare la build distribuita con rete bloccata nel renderer e un profilo di test separato:

~~~powershell
$profiloTest = Join-Path $env:TEMP ('Matematica-smoke-' + [guid]::NewGuid().ToString('N'))
npm run test:e2e -- "release/win-unpacked/Matematica Applicata.exe" $profiloTest
~~~

Il test verifica navigazione, lettura, figure, ricerca, ripasso, calcoli, laboratori, importazione di un file errato, esportazione e ripristino dopo riavvio. La verifica automatica su GitHub usa un runner Windows. A ogni pubblicazione, un secondo runner scarica l’installer della release, verifica la sua impronta SHA-256, esegue l’installazione silenziosa e collauda l’app installata con il traffico in uscita bloccato.

## Rigenerare la collana PDF

I 22 volumi sono distribuiti anche come [archivio della release](https://github.com/danielegabrovec/matematica-applicata/releases/download/v1.2.0/Matematica-Applicata-1.2.0-Volumi-PDF.zip). Per generarli dai sorgenti dopo la build, usa `npm run volumi`. L’esportazione usa Microsoft Edge, Python, pypdf e ReportLab. Dipendenze, comandi per un singolo campione, indici e verifiche sono descritti nella [guida alla generazione dei PDF](docs/volumi.md).

## Modificare una lezione

Apri un file Markdown in `content/`. Il frontmatter YAML identifica il capitolo, i prerequisiti, gli obiettivi, le fonti e l’eventuale laboratorio. Le formule possono usare LaTeX. Sotto `## Esercizi` ogni `### Esercizio …` richiede una `#### Soluzione`. Per ogni esercizio aggiungi un `#### Suggerimento` prima dello svolgimento e una `#### Verifica` dopo. Le domande numeriche di autoverifica sono in `content/controlli.json`, le schede del formulario in `content/formulario.json`. Le figure SVG in `public/figures/` si richiamano con `![descrizione della figura](/figures/nome.svg)`. Il comando `npm run content` valida dati, formule, rimandi, figure e soluzioni prima di costruire il catalogo e l’indice di ricerca.

Le famiglie in `src/practice/` descrivono i problemi parametrici. La build genera 32 consegne stabili per ciascuna famiglia e respinge duplicati, riferimenti assenti, risposte illeggibili e figure con coordinate non finite. Con `npm run repertorio` si rigenera la tabella dei contenuti per capitolo.

## Licenze e attribuzioni

Il codice originale è distribuito con [licenza MIT](LICENSE). Testi e diagrammi didattici originali sono distribuiti con [CC BY 4.0](LICENSE-CONTENUTI.txt). Le [note legali e sui dati locali](NOTICE.md) descrivono attribuzione, licenze delle dipendenze e salvataggio. Per una correzione, apri una [segnalazione](https://github.com/danielegabrovec/matematica-applicata/issues) indicando capitolo, passaggio interessato e, per i laboratori, i dati con cui riprodurre il risultato.
