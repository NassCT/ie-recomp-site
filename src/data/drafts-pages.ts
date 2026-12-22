// Page sections prepared for the next release (see drafts.ts): the feature table of the
// compatibility page and the « Code mods » part of the mods page. Like the draft notes, they are only
// built into a SHOW_DRAFTS=1 preview; when the release is out, move the texts into src/i18n.
// Player-facing only: never announce what is not public yet (online play, accounts…).
import type { Lang } from './site.ts';

export type Support = 'yes' | 'part' | 'no';

/** Support of each feature in Inazuma Eleven, Inazuma Eleven 2 and Inazuma Eleven 3, row by row. */
export const DRAFT_FEATURE_SUPPORT: readonly (readonly [Support, Support, Support])[] = [
  ['yes', 'yes', 'yes'], // quick saves and rewind
  ['yes', 'yes', 'yes'], // widescreen and 3D resolution
  ['yes', 'yes', 'yes'], // photo mode and goal replay
  ['yes', 'yes', 'yes'], // accessibility
  ['yes', 'yes', 'yes'], // achievements
  ['yes', 'yes', 'yes'], // editor
  ['yes', 'yes', 'yes'], // randomizer
  ['yes', 'yes', 'yes'], // data mods, HD textures, music
  ['yes', 'yes', 'no'], // code mods
  ['yes', 'yes', 'no'], // match difficulty
  ['part', 'part', 'no'], // match statistics
  ['yes', 'yes', 'no'], // speedrun timer
];

/** The engine's guide to code mods (the French one for the French site). */
export const NATIVE_MODS_DOC: Record<Lang, string> = {
  en: 'https://github.com/NassCT/ie-recomp-engine/blob/main/docs/mods/NATIVE-MODS.md',
  fr: 'https://github.com/NassCT/ie-recomp-engine/blob/main/docs/mods/NATIVE-MODS.fr.md',
  it: 'https://github.com/NassCT/ie-recomp-engine/blob/main/docs/mods/NATIVE-MODS.md',
  ja: 'https://github.com/NassCT/ie-recomp-engine/blob/main/docs/mods/NATIVE-MODS.md',
  es: 'https://github.com/NassCT/ie-recomp-engine/blob/main/docs/mods/NATIVE-MODS.md',
  de: 'https://github.com/NassCT/ie-recomp-engine/blob/main/docs/mods/NATIVE-MODS.md',
};
export const NATIVE_MODS_EXAMPLES = 'https://github.com/NassCT/ie-recomp-engine/tree/main/examples/native-mods';

export interface DraftPageTexts {
  features: {
    h: string;
    lead: string;
    col: string;
    support: Record<Support, string>;
    rows: readonly { name: string; note?: string }[];
  };
  codeMods: {
    h: string;
    p: string;
    can: readonly string[];
    warnH: string;
    warnP: string;
    examplesH: string;
    examples: readonly { title: string; text: string }[];
    guide: string;
    examplesLink: string;
  };
}

