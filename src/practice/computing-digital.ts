import type { Family } from './types'
import { answer, binary, exerciseFamily, formatDecimal, tex } from './computing-shared'

export const digitalPractice: Family[] = [
  exerciseFamily('dig-decifra-complemento-due', 'binario-booleano', 'Interpretare la stessa parola con e senza segno', 'Base',
    'Il complemento a due su n bit attribuisce peso negativo al bit più significativo. Una parola con quel bit a uno ha valore con segno uguale al valore senza segno meno 2ⁿ.',
    (i) => {
      const unsigned = (i * 11 + 3) % 64
      const word = binary(unsigned, 6)
      const high = Number(word[0])
      const rest = unsigned % 32
      const signed = rest - 32 * high
      const weights = [...word].flatMap((bit, j) => bit === '1' ? [2 ** (5 - j)] : [])
      const expansion = weights.length ? weights.join(' + ') : '0'
      return {
        statement: `Interpreta la parola ${word} di 6 bit prima come intero senza segno e poi in complemento a due. Mostra come cambia il peso del bit sinistro.`,
        hint: `I pesi dei cinque bit a destra sono gli stessi nelle due codifiche. Il bit sinistro ha pesi +32 e −32.`,
        solution: `La somma dei pesi accesi è ${expansion} e vale ${unsigned} nella codifica senza segno. I cinque bit di destra valgono ${rest}. Nella codifica con segno il primo bit vale ${high}, quindi il risultato è ${rest} − 32 · ${high} = ${signed}.`,
        verification: `Riducendo ${signed} modulo 64 e scegliendo il resto non negativo si torna a ${unsigned}. La sua rappresentazione a sei bit è ${word}.`,
        answer: answer('Valore in complemento a due', signed, 'Somma i pesi dei bit accesi, con peso −32 per il più significativo.'),
      }
    }),
  exerciseFamily('dig-de-morgan-vettori', 'binario-booleano', 'Verificare De Morgan su parole binarie', 'Base',
    'Applicando le porte bit per bit su parole di larghezza fissa, ogni posizione soddisfa ¬(A ∧ B) = ¬A ∨ ¬B. La negazione resta confinata ai bit della parola.',
    (i) => {
      const a = (i * 9 + 2) % 32
      const b = (i * 5 + 7) % 32
      const bits = (v: number) => binary(v, 5)
      const both = a & b
      const result = 31 ^ both
      return {
        statement: `Con parole di 5 bit A = ${bits(a)} e B = ${bits(b)}, ricava ${tex('\\neg(A\\land B)')} e controlla il risultato usando la disgiunzione dei due complementi.`,
        hint: `Fai AND posizione per posizione, poi in ogni colonna scambia 0 e 1.`,
        solution: `L’AND vale ${bits(both)}. Invertendo esattamente cinque bit si ottiene ${bits(result)}, pari a ${result} in base dieci senza segno.`,
        verification: `Invertendo separatamente si ottengono ${bits(31 ^ a)} e ${bits(31 ^ b)}. Il loro OR è ${bits((31 ^ a) | (31 ^ b))}. Un bit è zero proprio dove in A e B erano entrambi presenti due uno.`,
        answer: answer('Risultato convertito in decimale senza segno', result, 'La larghezza è cinque bit. Converti la parola risultante in base dieci.'),
      }
    }),
  exerciseFamily('dig-sommatore-riporto-overflow', 'sintesi-combinatoria', 'Distinguere riporto e overflow in un sommatore', 'Intermedio',
    'Il riporto uscente segnala il superamento del massimo senza segno. Nei sommandi in complemento a due l’overflow con segno avviene quando gli ingressi hanno lo stesso segno e la somma troncata ha segno opposto.',
    (i) => {
      const a = (i * 3 + 5) % 16
      const b = (i * 7 + 1 + Math.floor(i / 16)) % 16
      const aSigned = a >= 8 ? a - 16 : a
      const bSigned = b >= 8 ? b - 16 : b
      const total = a + b
      const sum = total % 16
      const carry = Math.floor(total / 16)
      const signedTotal = aSigned + bSigned
      const overflow = Number(signedTotal > 7 || signedTotal < -8)
      const topCarryIn = Math.floor(((a % 8) + (b % 8)) / 8)
      return {
        statement: `Un sommatore di 4 bit, con riporto iniziale zero, riceve ${binary(a, 4)} e ${binary(b, 4)}. Trova i quattro bit di somma, il riporto uscente e il flag di overflow con segno.`,
        hint: `Per il riporto confronta la somma senza segno con 16. Per il flag con segno interpreta gli ingressi tra −8 e 7.`,
        solution: `Senza segno gli ingressi valgono ${a} e ${b}. La somma ${total} dà ${binary(sum, 4)} sui quattro bit inferiori e riporto ${carry}. Con segno i due ingressi valgono ${aSigned} e ${bSigned}, per un totale esatto ${signedTotal}, ${overflow ? 'fuori' : 'dentro'} l’intervallo da −8 a 7. Il flag è ${overflow}.`,
        verification: `I tre bit di destra hanno somma senza segno ${a % 8 + b % 8}. Il riporto in ingresso al bit di segno è ${topCarryIn} e quello in uscita è ${carry}. Il loro XOR dà ${overflow}, lo stesso flag.`,
        answer: answer('Flag di overflow con segno (0 oppure 1)', overflow, 'Usa la rappresentabilità della somma con segno, non il solo riporto in uscita.'),
      }
    }),
  exerciseFamily('dig-mux-tabella-selezione', 'sintesi-combinatoria', 'Tradurre un multiplexer 4:1 in una somma di prodotti', 'Base',
    'Un multiplexer seleziona un dato mediante una decodifica dei bit di controllo. I mintermini di selezione sono mutuamente esclusivi, quindi in ogni combinazione si abilita un solo termine.',
    (i) => {
      const bits = binary((i * 5 + 6) % 16, 4)
      const selector = (i + Math.floor(i / 16)) % 4
      const choices = [...bits].map(Number)
      const out = choices[selector]
      const sum = choices.map((bit, j) => bit ? binary(j, 2) : '').filter(Boolean)
      return {
        statement: `Per un MUX 4:1, i valori D0, D1, D2, D3 sono nell’ordine ${choices.join(', ')}. Selettore S1S0 = ${binary(selector, 2)}, con S1 bit più significativo. Ricava la forma canonica come somma di mintermini dei selettori e valuta l’uscita.`,
        hint: `Ogni D uguale a 1 include il mintermine del proprio indice espresso su due bit.`,
        solution: `La tabella dei selettori 00, 01, 10, 11 dà la colonna di uscite ${choices.join(', ')}. ${sum.length ? 'La forma canonica è l’OR dei mintermini ' + sum.join(', ') + ', dove 0 nega la variabile e 1 la lascia diretta.' : 'Nessuna riga ha uscita 1, quindi la forma canonica vale sempre 0.'} La parola ${binary(selector, 2)} seleziona D${selector} e dà ${out}.`,
        verification: `Il decoder one-hot, in ordine da D0 a D3, produce ${choices.map((_, j) => Number(j === selector)).join(', ')}. Facendo l’AND con i quattro dati e poi l’OR, l’unico dato che può passare è D${selector} = ${out}.`,
        answer: answer('Uscita del multiplexer (0 oppure 1)', out, 'Leggi S1S0 come un indice da 0 a 3.'),
      }
    }),
  exerciseFamily('dig-contatore-enable', 'stato-clock', 'Applicare il clock a un contatore con enable', 'Base',
    'Un contatore binario di n bit incrementa modulo 2ⁿ. Un enable inattivo mantiene il contenuto corrente sul fronte di clock, perciò il numero di incrementi è il numero di enable attivi.',
    (i) => {
      const width = 2 + Math.floor(i / 16)
      const modulus = 2 ** width
      const initial = (i + 3) % modulus
      const en = binary((i + 17) % 32, 5)
      const trace = [initial]
      for (const bit of en) trace.push((trace.at(-1)! + Number(bit)) % modulus)
      const increments = [...en].filter(x => x === '1').length
      const final = trace.at(-1)!
      return {
        statement: `Un contatore di ${width} bit parte da ${binary(initial, width)}. Dal primo al quinto fronte attivo, enable assume i valori ${[...en].join(', ')}. Scrivi lo stato dopo ogni fronte e il valore finale decimale.`,
        hint: `Con enable 0 copia lo stato precedente. Con enable 1 aggiungi uno, tornando a zero dopo ${modulus - 1}.`,
        solution: `Includendo lo stato iniziale e indicando tutti i valori su ${width} bit, la traccia è ${trace.map(x => binary(x, width)).join(' → ')}. Alla fine il valore decimale è ${final}.`,
        verification: `I fronti abilitati sono ${increments}. Il calcolo diretto ${tex('(' + initial + '+' + increments + ')\\bmod ' + modulus + '=' + final)} coincide con il quinto stato aggiornato.`,
        answer: answer('Stato finale decimale', final, 'Conta gli incrementi e applica il modulo del contatore.'),
      }
    }),
  exerciseFamily('dig-clock-periodo-setup', 'stato-clock', 'Ricavare il periodo minimo da un vincolo di setup', 'Intermedio',
    'In un percorso tra registri sullo stesso clock senza skew, il dato deve arrivare almeno t_setup prima del fronte di cattura. Il periodo minimo somma clock-to-Q massimo, ritardo combinatorio massimo e setup.',
    (i) => {
      const ctoq = 80 + 10 * (i % 8)
      const logic = 230 + 20 * Math.floor(i / 8)
      const setup = 45 + 5 * (i % 3)
      const period = ctoq + logic + setup
      const tested = period + (i % 2 ? 20 : -15)
      const arrival = ctoq + logic
      const freq = 1e6 / period
      return {
        statement: `Due registri sullo stesso clock ideale hanno clock-to-Q massimo ${ctoq} ps, ritardo combinatorio massimo ${logic} ps e setup ${setup} ps. Quali sono il periodo minimo e la frequenza massima per il solo vincolo di setup? Verifica anche il periodo di ${tested} ps.`,
        hint: `La data limite di arrivo è il periodo di clock meno il tempo di setup.`,
        solution: `Il dato arriva al più tardi dopo ${ctoq} + ${logic} = ${arrival} ps. Il periodo minimo è ${arrival} + ${setup} = ${period} ps. Il reciproco, convertito, dà circa ${formatDecimal(freq, 1)} MHz. Con ${tested} ps il margine è ${tested - period} ps, quindi il vincolo ${tested >= period ? 'è rispettato' : 'è violato'}.`,
        verification: `A ${period} ps il limite di arrivo è ${period} − ${setup} = ${arrival} ps. A ${tested} ps il limite diventa ${tested - setup} ps e va confrontato con lo stesso arrivo di ${arrival} ps.`,
        answer: answer('Periodo minimo in ps', period, 'Somma i due ritardi massimi e il tempo di setup.'),
      }
    }),
  exerciseFamily('dig-fsm-rilevatore-sovrapposizione', 'progetto-fsm-hdl', 'Tracciare una FSM che emette un impulso per ogni 11', 'Intermedio',
    'In una macchina di Mealy l’uscita si legge sulla transizione. Per riconoscere 11 basta conservare il bit precedente. Un ultimo uno può essere riusato come inizio del match seguente.',
    (i) => {
      const input = binary((i * 11 + 9) % 32, 5)
      let state = 0
      const trace = [state]
      const emits = []
      for (const bit of input) {
        emits.push(state & Number(bit))
        state = Number(bit)
        trace.push(state)
      }
      const count = emits.reduce((a, b) => a + b, 0)
      return {
        statement: `Progetta una macchina di Mealy che emette 1 sull’arrivo del secondo 1 consecutivo, ammettendo sovrapposizioni. La macchina parte con bit precedente uguale a 0. Traccia stato e uscita su ${input}.`,
        hint: `Lo stato memorizza il bit precedente. Con ingresso 1, l’uscita dipende da quel bit. Anche dopo un riconoscimento il nuovo stato resta 1.`,
        solution: `Ponendo ${tex('q^+=x')} e ${tex('y=q\\land x')}, si ottiene la traccia degli stati ${trace.join(' → ')} e la sequenza di uscite ${emits.join('')}. Gli impulsi emessi sono ${count}.`,
        verification: `Le coppie adiacenti della parola sono ${[...input].slice(1).map((_, j) => input.slice(j, j + 2)).join(', ')}. Le occorrenze di 11 sono ${count}, comprese quelle che condividono una posizione.`,
        answer: answer('Numero di impulsi emessi', count, 'Conta le coppie adiacenti entrambe uguali a 1.'),
      }
    }),
  exerciseFamily('dig-hold-margine', 'progetto-fsm-hdl', 'Verificare un vincolo di hold con ritardo minimo', 'Intermedio',
    'Per due registri con clock ideale comune, un dato nuovo non deve raggiungere la cattura prima che termini la finestra di hold. Il percorso rapido si valuta con i ritardi minimi.',
    (i) => {
      const ctoq = 22 + i % 8
      const logic = 8 + 4 * Math.floor(i / 8)
      const hold = 37 + i % 5
      const slack = ctoq + logic - hold
      const addition = Math.max(0, -slack)
      return {
        statement: `Nel modello senza skew, il clock-to-Q minimo è ${ctoq} ps, il percorso combinatorio minimo impiega ${logic} ps e il registro di arrivo richiede hold di ${hold} ps. Calcola il margine di hold e il ritardo minimo da aggiungere se necessario.`,
        hint: `Confronta la somma dei due ritardi minimi con la fine della finestra di hold. Mantieni il segno del margine.`,
        solution: `Il cambiamento più rapido arriva a ${ctoq} + ${logic} = ${ctoq + logic} ps mentre la finestra termina a ${hold} ps. Il margine è ${slack} ps. Serve un ritardo addizionale minimo di ${addition} ps. Dopo un’eventuale correzione va ricontrollato anche il setup, che usa il percorso lento.`,
        verification: `Sommando ${addition} ps al percorso rapido, l’arrivo è a ${ctoq + logic + addition} ps e l’hold ha margine ${slack + addition} ps. Se serviva ritardo, ridurlo renderebbe di nuovo negativo il margine.`,
        answer: answer('Margine di hold con segno, in ps', slack, 'Dai il tempo di arrivo meno il requisito di hold.'),
      }
    }),

  exerciseFamily('dig-cache-decodifica-indirizzo', 'architettura-calcolatori', 'Decodificare un indirizzo in tag, indice e offset', 'Intermedio',
    'Una cache a mappatura diretta sceglie la linea col resto del numero di blocco diviso per il numero di linee. Il tag è il quoziente di quella divisione.',
    (i) => {
      const lineSize = i % 2 ? 16 : 8
      const lines = i % 4 < 2 ? 4 : 8
      const address = 91 + i * 11
      const offset = address % lineSize
      const block = Math.floor(address / lineSize)
      const index = block % lines
      const tag = Math.floor(block / lines)
      return {
        statement: `Una cache a mappatura diretta ha ${lines} linee da ${lineSize} byte. L’indirizzo a byte è ${address}. Trova numero di blocco, offset, indice di linea e tag.`,
        hint: `La prima divisione euclidea è per ${lineSize}. Dividi poi il quoziente per ${lines}.`,
        solution: `La prima divisione dà ${address} = ${lineSize} · ${block} + ${offset}. Dunque il blocco è ${block} e l’offset ${offset}. La seconda dà ${block} = ${lines} · ${tag} + ${index}, quindi indice ${index} e tag ${tag}.`,
        verification: `Ricostruendo l’indirizzo come (tag · numero di linee + indice) · byte per linea + offset, si ottiene (${tag} · ${lines} + ${index}) · ${lineSize} + ${offset} = ${address}. I resti sono entrambi negli intervalli richiesti.`,
        answer: answer('Tag come intero decimale', tag, 'Il tag è il quoziente della seconda divisione, dopo avere tolto l’offset.'),
      }
    }),
  exerciseFamily('dig-mix-istruzioni-cpi', 'architettura-calcolatori', 'Calcolare cicli, CPI medio e tempo da un mix di istruzioni', 'Intermedio',
    'Con costi noti per classe, i cicli totali sono la somma del prodotto tra frequenza assoluta di ogni classe e il suo costo. Il CPI medio usa tutte le istruzioni come denominatore.',
    (i) => {
      const alu = 30 + i
      const memory = 8 + i % 8
      const branch = 5 + Math.floor(i / 8)
      const cycles = alu + 4 * memory + 2 * branch
      const total = alu + memory + branch
      const time = cycles / 2
      return {
        statement: `In un modello senza sovrapposizione, a 2 GHz si eseguono ${alu} istruzioni ALU da 1 ciclo, ${memory} accessi a memoria da 4 cicli e ${branch} salti da 2 cicli. Trova cicli, CPI medio e tempo di esecuzione.`,
        hint: `Pesa i costi con il numero di istruzioni di ciascuna classe. A 2 GHz un ciclo dura mezzo nanosecondo.`,
        solution: `I cicli per classe sono ${alu}, ${4 * memory} e ${2 * branch}, con totale ${cycles}. Si eseguono ${total} istruzioni, per un CPI di ${cycles}/${total}, circa ${formatDecimal(cycles / total)}. Il tempo è ${cycles} × 0,5 ns = ${formatDecimal(time)} ns.`,
        verification: `Assegnando un ciclo base a tutte le ${total} istruzioni e aggiungendo 3 per ogni accesso e 1 per ciascun salto, si calcolano ${total} + ${3 * memory} + ${branch} = ${cycles} cicli.`,
        answer: answer('Cicli complessivi', cycles, 'Somma i cicli pesati per classe, prima di calcolare il CPI.'),
      }
    }),
  exerciseFamily('dig-rv32-branch-pc', 'istruzioni-riscv-pipeline', 'Seguire un branch RISC-V relativo al suo PC', 'Base',
    'Nelle istruzioni condizionali RV32I, un branch preso somma l’offset con segno al PC dell’istruzione. Un branch non preso prosegue all’indirizzo PC + 4.',
    (i) => {
      const pc = 256 + 8 * i
      const targetOffset = i % 4 < 2 ? 12 + 4 * (i % 3) : -12 - 4 * (i % 3)
      const a = 5 + i % 5
      const b = i % 2 === 0 ? a : a - 1
      const taken = a !== b
      const candidate = pc + targetOffset
      const next = taken ? candidate : pc + 4
      return {
        statement: `Il PC di una BNE RV32I è ${pc} in decimale. L’offset già decodificato vale ${targetOffset} byte. I registri confrontati contengono ${a} e ${b}. Calcola il PC se il salto è preso e il PC effettivo.`,
        hint: `BNE significa salto se i valori differiscono. L’offset si somma all’indirizzo della BNE.`,
        solution: `La destinazione in caso di salto è ${pc} + (${targetOffset}) = ${candidate}. Il confronto ${a} ≠ ${b} è ${taken ? 'vero' : 'falso'}. Il prossimo PC è quindi ${taken ? candidate + ', destinazione del branch' : pc + 4 + ', indirizzo dell’istruzione successiva'}.`,
        verification: `La destinazione calcolata dista ${candidate - pc} byte dal branch, pari all’offset. Il PC effettivo dista ${next - pc} byte, pari a ${taken ? 'quell’offset' : 'una istruzione'}. Entrambi rispettano l’allineamento a quattro byte.`,
        answer: answer('Prossimo PC in decimale', next, 'Decidi prima se il salto è preso, poi scegli tra PC + offset e PC + 4.'),
      }
    }),
  exerciseFamily('dig-pipeline-riempimento-stalli', 'istruzioni-riscv-pipeline', 'Contare riempimento, svuotamento e bolle di una pipeline', 'Intermedio',
    'In una pipeline ideale a singola emissione, un flusso di n istruzioni attraversa d stadi in n + d − 1 cicli. Le bolle aggiuntive senza sovrapposizione allungano il tempo di un ciclo ciascuna.',
    (i) => {
      const instructions = 6 + i
      const penalty = i % 4
      const cycles = instructions + 4 + penalty
      const cpi = cycles / instructions
      const clock = 220 + 10 * Math.floor(i / 8)
      return {
        statement: `Una pipeline a cinque stadi, una istruzione emessa per ciclo, è inizialmente vuota. Completano ${instructions} istruzioni e si aggiungono ${penalty} bolle non sovrapposte in tutto. Il clock ha periodo ${clock} ps. Calcola cicli, CPI osservato e durata.`,
        hint: `La prima istruzione occupa cinque stadi. Dopo la prima, ogni completamento ideale richiede un ciclo aggiuntivo.`,
        solution: `La prima istruzione completa al ciclo 5 in assenza di bolle. Le successive sono ${instructions - 1}, quindi il completamento ideale è al ciclo ${instructions + 4}. Le ${penalty} bolle portano a ${cycles} cicli. Il CPI è ${cycles}/${instructions}, circa ${formatDecimal(cpi)}. La durata è ${cycles * clock} ps.`,
        verification: `Senza bolle l’ultima istruzione entrerebbe al ciclo ${instructions} e uscirebbe quattro cicli dopo. Lo slittamento totale assegnato sposta l’uscita a ${cycles}, coerente con ${cycles * clock} ps totali.`,
        answer: answer('Durata in ps', cycles * clock, 'Aggiungi i cicli di riempimento e le bolle, poi moltiplica per il periodo.'),
      }
    }),
  exerciseFamily('dig-cpu-accumulo-traccia', 'cpu-traccia-memoria', 'Estrarre un invariante da una scansione di memoria', 'Intermedio',
    'Un ciclo di somma ha un puntatore, un contatore residuo e un accumulatore. Dopo ogni iterazione l’accumulatore coincide con la somma del prefisso e il puntatore avanza di una parola.',
    (i) => {
      const start = 4 * (i + 3)
      const values = [i + 2, -(2 + i % 7), 3 + i % 5, 4 - i % 9].slice(0, 2 + i % 3)
      const partial = values.map((_, j) => values.slice(0, j + 1).reduce((a, b) => a + b, 0))
      const rows = values.map((value, j) => `| ${j + 1} | ${start + 4 * j} | ${value} | ${partial[j]} | ${values.length - j - 1} |`)
      const total = partial.at(-1)!
      return {
        statement: `Una CPU RV32I parte con accumulatore zero e inizializza puntatore a ${start} e contatore a ${values.length} con due istruzioni. Da ${start} legge parole contigue di 4 byte con valori ${values.join(', ')}. Ogni giro esegue load, add alla somma, avanzamento di 4, decremento, branch se il contatore è diverso da zero. Subito dopo il ciclo esegue uno store. Traccia le somme e conta le istruzioni concluse.`,
        hint: `Dopo il giro k il puntatore vale ${start} + 4k e il contatore vale ${values.length} − k. Conta anche il branch non preso.`,
        solution: `La load usa l’indirizzo indicato prima dell’avanzamento.

| Giro | Indirizzo letto | Dato | Accumulatore | Contatore residuo |
| --- | --- | --- | --- | --- |
${rows.join('\n')}

L’ultimo branch cade sullo store, che scrive ${total}. Le istruzioni sono 2 + 5 · ${values.length} + 1 = ${3 + 5 * values.length}.`,
        verification: `Il contatore finale è zero. Sono stati letti esattamente ${values.length} indirizzi fino a ${start + 4 * (values.length - 1)}. Dopo il ciclo il puntatore è ${start + 4 * values.length} e la somma diretta dei ${values.length} addendi è ${values.reduce((a, b) => b + a, 0)}.`,
        answer: answer('Valore scritto dallo store', total, 'Somma i valori letti contando il segno di ogni parola.'),
      }
    }),
  exerciseFamily('dig-cpu-offset-allineamento', 'cpu-traccia-memoria', 'Diagnosticare l’indirizzo effettivo di una load', 'Base',
    'Nell’istruzione load l’indirizzo effettivo è il registro base più l’immediato con segno. Nel simulatore didattico, una load a parola richiede l’allineamento a quattro byte.',
    (i) => {
      const base = 16 + 4 * i
      const offset = [-8, -3, 2, 12][i % 4]
      const address = base + offset
      const rem = address % 4
      const lower = address - rem
      return {
        statement: `Nel modello del laboratorio la memoria contiene byte validi nell’area considerata e rifiuta le load di parole disallineate. Il registro x1 vale ${base}. Analizza \`lw x3,${offset}(x1)\` e calcola l’indirizzo effettivo. È valido per una load a parola? Qual è il più vicino confine di parola non superiore all’indirizzo?`,
        hint: `Somma base e immediato con il suo segno. L’allineamento corrisponde a resto zero nella divisione per 4.`,
        solution: `La load chiede l’indirizzo ${base} + (${offset}) = ${address}. Dividendo per 4 si ottiene quoziente ${Math.floor(address / 4)} e resto ${rem}. Il confine richiesto è ${lower}. ${rem === 0 ? 'L’indirizzo è allineato e la load può scrivere x3.' : 'L’indirizzo è disallineato e il modello si ferma prima di scrivere x3.'}`,
        verification: `Il confine è ${lower} = 4 · ${lower / 4}. Aggiungendo il resto ${rem} si ritrova ${address}. I due bit meno significativi dell’indirizzo sono ${binary(rem, 2)}, quindi ${rem ? 'segnalano il disallineamento' : 'rappresentano un offset di zero'}.`,
        answer: answer('Indirizzo effettivo della load in decimale', address, 'Somma l’immediato al contenuto del registro base, non al PC.'),
      }
    }),

  exerciseFamily('dig-partitore-ohm-potenza', 'circuiti-analogici', 'Seguire corrente e tensione in un partitore resistivo', 'Base',
    'Due resistenze in serie sono attraversate dalla stessa corrente. Con un voltmetro ideale, la tensione del nodo intermedio rispetto a massa è la caduta sulla resistenza inferiore.',
    (i) => {
      const top = 1 + i % 8
      const bottom = 2 + Math.floor(i / 8)
      const current = 1 + i % 3
      const source = current * (top + bottom)
      const out = current * bottom
      const power = source * current
      return {
        statement: `Un generatore ideale da ${source} V alimenta due resistenze in serie, ${top} kΩ sopra il nodo di uscita e ${bottom} kΩ tra il nodo e massa. Il voltmetro è ideale. Calcola corrente, tensione del nodo e potenza totale dissipata.`,
        hint: `I kΩ semplificano le unità perché V/kΩ dà mA e V·mA dà mW.`,
        solution: `La resistenza equivalente è ${top + bottom} kΩ. La corrente è ${source}/${top + bottom} = ${current} mA. La caduta in basso è ${current} · ${bottom} = ${out} V. L’uscita coincide con questa caduta. La potenza totale è ${source} · ${current} = ${power} mW.`,
        verification: `La caduta sulla resistenza superiore è ${top * current} V. Sommando ${top * current} V e ${out} V si ritrova ${source} V. Le potenze dei singoli resistori sono ${top * current ** 2} e ${bottom * current ** 2} mW, con somma ${power} mW.`,
        answer: answer('Tensione del nodo in volt', out, 'Moltiplica la corrente comune per la resistenza tra nodo e massa.'),
      }
    }),
  exerciseFamily('dig-rc-carica-energia', 'circuiti-analogici', 'Leggere il transitorio di un circuito RC', 'Intermedio',
    'In un RC ideale di carica a gradino da zero, il condensatore segue V(t) = V_finale(1 − e^(−t/τ)), con costante di tempo τ = RC. Dopo una costante di tempo si è compiuto circa il 63% del salto.',
    (i) => {
      const r = 2 + i % 8
      const c = 10 + 5 * Math.floor(i / 8)
      const source = 3 + i % 5
      const tau = r * c
      const multiples = i % 2 + 1
      const time = multiples * tau
      const voltage = source * (1 - Math.exp(-multiples))
      return {
        statement: `Un RC ideale di carica, inizialmente scarico, ha R = ${r} kΩ e C = ${c} nF. A t=0 si applica un gradino di ${source} V. Calcola τ in microsecondi e la tensione sul condensatore a ${time} µs.`,
        hint: `Il prodotto kΩ·nF equivale al µs. Una volta calcolata τ, osserva quanti suoi multipli sono trascorsi.`,
        solution: `La costante di tempo è ${r} · ${c} = ${tau} µs. Il rapporto t/τ vale ${multiples}. Sostituendo nel transitorio si ottiene ${tex('V_C=' + source + '(1-e^{-' + multiples + '})')} V, circa ${formatDecimal(voltage)} V.`,
        verification: `La parte del salto ancora da compiere è ${tex(source + 'e^{-' + multiples + '}')} V, circa ${formatDecimal(source - voltage)} V. Sommando la tensione raggiunta e quella residua si torna al gradino di ${source} V.`,
        answer: answer('Costante di tempo in microsecondi', tau, 'Moltiplica il valore in kΩ per quello in nF.'),
        plot: {
          title: 'Carica del condensatore e tensione a regime',
          xLabel: 'Tempo (µs)',
          yLabel: 'Tensione (V)',
          series: [
            {
              label: 'Tensione sul condensatore',
              points: Array.from({ length: 41 }, (_, step) => {
                const t = step * tau / 8
                return [t, source * (1 - Math.exp(-t / tau))]
              }),
            },
            { label: 'Valore a regime', points: [[0, source], [5 * tau, source]] },
          ],
        },
      }
    }),
  exerciseFamily('dig-margini-rumore-interfaccia', 'livelli-logici-implementazione', 'Verificare i margini di rumore tra due porte', 'Intermedio',
    'Per collegare un’uscita a un ingresso si confrontano livelli garantiti in uscita e soglie garantite in ingresso. Un margine negativo segnala che gli intervalli consentono un valore privo della garanzia richiesta.',
    (i) => {
      const vol = 160 + 20 * (i % 8)
      const vil = 260 + 30 * Math.floor(i / 8)
      const voh = 2660 + 40 * (i % 4)
      const vih = 2680 + 20 * Math.floor(i / 8)
      const low = vil - vol
      const high = voh - vih
      const minimum = Math.min(low, high)
      return {
        statement: `Una sorgente garantisce VOL,max = ${vol} mV e VOH,min = ${voh} mV. Il ricevitore riconosce il basso fino a VIL,max = ${vil} mV e l’alto da VIH,min = ${vih} mV. Calcola entrambi i margini e stabilisci se entrambi sono non negativi.`,
        hint: `Per il basso sottrai l’uscita massima dalla soglia bassa massima. Per l’alto sottrai la soglia alta minima dall’uscita alta minima.`,
        solution: `Il margine basso è ${vil} − ${vol} = ${low} mV. Il margine alto è ${voh} − ${vih} = ${high} mV. Il più piccolo vale ${minimum} mV. ${minimum >= 0 ? 'Entrambi i livelli sono garantiti senza una perturbazione ulteriore.' : 'Almeno un livello garantito dal trasmettitore può cadere fuori dall’intervallo di riconoscimento del ricevitore.'}`,
        verification: `Aggiungendo ${low} mV al limite basso d’uscita si raggiunge ${vil} mV. Sottraendo ${high} mV al limite alto d’uscita si raggiunge ${vih} mV. Il segno di ciascun margine indica da quale lato si parte.`,
        answer: answer('Margine minore, con segno, in mV', minimum, 'Calcola separatamente il margine per zero e per uno.'),
      }
    }),
  exerciseFamily('dig-cmos-potenza-attivita', 'livelli-logici-implementazione', 'Stimare l’energia e la potenza dinamica CMOS', 'Intermedio',
    'Nel modello dinamico, un evento 0→1 preleva energia CV² dall’alimentazione. Se il numero medio di tali eventi per ciclo vale α, la potenza dinamica media vale αCV²f.',
    (i) => {
      const capacitance = 2 + i % 8
      const voltage = 1 + i % 2
      const frequency = 20 + 10 * Math.floor(i / 8)
      const divisor = i % 2 ? 4 : 5
      const active = frequency / divisor
      const energy = capacitance * voltage ** 2
      const power = energy * active
      return {
        statement: `Usa il modello dinamico per un carico CMOS di ${capacitance} pF, alimentazione ${voltage} V e clock ${frequency} MHz. Si osserva in media un passaggio 0→1 ogni ${divisor} cicli. Stima l’energia prelevata per evento e la potenza media.`,
        hint: `Calcola prima CV² in pJ e il numero medio di eventi in milioni al secondo.`,
        solution: `Ogni evento preleva ${capacitance} · ${voltage}² = ${energy} pJ. Ci sono ${frequency}/${divisor} = ${formatDecimal(active)} milioni di eventi al secondo. Il prodotto dà ${formatDecimal(power)} µW.`,
        verification: `In un microsecondo trascorrono ${frequency} cicli, con ${formatDecimal(active)} eventi in media. Si prelevano perciò ${formatDecimal(power)} pJ in un microsecondo, che equivale a ${formatDecimal(power)} µW.`,
        answer: answer('Potenza dinamica in microwatt', power, 'Moltiplica l’energia per evento per la frequenza media degli eventi.'),
      }
    }),
  exerciseFamily('dig-endian-parola-quattro-byte', 'indirizzi-stack-io', 'Ricostruire un valore con ordine dei byte diverso', 'Base',
    'In little-endian il byte di indirizzo più basso contiene gli otto bit meno significativi. In big-endian lo stesso byte contiene gli otto bit più significativi.',
    (i) => {
      const bytes = [2 + i, 3 + i % 8, 16 + 3 * Math.floor(i / 8), 1 + i % 5]
      const weights = [1, 256, 65536, 16777216]
      const little = bytes.reduce((value, byte, j) => value + byte * weights[j], 0)
      const big = bytes.reduce((value, byte) => 256 * value + byte, 0)
      const hex = (value: number, width: number) => '0x' + value.toString(16).toUpperCase().padStart(width, '0')
      return {
        statement: `A quattro indirizzi consecutivi e crescenti leggi i byte ${bytes.map(v => hex(v, 2)).join(', ')}. Quale intero senza segno di 32 bit rappresentano in little-endian? Quale in big-endian? Dai i risultati in esadecimale e in decimale.`,
        hint: `In little-endian pesa il primo byte con 1, il secondo con 256, e così via.`,
        solution: `In little-endian il numero si scrive ${hex(little, 8)}. I contributi decimali sono ${bytes.map((byte, j) => byte * weights[j]).join(' + ')}, con somma ${little}. In big-endian si conserva l’ordine dei byte nella scrittura esadecimale, ottenendo ${hex(big, 8)} = ${big}.`,
        verification: `Riducendo il valore little-endian modulo 256 si ottiene ${little % 256}, il primo byte. Riducendo il valore big-endian modulo 256 si ottiene ${big % 256}, l’ultimo byte.`,
        answer: answer('Valore little-endian in decimale', little, 'Metti il primo byte nelle due cifre esadecimali più a destra.'),
      }
    }),
  exerciseFamily('dig-stack-frame-arrotondamento', 'indirizzi-stack-io', 'Dimensionare e allineare un frame di stack', 'Intermedio',
    'Con stack discendente si sottrae la dimensione del frame al puntatore. Se il puntatore iniziale è allineato, sottrarre un multiplo dell’allineamento conserva tale proprietà.',
    (i) => {
      const sp = 1024 + 16 * i
      const locals = 13 + 4 * (i % 8)
      const saved = 4 * (1 + Math.floor(i / 8))
      const bytes = locals + saved
      const frame = 16 * Math.ceil(bytes / 16)
      const newSp = sp - frame
      return {
        statement: `Uno stack discendente ha SP iniziale ${sp} in decimale e richiede allineamento a 16 byte. Il frame contiene ${locals} byte di locali e ${saved} di registri salvati. Assumi i due blocchi contigui, senza requisiti interni ulteriori. Quanta memoria si riserva, quanto padding serve e qual è il nuovo SP?`,
        hint: `Somma i due blocchi, poi scegli il minimo multiplo di 16 sufficiente a contenerli.`,
        solution: `Servono almeno ${locals} + ${saved} = ${bytes} byte. Il primo multiplo di 16 sufficiente è ${frame}, quindi il padding è ${frame - bytes} byte. Il puntatore scende da ${sp} a ${sp} − ${frame} = ${newSp}.`,
        verification: `Il nuovo SP è multiplo di 16. L’intervallo da ${newSp} a ${sp - 1} inclusi contiene ${frame} byte, mentre il multiplo immediatamente precedente, ${frame - 16}, è più piccolo dei ${bytes} byte necessari.`,
        answer: answer('Nuovo puntatore SP in decimale', newSp, 'Sottrai al vecchio SP la dimensione già arrotondata del frame.'),
      }
    }),
  exerciseFamily('dig-cache-amat-penalita', 'memoria-cache-parallelismo', 'Calcolare il tempo medio con penalità aggiuntiva', 'Base',
    'Quando la penalità è il sovraccosto di ogni miss, il tempo medio somma la consultazione iniziale, sempre pagata, alla penalità pesata con la frequenza dei miss.',
    (i) => {
      const hits = 2 + i % 2
      const missPercent = 3 + i % 8
      const penalty = 30 + 5 * Math.floor(i / 8)
      const extra = missPercent * penalty / 100
      const mean = (hits * 100 + missPercent * penalty) / 100
      return {
        statement: `Ogni consultazione di una cache impiega ${hits} ns. Il ${missPercent}% degli accessi manca e aggiunge ${penalty} ns alla consultazione. Qual è il tempo medio per accesso?`,
        hint: `Il tempo base si applica anche ai miss. Converti ${missPercent}% in una probabilità prima di pesare la penalità.`,
        solution: `Il contributo medio della penalità è ${missPercent} · ${penalty}/100 = ${formatDecimal(extra)} ns. Aggiungendo la consultazione, l’AMAT è ${hits} + ${formatDecimal(extra)} = ${formatDecimal(mean)} ns.`,
        verification: `Su 100 accessi ci sono ${100 - missPercent} hit da ${hits} ns e ${missPercent} miss da ${hits + penalty} ns. Il tempo totale è ${hits * 100 + missPercent * penalty} ns. Dividendo per 100 si ottiene ancora ${formatDecimal(mean)} ns.`,
        answer: answer('Tempo medio per accesso in ns', mean, 'Pesa il costo extra dei soli miss e aggiungi il costo sempre pagato.'),
      }
    }),
  exerciseFamily('dig-amdahl-speedup-limite', 'memoria-cache-parallelismo', 'Stimare lo speedup e il suo limite con Amdahl', 'Intermedio',
    'A dimensione del problema fissata, il tempo normalizzato è la frazione seriale più la frazione parallela divisa per il numero di esecutori ideali. Lo speedup è l’inverso di quel tempo.',
    (i) => {
      const fractionPercent = [5, 10, 20, 25][Math.floor(i / 8)]
      const p = 2 + i % 8
      const denominator = fractionPercent * p + 100 - fractionPercent
      const speed = 100 * p / denominator
      const roundedSpeed = speed.toFixed(3).replace('.', ',')
      return {
        statement: `Il ${fractionPercent}% del tempo di un carico è seriale. Tutto il resto si divide idealmente tra ${p} esecutori senza overhead. Trova lo speedup con ${p} esecutori, con tre decimali, e il limite teorico al crescere del numero di esecutori.`,
        hint: `Ragiona su un tempo iniziale di 100 unità. Soltanto ${100 - fractionPercent} unità si dividono per ${p}.`,
        solution: `Il nuovo tempo è ${fractionPercent} + ${100 - fractionPercent}/${p} = ${denominator}/${p} unità. Lo speedup è ${100 * p}/${denominator}, circa ${roundedSpeed}. Con esecutori sempre più numerosi restano ${fractionPercent} unità seriali, per uno speedup limite ${100 / fractionPercent}.`,
        verification: `Moltiplicando ${denominator}/${p} per ${100 * p}/${denominator} si ritrova 100. La frazione di tempo parallela rimasta è strettamente positiva per ${p} finito, quindi ${roundedSpeed} è sotto il limite ${100 / fractionPercent}.`,
        answer: answer('Speedup con il numero di esecutori richiesto', speed, 'Dividi il tempo originario per il nuovo tempo, tenendo la parte seriale intera.', 0.00051),
        plot: {
          title: 'Speedup ideale al crescere degli esecutori',
          xLabel: 'Esecutori',
          yLabel: 'Speedup',
          series: [
            {
              label: 'Legge di Amdahl',
              points: Array.from({ length: 32 }, (_, j) => {
                const workers = j + 1
                return [workers, 100 * workers / (fractionPercent * workers + 100 - fractionPercent)]
              }),
            },
            { label: 'Limite teorico', points: [[1, 100 / fractionPercent], [32, 100 / fractionPercent]] },
          ],
        },
      }
    }),
]
