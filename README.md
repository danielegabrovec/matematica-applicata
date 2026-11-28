# Matematica Applicata

Manuale e laboratorio desktop offline in italiano per informatica, intelligenza artificiale e robotica. **Autore: Daniele Gabrvoec.** L’edizione 1.1.0 contiene **85 capitoli**, **231 esercizi con soluzione**, **58 figure didattiche originali** e **5 laboratori**. Si può iniziare con la divisione tra interi e arrivare a una pipeline RISC-V, a un classificatore o alla cinematica di un braccio.

![Schermata della panoramica con i percorsi e la superficie matematica esplorabile](preview/Matematica-Applicata.png)

## Avviare su Windows 11 x64

| Distribuzione | Uso |
|---|---|
| [Installer Windows x64](https://github.com/danielegabrovec/matematica-applicata/releases/download/v1.1.0/Matematica-Applicata-1.1.0-Windows-x64.exe) | Avvia il file e scegli la cartella di installazione. Successivamente apri **Matematica Applicata** dal menu Start. |
| [Eseguibile portatile](https://github.com/danielegabrovec/matematica-applicata/releases/download/v1.1.0/Matematica-Applicata-Portatile.exe) | Avvia direttamente il file. I progetti e l’avanzamento sono conservati nel profilo locale del computer. |
| [Impronte SHA-256](https://github.com/danielegabrovec/matematica-applicata/releases/download/v1.1.0/SHA256SUMS.txt) | Confronta l’impronta del download con quella corrispondente nella release. |

Entrambi gli eseguibili includono Chromium, formule, caratteri, figure e motori di calcolo. Sul computer del lettore basta uno dei due file. L’installazione e lo studio funzionano offline. Gli eseguibili di questa edizione sono distribuiti senza firma digitale.

~~~powershell
Get-FileHash .\Matematica-Applicata-1.1.0-Windows-x64.exe -Algorithm SHA256
~~~

## Studiare e ripassare

- **Inizia dalle basi** apre il capitolo sulle frazioni. Alla visita successiva **Riprendi lo studio** riapre l’ultimo capitolo. I percorsi Fondamenti, Informatica, AI e Robotica collegano le materie; l’indice completo lascia scegliere liberamente.
- **Ctrl+K** cerca capitoli, teoria, formule, figure, esercizi e soluzioni per testo o simbolo, ad esempio `∇`, `\nabla` o «gradiente». Le anteprime delle soluzioni lasciano nascosto il risultato.
- Nell’**Eserciziario** scegli materia e argomento, oppure limita i risultati ai problemi con soluzione illustrata. Apri prima il quesito, prova a risolverlo, poi consulta lo svolgimento. **Segna come ripassato** aggiorna il filtro di avanzamento.
- Nel lettore puoi ingrandire una figura, cambiare la dimensione del testo, consultare i prerequisiti e aggiungere il capitolo ai preferiti. Premi **Esc** per chiudere una figura ingrandita o la ricerca.
- I laboratori salvano automaticamente i progetti sul dispositivo. **Esporta JSON** e **Importa JSON** permettono di portarli su un altro computer. L’importazione crea una copia. Nel lettore trovi anche **Apri una copia nel laboratorio**.

## Contenuti

| Materia | Capitoli | Esercizi svolti |
|---|---:|---:|
| [Matematica di base](content/basi) | 12 | 44 |
| [Geometria e trigonometria](content/geometria) | 5 | 12 |
| [Analisi I](content/analisi-1) | 8 | 22 |
| [Algebra lineare](content/algebra-lineare) | 7 | 18 |
| [Matematica discreta e algoritmi](content/discreta) | 8 | 22 |
| [Analisi II ed equazioni differenziali](content/analisi-2) | 8 | 20 |
| [Probabilità e statistica](content/probabilita) | 6 | 15 |
| [Calcolo numerico, ottimizzazione e segnali](content/numerico) | 8 | 19 |
| [Logica digitale e architettura](content/digitale) | 10 | 25 |
| [Matematica per l’AI](content/ai) | 7 | 19 |
| [Matematica per la robotica](content/robotica) | 6 | 15 |

Gli indici dei tre manuali indicati, insieme ad altri indici editoriali e universitari, sono messi in corrispondenza con le lezioni. Ogni confronto documenta anche la profondità raggiunta. Le stesse schede sono consultabili offline da **Informazioni e licenze**.

- [Fondamenti, geometria, analisi e algebra lineare](docs/indici-fondamenti.md)
- [Discreta, circuiti digitali e architettura dei calcolatori](docs/indici-discreta-digitale.md)
- [Calcolo numerico, segnali, statistica, AI e robotica](docs/indici-applicazioni.md)

## Laboratori

| Laboratorio | Cosa puoi fare |
|---|---|
| Grafici 2D e 3D | Traccia più funzioni o superfici, varia parametri e dominio, misura una secante, esplora sezioni e curve di livello. La superficie di copertina si apre come modello modificabile. |
| Geometria dinamica | Sposta punti, interseca rette e circonferenze, costruisci vettori, rette e piani nello spazio. |
| Calcolo e dati | Usa frazioni esatte e conversioni di unità, risolvi sistemi, calcola decomposizioni, approssima derivate e integrali, analizza campioni e regressioni da CSV. |
| Circuiti digitali | Collega ingressi, porte, multiplexer, sonde e flip-flop. Costruisci il sommatore, avanza il clock, leggi le tabelle di verità e verifica le sequenze di prova con i diagrammi temporali. |
| Robotica 3D | Configura giunti e limiti, confronta le pose di un braccio, esplora il Jacobiano, l’inversa e le traiettorie. |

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

## Modificare una lezione

Apri un file Markdown in `content/`. Il frontmatter YAML identifica il capitolo, i prerequisiti, gli obiettivi, le fonti e l’eventuale laboratorio. Le formule possono usare LaTeX. Sotto `## Esercizi` ogni `### Esercizio …` richiede una `#### Soluzione`. Si possono aggiungere `#### Suggerimento` e `#### Verifica`. Le figure SVG in `public/figures/` si richiamano con `![descrizione della figura](/figures/nome.svg)`. Il comando `npm run content` valida dati, formule, rimandi, figure e soluzioni prima di costruire il catalogo e l’indice di ricerca.

## Licenze e attribuzioni

Il codice originale è distribuito con [licenza MIT](LICENSE). Testi e diagrammi didattici originali sono distribuiti con [CC BY 4.0](LICENSE-CONTENUTI.txt). Le [note legali e sui dati locali](NOTICE.md) descrivono attribuzione, licenze delle dipendenze e salvataggio. Per una correzione, apri una [segnalazione](https://github.com/danielegabrovec/matematica-applicata/issues) indicando capitolo, passaggio interessato e, per i laboratori, i dati con cui riprodurre il risultato.