export const DRAFT_PAGES: Record<Lang, DraftPageTexts> = {
  en: {
    features: {
      h: 'What each game can do',
      lead: 'The features of the port, game by game, with the next versions of the launcher and the game kits.',
      col: 'Feature',
      support: { yes: 'Yes', part: 'Partly', no: 'Not yet' },
      rows: [
        { name: 'Quick saves and rewind' },
        { name: 'Widescreen and higher 3D resolution' },
        { name: 'Photo mode and goal replay' },
        { name: 'Accessibility options' },
        { name: 'Achievements' },
        { name: 'Editor (players, special techniques, teams)' },
        { name: 'Randomizer' },
        { name: 'Data mods, HD textures and music' },
        { name: 'Code mods' },
        { name: 'Match difficulty (Hard, Expert)' },
        { name: 'Match statistics', note: 'Complete on the French Inazuma Eleven 2 cartridges; the goals elsewhere.' },
        { name: 'Speedrun timer' },
      ],
    },
    codeMods: {
      h: 'Code mods',
      p: "Data mods change the game's files. Code mods go further: a small library, loaded by the game, that changes how the game itself behaves. Every function of the game is a real function on your PC, so a mod can hook it directly. Inazuma Eleven and Inazuma Eleven 2, on Windows, Linux and macOS.",
      can: [
        'Run code before a function of the game, after it, or in its place.',
        "Read and change the game's memory, the buttons and the touch screen it sees, and draw over the picture.",
        'Add options to the Mods page of the launcher and of the pause menu.',
      ],
      warnH: 'Only install what you trust',
      warnP: 'A code mod runs code on your PC. The launcher asks before turning one on for the first time, and again after each update of the mod: install code mods only from sources you trust.',
      examplesH: 'Three examples, with their source',
      examples: [
        { title: 'No touch', text: 'The start of Inazuma Eleven with buttons only: A types the key under the cursor of the name keyboard, Select opens the bag.' },
        { title: 'Fast walk', text: 'Walk from 1.25 to 2 times faster on the field, set in the Mods page.' },
        { title: 'Debug overlay', text: "Shows the files the game opens, the code it loads and the team leader's position." },
      ],
      guide: 'Write a code mod',
      examplesLink: 'See the examples',
    },
  },
  fr: {
    features: {
      h: 'Ce que fait chaque jeu',
      lead: 'Les fonctions du portage, jeu par jeu, avec les prochaines versions du launcher et des kits de jeu.',
      col: 'Fonction',
      support: { yes: 'Oui', part: 'En partie', no: 'Pas encore' },
      rows: [
        { name: 'Sauvegardes rapides et retour en arrière' },
        { name: 'Écran large et résolution 3D plus haute' },
        { name: 'Mode photo et ralenti des buts' },
        { name: "Options d'accessibilité" },
        { name: 'Succès' },
        { name: 'Éditeur (joueurs, supertechniques, équipes)' },
        { name: 'Randomizer' },
        { name: 'Mods de données, textures HD et musique' },
        { name: 'Mods de code' },
        { name: 'Difficulté des matchs (Difficile, Expert)' },
        { name: 'Statistiques de match', note: "Complètes sur les cartouches françaises d'Inazuma Eleven 2 ; les buts ailleurs." },
        { name: 'Chrono de speedrun' },
      ],
    },
    codeMods: {
      h: 'Mods de code',
      p: "Les mods de données changent les fichiers du jeu. Les mods de code vont plus loin : une petite bibliothèque, chargée par le jeu, qui change la façon dont le jeu lui-même se comporte. Chaque fonction du jeu est une vraie fonction sur ton PC, alors un mod peut s'y accrocher directement. Inazuma Eleven et Inazuma Eleven 2, sous Windows, Linux et macOS.",
      can: [
        "Faire tourner du code avant une fonction du jeu, après elle, ou à sa place.",
        "Lire et changer la mémoire du jeu, les boutons et l'écran tactile qu'il voit, et dessiner par-dessus l'image.",
        'Ajouter des options à la page Mods du launcher et du menu pause.',
      ],
      warnH: "N'installe que ce qui est de confiance",
      warnP: "Un mod de code fait tourner du code sur ton PC. Le launcher te demande ton accord avant de l'activer la première fois, et de nouveau après chaque mise à jour du mod : n'installe des mods de code que de sources de confiance.",
      examplesH: 'Trois exemples, avec leur source',
      examples: [
        { title: 'Sans tactile', text: "Le début d'Inazuma Eleven avec les seuls boutons : A tape la touche sous le curseur du clavier du nom, Select ouvre le sac." },
        { title: 'Marche rapide', text: 'Marche de 1,25 à 2 fois plus vite sur le terrain, réglable dans la page Mods.' },
        { title: 'Debug overlay', text: "Montre les fichiers que le jeu ouvre, le code qu'il charge et la position du chef d'équipe." },
      ],
      guide: 'Écrire un mod de code',
      examplesLink: 'Voir les exemples',
    },
  },
  it: {
    features: {
      h: 'Cosa fa ogni gioco',
      lead: 'Le funzioni del port, gioco per gioco, con le prossime versioni del launcher e dei kit di gioco.',
      col: 'Funzione',
      support: { yes: 'Sì', part: 'In parte', no: 'Non ancora' },
      rows: [
        { name: 'Salvataggi rapidi e riavvolgimento' },
        { name: 'Schermo largo e risoluzione 3D più alta' },
        { name: 'Modalità foto e replay dei gol' },
        { name: 'Opzioni di accessibilità' },
        { name: 'Obiettivi' },
        { name: 'Editor (giocatori, supertecniche, squadre)' },
        { name: 'Randomizer' },
        { name: 'Mod di dati, texture HD e musica' },
        { name: 'Mod di codice' },
        { name: 'Difficoltà delle partite (Difficile, Esperto)' },
        { name: 'Statistiche della partita', note: 'Complete sulle cartucce francesi di Inazuma Eleven 2; altrove i gol.' },
        { name: 'Timer per speedrun' },
      ],
    },
    codeMods: {
      h: 'Mod di codice',
      p: 'Le mod di dati cambiano i file del gioco. Le mod di codice vanno oltre: una piccola libreria, caricata dal gioco, che cambia il comportamento del gioco stesso. Ogni funzione del gioco è una vera funzione sul tuo PC, quindi una mod può agganciarsi direttamente. Inazuma Eleven e Inazuma Eleven 2, su Windows, Linux e macOS.',
      can: [
        'Eseguire codice prima di una funzione del gioco, dopo, o al suo posto.',
        "Leggere e cambiare la memoria del gioco, i pulsanti e lo schermo touch che vede, e disegnare sopra l'immagine.",
        'Aggiungere opzioni alla pagina Mod del launcher e del menu di pausa.',
      ],
      warnH: 'Installa solo ciò di cui ti fidi',
      warnP: "Una mod di codice esegue codice sul tuo PC. Il launcher chiede conferma prima di attivarla la prima volta, e di nuovo dopo ogni aggiornamento della mod: installa mod di codice solo da fonti di cui ti fidi.",
      examplesH: 'Tre esempi, con il loro sorgente',
      examples: [
        { title: 'Senza touch', text: "L'inizio di Inazuma Eleven con i soli pulsanti: A preme il tasto sotto il cursore della tastiera del nome, Select apre la borsa." },
        { title: 'Passo veloce', text: 'Cammina da 1,25 a 2 volte più veloce sulla mappa, da regolare nella pagina Mod.' },
        { title: 'Debug overlay', text: 'Mostra i file che il gioco apre, il codice che carica e la posizione del capitano.' },
      ],
      guide: 'Scrivere una mod di codice',
      examplesLink: 'Vedi gli esempi',
    },
  },
  ja: {
    features: {
      h: '各ゲームでできること',
      lead: 'ランチャーとゲームキットの次のバージョンでの、移植版の機能をゲームごとにまとめました。',
      col: '機能',
      support: { yes: '対応', part: '一部', no: '未対応' },
      rows: [
        { name: 'クイックセーブと巻き戻し' },
        { name: 'ワイド画面と高い3D解像度' },
        { name: 'フォトモードとゴールのリプレイ' },
        { name: 'アクセシビリティのオプション' },
        { name: '実績' },
        { name: 'エディター（選手、必殺技、チーム）' },
        { name: 'ランダマイザー' },
        { name: 'データMod、HDテクスチャ、音楽' },
        { name: 'コードMod' },
        { name: '試合の難易度（ハード、エキスパート）' },
        { name: '試合の統計', note: 'フランス版のイナズマイレブン2ではすべて対応、ほかは得点のみ。' },
        { name: 'スピードランタイマー' },
      ],
    },
    codeMods: {
      h: 'コードMod',
      p: 'データModはゲームのファイルを変えます。コードModはさらに一歩進んで、ゲームが読み込む小さなライブラリでゲームそのものの動きを変えます。ゲームの関数はすべてPC上の本物の関数なので、Modから直接フックできます。イナズマイレブンとイナズマイレブン2に対応（Windows、Linux、macOS）。',
      can: [
        'ゲームの関数の前、後、または代わりにコードを実行する。',
        'ゲームのメモリ、ゲームが受け取るボタンやタッチ画面の入力を読み書きし、画面の上に描画する。',
        'ランチャーとポーズメニューのModページにオプションを追加する。',
      ],
      warnH: '信頼できるものだけをインストール',
      warnP: 'コードModはPC上でコードを実行します。ランチャーは初めて有効にするときと、Modが更新されるたびに確認します。コードModは信頼できる入手元のものだけをインストールしてください。',
      examplesH: 'ソース付きの3つの例',
      examples: [
        { title: 'タッチなし', text: 'イナズマイレブンの序盤をボタンだけで。Aで名前入力のカーソル下のキーを押し、Selectでバッグを開きます。' },
        { title: '早歩き', text: 'フィールドを1.25〜2倍の速さで歩けます。Modページで設定できます。' },
        { title: 'デバッグオーバーレイ', text: 'ゲームが開くファイル、読み込むコード、リーダーの位置を表示します。' },
      ],
      guide: 'コードModを作る',
      examplesLink: '例を見る',
    },
  },
  es: {
    features: {
      h: 'Lo que hace cada juego',
      lead: 'Las funciones del port, juego por juego, con las próximas versiones del lanzador y de los kits de juego.',
      col: 'Función',
      support: { yes: 'Sí', part: 'En parte', no: 'Aún no' },
      rows: [
        { name: 'Guardados rápidos y rebobinado' },
        { name: 'Pantalla panorámica y mayor resolución 3D' },
        { name: 'Modo foto y repetición de goles' },
        { name: 'Opciones de accesibilidad' },
        { name: 'Logros' },
        { name: 'Editor (jugadores, supertécnicas, equipos)' },
        { name: 'Randomizer' },
        { name: 'Mods de datos, texturas HD y música' },
        { name: 'Mods de código' },
        { name: 'Dificultad de los partidos (Difícil, Experto)' },
        { name: 'Estadísticas del partido', note: 'Completas en los cartuchos franceses de Inazuma Eleven 2; los goles en los demás.' },
        { name: 'Cronómetro de speedrun' },
      ],
    },
    codeMods: {
      h: 'Mods de código',
      p: 'Los mods de datos cambian los archivos del juego. Los mods de código van más allá: una pequeña biblioteca, cargada por el juego, que cambia cómo se comporta el propio juego. Cada función del juego es una función real en tu PC, así que un mod puede engancharse a ella directamente. Inazuma Eleven e Inazuma Eleven 2, en Windows, Linux y macOS.',
      can: [
        'Ejecutar código antes de una función del juego, después o en su lugar.',
        'Leer y cambiar la memoria del juego, los botones y la pantalla táctil que ve, y dibujar sobre la imagen.',
        'Añadir opciones a la página Mods del lanzador y del menú de pausa.',
      ],
      warnH: 'Instala solo lo que sea de confianza',
      warnP: 'Un mod de código ejecuta código en tu PC. El lanzador te pregunta antes de activarlo por primera vez, y de nuevo tras cada actualización del mod: instala mods de código solo de fuentes de confianza.',
      examplesH: 'Tres ejemplos, con su código fuente',
      examples: [
        { title: 'Sin táctil', text: 'El inicio de Inazuma Eleven solo con botones: A pulsa la tecla bajo el cursor del teclado del nombre, Select abre la bolsa.' },
        { title: 'Paso rápido', text: 'Camina de 1,25 a 2 veces más rápido en el mapa, ajustable en la página Mods.' },
        { title: 'Debug overlay', text: 'Muestra los archivos que abre el juego, el código que carga y la posición del capitán.' },
      ],
      guide: 'Escribir un mod de código',
      examplesLink: 'Ver los ejemplos',
    },
  },
  de: {
    features: {
      h: 'Was jedes Spiel kann',
      lead: 'Die Funktionen der Portierung, Spiel für Spiel, mit den nächsten Versionen des Launchers und der Spiel-Kits.',
      col: 'Funktion',
      support: { yes: 'Ja', part: 'Teilweise', no: 'Noch nicht' },
      rows: [
        { name: 'Schnellspeicherungen und Zurückspulen' },
        { name: 'Breitbild und höhere 3D-Auflösung' },
        { name: 'Fotomodus und Torwiederholung' },
        { name: 'Barrierefreiheitsoptionen' },
        { name: 'Erfolge' },
        { name: 'Editor (Spieler, Spezialtechniken, Teams)' },
        { name: 'Randomizer' },
        { name: 'Daten-Mods, HD-Texturen und Musik' },
        { name: 'Code-Mods' },
        { name: 'Spielschwierigkeit (Schwer, Experte)' },
        { name: 'Spielstatistiken', note: 'Vollständig auf den französischen Modulen von Inazuma Eleven 2; sonst die Tore.' },
        { name: 'Speedrun-Timer' },
      ],
    },
    codeMods: {
      h: 'Code-Mods',
      p: 'Daten-Mods ändern die Dateien des Spiels. Code-Mods gehen weiter: eine kleine Bibliothek, die das Spiel lädt und die das Verhalten des Spiels selbst ändert. Jede Funktion des Spiels ist eine echte Funktion auf deinem PC, also kann sich eine Mod direkt einklinken. Inazuma Eleven und Inazuma Eleven 2, unter Windows, Linux und macOS.',
      can: [
        'Code vor einer Funktion des Spiels ausführen, danach oder an ihrer Stelle.',
        'Den Speicher des Spiels, die Tasten und den Touchscreen, die es sieht, lesen und ändern und über das Bild zeichnen.',
        'Der Mods-Seite des Launchers und des Pausenmenüs Optionen hinzufügen.',
      ],
      warnH: 'Installiere nur, was vertrauenswürdig ist',
      warnP: 'Eine Code-Mod führt Code auf deinem PC aus. Der Launcher fragt, bevor er eine zum ersten Mal einschaltet, und erneut nach jedem Update der Mod: Installiere Code-Mods nur aus Quellen, denen du vertraust.',
      examplesH: 'Drei Beispiele mit ihrem Quellcode',
      examples: [
        { title: 'Ohne Touch', text: 'Der Anfang von Inazuma Eleven nur mit Tasten: A tippt die Taste unter dem Cursor der Namenstastatur, Select öffnet die Tasche.' },
        { title: 'Schnell gehen', text: 'Auf dem Feld 1,25- bis 2-mal so schnell gehen, einstellbar auf der Mods-Seite.' },
        { title: 'Debug overlay', text: 'Zeigt die Dateien, die das Spiel öffnet, den Code, den es lädt, und die Position des Teamführers.' },
      ],
      guide: 'Eine Code-Mod schreiben',
      examplesLink: 'Beispiele ansehen',
    },
  },
};
