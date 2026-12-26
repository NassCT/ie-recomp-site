// Release notes of the next release, written before it is out. Versions, date and switch are in
// src/data/next-release.ts: nothing here is built into the site until the switch is on.
// Player-facing only: never announce what is not public yet.
import type { Lang } from './site.ts';
import type { Product, Release, ReleaseNotes } from './releases.ts';
import { DESKTOP_DRAFT, IE3_DRAFT, IE3_SHOWN, NEXT_RELEASE } from './next-release.ts';

const { desktop, ie3 } = NEXT_RELEASE;
// Marked « Draft » only in a SHOW_DRAFTS preview: with SITE_RELEASE the pages are those of release day.
const release = (product: Product, version: string, date: string, draft: boolean): Release =>
  ({ id: `${product}-${version}`, product, version, date, ...(draft ? { draft: true as const } : {}) });

export const DRAFT_RELEASES: readonly Release[] = [
  release('launcher', desktop.launcher, desktop.date, DESKTOP_DRAFT),
  release('kitDs', desktop.kitDs, desktop.date, DESKTOP_DRAFT),
  release('kit3ds', ie3.kit3ds, ie3.date, IE3_DRAFT),
];

/** Notes by product; DRAFT_NOTES files them under the release ids. `launcherIe3`: what the launcher's
 * notes add when Inazuma Eleven 3 comes out with it. The same texts go in the launcher's and the kit's
 * own notes on release day: `node scripts/print-notes.ts kitDs fr`. */
