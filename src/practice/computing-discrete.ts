import type { Family } from './types'
import { answer, binary, binomial, exerciseFamily, tex } from './computing-shared'

export const discretePractice: Family[] = [
  exerciseFamily('disc-quantificatore-soglia', 'logica-dimostrazioni', 'Negare un universale e costruire un controesempio', 'Base',
    'Negare un enunciato universale richiede un esistenziale con il predicato negato. Per confutare l’universale basta esibire un solo valore del dominio.',
    (i) => {
      const c = i + 2
      const p = 2 * c + 1
      return {
        statement: `Come si nega «Per ogni intero ${tex('x')} tra ${c} e ${c + 4} inclusi, ${tex('2x<' + p)}»? Trova il minimo controesempio.`,
        hint: `Se ${tex('2x<' + p)} è falso, qual è la disuguaglianza opposta con l’uguaglianza compresa?`,
        solution: `La negazione è «Esiste un intero ${tex('x')} tra ${c} e ${c + 4} tale che ${tex('2x\\ge ' + p)}». Dividendo per 2 si ottiene ${tex('x\\ge ' + (c + 1) + '-\\tfrac12')}. Il primo intero che soddisfa questa soglia ed è nel dominio è ${c + 1}.`,
        verification: `Al confine inferiore ${tex('2\\cdot ' + c + '=' + 2 * c + '<' + p)}, mentre ${tex('2\\cdot ' + (c + 1) + '=' + (2 * c + 2) + '\\ge ' + p)}. Poiché il dominio parte da ${c}, questo è anche il minimo.`,
        answer: answer('Minimo controesempio', c + 1, 'Prendi il primo intero almeno pari alla metà del termine noto.'),
      }
    }),
  exerciseFamily('disc-implicazione-multipli', 'logica-dimostrazioni', 'Verità, conversa e contropositiva tra divisibilità', 'Intermedio',
    'L’implicazione è equivalente alla sua contropositiva. La conversa si ottiene scambiando le proposizioni e può avere valore di verità diverso.',
    (i) => {
      const d = 2 + i % 8
      const q = 2 + Math.floor(i / 8)
      const m = d * q
      return {
        statement: `Sugli interi, valuta l’implicazione «Se ${tex(m + '\\mid n')}, allora ${tex(d + '\\mid n')}». Scrivi conversa e contropositiva e, se la conversa è falsa, trovane il minimo controesempio positivo.`,
        hint: `Nell’ipotesi originaria scrivi ${tex('n=' + m + 'k')}. Per la conversa prova il primo multiplo positivo di ${d}.`,
        solution: `L’implicazione è vera. Infatti ${tex('n=' + m + 'k=' + d + '(' + q + 'k)')} con ${tex(q + 'k')} intero. La contropositiva «se ${tex(d + '\\nmid n')}, allora ${tex(m + '\\nmid n')}» è quindi vera. La conversa «se ${tex(d + '\\mid n')}, allora ${tex(m + '\\mid n')}» è falsa perché applicata a ${tex('n=' + d)} ha antecedente vero e conseguente falso.`,
        verification: `Il quoziente ${tex(d + '/' + m + '=1/' + q)} non è intero. Gli interi positivi minori di ${d} non sono multipli di ${d}, quindi non possono confutare la conversa.`,
        answer: answer('Controesempio positivo minimo', d, 'Cerca il primo intero positivo divisibile per l’antecedente della conversa.'),
      }
    }),
  exerciseFamily('disc-classi-intervallo', 'relazioni-ordini-reticoli', 'Contare gli elementi di una classe di equivalenza', 'Base',
    'La relazione di congruenza modulo un intero positivo è di equivalenza. Le sue classi sono caratterizzate da un resto e gli elementi di ogni classe formano una progressione aritmetica.',
    (i) => {
      const m = 4 + i % 8
      const r = 1 + (i % 3)
      const q = 3 + Math.floor(i / 8)
      const upper = r + m * q + m - 2
      const values = Array.from({ length: q + 1 }, (_, k) => r + m * k)
      return {
        statement: `Sull’insieme ${tex('\\{0,\\ldots,' + upper + '\\}')}, due interi sono equivalenti se hanno lo stesso resto modulo ${m}. Elenca gli elementi della classe di ${r} e calcolane la cardinalità.`,
        hint: `Ogni rappresentante ha forma ${tex(r + '+' + m + 'k')}. Usa i due estremi del dominio per delimitare ${tex('k')}.`,
        solution: `Il primo valore è ${r}. Il massimo indice intero è ${tex('\\lfloor(' + upper + '-' + r + ')/' + m + '\\rfloor=' + q)}. Gli indici da 0 a ${q} danno ${values.join(', ')}. La cardinalità è ${q + 1}.`,
        verification: `La differenza tra elementi consecutivi è ${m}. Il valore precedente sarebbe ${r - m} e quello successivo ${r + m * (q + 1)}, entrambi fuori dal dominio.`,
        answer: answer('Cardinalità della classe', q + 1, 'Conta anche l’indice zero.'),
      }
    }),
  exerciseFamily('disc-reticolo-divisori', 'relazioni-ordini-reticoli', 'Estremi nel reticolo della divisibilità', 'Intermedio',
    'Nell’ordine di divisibilità tra interi positivi, l’infimo è il MCD e il supremo è il mcm. Per il mcm si può usare il prodotto diviso per il MCD.',
    (i) => {
      const k = 2 + i
      const p = 2 + i % 4
      const a = k * p
      const b = k * (p + 1)
      const join = k * p * (p + 1)
      return {
        statement: `Nell’insieme ordinato degli interi positivi per divisibilità, trova l’infimo e il supremo di ${a} e ${b}. Spiega perché ogni altro maggiorante è sopra il supremo.`,
        hint: `Comincia da ${tex(b + '-' + a)}: ogni divisore comune deve dividere questa differenza.`,
        solution: `La differenza è ${k} e ${k} divide entrambi i numeri. Quindi il massimo divisore comune e l’infimo coincidono con ${k}. I fattori residui ${p} e ${p + 1} sono consecutivi e coprimi. Un multiplo comune deve dunque essere un multiplo di ${tex(k + '\\cdot ' + p + '\\cdot ' + (p + 1) + '=' + join)}. Questo numero è il supremo.`,
        verification: `Dividendo ${join} per ${a} e per ${b} si ottengono rispettivamente ${p + 1} e ${p}. Il prodotto degli estremi è ${k * join}, uguale a ${tex(a + '\\cdot ' + b)}.`,
        answer: answer('Supremo nell’ordine di divisibilità', join, 'Tolto il fattore comune, i fattori rimasti sono coprimi.'),
      }
    }),
  exerciseFamily('disc-induzione-termini-dispari', 'induzione-combinatoria', 'Dimostrare e usare la somma dei dispari', 'Base',
    'Una dimostrazione per induzione contiene un caso base e un passo generale. Se una somma da 1 a n è nota, una somma su un intervallo si ricava sottraendo due somme iniziali.',
    (i) => {
      const n = i + 5
      const m = 2 + i % 4
      const sum = n * n - (m - 1) * (m - 1)
      return {
        statement: `Dimostra per induzione che ${tex('\\sum_{j=1}^{n}(2j-1)=n^2')}. Usa il risultato per calcolare ${tex('\\sum_{j=' + m + '}^{' + n + '}(2j-1)')}.`,
        hint: `Nel passo induttivo il termine successivo è ${tex('2(n+1)-1')}. Per il calcolo togli tutti gli indici minori di ${m}.`,
        solution: `Per ${tex('n=1')} la somma vale 1. Aggiungendo ${tex('2n+1')} all’ipotesi ${tex('n^2')} si ottiene ${tex('n^2+2n+1=(n+1)^2')}, che chiude il passo. La somma richiesta è ${tex(n + '^2-' + (m - 1) + '^2=' + n * n + '-' + (m - 1) ** 2 + '=' + sum)}.`,
        verification: `I ${n - m + 1} addendi sono in progressione aritmetica. La media tra primo (${2 * m - 1}) e ultimo (${2 * n - 1}) è ${n + m - 1}, per un prodotto di ${sum}.`,
        answer: answer('Somma sull’intervallo', sum, 'Il prefisso da sottrarre termina appena prima del primo indice richiesto.'),
      }
    }),
  exerciseFamily('disc-combinazioni-sponsor', 'induzione-combinatoria', 'Contare gruppi con almeno un referente', 'Intermedio',
    'Le combinazioni contano gruppi senza ordine. Se un vincolo richiede almeno un membro di una categoria, spesso conviene sottrarre il caso in cui quella categoria è assente.',
    (i) => {
      const n = 8 + i % 8
      const r = 2 + Math.floor(i / 8)
      const k = 3 + i % 2
      const total = binomial(n, k)
      const excluded = binomial(n - r, k)
      const cases = Array.from({ length: Math.min(r, k) }, (_, j) => binomial(r, j + 1) * binomial(n - r, k - j - 1))
      return {
        statement: `Tra ${n} persone, ${r} sono referenti. Quanti gruppi distinti di ${k} persone contengono almeno un referente?`,
        hint: `Conta tutti i gruppi, poi conta quelli che puoi comporre con le sole ${n - r} persone non referenti.`,
        solution: `I gruppi possibili sono ${tex('\\binom{' + n + '}{' + k + '}=' + total)}. Quelli senza referenti sono ${tex('\\binom{' + (n - r) + '}{' + k + '}=' + excluded)}. Per differenza restano ${total - excluded} gruppi validi.`,
        verification: `Separando i gruppi per numero esatto di referenti, da 1 a ${cases.length}, si ottengono ${cases.join(' + ')} gruppi, di nuovo ${total - excluded}.`,
        answer: answer('Gruppi distinti', total - excluded, 'Sottrai il complemento e non contare l’ordine di selezione.'),
      }
    }),
  exerciseFamily('disc-euclide-bezout', 'euclide-congruenze', 'MCD e coefficienti di Bézout', 'Intermedio',
    'La divisione euclidea lascia invariato il MCD tra divisore e resto. Riscrivendo le identità delle divisioni dal basso verso l’alto si ottiene una combinazione lineare degli interi iniziali.',
    (i) => {
      const d = 2 + i % 8
      const q = 2 + Math.floor(i / 8)
      const a = (3 * q + 2) * d
      const b = 3 * d
      return {
        statement: `Calcola ${tex('\\gcd(' + a + ',' + b + ')')} con Euclide e trova interi ${tex('s,t')} con ${tex(a + 's+' + b + 't=\\gcd(' + a + ',' + b + ')')}.`,
        hint: `Scrivi prima il resto ${tex('r=' + a + '-' + q + '\\cdot ' + b)} e poi esprimi ${d} usando ${b} e ${tex('r')}.`,
        solution: `Le divisioni danno ${tex(a + '=' + q + '\\cdot ' + b + '+' + (2 * d))}, ${tex(b + '=' + (2 * d) + '+' + d)} e ${tex((2 * d) + '=2\\cdot ' + d)}. Il MCD è l’ultimo resto positivo ${d}. Sostituendo ${tex(d + '=' + b + '-(' + a + '-' + q + '\\cdot ' + b + ')')} si ottengono ${tex('s=-1')} e ${tex('t=' + (q + 1))}.`,
        verification: `La combinazione vale ${tex('-' + a + '+' + (q + 1) + '\\cdot ' + b + '=' + d)}. Inoltre ${d} divide entrambi gli interi iniziali.`,
        answer: answer('Massimo comune divisore', d, 'Prendi l’ultimo resto non nullo delle divisioni.'),
      }
    }),
  exerciseFamily('disc-resti-due-moduli', 'euclide-congruenze', 'Ricostruire un numero da due resti', 'Intermedio',
    'Con moduli coprimi il teorema cinese dei resti garantisce una classe unica modulo il loro prodotto. Si può sostituire la prima congruenza nella seconda e risolvere per un parametro.',
    (i) => {
      const m = 3 + i % 8
      const n = m + 1
      const r = 1 + (i % 2)
      const s = Math.floor(i / 8)
      const t = (r - s + n) % n
      const x = r + m * t
      return {
        statement: `Determina tutte le soluzioni di ${tex('x\\equiv ' + r + '\\pmod{' + m + '}')} e ${tex('x\\equiv ' + s + '\\pmod{' + n + '}')}. Qual è il minimo rappresentante non negativo?`,
        hint: `Scrivi ${tex('x=' + r + '+' + m + 't')}. Osserva che ${tex(m + '\\equiv -1\\pmod{' + n + '}')}.`,
        solution: `Sostituendo l’espressione di ${tex('x')} nella seconda condizione si ottiene ${tex(r + '-t\\equiv ' + s + '\\pmod{' + n + '}')}. Dunque ${tex('t\\equiv ' + t + '\\pmod{' + n + '}')} e ${tex('x=' + r + '+' + m + '(' + t + '+' + n + 'k)=' + x + '+' + m * n + 'k')}, con ${tex('k\\in\\mathbb Z')}. Il minimo rappresentante non negativo è ${x}.`,
        verification: `La sostituzione dà resti ${x % m} e ${x % n}. La differenza tra due soluzioni è divisibile per entrambi i moduli e quindi per ${m * n}, dato che i due moduli sono consecutivi.`,
        answer: answer('Minimo rappresentante non negativo', x, 'Risolvi la congruenza in t e scegli il suo minimo rappresentante non negativo.'),
      }
    }),

  exerciseFamily('disc-cammino-costo-salti', 'grafi-algoritmi', 'Confrontare un cammino minimo per costo e per salti', 'Base',
    'BFS minimizza il numero di archi. Con pesi non negativi, Dijkstra estrae il vertice con etichetta minima e rilassa gli archi uscenti per minimizzare il costo totale.',
    (i) => {
      const direct = 6 + i
      const ab = 2 + i % 4
      const bc = 12
      const viaCost = ab + bc
      const cost = Math.min(direct, viaCost)
      const weightedPath = direct < viaCost ? 'A → C' : direct > viaCost ? 'A → B → C' : 'entrambi i cammini'
      return {
        statement: `Nel grafo diretto, A → B pesa ${ab}, B → C pesa ${bc} e A → C pesa ${direct}. Trova il percorso da A a C con meno archi e quello di costo minimo.`,
        hint: `BFS può scoprire C con un salto. Dijkstra, dopo A, deve confrontare il costo per B con quello provvisorio per C.`,
        solution: `BFS sceglie A → C al livello 1. Dijkstra inizializza le etichette da A con ${ab} per B e ${direct} per C. Poiché ${ab} è minore di ${direct}, estrae B e confronta ${direct} con ${ab} + ${bc} = ${viaCost}. Il costo minimo vale ${cost} e si ottiene percorrendo ${weightedPath}.`,
        verification: `Non esistono altri archi. Gli unici cammini da confrontare hanno rispettivamente uno e due archi, con costi ${direct} e ${viaCost}.`,
        answer: answer('Costo minimo da A a C', cost, 'Confronta la somma lungo A → B → C con il peso dell’arco diretto.'),
      }
    }),
  exerciseFamily('disc-dfs-preordine-catena', 'grafi-algoritmi', 'Tracciare una DFS ricorsiva e ricostruire i genitori', 'Intermedio',
    'La DFS ricorsiva visita un vicino non visitato e lo esplora completamente prima di passare al vicino successivo. Il genitore è il vertice che lo scopre per primo.',
    (i) => {
      const length = 3 + i % 8
      const jump = 2 + Math.floor(i / 8)
      const pre = Array.from({ length }, (_, j) => j + 1)
      return {
        statement: `In un grafo diretto ci sono gli archi ${tex('A_j\\to A_{j+1}')} per ${tex('1\\le j<' + length)}, un arco aggiuntivo ${tex('A_1\\to B')} e un arco ${tex('B\\to A_' + '{' + jump + '}')}, presente solo se il vertice esiste. Esiste anche un vertice isolato C. Esegui una DFS da ${tex('A_1')} visitando i vicini A prima di B. Dai il preordine e il genitore di B.`,
        hint: `Completa il ramo che parte da ${tex('A_2')} prima di esaminare l’arco diretto verso B.`,
        solution: `La ricorsione entra in ${pre.map(j => 'A' + j).join(' → ')}. Raggiunto A${length}, le chiamate terminano risalendo fino ad A1, che visita infine B. Il preordine è ${pre.map(j => 'A' + j).join(', ')}, B. Il genitore di B è A1, mentre ogni A successivo è scoperto dal precedente.`,
        verification: `C non ha archi entranti. ${jump <= length ? 'L’arco da B ad A' + jump + ' trova un vertice già visitato e non aggiunge scoperte.' : 'Il vertice A' + jump + ' è fuori dalla catena, perciò B non ha l’arco opzionale.'} Le scoperte da A1 sono esattamente ${length + 1}.`,
        answer: answer('Vertici scoperti partendo da A1', length + 1, 'Aggiungi B alla catena e considera soltanto i vertici raggiungibili.'),
      }
    }),
  exerciseFamily('disc-ricorrenza-albero-binario', 'ricorrenze-progettazione-algoritmi', 'Costo esatto da un albero di ricorsione', 'Intermedio',
    'Una ricorrenza può essere espansa come un albero di invocazioni. In un albero binario perfetto, se le foglie sono n, i nodi non terminali sono n−1.',
    (i) => {
      const h = 2 + i % 8
      const internal = 2 + Math.floor(i / 8)
      const leaf = 1 + i % 3
      const n = 2 ** h
      const cost = n * leaf + (n - 1) * internal
      return {
        statement: `Sia ${tex('T(1)=' + leaf)} e ${tex('T(n)=2T(n/2)+' + internal)} per le potenze di due successive. Calcola ${tex('T(' + n + ')')} con l’albero di ricorsione.`,
        hint: `In fondo ci sono ${n} foglie. Somma geometricamente i numeri di nodi nei ${h} livelli precedenti.`,
        solution: `Dopo ${h} divisioni per 2 si arriva al caso base. Le foglie contribuiscono ${tex(n + '\\cdot ' + leaf + '=' + n * leaf)}. I nodi interni sono ${tex('1+2+\\dots+2^{' + (h - 1) + '}=' + (n - 1))} e contribuiscono ${(n - 1) * internal}. Sommando si ottiene ${cost}.`,
        verification: `La formula ${tex('T(n)=(' + leaf + '+' + internal + ')n-' + internal)} dà ${leaf} per ${tex('n=1')}. Sostituendola per i due sottoproblemi si riottiene la stessa formula per ${tex('n')}.`,
        answer: answer('Costo T(n) richiesto', cost, 'Somma il costo delle foglie al costo dei nodi interni.'),
        plot: {
          title: 'Costo di ciascun livello della ricorsione',
          xLabel: 'Profondità',
          yLabel: 'Costo del livello',
          series: [{
            label: 'Numero di nodi × costo locale',
            points: Array.from({ length: h + 1 }, (_, depth) => [
              depth, 2 ** depth * (depth === h ? leaf : internal),
            ]),
          }],
        },
      }
    }),
  exerciseFamily('disc-dp-gettoni', 'ricorrenze-progettazione-algoritmi', 'Trovare un numero minimo di gettoni con DP', 'Avanzato',
    'Per gettoni riutilizzabili di taglio positivo la sottostruttura ottima permette di calcolare il minimo crescente per importo. L’ultima scelta separa i casi della ricorrenza.',
    (i) => {
      const small = 3 + Math.floor(i / 8)
      const large = small + 2
      const amount = 8 + i
      const dp = [0]
      const pick = [0]
      const tags = [1, small, large]
      for (let t = 1; t <= amount; t += 1) {
        const chosen = tags.filter(k => k <= t).reduce((a, b) => dp[t - a] < dp[t - b] ? a : b)
        dp[t] = 1 + dp[t - chosen]
        pick[t] = chosen
      }
      const coins = []
      for (let t = amount; t > 0; t -= pick[t]) coins.push(pick[t])
      const predecessorCosts = tags.map(k => 'f(' + (amount - k) + ')=' + dp[amount - k])
      const checks = Array.from({length: Math.floor(amount / large) + 1}, (_, a) => {
        const rem = amount - a * large
        const b = Math.floor(rem / small)
        return a + b + rem % small
      })
      return {
        statement: `Con disponibilità illimitata di gettoni di taglio 1, ${small} e ${large}, trova il numero minimo per totalizzare ${amount}. Mostra la ricorrenza e una scelta ottima.`,
        hint: `Per ${tex('f(t)')} qualunque ultimo gettone ${tex('k\\le t')} lascia un importo ${tex('t-k')} più facile.`,
        solution: `Poni ${tex('f(0)=0')} e ${tex('f(t)=1+\\min_{k\\in\\{1,' + small + ',' + large + '\\},\\ k\\le t} f(t-k)')}. La riga degli indici da 0 a ${amount} è ${dp.join(', ')}. Per l’ultimo indice si confrontano ${predecessorCosts.join(', ')}. Risalendo le scelte si usano i tagli ${coins.join(' + ')}, con ${dp[amount]} gettoni.`,
        verification: `Il totale dei tagli scelti è ${coins.reduce((a, b) => a + b, 0)}. Fissato il numero di gettoni da ${large}, massimizzare quelli da ${small} riduce il totale rispetto agli unitari. Enumerando il numero di gettoni maggiori da 0 in su, i migliori costi sono ${checks.join(', ')} e il loro minimo è ${dp[amount]}.`,
        answer: answer('Numero minimo di gettoni', dp[amount], 'Calcola il minimo sui tre possibili ultimi tagli.'),
        plot: {
          title: 'Minimo numero di gettoni per importo',
          xLabel: 'Importo',
          yLabel: 'Gettoni',
          series: [{ label: 'f(t)', points: dp.map((cost, amount) => [amount, cost]) }],
        },
      }
    }),
  exerciseFamily('disc-ordinamento-dipendenze', 'dipendenze-cammini-negativi', 'Costruire un ordine topologico da prerequisiti', 'Intermedio',
    'L’algoritmo di Kahn sceglie ripetutamente nodi con grado entrante zero nel grafo residuo. Se i vincoli contengono una catena, l’ordine dei suoi nodi è forzato.',
    (i) => {
      const n = 5 + i % 8
      const gate = 1 + Math.floor(i / 8)
      const seq = Array.from({ length: n }, (_, j) => 'T' + (j + 1))
      const ordered = [...seq.slice(0, gate), 'X', ...seq.slice(gate)]
      return {
        statement: `Le attività T1, …, T${n} formano una catena di dipendenze consecutive. X ha come unico prerequisito T${gate} ed è richiesto per ogni attività successiva della catena. Trova un ordine topologico applicando Kahn e la posizione di X contando da 1.`,
        hint: `T${gate + 1} ha due prerequisiti e deve aspettare sia T${gate} sia X.`,
        solution: `All’inizio è pronta T1. Fino a T${gate} ogni rimozione rende pronta la successiva attività della parte iniziale, oppure X all’ultimo passo di questa parte. Dopo aver rimosso X risultano pronte una alla volta le attività fino a T${n}. L’ordine ottenuto è ${ordered.join(' → ')}. X ha posizione ${gate + 1}.`,
        verification: `Tutte le dipendenze della catena vanno da una posizione minore a una maggiore. Inoltre T${gate} è in posizione ${gate} e T${gate + 1} è in posizione ${gate + 2}, perciò X deve stare proprio tra le due.`,
        answer: answer('Posizione di X da 1', gate + 1, 'Conta tutte le attività fino al prerequisito di X, poi aggiungi X.'),
      }
    }),
  exerciseFamily('disc-bellman-ciclo-raggiungibile', 'dipendenze-cammini-negativi', 'Analizzare un ciclo negativo e i suoi effetti', 'Avanzato',
    'Un ciclo negativo raggiungibile dalla sorgente rende il costo infimo pari a meno infinito per tutte le destinazioni raggiungibili dal ciclo. Bellman–Ford può rilevarlo mediante un’ulteriore scansione degli archi.',
    (i) => {
      const start = 2 + i
      const ab = 2 + i % 4
      const ba = -ab - (1 + i % 3)
      const out = 3 + Math.floor(i / 8)
      const cycle = ab + ba
      const trips = 5 + i % 2
      const cost = start + trips * cycle + out
      return {
        statement: `Considera gli archi diretti S → A (${start}), A → B (${ab}), B → A (${ba}) e A → T (${out}). Quale costo ha il percorso che compie esattamente ${trips} giri A → B → A prima di andare a T? Esiste un minimo finito da S a T sui percorsi che possono ripetere vertici?`,
        hint: `Accorpa A → B e B → A in un blocco di costo ${tex(ab + '+(' + ba + ')')}. Se ripeti il blocco una volta in più, aumenta o diminuisce il costo?`,
        solution: `Ogni giro costa ${cycle}. L’ingresso in A e l’uscita verso T costano insieme ${start + out}. Con ${trips} giri si ottiene ${tex(start + out + '+' + trips + '\\cdot(' + cycle + ')=' + cost)}. Il ciclo è raggiungibile da S e da A si può uscire verso T, perciò aggiungendo giri si ottengono costi arbitrariamente bassi. Il minimo finito non esiste.`,
        verification: `Il percorso con ${trips + 1} giri costa ${cost + cycle}, inferiore a ${cost}. In generale il costo diminuisce di ${-cycle} a ogni aggiunta di un giro, senza limite inferiore.`,
        answer: answer('Costo con il numero di giri richiesto', cost, 'Conta il peso dell’ingresso, il peso di tutti i giri e quello dell’uscita.'),
        plot: {
          title: 'Costo del percorso ripetendo il ciclo',
          xLabel: 'Numero di giri',
          yLabel: 'Costo da S a T',
          series: [{
            label: 'Ingresso + giri + uscita',
            points: Array.from({ length: trips + 3 }, (_, k) => [k, start + k * cycle + out]),
          }],
        },
      }
    }),
  exerciseFamily('disc-kruskal-quattro-nodi', 'reti-alberi-colorazione', 'Costruire un albero ricoprente minimo', 'Intermedio',
    'Kruskal considera gli archi in ordine non decrescente e salta gli archi che chiuderebbero un ciclo. Tagli con un unico arco di peso minimo forzano la presenza di quell’arco in qualunque albero minimo.',
    (i) => {
      const k = i + 1
      const l = i % 5
      const m = 1 + Math.floor(i / 8)
      const ab = k
      const bc = k + 1
      const ac = k + 2
      const cd = k + 3 + l
      const ad = cd + m
      const total = ab + bc + cd
      return {
        statement: `Il grafo non orientato ha AB=${ab}, BC=${bc}, AC=${ac}, CD=${cd} e AD=${ad}. Applica Kruskal e calcola il peso dell’albero ricoprente minimo.`,
        hint: `Ordinando per peso, il terzo arco considerato chiude il triangolo ABC. Controlla i vertici già collegati.`,
        solution: `Kruskal aggiunge AB e BC. Scarta AC perché A e C sono già collegati via B. Aggiunge CD, che collega l’ultimo vertice D. I tre archi ricoprono i quattro vertici e pesano ${ab} + ${bc} + ${cd} = ${total}.`,
        verification: `Gli archi più leggeri che attraversano i tagli ${tex('\\{A\\}')}, ${tex('\\{A,B\\}')} e ${tex('\\{D\\}')} sono rispettivamente AB, BC e CD. Tutti e tre devono appartenere a un albero minimo.`,
        answer: answer('Peso dell’albero minimo', total, 'Scarta l’arco che chiude il triangolo e poi collega D.'),
      }
    }),
  exerciseFamily('disc-eulero-multiarco', 'reti-alberi-colorazione', 'Riconoscere un cammino euleriano con archi paralleli', 'Base',
    'In un multigrafo connesso non orientato un circuito euleriano richiede tutti i gradi pari. Un cammino euleriano aperto richiede esattamente due vertici di grado dispari, che diventano i capi.',
    (i) => {
      const ab = 1 + i % 8
      const bc = 1 + Math.floor(i / 8)
      const ca = 1 + i % 3
      const odd = [['A', ab + ca], ['B', ab + bc], ['C', bc + ca]].filter(([, d]) => Number(d) % 2)
      return {
        statement: `Tra A e B ci sono ${ab} archi paralleli, tra B e C ${bc} e tra C e A ${ca}. Il grafo ammette un circuito euleriano o un cammino euleriano aperto? Indica gli eventuali capi e conta i vertici dispari.`,
        hint: `Conta ogni arco parallelo nel grado di entrambi i suoi capi. A è incidente agli archi AB e CA.`,
        solution: `I gradi di A, B e C valgono ${ab + ca}, ${ab + bc} e ${bc + ca}. I vertici di grado dispari sono ${odd.length}. Il grafo è connesso. ${odd.length ? 'Esiste un cammino euleriano aperto con capi ' + odd.map(([vertex]) => vertex).join(' e ') + '.' : 'Esiste un circuito euleriano perché tutti i gradi sono pari.'}`,
        verification: `La somma dei gradi vale ${2 * (ab + bc + ca)}, il doppio dei ${ab + bc + ca} archi. Nei vertici interni di una traversata ogni ingresso si accoppia con un’uscita, quindi solo i due capi di un cammino aperto possono essere dispari.`,
        answer: answer('Vertici di grado dispari', odd.length, 'Calcola i tre gradi sommando le molteplicità incidenti.'),
      }
    }),
  exerciseFamily('disc-automa-parita', 'automi-linguaggi', 'Tracciare un automa che conta gli uno modulo 2', 'Base',
    'Un DFA ha esattamente una transizione per ogni coppia stato/simbolo. Lo stato può riassumere la classe di un contatore senza memorizzare la parola intera.',
    (i) => {
      const word = binary(i, 5)
      let parity = 0
      const history = ['P']
      for (const bit of word) {
        parity ^= Number(bit)
        history.push(parity ? 'D' : 'P')
      }
      const ones = [...word].filter(bit => bit === '1').length
      return {
        statement: `Su alfabeto binario, un automa parte in P (pari), scambia P e D leggendo 1 e mantiene lo stato leggendo 0. L’unico stato finale è P. Esegui la parola ${word} e determina se è accettata.`,
        hint: `Aggiorna lo stato soltanto alle posizioni in cui ${word} contiene un uno.`,
        solution: `La traccia, incluso lo stato iniziale, è ${history.join(' → ')}. Lo stato finale è ${history.at(-1)} e la parola ${parity ? 'è respinta' : 'è accettata'}.`,
        verification: `Nella parola ci sono ${ones} simboli 1. Dopo ${ones} scambi lo stato è ${parity ? 'D' : 'P'}, in accordo con il resto ${parity} della divisione per 2.`,
        answer: answer('Parità degli uno (0 pari, 1 dispari)', parity, 'Conta i simboli 1 e calcola il resto modulo 2.'),
      }
    }),
  exerciseFamily('disc-automa-suffisso', 'automi-linguaggi', 'Costruire e usare il DFA per un suffisso', 'Intermedio',
    'Per riconoscere un suffisso fisso è sufficiente memorizzare il più lungo suffisso della lettura che è anche prefisso della parola cercata. Questo stato conserva le possibilità di completamento.',
    (i) => {
      const word = binary(i, 5)
      const prefixes = [0]
      for (const bit of word) {
        prefixes.push(bit === '0' ? 1 : prefixes.at(-1) === 1 ? 2 : 0)
      }
      const final = prefixes.at(-1)!
      return {
        statement: `Progetta un automa con tre stati per il linguaggio delle parole binarie che terminano in 01. Numerali con la lunghezza del prefisso di 01 conservato. Eseguilo sulla parola ${word}.`,
        hint: `Leggere 0 porta sempre allo stato 1. Leggendo 1 si completa 01 soltanto se lo stato precedente era 1.`,
        solution: `Lo stato 0 è iniziale e 2 è finale. Per il simbolo 0 le transizioni da 0, 1, 2 vanno tutte a 1. Per il simbolo 1 vanno rispettivamente a 0, 2, 0. La traccia per ${word} è ${prefixes.join(' → ')}, quindi la parola ${final === 2 ? 'appartiene' : 'non appartiene'} al linguaggio.`,
        verification: `Gli ultimi due bit sono ${word.slice(-2)}. Questo suffisso ${word.endsWith('01') ? 'coincide' : 'non coincide'} con 01, come indicato dallo stato finale ${final}.`,
        answer: answer('Numero dello stato dopo l’ultimo simbolo', final, 'Conserva la lunghezza del massimo suffisso che è prefisso di 01.'),
      }
    }),
]
