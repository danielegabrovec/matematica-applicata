# Collana PDF di Matematica applicata

La collana comprende un volume di teoria e un eserciziario per ciascuna delle undici aree del manuale. Le copertine e i metadati riportano autore, edizione e licenza. Ogni PDF ha un indice cliccabile, segnalibri per capitoli e sezioni e numerazione progressiva dal frontespizio. Quando sono disponibili voci di glossario per l’area, il volume di teoria le riunisce in appendice.

I volumi teorici riprendono i capitoli completi con formule, esempi, esercizi svolti, figure e fonti. Gli eserciziari riprendono ogni variante della banca con consegna, richiamo teorico per famiglia, suggerimento, svolgimento, verifica e grafico quando previsto. I grafici parametrici usano il componente dell’app, compresa la scala unitaria comune per le figure che la richiedono. I riferimenti entro lo stesso volume puntano al capitolo. Per gli altri capitoli il testo indica il numero del volume. I collegamenti pubblici alle fonti rimangono cliccabili.

## Generazione locale

Da PowerShell, nella cartella del progetto:

~~~powershell
npm.cmd ci
npm.cmd run content
npx.cmd tsx scripts/volumi.tsx
~~~

Servono Python 3 con i pacchetti pypdf e reportlab e Microsoft Edge installato. Su Windows il comando sceglie Edge per impostazione predefinita. Un altro browser Chromium già installato si può selezionare con la variabile MATEMATICA_VOLUMI_BROWSER, per esempio con il valore chrome. Se Python non contiene i due pacchetti, installali nello stesso ambiente oppure indirizza il comando a un interprete che li contiene.

~~~powershell
python.exe -m pip install pypdf reportlab
$env:MATEMATICA_VOLUMI_PYTHON = 'C:\percorso\python.exe'
~~~

Per rigenerare soltanto una parte della collana, esegui il comando con --mode=teoria oppure --mode=eserciziari. L’archivio viene creato appena sono disponibili tutti i 22 PDF. Con --sample=discreta si generano due volumi ridotti in una cartella temporanea indicata dal comando.

La stampa legge i capitoli in src/generated/chapters.json, le famiglie in src/generated/families.json e le banche per capitolo in public/pratica. Font, formule e figure vengono risolti dai file locali. I risultati finali sono i 22 PDF in release/volumi/ e l’archivio release/Matematica-Applicata-1.2.0-Volumi-PDF.zip. Il comando estrae il testo dei PDF finali per verificare titoli, numeri di pagina, indice, segnalibri e conteggi di consegne, suggerimenti, svolgimenti e verifiche. Verifica anche le destinazioni dei collegamenti e l’integrità dell’archivio.

Per un controllo visivo indipendente puoi convertire una singola pagina in PNG con Poppler:

~~~powershell
pdftoppm -f 5 -l 5 -r 120 -png "release\volumi\05-matematica-discreta-e-algoritmi-teoria.pdf" "controllo-pagina"
~~~
