// Release notes in this language, by release id (see src/data/releases.ts). Copy the player-facing
// bullets of the GitHub release body; **Bold** at the start of a bullet is its title.
import type { ReleaseNotes } from '../releases.ts';

const notes: ReleaseNotes = {
  'launcher-0.1.35': {
    added: [
      "**Inazuma Eleven 3 in RecompLauncher e Quiver**: *Fuoco Esplosivo*, *Lampo Folgorante* e *Ogre all'attacco!* hanno ora una propria voce, con il kit 3DS incluso negli archivi Windows, Linux e macOS.",
    ],
    fixed: [
      "**Requisito Linux**: il manifest dei cataloghi richiede ora glibc 2.39, in linea con i kit di gioco inclusi, così i sistemi più vecchi vengono avvisati prima della preparazione.",
      "**Preparazione più sicura su macOS**: le biblioteche condivise del motore vengono sostituite tramite copia e rinomina invece di essere sovrascritte sul posto, preservando le firme macOS.",
    ],
  },
  'launcher-0.1.33': {
    added: [
      "**Cinque nuove cartucce**: Inazuma Eleven (Spagna), Inazuma Eleven 2 Tempesta di Fuoco e Bufera di Neve (Italia), e Inazuma Eleven 2 Tormenta de Fuego e Ventisca Eterna (Spagna) ora si possono giocare, ognuna con la sua mod del testo HD.",
      "**Inazuma Eleven (Giappone) in anteprima**: ora si può giocare la cartuccia giapponese. Resta segnata «Anteprima» finché non sarà testata di più; i suoi salvataggi sono elencati ma non si possono ancora modificare.",
      "**Inazuma Eleven 3 (3DS) in arrivo**: la tua cartuccia viene riconosciuta e mostrata in anteprima; il gioco arriverà presto in una versione tutta sua.",
      "**Spagnolo e tedesco**: il launcher e il menu di pausa ora sono anche in spagnolo e in tedesco, sei lingue in tutto.",
      "**Schermo inferiore in una seconda finestra**: l'impostazione «Seconda finestra» apre lo schermo inferiore in una finestra a parte, da spostare su un altro monitor. F4 scambia i due schermi.",
      "**Limite a 30 fps**: il gioco mostra un fotogramma su due mentre il gioco, il suono e i comandi mantengono tutta la loro velocità. Utile con gli strumenti di generazione dei fotogrammi come Lossless Scaling.",
      "**Schermo panoramico 16:10**: una nuova scelta accanto a 16:9 e 21:9. Auto la sceglie sugli schermi di questa forma, come lo Steam Deck.",
      "**Benchmark delle prestazioni**: un pulsante nella pagina Schermo del menu di pausa misura le risoluzioni 3D da ×1 a ×4 per circa un minuto e consiglia la più alta che il tuo PC regge senza rallentare.",
      "**Schema dei comandi**: la pagina Comandi del menu di pausa mostra un DS. Fai clic su uno dei suoi pulsanti, poi premi il tasto o il pulsante da assegnare.",
      "**Obiettivi in RecompLauncher**: il gioco ora invia i suoi obiettivi a RecompLauncher.",
      "**Discord per Inazuma Eleven**: su tutte le cartucce di Inazuma Eleven, Discord mostra dove sei, la tua partita e il punteggio in diretta, come per Inazuma Eleven 2.",
      "**Editor dei salvataggi per Inazuma Eleven**: ora si possono modificare anche i salvataggi europei di Inazuma Eleven: punti, oggetti, livelli e impostazioni.",
      "**Tecniche nell'editor dei salvataggi**: cambia le sei tecniche imparate da ogni giocatore, in Inazuma Eleven e Inazuma Eleven 2.",
      "**L'editor del gioco su più cartucce**: le cartucce inglesi, italiane e spagnole di Inazuma Eleven e Inazuma Eleven 2 ora hanno l'editor del gioco.",
      "**Il Mac su RecompLauncher e Quiver**: questi cataloghi ora possono installare il gioco su Mac.",
      "**Immagine più nitida su Mac**: FXAA, SMAA e AMD FSR 1 ora funzionano anche su Mac.",
    ],
    changed: [
      "**Titoli delle cartucce**: ogni gioco mostra in grande il titolo originale della sua cartuccia, con sotto, in piccolo, il nome di quell'edizione nella tua lingua quando è diverso. L'etichetta regione · lingua è sempre esatta, Ctrl K trova entrambi i nomi, e cambiare regione non passa mai da Firestorm a Blizzard.",
      "**Uno schermo panoramico più ampio**: i personaggi in 3D ai lati dell'immagine non spariscono più troppo presto, e le cartucce europee di Inazuma Eleven hanno lo schermo tattile allargato e la borsa nelle bande laterali.",
      "**3D più veloce ad alta risoluzione**: dal 3D ×2, il 3D è disegnato su un massimo di quattro core del processore; circa 2,6 volte più veloce a ×4.",
      "**Un launcher più leggero**: legge solo le parti della cartuccia che gli servono e ricorda quello che ha trovato, e le operazioni lunghe non bloccano più la sua finestra.",
      "**Salvataggi di ogni versione**: i salvataggi della cartuccia in uso vengono per primi. Quelli creati con un’altra cartuccia (altra regione, o Tempesta di Fuoco con Bufera di Neve) sono elencati in « Altre versioni » e si avviano solo dopo un avviso, con un pulsante « Gioca comunque ». L’importazione di un salvataggio di un altro gioco indica la sua versione esatta. Anche l’importazione chiede prima, con « Importa comunque ». Entrambe le domande hanno la casella « Non mostrare più questo messaggio »; Impostazioni › Avanzate riattiva la domanda.",
      "**Impostazioni per tutti i giochi, o per un gioco**: le tue preferenze (comandi, icone dei pulsanti, lingua, volume, schermo intero, sincronizzazione verticale, schermo panoramico, filtro dello schermo, dimensione della finestra) ora sono le stesse in ogni gioco. Ciò che dipende dal PC o dal gioco (risoluzione 3D, anti-aliasing, FSR, levigatura delle texture, fotogrammi intermedi, motore di rendering, limite di fotogrammi, disposizione degli schermi) resta per gioco, uguale in tutte le sue versioni, così un gioco più pesante può tenere un 3D più basso. Ogni impostazione lo indica: « Tutti i giochi » o il nome del gioco.",
    ],
    fixed: [
      "**Scelta della cartuccia**: passare in fretta da una cartuccia all'altra, per esempio Tempête de Feu → Tempête de Glace → Tempête de Feu, a volte finiva su quella sbagliata. La cartuccia scelta è ora sempre quella mostrata e avviata.",
      "**Clic nel suono** quando il gioco recuperava il ritardo dopo un momento pesante, e un ritardo del suono più lungo all'avvio.",
      "**Cartelle con accenti** (Windows): il gioco funziona quando il nome della sua cartella contiene lettere accentate o giapponesi.",
      "**Schermi da 120 a 240 Hz**: l'immagine resta fluida, senza tearing.",
      "**Molte correzioni di stabilità** nel gioco e nel launcher: memoria, suono, operazioni in background e immagine.",
    ],
  },
  'kitDs-0.1.64': {
    changed: [
      "**Avviso quando il PC non regge**: sopra ×2, se le immagini arrivano in ritardo o l'audio si interrompe per un po', il gioco lo segnala una volta e il menu di pausa propone una risoluzione 3D più bassa. Non cambia nulla senza la tua scelta.",
      "**Riavvolgimento più leggero**: con la 3D alta conserva i suoi 30 secondi e costa molto meno.",
    ],
    fixed: [
      "**La borsa con lo schermo panoramico**: un solo tocco apre di nuovo il menu dopo aver trascinato la borsa al bordo dello schermo.",
      "**Windows: il gioco si prepara di nuovo con il launcher 0.1.32**: il kit 0.1.63 richiedeva due librerie di Windows che il launcher 0.1.32 non collega, e la preparazione si fermava. Ora vengono caricate durante il gioco.",
    ],
  },
};

export default notes;
