// Page sections of the next release: « New in this version » (home), the feature table of the
// compatibility page and the « Code mods » part of the mods page. Built only once the switch of
// src/data/next-release.ts is on. Player-facing only: never announce what is not public yet.
import type { Lang } from './site.ts';

export type Support = 'yes' | 'part' | 'no';

/** Support of each feature in Inazuma Eleven, Inazuma Eleven 2 and Inazuma Eleven 3, row by row. */
export const DRAFT_FEATURE_SUPPORT: readonly (readonly [Support, Support, Support])[] = [
  ['yes', 'yes', 'yes'], // quick saves and rewind
  ['yes', 'yes', 'yes'], // widescreen and 3D resolution
  ['yes', 'yes', 'yes'], // matches without a mouse
  ['part', 'part', 'part'], // the player's keys in the game's texts
  ['yes', 'yes', 'part'], // small screen that hides nothing
  ['yes', 'yes', 'yes'], // text speed
  ['yes', 'yes', 'yes'], // own save file
  ['yes', 'yes', 'yes'], // photo mode and goal replay
  ['yes', 'yes', 'yes'], // accessibility
  ['yes', 'yes', 'yes'], // achievements
  ['yes', 'yes', 'yes'], // editor
  ['yes', 'yes', 'yes'], // randomizer
  ['yes', 'yes', 'yes'], // data mods, HD textures, music
  ['yes', 'yes', 'no'], // code mods
  ['yes', 'yes', 'yes'], // match difficulty
  ['part', 'part', 'yes'], // match statistics
  ['yes', 'yes', 'yes'], // speedrun timer
  ['yes', 'yes', 'no'], // Portuguese (Brazil) and Polish menus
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
  whatsNew: {
    h: string;
    lead: string;
    items: readonly { title: string; text: string }[];
    more: string;
  };
  features: {
    h: string;
    lead: string;
    col: string;
    support: Record<Support, string>;
    /** Shown in the Inazuma Eleven 3 column while that game is not out. */
    unreleased: string;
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
    whatsNew: {
      h: 'New in this version',
      lead: 'What changes for you with launcher {launcher} and DS game kit {kit}.',
      items: [
        { title: 'Matches without a mouse', text: 'Run, pass, shoot, win duels and place your players with the keyboard or a controller. The mouse still works. European cartridges.' },
        { title: 'Your keys in the game\'s texts', text: 'Dialogues, tutorials and menus name your own keys or buttons instead of the stylus. French and English cartridges, and the Italian Inazuma Eleven.' },
        { title: 'A small screen that hides nothing', text: 'In widescreen, it moves out of the way during dialogues and duels and fades when it has nothing to show.' },
        { title: 'Text speed', text: 'Keep the game\'s pace, read faster or show each page at once.' },
        { title: 'Match difficulty', text: 'Normal, Hard or Expert: the other team presses and marks more, and its players are stronger.' },
        { title: 'Photo mode and goal replay', text: 'F10 for a free camera and filters, G to watch the last goal again in slow motion.' },
        { title: 'Accessibility', text: 'Colour filters, menu size, high contrast, fewer flashes and pressing instead of holding.' },
        { title: 'A save file of its own', text: 'Your game is also kept in a readable, checked file, with a short history. Your DS .sav stays next to it.' },
        { title: 'Portuguese and Polish menus', text: 'Brazilian Portuguese and Polish, translated by players, in the launcher and the pause menu.' },
      ],
      more: 'All release notes',
    },
    features: {
      h: 'What each game can do',
      lead: 'The features of the port, game by game, with the next versions of the launcher and the game kits.',
      col: 'Feature',
      support: { yes: 'Yes', part: 'Partly', no: 'Not yet' },
      unreleased: 'Not released yet',
      rows: [
        { name: 'Quick saves and rewind' },
        { name: 'Widescreen and higher 3D resolution' },
        { name: 'Matches without a mouse', note: 'European cartridges.' },
        { name: 'Your keys in the game\'s texts', note: 'French and English; the Italian Inazuma Eleven; German for Inazuma Eleven 3.' },
        { name: 'A small screen that hides nothing' },
        { name: 'Text speed' },
        { name: 'A save file of its own' },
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
        { name: 'Menus in Portuguese (Brazil) and Polish' },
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
    whatsNew: {
      h: 'Nouveau dans cette version',
      lead: 'Ce qui change pour toi avec le launcher {launcher} et le kit de jeu DS {kit}.',
      items: [
        { title: 'Des matchs sans souris', text: 'Cours, passe, tire, gagne tes duels et place tes joueurs au clavier ou à la manette. La souris marche toujours. Cartouches européennes.' },
        { title: 'Tes touches dans les textes du jeu', text: 'Les dialogues, tutoriels et menus nomment tes touches ou tes boutons au lieu du stylet. Cartouches françaises et anglaises, et Inazuma Eleven en italien.' },
        { title: 'Un petit écran qui ne cache rien', text: 'En écran large, il s\'écarte pendant les dialogues et les duels et s\'efface quand il n\'a rien à montrer.' },
        { title: 'La vitesse du texte', text: 'Garde le rythme du jeu, lis plus vite ou affiche chaque page d\'un coup.' },
        { title: 'La difficulté des matchs', text: 'Normal, Difficile ou Expert : l\'équipe adverse presse et marque davantage, et ses joueurs sont plus forts.' },
        { title: 'Mode photo et ralenti des buts', text: 'F10 pour une caméra libre et des filtres, G pour revoir le dernier but au ralenti.' },
        { title: 'Accessibilité', text: 'Filtres de couleurs, taille du menu, contraste élevé, moins de flashs et appuyer au lieu de maintenir.' },
        { title: 'Une sauvegarde à part entière', text: 'Ta partie est aussi gardée dans un fichier lisible et vérifié, avec un court historique. Ton .sav DS reste à côté.' },
        { title: 'Menus en portugais et en polonais', text: 'Portugais du Brésil et polonais, traduits par des joueurs, dans le launcher et le menu pause.' },
      ],
      more: 'Toutes les notes de version',
    },
    features: {
      h: 'Ce que fait chaque jeu',
      lead: 'Les fonctions du portage, jeu par jeu, avec les prochaines versions du launcher et des kits de jeu.',
      col: 'Fonction',
      support: { yes: 'Oui', part: 'En partie', no: 'Pas encore' },
      unreleased: 'Pas encore sorti',
      rows: [
        { name: 'Sauvegardes rapides et retour en arrière' },
        { name: 'Écran large et résolution 3D plus haute' },
        { name: 'Matchs sans souris', note: 'Cartouches européennes.' },
        { name: 'Tes touches dans les textes du jeu', note: 'En français et en anglais ; Inazuma Eleven en italien ; en allemand pour Inazuma Eleven 3.' },
        { name: 'Petit écran qui ne cache rien' },
        { name: 'Vitesse du texte' },
        { name: 'Fichier de sauvegarde du portage' },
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
        { name: 'Menus en portugais (Brésil) et en polonais' },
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
    whatsNew: {
      h: 'Novità di questa versione',
      lead: 'Cosa cambia per te con il launcher {launcher} e il kit di gioco DS {kit}.',
      items: [
        { title: 'Partite senza mouse', text: 'Corri, passa, tira, vinci i duelli e schiera i giocatori con la tastiera o il controller. Il mouse funziona ancora. Cartucce europee.' },
        { title: 'I tuoi tasti nei testi del gioco', text: 'Dialoghi, tutorial e menu indicano i tuoi tasti o pulsanti al posto dello stilo. Cartucce francesi e inglesi, e Inazuma Eleven in italiano.' },
        { title: 'Uno schermo piccolo che non copre nulla', text: 'In schermo largo si sposta durante dialoghi e duelli e svanisce quando non ha niente da mostrare.' },
        { title: 'Velocità del testo', text: 'Tieni il ritmo del gioco, leggi più in fretta o mostra ogni pagina subito.' },
        { title: 'Difficoltà delle partite', text: 'Normale, Difficile o Esperto: gli avversari pressano e marcano di più e i loro giocatori sono più forti.' },
        { title: 'Modalità foto e replay dei gol', text: 'F10 per la telecamera libera e i filtri, G per rivedere l\'ultimo gol al rallentatore.' },
        { title: 'Accessibilità', text: 'Filtri colore, dimensione del menu, contrasto alto, meno flash e premere invece di tenere premuto.' },
        { title: 'Un file di salvataggio tutto suo', text: 'La partita è salvata anche in un file leggibile e controllato, con una breve cronologia. Il .sav del DS resta accanto.' },
        { title: 'Menu in portoghese e polacco', text: 'Portoghese brasiliano e polacco, tradotti dai giocatori, nel launcher e nel menu di pausa.' },
      ],
      more: 'Tutte le note di versione',
    },
    features: {
      h: 'Cosa fa ogni gioco',
      lead: 'Le funzioni del port, gioco per gioco, con le prossime versioni del launcher e dei kit di gioco.',
      col: 'Funzione',
      support: { yes: 'Sì', part: 'In parte', no: 'Non ancora' },
      unreleased: 'Non ancora uscito',
      rows: [
        { name: 'Salvataggi rapidi e riavvolgimento' },
        { name: 'Schermo largo e risoluzione 3D più alta' },
        { name: 'Partite senza mouse', note: 'Cartucce europee.' },
        { name: 'I tuoi tasti nei testi del gioco', note: 'In francese e inglese; Inazuma Eleven in italiano; in tedesco per Inazuma Eleven 3.' },
        { name: 'Schermo piccolo che non copre nulla' },
        { name: 'Velocità del testo' },
        { name: 'File di salvataggio del port' },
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
        { name: 'Menu in portoghese (Brasile) e polacco' },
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
    whatsNew: {
      h: 'このバージョンの新機能',
      lead: 'ランチャー{launcher}とDSゲームキット{kit}で変わること。',
      items: [
        { title: 'マウスなしで試合', text: 'キーボードやコントローラーで走る、パス、シュート、勝負、選手の配置ができます。マウスも引き続き使えます。欧州版カートリッジ。' },
        { title: 'ゲーム内の文章が自分のキー表示に', text: '会話、チュートリアル、メニューがタッチペンの代わりに自分のキーやボタンを示します。フランス版と英語版、イタリア版の初代イナズマイレブン。' },
        { title: '何も隠さない小画面', text: 'ワイド画面では会話や勝負の間は邪魔にならない位置へ移り、映すものがないときは消えます。' },
        { title: 'テキスト速度', text: 'ゲーム本来の速さ、速め、一括表示から選べます。' },
        { title: '試合の難易度', text: 'ノーマル、ハード、エキスパート。相手はより積極的にプレスとマークをし、能力も上がります。' },
        { title: 'フォトモードとゴールのリプレイ', text: 'F10で自由カメラとフィルター、Gで直前のゴールをスローで再生。' },
        { title: 'アクセシビリティ', text: '色覚フィルター、メニューの大きさ、高コントラスト、点滅の軽減、長押しの代わりに1回押し。' },
        { title: '専用のセーブファイル', text: 'ゲームの進行は読みやすく検証されるファイルにも短い履歴つきで保存されます。DSの.savも隣に残ります。' },
        { title: 'ポルトガル語とポーランド語のメニュー', text: 'プレイヤーが翻訳したブラジル・ポルトガル語とポーランド語を、ランチャーとポーズメニューで使えます。' },
      ],
      more: 'すべてのリリースノート',
    },
    features: {
      h: '各ゲームでできること',
      lead: 'ランチャーとゲームキットの次のバージョンでの、移植版の機能をゲームごとにまとめました。',
      col: '機能',
      support: { yes: '対応', part: '一部', no: '未対応' },
      unreleased: '未公開',
      rows: [
        { name: 'クイックセーブと巻き戻し' },
        { name: 'ワイド画面と高い3D解像度' },
        { name: 'マウスなしの試合', note: '欧州版カートリッジ。' },
        { name: 'ゲーム内の文章に自分のキー', note: 'フランス語と英語、イタリア版の初代。イナズマイレブン3はドイツ語も対応。' },
        { name: '何も隠さない小画面' },
        { name: 'テキスト速度' },
        { name: '専用のセーブファイル' },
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
        { name: 'ポルトガル語（ブラジル）とポーランド語のメニュー' },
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
    whatsNew: {
      h: 'Novedades de esta versión',
      lead: 'Lo que cambia para ti con el lanzador {launcher} y el kit de juego DS {kit}.',
      items: [
        { title: 'Partidos sin ratón', text: 'Corre, pasa, chuta, gana duelos y coloca a tus jugadores con el teclado o el mando. El ratón sigue funcionando. Cartuchos europeos.' },
        { title: 'Tus teclas en los textos del juego', text: 'Los diálogos, tutoriales y menús nombran tus teclas o botones en lugar del lápiz táctil. Cartuchos franceses e ingleses, e Inazuma Eleven en italiano.' },
        { title: 'Una pantalla pequeña que no tapa nada', text: 'En panorámico se aparta durante los diálogos y duelos y se desvanece cuando no tiene nada que mostrar.' },
        { title: 'Velocidad del texto', text: 'Mantén el ritmo del juego, lee más rápido o muestra cada página de golpe.' },
        { title: 'Dificultad de los partidos', text: 'Normal, Difícil o Experto: el rival presiona y marca más, y sus jugadores son más fuertes.' },
        { title: 'Modo foto y repetición de goles', text: 'F10 para una cámara libre y filtros, G para volver a ver el último gol a cámara lenta.' },
        { title: 'Accesibilidad', text: 'Filtros de color, tamaño del menú, alto contraste, menos destellos y pulsar en vez de mantener.' },
        { title: 'Un archivo de guardado propio', text: 'La partida también se guarda en un archivo legible y verificado, con un breve historial. Tu .sav de DS queda al lado.' },
        { title: 'Menús en portugués y polaco', text: 'Portugués de Brasil y polaco, traducidos por jugadores, en el lanzador y el menú de pausa.' },
      ],
      more: 'Todas las notas de versión',
    },
    features: {
      h: 'Lo que hace cada juego',
      lead: 'Las funciones del port, juego por juego, con las próximas versiones del lanzador y de los kits de juego.',
      col: 'Función',
      support: { yes: 'Sí', part: 'En parte', no: 'Aún no' },
      unreleased: 'Aún no publicado',
      rows: [
        { name: 'Guardados rápidos y rebobinado' },
        { name: 'Pantalla panorámica y mayor resolución 3D' },
        { name: 'Partidos sin ratón', note: 'Cartuchos europeos.' },
        { name: 'Tus teclas en los textos del juego', note: 'En francés e inglés; Inazuma Eleven en italiano; en alemán para Inazuma Eleven 3.' },
        { name: 'Pantalla pequeña que no tapa nada' },
        { name: 'Velocidad del texto' },
        { name: 'Archivo de guardado propio' },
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
        { name: 'Menús en portugués (Brasil) y polaco' },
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
    whatsNew: {
      h: 'Neu in dieser Version',
      lead: 'Was sich für dich mit Launcher {launcher} und DS-Spiel-Kit {kit} ändert.',
      items: [
        { title: 'Spiele ohne Maus', text: 'Laufen, passen, schießen, Duelle gewinnen und deine Spieler aufstellen – mit Tastatur oder Controller. Die Maus geht weiterhin. Europäische Module.' },
        { title: 'Deine Tasten in den Spieltexten', text: 'Dialoge, Tutorials und Menüs nennen deine Tasten statt des Stylus. Französische und englische Module sowie das italienische Inazuma Eleven.' },
        { title: 'Ein kleiner Bildschirm, der nichts verdeckt', text: 'Im Breitbild weicht er bei Dialogen und Duellen aus und blendet sich aus, wenn er nichts zu zeigen hat.' },
        { title: 'Textgeschwindigkeit', text: 'Behalte das Tempo des Spiels, lies schneller oder lass jede Seite sofort erscheinen.' },
        { title: 'Spielschwierigkeit', text: 'Normal, Schwer oder Experte: Der Gegner presst und deckt mehr, und seine Spieler sind stärker.' },
        { title: 'Fotomodus und Torwiederholung', text: 'F10 für eine freie Kamera und Filter, G, um das letzte Tor in Zeitlupe noch einmal zu sehen.' },
        { title: 'Barrierefreiheit', text: 'Farbfilter, Menügröße, hoher Kontrast, weniger Blitze und Drücken statt Halten.' },
        { title: 'Eine eigene Speicherdatei', text: 'Dein Spielstand liegt zusätzlich in einer lesbaren, geprüften Datei mit kurzem Verlauf. Deine DS-.sav bleibt daneben.' },
        { title: 'Menüs auf Portugiesisch und Polnisch', text: 'Brasilianisches Portugiesisch und Polnisch, von Spielern übersetzt, im Launcher und im Pausenmenü.' },
      ],
      more: 'Alle Versionshinweise',
    },
    features: {
      h: 'Was jedes Spiel kann',
      lead: 'Die Funktionen der Portierung, Spiel für Spiel, mit den nächsten Versionen des Launchers und der Spiel-Kits.',
      col: 'Funktion',
      support: { yes: 'Ja', part: 'Teilweise', no: 'Noch nicht' },
      unreleased: 'Noch nicht erschienen',
      rows: [
        { name: 'Schnellspeicherungen und Zurückspulen' },
        { name: 'Breitbild und höhere 3D-Auflösung' },
        { name: 'Spiele ohne Maus', note: 'Europäische Module.' },
        { name: 'Deine Tasten in den Spieltexten', note: 'Auf Französisch und Englisch; das italienische Inazuma Eleven; für Inazuma Eleven 3 auch auf Deutsch.' },
        { name: 'Kleiner Bildschirm, der nichts verdeckt' },
        { name: 'Textgeschwindigkeit' },
        { name: 'Eigene Speicherdatei' },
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
        { name: 'Menüs auf Portugiesisch (Brasilien) und Polnisch' },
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