const NOTES: Record<Lang, Record<Product | 'launcherIe3', ReleaseNotes[string]>> = {
  en: {
    launcher: {
      added: [
        "**Randomizer** (Mods page): shuffles special techniques, opponents, formations, kits, shops and recruits from your cartridge.",
        "**Friends' teams** (Saves › More): add a friend's team to your save and play against it, without the internet.",
        "**Editor**: also change match rules and formations.",
        "**A livelier Home**: a random picture from your cartridge each time it opens, and a new game menu.",
        "**Accessibility**: interface size, high contrast, less motion and colour filters.",
        "**Polish and Brazilian Portuguese**, translated by players credited in Settings › About.",
      ],
      changed: [
        "**Simpler settings**, laid out as in the games' pause menu.",
        "**Before an update**, the launcher tells you how many quick saves will stop working.",
        "**The Windows files are not signed**: Windows may show \"Unknown publisher\" (More info › Run anyway).",
      ],
      fixed: [
        "**Inazuma Eleven 2 save editor**: a player who left and came back no longer shows twice.",
        "**Drop-down lists on Linux** can be read again.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)**: the launcher prepares the game from your cartridge and keeps it up to date, with its saves, the Editor and the Randomizer (still being tested).",
      ],
    },
    kitDs: {
      added: [
        "**Match difficulty**: Normal, Hard or Expert. On Expert, the other team is clearly stronger.",
        "**Weather and time of day**: snow, rain, storm, fog, petals, evening or night, or following the season. Off at the start.",
        "**Nintendo's online gifts are back**: 12 items and 60 players, in Multiplayer › Download. The Japanese cartridge gives fewer.",
        "**\"Unlimited\" pictures per second**: 3D as smooth as your PC can make it.",
        "**Camera zoom, game font and text speed** to set in the pause menu.",
        "**Accessibility**: colour filters, high contrast, fewer flashes, menu size.",
        "**Pause menu in Polish and Brazilian Portuguese**, translated by players.",
      ],
      changed: [
        "**Quick saves from before this update no longer load**: save in the game's own menu before you update. Your saves, settings and achievements are kept.",
        "**3D about twice as fast**, and closer to the DS.",
        "**A tidier pause menu**. FXAA and FSR 1 are gone, and 3D goes up to ×8.",
        "**Widescreen**: the small screen no longer hides the game.",
        "**A clearer log**: if the game crashes, it gives the cause and the place.",
      ],
      fixed: [
        "**The game's save is written in one go**: closing the game at the wrong time no longer damages it. Not on the Japanese cartridge yet.",
        "**Picture**: players missing at the edges in widescreen, and flaws during special techniques.",
        "**Gamepad**: plugged in during the game, it also works in the pause menu.",
      ],
    },
    kit3ds: {
      added: [
        "**Inazuma Eleven 3 on PC**: the six European cartridges of Bomb Blast, Lightning Bolt and Team Ogre Attacks! The Ogre story was played to the credits; the other two were tried less, so keep a copy of your save.",
        "**The comfort of the DS games**: same pause menu, quick saves, rewind, fast-forward, accessibility, match difficulty and text speed.",
        "**A sharper picture**: 3D up to ×8, widescreen and crisp text.",
        "**Choose the frames per second**: 30 as on the 3DS, 60 or \"Unlimited\".",
        "**Play with a controller only**: a stick moves the stylus on the bottom screen.",
        "**The Nintendo Network content, without a connection**: 32 items and 60 players, with \"Update?\" in the game's Multiplayer menu.",
        "**\"Link +\" without a second console** (Team Ogre Attacks!): 76 players and 32 sets of items.",
        "**32 achievements** and a Discord presence.",
        "**Mods**: data, HD textures and music.",
        "**Randomizer, still being tested**: keep a copy of your save.",
      ],
    },
  },
  fr: {
    launcher: {
      added: [
        "**Randomizer** (page Mods) : mélange supertechniques, adversaires, formations, tenues, boutiques et recrues à partir de ta cartouche.",
        "**Équipes d'amis** (Sauvegardes › Plus) : ajoute l'équipe d'un ami à ta sauvegarde et joue contre elle, sans Internet.",
        "**Éditeur** : change aussi les règles des matchs et les formations.",
        "**Un accueil plus vivant** : une image de ta cartouche au hasard à chaque ouverture, et un menu des jeux refait.",
        "**Accessibilité** : taille de l'interface, contraste élevé, moins d'animations et filtres de couleurs.",
        "**Polonais et portugais du Brésil**, traduits par des joueurs crédités dans Paramètres › À propos.",
      ],
      changed: [
        "**Des paramètres plus simples**, rangés comme dans le menu pause des jeux.",
        "**Avant une mise à jour**, le launcher te dit combien de sauvegardes rapides ne marcheront plus.",
        "**Les fichiers Windows ne sont pas signés** : Windows peut afficher « Éditeur inconnu » (Informations complémentaires › Exécuter quand même).",
      ],
      fixed: [
        "**Éditeur de sauvegarde d'Inazuma Eleven 2** : un joueur parti puis revenu n'apparaît plus deux fois.",
        "**Les listes déroulantes sous Linux** sont de nouveau lisibles.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)** : le launcher prépare le jeu à partir de ta cartouche et le tient à jour, avec ses sauvegardes, l'Éditeur et le Randomizer (à l'essai).",
      ],
    },
    kitDs: {
      added: [
        "**Difficulté des matchs** : Normal, Difficile ou Expert. En Expert, l'équipe adverse est nettement plus forte.",
        "**Météo et heure du jour** : neige, pluie, orage, brouillard, pétales, soir ou nuit, ou selon la saison. Désactivé au départ.",
        "**Les cadeaux en ligne de Nintendo sont de retour** : 12 objets et 60 joueurs, dans Multijoueur › Téléchargement. La cartouche japonaise en donne moins.",
        "**Images par seconde « Illimité »** : une 3D aussi fluide que ton PC le peut.",
        "**Zoom caméra, police du jeu et vitesse du texte** à régler dans le menu pause.",
        "**Accessibilité** : filtres de couleurs, contraste élevé, moins d'éclairs, taille du menu.",
        "**Menu pause en polonais et en portugais du Brésil**, traduit par des joueurs.",
      ],
      changed: [
        "**Les sauvegardes rapides d'avant cette mise à jour ne se chargent plus** : sauvegarde dans le menu du jeu avant de mettre à jour. Tes sauvegardes, réglages et succès sont gardés.",
        "**Une 3D environ deux fois plus rapide**, et plus proche de la DS.",
        "**Un menu pause mieux rangé**. FXAA et FSR 1 disparaissent, et la 3D va jusqu'à ×8.",
        "**Écran large** : le petit écran ne cache plus le jeu.",
        "**Un journal plus clair** : si le jeu plante, il dit la cause et l'endroit.",
      ],
      fixed: [
        "**La sauvegarde du jeu s'écrit d'un coup** : fermer le jeu au mauvais moment ne l'abîme plus. Pas encore sur la cartouche japonaise.",
        "**Image** : joueurs absents sur les bords en écran large, et défauts pendant les supertechniques.",
        "**Manette** : branchée pendant le jeu, elle marche aussi dans le menu pause.",
      ],
    },
    kit3ds: {
      added: [
        "**Inazuma Eleven 3 sur PC** : les six cartouches européennes de Feu Explosif, Foudre Céleste et Les Ogres attaquent ! L'histoire des Ogres a été jouée jusqu'au générique ; les deux autres ont été moins essayées, garde une copie de ta sauvegarde.",
        "**Le confort des jeux DS** : même menu pause, sauvegardes rapides, retour en arrière, accélération, accessibilité, difficulté des matchs et vitesse du texte.",
        "**Une image plus nette** : 3D jusqu'à ×8, écran large et textes nets.",
        "**Images par seconde au choix** : 30 comme sur la 3DS, 60 ou « Illimité ».",
        "**Tout à la manette** : un stick déplace le stylet sur l'écran du bas.",
        "**Le contenu du Nintendo Network, sans connexion** : 32 articles et 60 joueurs, avec « Mettre à jour ? » dans le menu Multijoueur du jeu.",
        "**« Link + » sans deuxième console** (Les Ogres attaquent !) : 76 joueurs et 32 lots d'objets.",
        "**32 succès** et une présence Discord.",
        "**Mods** : données, textures HD et musiques.",
        "**Randomizer, à l'essai** : garde une copie de ta sauvegarde.",
      ],
    },
  },
  it: {
    launcher: {
      added: [
        "**Randomizer** (pagina Mod): rimescola tecniche speciali, avversari, moduli, divise, negozi e reclute a partire dalla tua cartuccia.",
        "**Squadre degli amici** (Salvataggi › Altro): aggiungi la squadra di un amico al tuo salvataggio e giocaci contro, senza internet.",
        "**Editor**: cambia anche le regole delle partite e i moduli.",
        "**Una Home più viva**: un'immagine a caso della tua cartuccia a ogni apertura, e un menu dei giochi rifatto.",
        "**Accessibilità**: dimensione dell'interfaccia, alto contrasto, meno animazioni e filtri colore.",
        "**Polacco e portoghese brasiliano**, tradotti da giocatori citati in Impostazioni › Informazioni.",
      ],
      changed: [
        "**Impostazioni più semplici**, ordinate come nel menu di pausa dei giochi.",
        "**Prima di un aggiornamento**, il launcher ti dice quanti salvataggi rapidi smetteranno di funzionare.",
        "**I file Windows non sono firmati**: Windows può mostrare \"Autore sconosciuto\" (Ulteriori informazioni › Esegui comunque).",
      ],
      fixed: [
        "**Editor dei salvataggi di Inazuma Eleven 2**: un giocatore andato via e poi tornato non compare più due volte.",
        "**Gli elenchi a discesa su Linux** si leggono di nuovo.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)**: il launcher prepara il gioco dalla tua cartuccia e lo tiene aggiornato, con i suoi salvataggi, l'Editor e il Randomizer (in prova).",
      ],
    },
    kitDs: {
      added: [
        "**Difficoltà delle partite**: Normale, Difficile o Esperto. In Esperto, la squadra avversaria è nettamente più forte.",
        "**Meteo e ora del giorno**: neve, pioggia, temporale, nebbia, petali, sera o notte, oppure secondo la stagione. Disattivato all'inizio.",
        "**Tornano i regali online di Nintendo**: 12 oggetti e 60 giocatori, in Multigiocatore › Download. La cartuccia giapponese ne dà meno.",
        "**Immagini al secondo \"Illimitato\"**: un 3D fluido quanto il tuo PC permette.",
        "**Zoom telecamera, carattere del gioco e velocità del testo** da regolare nel menu di pausa.",
        "**Accessibilità**: filtri colore, alto contrasto, meno lampi, dimensione del menu.",
        "**Menu di pausa in polacco e portoghese brasiliano**, tradotto da giocatori.",
      ],
      changed: [
        "**I salvataggi rapidi precedenti a questo aggiornamento non si caricano più**: salva nel menu del gioco prima di aggiornare. I tuoi salvataggi, impostazioni e obiettivi restano.",
        "**3D circa due volte più veloce**, e più vicino al DS.",
        "**Un menu di pausa più ordinato**. FXAA e FSR 1 non ci sono più, e il 3D arriva a ×8.",
        "**Schermo panoramico**: lo schermo piccolo non nasconde più il gioco.",
        "**Un registro più chiaro**: se il gioco si blocca, dice la causa e il punto.",
      ],
      fixed: [
        "**Il salvataggio del gioco viene scritto in un colpo solo**: chiudere il gioco nel momento sbagliato non lo danneggia più. Non ancora sulla cartuccia giapponese.",
        "**Immagine**: giocatori mancanti ai bordi in schermo panoramico, e difetti durante le tecniche speciali.",
        "**Controller**: collegato durante il gioco, funziona anche nel menu di pausa.",
      ],
    },
    kit3ds: {
      added: [
        "**Inazuma Eleven 3 su PC**: le sei cartucce europee di Fuoco Esplosivo, Lampo Folgorante e Ogre all’attacco! La storia di Ogre è stata giocata fino ai titoli di coda; gli altri due sono stati provati meno, quindi tieni una copia del tuo salvataggio.",
        "**La comodità dei giochi DS**: stesso menu di pausa, salvataggi rapidi, riavvolgimento, avanzamento rapido, accessibilità, difficoltà delle partite e velocità del testo.",
        "**Un'immagine più nitida**: 3D fino a ×8, schermo panoramico e testi nitidi.",
        "**Immagini al secondo a scelta**: 30 come su 3DS, 60 o \"Illimitato\".",
        "**Tutto con il controller**: uno stick muove lo stilo sullo schermo inferiore.",
        "**I contenuti del Nintendo Network, senza connessione**: 32 articoli e 60 giocatori, con l'aggiornamento nel menu Multigiocatore del gioco.",
        "**\"Link +\" senza una seconda console** (Ogre all’attacco!): 76 giocatori e 32 gruppi di oggetti.",
        "**32 obiettivi** e una presenza Discord.",
        "**Mod**: dati, texture HD e musiche.",
        "**Randomizer, in prova**: tieni una copia del tuo salvataggio.",
      ],
    },
  },
  ja: {
    launcher: {
      added: [
        "**ランダマイザー**（MODページ）：あなたのカートリッジをもとに、必殺技、対戦相手、フォーメーション、ユニフォーム、お店、仲間をシャッフルします。",
        "**友だちのチーム**（セーブ › その他）：友だちのチームを自分のセーブに追加して、インターネットなしで対戦できます。",
        "**エディター**：試合のルールとフォーメーションも変更できます。",
        "**より楽しいホーム**：開くたびにカートリッジの画像がランダムに表示され、ゲームメニューも新しくなりました。",
        "**アクセシビリティ**：画面の表示サイズ、ハイコントラスト、アニメーション軽減、カラーフィルター。",
        "**ポーランド語とブラジルポルトガル語**：翻訳したプレイヤーの名前は設定 › 情報に載っています。",
      ],
      changed: [
        "**設定をシンプルに**：ゲームのポーズメニューと同じ並びになりました。",
        "**アップデートの前に**、使えなくなるクイックセーブの数をランチャーが知らせます。",
        "**Windows版のファイルは署名されていません**：「不明な発行元」と表示されることがあります（詳細情報 › 実行）。",
      ],
      fixed: [
        "**イナズマイレブン2のセーブエディター**：一度抜けて戻った選手が二重に表示されなくなりました。",
        "**Linuxのドロップダウンリスト**が再び読めるようになりました。",
      ],
    },
    launcherIe3: {
      added: [
        "**イナズマイレブン3（3DS）**：ランチャーがあなたのカートリッジからゲームを準備し、最新に保ちます。セーブ、エディター、ランダマイザー（テスト中）にも対応しています。",
      ],
    },
    kitDs: {
      added: [
        "**試合の難易度**：ノーマル、ハード、エキスパート。エキスパートでは相手チームがはっきりと強くなります。",
        "**天気と時間帯**：雪、雨、嵐、霧、花びら、夕方、夜、または季節に合わせて。最初はオフです。",
        "**任天堂の配信アイテムと選手が復活**：通信 › ダウンロードで12個のアイテムと60人の選手が手に入ります。日本版カートリッジではこれより少なくなります。",
        "**1秒あたりの画像数「できるだけ多く」**：PCの性能いっぱいまで3Dがなめらかになります。",
        "**カメラのズーム、ゲームの文字、文字の速さ**をポーズメニューで設定できます。",
        "**アクセシビリティ**：カラーフィルター、ハイコントラスト、点滅の軽減、メニューの大きさ。",
        "**ポーズメニューのポーランド語とブラジルポルトガル語**：プレイヤーによる翻訳です。",
      ],
      changed: [
        "**このアップデートより前のクイックセーブは読み込めなくなります**：アップデートの前にゲーム内のメニューでセーブしてください。セーブ、設定、実績はそのまま残ります。",
        "**3Dが約2倍速く**、DSの見た目にも近くなりました。",
        "**ポーズメニューを整理**：FXAAとFSR 1はなくなり、3Dは最大×8です。",
        "**ワイド画面**：小さい画面がゲームを隠さなくなりました。",
        "**わかりやすいログ**：ゲームが異常終了したとき、原因と場所が記録されます。",
      ],
      fixed: [
        "**ゲームのセーブを一度に書き込み**：悪いタイミングでゲームを閉じても壊れなくなりました。日本版カートリッジはまだ対象外です。",
        "**画像**：ワイド画面の端で選手が消える問題と、必殺技中の表示の乱れを直しました。",
        "**コントローラー**：ゲーム中に接続しても、ポーズメニューで使えます。",
      ],
    },
    kit3ds: {
      added: [
        "**イナズマイレブン3をPCで**：スパーク、ボンバー、ジ・オーガのヨーロッパ版カートリッジ6種類。ジ・オーガの物語はエンディングまでプレイしました。ほかの2本は試した時間が短いので、セーブのコピーを取っておいてください。",
        "**DSのゲームと同じ快適さ**：同じポーズメニュー、クイックセーブ、巻き戻し、早送り、アクセシビリティ、試合の難易度、文字の速さ。",
        "**よりくっきりした画像**：3Dは最大×8、ワイド画面、くっきりした文字。",
        "**1秒あたりの画像数を選べます**：3DSと同じ30、60、または「むせいげん」。",
        "**コントローラーだけで操作**：スティックで下画面のタッチペンを動かします。",
        "**ニンテンドーネットワークの内容を、接続なしで**：ゲームのマルチプレイメニューの「更新」で、商品32点と選手60人。",
        "**「Link +」を2台目の本体なしで**（ジ・オーガ）：選手76人とアイテム32セット。",
        "**32個の実績**とDiscordの表示。",
        "**MOD**：データ、HDテクスチャー、音楽。",
        "**ランダマイザー、テスト中**：セーブのコピーを取っておいてください。",
      ],
    },
  },
  es: {
    launcher: {
      added: [
        "**Randomizer** (página Mods): mezcla supertécnicas, rivales, formaciones, equipaciones, tiendas y fichajes a partir de tu cartucho.",
        "**Equipos de amigos** (Partidas › Más): añade el equipo de un amigo a tu partida y juega contra él, sin internet.",
        "**Editor**: cambia también las reglas de los partidos y las formaciones.",
        "**Un inicio más vivo**: una imagen de tu cartucho al azar cada vez que se abre, y un menú de juegos renovado.",
        "**Accesibilidad**: tamaño de la interfaz, alto contraste, menos animaciones y filtros de color.",
        "**Polaco y portugués de Brasil**, traducidos por jugadores acreditados en Ajustes › Acerca de.",
      ],
      changed: [
        "**Ajustes más sencillos**, ordenados como en el menú de pausa de los juegos.",
        "**Antes de una actualización**, el launcher te dice cuántos guardados rápidos dejarán de funcionar.",
        "**Los archivos de Windows no están firmados**: Windows puede mostrar «Editor desconocido» (Más información › Ejecutar de todas formas).",
      ],
      fixed: [
        "**Editor de partidas de Inazuma Eleven 2**: un jugador que se fue y volvió ya no aparece dos veces.",
        "**Las listas desplegables en Linux** vuelven a leerse.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)**: el launcher prepara el juego a partir de tu cartucho y lo mantiene al día, con sus partidas, el Editor y el Randomizer (en pruebas).",
      ],
    },
    kitDs: {
      added: [
        "**Dificultad de los partidos**: Normal, Difícil o Experto. En Experto, el equipo rival es claramente más fuerte.",
        "**Clima y hora del día**: nieve, lluvia, tormenta, niebla, pétalos, tarde o noche, o según la estación. Desactivado al principio.",
        "**Vuelven los regalos en línea de Nintendo**: 12 objetos y 60 jugadores, en Multijugador › Descargar. El cartucho japonés da menos.",
        "**Imágenes por segundo «Ilimitado»**: un 3D tan fluido como pueda tu PC.",
        "**Zoom de cámara, fuente del juego y velocidad del texto** para ajustar en el menú de pausa.",
        "**Accesibilidad**: filtros de color, alto contraste, menos destellos, tamaño del menú.",
        "**Menú de pausa en polaco y portugués de Brasil**, traducido por jugadores.",
      ],
      changed: [
        "**Los guardados rápidos anteriores a esta actualización ya no se cargan**: guarda en el menú del juego antes de actualizar. Tus partidas, ajustes y logros se conservan.",
        "**3D unas dos veces más rápido**, y más cercano a la DS.",
        "**Un menú de pausa más ordenado**. FXAA y FSR 1 desaparecen, y el 3D llega hasta ×8.",
        "**Pantalla panorámica**: la pantalla pequeña ya no tapa el juego.",
        "**Un registro más claro**: si el juego se cierra por un error, dice la causa y el lugar.",
      ],
      fixed: [
        "**La partida del juego se escribe de una vez**: cerrar el juego en mal momento ya no la daña. Todavía no en el cartucho japonés.",
        "**Imagen**: jugadores ausentes en los bordes en panorámico, y defectos durante las supertécnicas.",
        "**Mando**: conectado durante el juego, también funciona en el menú de pausa.",
      ],
    },
    kit3ds: {
      added: [
        "**Inazuma Eleven 3 en PC**: los seis cartuchos europeos de Fuego Explosivo, Rayo Celeste y ¡La amenaza del Ogro! La historia del Ogro se jugó hasta los créditos; los otros dos se probaron menos, así que guarda una copia de tu partida.",
        "**La comodidad de los juegos de DS**: mismo menú de pausa, guardados rápidos, rebobinado, avance rápido, accesibilidad, dificultad de los partidos y velocidad del texto.",
        "**Una imagen más nítida**: 3D hasta ×8, pantalla panorámica y textos nítidos.",
        "**Imágenes por segundo a elegir**: 30 como en la 3DS, 60 o «Ilimitado».",
        "**Todo con el mando**: un stick mueve el lápiz en la pantalla inferior.",
        "**El contenido de Nintendo Network, sin conexión**: 32 artículos y 60 jugadores, con la actualización del menú Multijugador del juego.",
        "**«Link +» sin una segunda consola** (¡La amenaza del Ogro!): 76 jugadores y 32 lotes de objetos.",
        "**32 logros** y una presencia en Discord.",
        "**Mods**: datos, texturas HD y músicas.",
        "**Randomizer, en pruebas**: guarda una copia de tu partida.",
      ],
    },
  },
  de: {
    launcher: {
      added: [
        "**Randomizer** (Seite Mods): mischt Spezialtechniken, Gegner, Formationen, Trikots, Läden und Neuzugänge aus deinem Modul.",
        "**Teams von Freunden** (Spielstände › Mehr): Füge das Team eines Freundes deinem Spielstand hinzu und spiele dagegen, ohne Internet.",
        "**Editor**: ändert jetzt auch Spielregeln und Formationen.",
        "**Eine lebendigere Startseite**: bei jedem Öffnen ein zufälliges Bild aus deinem Modul und ein neues Spielmenü.",
        "**Barrierefreiheit**: Größe der Oberfläche, hoher Kontrast, weniger Animationen und Farbfilter.",
        "**Polnisch und brasilianisches Portugiesisch**, übersetzt von Spielern, die unter Einstellungen › Über genannt werden.",
      ],
      changed: [
        "**Einfachere Einstellungen**, geordnet wie im Pausenmenü der Spiele.",
        "**Vor einem Update** sagt dir der Launcher, wie viele Schnellspeicherungen nicht mehr funktionieren werden.",
        "**Die Windows-Dateien sind nicht signiert**: Windows kann „Unbekannter Herausgeber“ anzeigen (Weitere Informationen › Trotzdem ausführen).",
      ],
      fixed: [
        "**Spielstand-Editor von Inazuma Eleven 2**: Ein Spieler, der gegangen und zurückgekommen ist, erscheint nicht mehr doppelt.",
        "**Auswahllisten unter Linux** sind wieder lesbar.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)**: Der Launcher bereitet das Spiel aus deinem Modul vor und hält es aktuell, mit Spielständen, Editor und Randomizer (noch im Test).",
      ],
    },
    kitDs: {
      added: [
        "**Schwierigkeit der Spiele**: Normal, Schwer oder Experte. Auf Experte ist das gegnerische Team deutlich stärker.",
        "**Wetter und Tageszeit**: Schnee, Regen, Gewitter, Nebel, Blütenblätter, Abend oder Nacht, oder je nach Jahreszeit. Am Anfang aus.",
        "**Nintendos Online-Geschenke sind zurück**: 12 Items und 60 Spieler, unter Mehrspieler › Download. Das japanische Modul gibt weniger.",
        "**Bilder pro Sekunde „Unbegrenzt“**: 3D so flüssig, wie dein PC es schafft.",
        "**Kamerazoom, Spielschrift und Textgeschwindigkeit** lassen sich im Pausenmenü einstellen.",
        "**Barrierefreiheit**: Farbfilter, hoher Kontrast, weniger Blitze, Menügröße.",
        "**Pausenmenü auf Polnisch und brasilianischem Portugiesisch**, übersetzt von Spielern.",
      ],
      changed: [
        "**Schnellspeicherungen von vor diesem Update laden nicht mehr**: Speichere im Menü des Spiels, bevor du aktualisierst. Deine Spielstände, Einstellungen und Erfolge bleiben erhalten.",
        "**3D etwa doppelt so schnell** und näher am DS.",
        "**Ein aufgeräumteres Pausenmenü**. FXAA und FSR 1 fallen weg, und 3D geht bis ×8.",
        "**Breitbild**: Der kleine Bildschirm verdeckt das Spiel nicht mehr.",
        "**Ein klareres Protokoll**: Stürzt das Spiel ab, nennt es Ursache und Stelle.",
      ],
      fixed: [
        "**Der Spielstand des Spiels wird in einem Zug geschrieben**: Das Spiel im falschen Moment zu schließen, beschädigt ihn nicht mehr. Noch nicht auf dem japanischen Modul.",
        "**Bild**: fehlende Spieler an den Rändern im Breitbild und Bildfehler bei Spezialtechniken.",
        "**Controller**: Während des Spiels angeschlossen, funktioniert er auch im Pausenmenü.",
      ],
    },
    kit3ds: {
      added: [
        "**Inazuma Eleven 3 auf dem PC**: die sechs europäischen Module von Explosion, Kettenblitz und Team Oger greift an! Die Oger-Geschichte wurde bis zum Abspann gespielt; die beiden anderen wurden weniger getestet, also behalte eine Kopie deines Spielstands.",
        "**Der Komfort der DS-Spiele**: gleiches Pausenmenü, Schnellspeicherungen, Zurückspulen, Vorspulen, Barrierefreiheit, Schwierigkeit der Spiele und Textgeschwindigkeit.",
        "**Ein schärferes Bild**: 3D bis ×8, Breitbild und scharfe Texte.",
        "**Bilder pro Sekunde nach Wahl**: 30 wie auf dem 3DS, 60 oder „Unbegrenzt“.",
        "**Alles mit dem Controller**: Ein Stick bewegt den Stift auf dem unteren Bildschirm.",
        "**Die Inhalte des Nintendo Network, ohne Verbindung**: 32 Artikel und 60 Spieler, über die Aktualisierung im Mehrspieler-Menü des Spiels.",
        "**„Link +“ ohne zweite Konsole** (Team Oger greift an!): 76 Spieler und 32 Gegenstandspakete.",
        "**32 Erfolge** und eine Discord-Präsenz.",
        "**Mods**: Daten, HD-Texturen und Musik.",
        "**Randomizer, noch im Test**: Behalte eine Kopie deines Spielstands.",
      ],
    },
  },
};

/** One product's notes; the launcher's with or without Inazuma Eleven 3. */
export function draftNotes(lang: Lang, product: Product, withIe3: boolean): ReleaseNotes[string] {
  const n = NOTES[lang][product];
  if (product !== 'launcher' || !withIe3) return n;
  return { ...n, added: [...(NOTES[lang].launcherIe3.added ?? []), ...(n.added ?? [])] };
}

// Marked pure, so that a build without the next release drops all of these notes.
const byId = (lang: Lang): ReleaseNotes =>
  Object.fromEntries(DRAFT_RELEASES.map((r) => [r.id, draftNotes(lang, r.product, IE3_SHOWN)]));

export const DRAFT_NOTES: Record<Lang, ReleaseNotes> = {
  en: /* @__PURE__ */ byId('en'), fr: /* @__PURE__ */ byId('fr'), it: /* @__PURE__ */ byId('it'), ja: /* @__PURE__ */ byId('ja'), es: /* @__PURE__ */ byId('es'), de: /* @__PURE__ */ byId('de'),
};
