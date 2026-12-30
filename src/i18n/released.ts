// Texts put right once launcher 0.1.34, game kit 0.1.65 and Inazuma Eleven 3 were out: applied over
// the dictionary and its next/ patch when both switches are on. One line per language, in the order
// of ORDER. Inazuma Eleven 3 runs on Windows, Linux and macOS (Apple silicon; Intel untested).
import type { Dict } from './en.ts';
import type { Lang } from '../data/site.ts';
import { merge } from './next.ts';

type Six = readonly [en: string, fr: string, it: string, ja: string, es: string, de: string];
const ORDER: readonly Lang[] = ['en', 'fr', 'it', 'ja', 'es', 'de'];
const same = (s: string): Six => [s, s, s, s, s, s];

/** Path in the dictionary (list positions included) → the text in each language. */
export const RELEASED: Record<string, Six> = {
  'seo.home.title': ['IE Recomp — Inazuma Eleven 1, 2 & 3 on PC', 'IE Recomp — Inazuma Eleven 1, 2 et 3 sur PC', 'IE Recomp — Inazuma Eleven 1, 2 e 3 su PC', 'IE Recomp — イナズマイレブン1・2・3をPCで', 'IE Recomp — Inazuma Eleven 1, 2 y 3 en PC', 'IE Recomp — Inazuma Eleven 1, 2 & 3 auf dem PC'],
  'seo.home.description': [
    'Inazuma Eleven Recomp: play your own Inazuma Eleven 1, 2 (DS) and 3 (3DS) cartridges natively on PC. HD 3D, widescreen, mods. Free and open source.',
    'Inazuma Eleven Recomp : joue à tes cartouches Inazuma Eleven 1, 2 (DS) et 3 (3DS) en natif sur PC. 3D HD, écran large, mods. Gratuit et open source.',
    'Inazuma Eleven Recomp: gioca alle tue cartucce Inazuma Eleven 1, 2 (DS) e 3 (3DS) in nativo su PC. 3D HD, schermo panoramico, mod. Gratis e open source.',
    'お持ちのイナズマイレブン1・2（DS）と3（3DS）をPCでネイティブに。HD 3D、ワイドスクリーン、MOD対応。無料。',
    'Inazuma Eleven Recomp: juega a tus cartuchos de Inazuma Eleven 1, 2 (DS) y 3 (3DS) de forma nativa en PC. 3D HD, panorámica y mods. Gratis.',
    'Inazuma Eleven Recomp: Spiele deine Module von Inazuma Eleven 1, 2 (DS) und 3 (3DS) nativ auf dem PC. HD-3D, Breitbild, Mods. Kostenlos.'],
  'seo.compat.title': ['Inazuma Eleven 1, 2, 3 PC compatibility — IE Recomp', 'Inazuma Eleven 1, 2, 3 sur PC : compatibilité — IE Recomp', 'Inazuma Eleven 1, 2, 3 su PC: compatibilità — IE Recomp', 'イナズマイレブン PC版の対応状況 — IE Recomp', 'Inazuma Eleven 1, 2, 3 en PC: compatibilidad — IE Recomp', 'Inazuma Eleven 1, 2, 3 am PC: Kompatibilität — IE Recomp'],
  'seo.news.description': [
    'IE Recomp release notes: what each version changes when you play Inazuma Eleven 1, 2 and 3 on PC, from new cartridges to fixes.',
    "Notes de version d'IE Recomp : ce que chaque version change pour jouer à Inazuma Eleven 1, 2 et 3 sur PC, cartouches et corrections.",
    'Note di versione di IE Recomp: cosa cambia a ogni versione per giocare a Inazuma Eleven 1, 2 e 3 su PC, tra cartucce e correzioni.',
    'IE Recompのリリースノート。PCでイナズマイレブン1・2・3を遊ぶうえで各バージョンの変更点を、対応カートリッジから修正までまとめています。',
    'Notas de versión de IE Recomp: qué cambia en cada versión para jugar a Inazuma Eleven 1, 2 y 3 en PC, de los cartuchos a las correcciones.',
    'Versionshinweise zu IE Recomp: was jede Version für Inazuma Eleven 1, 2 und 3 auf dem PC ändert, von neuen Modulen bis zu Korrekturen.'],
  'seo.download.description': [
    'The free, open-source IE Recomp launcher for Windows, Linux (Steam Deck) and macOS: build Inazuma Eleven 1, 2 or 3 from your own cartridge.',
    'Le launcher IE Recomp, gratuit et open source, pour Windows, Linux (Steam Deck) et macOS : construis Inazuma Eleven 1, 2 ou 3 depuis ta cartouche.',
    'Il launcher IE Recomp, gratuito e open source, per Windows, Linux (Steam Deck) e macOS: crea Inazuma Eleven 1, 2 o 3 dalla tua cartuccia.',
    '無料のIE Recompランチャー（Windows・Linux・macOS）。カートリッジからイナズマイレブン1・2・3を作成します。',
    'El lanzador IE Recomp, gratis y de código abierto, para Windows, Linux (Steam Deck) y macOS: crea Inazuma Eleven 1, 2 o 3 desde tu cartucho.',
    'Der kostenlose Open-Source-Launcher IE Recomp für Windows, Linux (Steam Deck) und macOS: Inazuma Eleven 1, 2 oder 3 aus deinem Modul bauen.'],
  'home.lead': [
    'IE Recomp translates the code of your Nintendo DS or 3DS cartridge into native C++ for your computer, once: sharp 3D up to ×8, 16:9 and 21:9 widescreen, 60 fps, gamepad, mods and a built-in editor. Free, MIT open source, no game data included.',
    "IE Recomp traduit une seule fois le code de ta cartouche Nintendo DS ou 3DS en C++ natif pour ton ordinateur : 3D nette jusqu'à ×8, écran large 16:9 et 21:9, 60 fps, manette, mods et éditeur intégré. Gratuit, open source MIT, aucune donnée de jeu incluse.",
    'IE Recomp traduce una sola volta il codice della tua cartuccia Nintendo DS o 3DS in C++ nativo per il tuo computer: 3D nitido fino a ×8, schermo panoramico 16:9 e 21:9, 60 fps, controller, mod ed editor integrato. Gratuito, open source MIT, nessun dato di gioco incluso.',
    'IE Recompは、お持ちのニンテンドーDS・3DSカートリッジのコードを一度だけネイティブC++に変換します。最大×8の鮮明な3D、16:9・21:9のワイドスクリーン、60 fps、コントローラー、MOD、内蔵エディターに対応。無料、MITオープンソース、ゲームデータは一切含みません。',
    'IE Recomp traduce una sola vez el código de tu cartucho de Nintendo DS o 3DS a C++ nativo para tu ordenador: 3D nítido hasta ×8, pantalla panorámica 16:9 y 21:9, 60 fps, mando, mods y editor integrado. Gratis, código abierto MIT, sin datos del juego.',
    'IE Recomp übersetzt den Code deines Nintendo-DS- oder 3DS-Moduls einmalig in natives C++ für deinen Computer: scharfes 3D bis ×8, Breitbild in 16:9 und 21:9, 60 fps, Controller, Mods und integrierter Editor. Kostenlos, Open Source (MIT), keine Spieldaten enthalten.'],
  'home.newsBadge': [
    'New · Launcher {launcher}, DS game kit {kit} and Inazuma Eleven 3', 'Nouveau · Launcher {launcher}, kit de jeu DS {kit} et Inazuma Eleven 3', 'Novità · Launcher {launcher}, kit di gioco DS {kit} e Inazuma Eleven 3',
    '新着 · ランチャー{launcher}、DSゲームキット{kit}、イナズマイレブン3', 'Nuevo · Lanzador {launcher}, kit de juego DS {kit} e Inazuma Eleven 3', 'Neu · Launcher {launcher}, DS-Spiel-Kit {kit} und Inazuma Eleven 3'],
  'home.compare.scenes.2.tab': same('3DS · IE3'),
  'home.compare.scenes.2.afterAlt': [
    'Exploring in Inazuma Eleven 3: Team Ogre Attacks! with IE Recomp, in HD 3D and 16:9 widescreen', "Exploration d'Inazuma Eleven 3 : Les Ogres attaquent ! avec IE Recomp, en 3D HD et écran large 16:9", "Esplorazione di Inazuma Eleven 3: Ogre all'attacco! con IE Recomp, in 3D HD e schermo panoramico 16:9",
    'IE Recompで動く『イナズマイレブン3 ジ・オーガ』の探索シーン（HD 3D・16:9ワイドスクリーン）', 'Exploración de Inazuma Eleven 3: ¡La amenaza del Ogro! con IE Recomp, en 3D HD y panorámica 16:9', 'Erkundung in Inazuma Eleven 3: Team Oger greift an! mit IE Recomp, in HD-3D und 16:9-Breitbild'],
  'home.compare.scenes.2.afterLabel': ['IE Recomp · HD 3D · 16:9', 'IE Recomp · 3D HD · 16:9', 'IE Recomp · 3D HD · 16:9', 'IE Recomp · HD 3D · 16:9', 'IE Recomp · 3D HD · 16:9', 'IE Recomp · HD-3D · 16:9'],
  'home.gamesSub': [
    '19 verified cartridges (13 DS and 6 European 3DS), one clear entry per game, with the region and language found automatically.',
    '19 cartouches vérifiées (13 DS et 6 3DS européennes), une entrée claire par jeu, avec la région et la langue reconnues automatiquement.',
    '19 cartucce verificate (13 DS e 6 3DS europee), una voce chiara per gioco, con regione e lingua riconosciute automaticamente.',
    '確認済みカートリッジ19種（DS 13種、欧州版3DS 6種）。ゲームごとに1項目にまとめ、地域と言語は自動で判別します。',
    '19 cartuchos verificados (13 de DS y 6 europeos de 3DS), una entrada clara por juego, con la región y el idioma detectados automáticamente.',
    '19 geprüfte Module (13 DS und 6 europäische 3DS), ein klarer Eintrag pro Spiel, Region und Sprache werden automatisch erkannt.'],
  'home.ie3.alt': [
    'Inazuma Eleven 3: Team Ogre Attacks! in IE Recomp, in HD 3D and 16:9 widescreen', 'Inazuma Eleven 3 : Les Ogres attaquent ! dans IE Recomp, en 3D HD et écran large 16:9', "Inazuma Eleven 3: Ogre all'attacco! in IE Recomp, in 3D HD e schermo panoramico 16:9",
    'IE Recompで動く『イナズマイレブン3 ジ・オーガ』（HD 3D・16:9ワイドスクリーン）', 'Inazuma Eleven 3: ¡La amenaza del Ogro! en IE Recomp, en 3D HD y panorámica 16:9', 'Inazuma Eleven 3: Team Oger greift an! in IE Recomp, in HD-3D und 16:9-Breitbild'],
  'home.ie3.points.1': ['Six European cartridges · Windows, Linux and macOS', 'Six cartouches européennes · Windows, Linux et macOS', 'Sei cartucce europee · Windows, Linux e macOS', '欧州版カートリッジ6種 · Windows・Linux・macOS', 'Seis cartuchos europeos · Windows, Linux y macOS', 'Sechs europäische Module · Windows, Linux und macOS'],
  'home.gamesPreview.2.regions': ['6 European 3DS cartridges · Windows, Linux and macOS', '6 cartouches 3DS européennes · Windows, Linux et macOS', '6 cartucce 3DS europee · Windows, Linux e macOS', '欧州版3DSカートリッジ6種 · Windows・Linux・macOS', '6 cartuchos europeos de 3DS · Windows, Linux y macOS', '6 europäische 3DS-Module · Windows, Linux und macOS'],
  'compat.notes.ie3First': ['Story played to the end. Windows, Linux and macOS (Apple silicon; Intel untested).', "Histoire jouée jusqu'au bout. Windows, Linux et macOS (Apple silicon ; Intel non testé).", 'Storia giocata fino alla fine. Windows, Linux e macOS (Apple silicon; Intel non testato).', 'ストーリーを最後までプレイ済み。Windows・Linux・macOS（Appleシリコン、Intel未テスト）。', 'Historia jugada hasta el final. Windows, Linux y macOS (Apple silicon; Intel sin probar).', 'Geschichte bis zum Ende gespielt. Windows, Linux und macOS (Apple Silicon; Intel ungetestet).'],
  'compat.notes.ie3Next': ['Same engine, tried for less time: tell us what goes wrong. Windows, Linux and macOS (Apple silicon; Intel untested).', 'Même moteur, essayé moins longtemps : dis-nous ce qui ne va pas. Windows, Linux et macOS (Apple silicon ; Intel non testé).', 'Stesso motore, provato meno a lungo: dicci cosa non va. Windows, Linux e macOS (Apple silicon; Intel non testato).', '同じエンジンですが、試した時間は短めです。問題があれば教えてください。Windows・Linux・macOS（Appleシリコン、Intel未テスト）。', 'Mismo motor, probado menos tiempo: dinos qué falla. Windows, Linux y macOS (Apple silicon; Intel sin probar).', 'Gleiche Engine, kürzer ausprobiert: Sag uns, was nicht stimmt. Windows, Linux und macOS (Apple Silicon; Intel ungetestet).'],
  'games.lead': [
    '19 verified cartridges (13 Nintendo DS and 6 European Nintendo 3DS). IE Recomp finds the exact region and language of your cartridge and keeps its original title. You always bring your own legal copy.',
    '19 cartouches vérifiées (13 Nintendo DS et 6 Nintendo 3DS européennes). IE Recomp reconnaît la région et la langue exactes de ta cartouche et garde son titre d’origine. Tu fournis toujours ta propre copie légale.',
    '19 cartucce verificate (13 Nintendo DS e 6 Nintendo 3DS europee). IE Recomp riconosce regione e lingua esatte della tua cartuccia e ne mantiene il titolo originale. La copia legale è sempre la tua.',
    '確認済みカートリッジ19種（ニンテンドーDS 13種、欧州版ニンテンドー3DS 6種）。IE Recompはカートリッジの地域と言語を正確に判別し、原題をそのまま表示します。ご自身の正規コピーが必要です。',
    '19 cartuchos verificados (13 de Nintendo DS y 6 europeos de Nintendo 3DS). IE Recomp reconoce la región y el idioma exactos de tu cartucho y conserva su título original. La copia legal siempre la pones tú.',
    '19 geprüfte Module (13 Nintendo DS und 6 europäische Nintendo 3DS). IE Recomp erkennt Region und Sprache deines Moduls genau und behält den Originaltitel bei. Deine eigene legale Kopie bringst du immer selbst mit.'],
  'games.cards.0.summary': [
    "Raimon's first story, native on PC. The French version was played to the credits and beyond; the English, Italian and Spanish ones run the same engine and were played less. The Japanese 2008 cartridge (YEEJ) is in preview.",
    "Le premier chapitre de Raimon, en natif sur PC. La version française a été jouée jusqu'au générique et au-delà ; les versions anglaise, italienne et espagnole utilisent le même moteur et ont été moins jouées. La cartouche japonaise de 2008 (YEEJ) est en aperçu.",
    'Il primo capitolo della Raimon, nativo su PC. La versione francese è stata giocata fino ai titoli di coda e oltre; quelle inglese, italiana e spagnola usano lo stesso motore e sono state giocate meno. La cartuccia giapponese del 2008 (YEEJ) è in anteprima.',
    '雷門の最初の物語をPCでネイティブに。フランス語版はエンディングとその後までプレイ済み。英語・イタリア語・スペイン語版も同じエンジンで動きますが、プレイ時間は短めです。2008年の日本版（YEEJ）はプレビューです。',
    'El primer capítulo del Raimon, nativo en PC. La versión francesa se ha jugado hasta los créditos y más allá; la inglesa, la italiana y la española usan el mismo motor y se han jugado menos. El cartucho japonés de 2008 (YEEJ) está en vista previa.',
    'Raimons erstes Kapitel, nativ auf dem PC. Die französische Fassung wurde bis zum Abspann und darüber hinaus gespielt; die englische, italienische und spanische nutzen dieselbe Engine und wurden weniger gespielt. Das japanische Modul von 2008 (YEEJ) ist in der Vorschau.'],
  'games.cards.1.summary': [
    'Both editions play from kickoff to the credits and the post-game, in four languages: HD 3D, widescreen, optional HD text, save and game editors, Randomizer and achievements.',
    "Les deux versions se jouent du début au générique et à l'après-jeu, en quatre langues : 3D HD, écran large, texte HD en option, éditeurs de sauvegarde et de jeu, Randomizer et succès.",
    "Entrambe le versioni si giocano dall'inizio ai titoli di coda e al post-gioco, in quattro lingue: 3D HD, schermo panoramico, testo HD opzionale, editor dei salvataggi e del gioco, Randomizer e obiettivi.",
    '両バージョンとも最初からエンディング、クリア後まで4言語でプレイできます。HD 3D、ワイドスクリーン、HDテキスト（任意）、セーブとゲームのエディター、ランダマイザー、実績に対応。',
    'Las dos versiones se juegan de principio a fin y en el posjuego, en cuatro idiomas: 3D HD, panorámica, texto HD opcional, editores de partidas y del juego, Randomizer y logros.',
    'Beide Versionen sind vom Anstoß bis zum Abspann und danach spielbar, in vier Sprachen: HD-3D, Breitbild, optionaler HD-Text, Spielstand- und Spiel-Editor, Randomizer und Erfolge.'],
  'games.cards.2.subtitle': ['6 verified European Nintendo 3DS cartridges (3 editions)', '6 cartouches Nintendo 3DS européennes vérifiées (3 versions)', '6 cartucce Nintendo 3DS europee verificate (3 versioni)', '確認済みの欧州版ニンテンドー3DSカートリッジ6種（3バージョン）', '6 cartuchos europeos de Nintendo 3DS verificados (3 versiones)', '6 geprüfte europäische Nintendo-3DS-Module (3 Editionen)'],
  'games.cards.2.features.0': ['HD 3D ×1–×8', '3D HD ×1–×8', '3D HD ×1–×8', 'HD 3D ×1–×8', '3D HD ×1–×8', 'HD-3D ×1–×8'],
  'games.cards.2.features.5': ['Windows, Linux and macOS (Apple silicon; Intel untested)', 'Windows, Linux et macOS (Apple silicon ; Intel non testé)', 'Windows, Linux e macOS (Apple silicon; Intel non testato)', 'Windows・Linux・macOS（Appleシリコン、Intel未テスト）', 'Windows, Linux y macOS (Apple silicon; Intel sin probar)', 'Windows, Linux und macOS (Apple Silicon; Intel ungetestet)'],
  'games.gallery.2.alt': [
    'Exploring in Inazuma Eleven 3: Team Ogre Attacks! with IE Recomp, in HD 3D and 16:9', "Exploration d'Inazuma Eleven 3 : Les Ogres attaquent ! avec IE Recomp, en 3D HD et 16:9", "Esplorazione di Inazuma Eleven 3: Ogre all'attacco! con IE Recomp, in 3D HD e 16:9",
    'IE Recompで動く『イナズマイレブン3 ジ・オーガ』の探索画面（HD 3D・16:9）', 'Exploración de Inazuma Eleven 3: ¡La amenaza del Ogro! con IE Recomp, en 3D HD y 16:9', 'Erkundung in Inazuma Eleven 3: Team Oger greift an! mit IE Recomp, in HD-3D und 16:9'],
  'games.gallery.2.badge': ['Nintendo 3DS · HD 3D · 16:9', 'Nintendo 3DS · 3D HD · 16:9', 'Nintendo 3DS · 3D HD · 16:9', 'ニンテンドー3DS · HD 3D · 16:9', 'Nintendo 3DS · 3D HD · 16:9', 'Nintendo 3DS · HD-3D · 16:9'],
  'games.gallery.2.title': same('Inazuma Eleven 3'),
  'games.gallery.2.caption': [
    'Team Ogre Attacks! in sharp HD 3D and 16:9 widescreen, on our own 3DS engine.', 'Les Ogres attaquent ! en 3D HD nette et en écran large 16:9, sur notre propre moteur 3DS.', "Ogre all'attacco! in 3D HD nitido e schermo panoramico 16:9, sul nostro motore 3DS.",
    '『ジ・オーガ』を鮮明なHD 3Dと16:9ワイドスクリーンで。独自の3DSエンジンで動作します。', '¡La amenaza del Ogro! en 3D HD nítido y panorámica 16:9, con nuestro propio motor de 3DS.', 'Team Oger greift an! in scharfem HD-3D und 16:9-Breitbild, auf unserer eigenen 3DS-Engine.'],
  'compat.current': [
    'Current version: launcher {launcher} · DS game kit {kit} · 3DS game kit {kit3ds}', 'Version actuelle : launcher {launcher} · kit de jeu DS {kit} · kit de jeu 3DS {kit3ds}', 'Versione attuale: launcher {launcher} · kit di gioco DS {kit} · kit di gioco 3DS {kit3ds}',
    '現在のバージョン：ランチャー {launcher} · DSゲームキット {kit} · 3DSゲームキット {kit3ds}', 'Versión actual: lanzador {launcher} · kit de juego DS {kit} · kit de juego 3DS {kit3ds}', 'Aktuelle Version: Launcher {launcher} · DS-Spiel-Kit {kit} · 3DS-Spiel-Kit {kit3ds}'],
  'compat.notes.ie1New': [
    'Same engine as the French cartridge, played less. HD text mod, save and game editors.', 'Même moteur que la cartouche française, moins jouée. Mod de texte HD, éditeurs de sauvegarde et de jeu.', 'Stesso motore della cartuccia francese, giocata meno. Mod del testo HD, editor dei salvataggi e del gioco.',
    'フランス語版と同じエンジンで、プレイ時間は短めです。HDテキストMOD、セーブとゲームのエディター付き。', 'Mismo motor que el cartucho francés, menos jugado. Mod de texto HD, editores de partidas y del juego.', 'Gleiche Engine wie das französische Modul, weniger gespielt. HD-Text-Mod, Spielstand- und Spiel-Editor.'],
  'compat.notes.ie2New': [
    'Same engine as the French cartridges, played less. HD text mod, save and game editors.', 'Même moteur que les cartouches françaises, moins jouée. Mod de texte HD, éditeurs de sauvegarde et de jeu.', 'Stesso motore delle cartucce francesi, giocata meno. Mod del testo HD, editor dei salvataggi e del gioco.',
    'フランス語版2種と同じエンジンで、プレイ時間は短めです。HDテキストMOD、セーブとゲームのエディター付き。', 'Mismo motor que los cartuchos franceses, menos jugado. Mod de texto HD, editores de partidas y del juego.', 'Gleiche Engine wie die französischen Module, weniger gespielt. HD-Text-Mod, Spielstand- und Spiel-Editor.'],
  'guide.lead': [
    'From your own Nintendo DS or 3DS cartridge to the native game in HD widescreen on PC, in four simple steps.', 'Passe de ta propre cartouche Nintendo DS ou 3DS au jeu natif en HD écran large sur PC en quatre étapes simples.', 'Dalla tua cartuccia Nintendo DS o 3DS al gioco nativo in HD panoramico su PC, in quattro semplici passaggi.',
    'お持ちのニンテンドーDS・3DSカートリッジから、PCのネイティブHDワイドスクリーン版まで、かんたんな4ステップで。', 'De tu propio cartucho de Nintendo DS o 3DS al juego nativo en HD panorámico en PC, en cuatro pasos sencillos.', 'Von deinem eigenen Nintendo-DS- oder 3DS-Modul zum nativen Spiel in HD-Breitbild auf dem PC, in vier einfachen Schritten.'],
  'guide.steps.3.bullets.3': [
    'Inazuma Eleven 3 (3DS): the 3D is drawn by your graphics card, up to ×8, with widescreen. Windows, Linux and macOS (Apple silicon; Intel untested).', "Inazuma Eleven 3 (3DS) : la 3D est dessinée par ta carte graphique, jusqu'à ×8, avec l'écran large. Windows, Linux et macOS (Apple silicon ; Intel non testé).", 'Inazuma Eleven 3 (3DS): il 3D è disegnato dalla scheda grafica, fino a ×8, con schermo panoramico. Windows, Linux e macOS (Apple silicon; Intel non testato).',
    'イナズマイレブン3（3DS）：3Dはグラフィックカードで最大×8、ワイドスクリーンで描画します。Windows・Linux・macOS（Appleシリコン、Intel未テスト）に対応します。', 'Inazuma Eleven 3 (3DS): el 3D lo dibuja tu tarjeta gráfica, hasta ×8, con pantalla panorámica. En Windows, Linux y macOS (Apple silicon; Intel sin probar).', 'Inazuma Eleven 3 (3DS): Das 3D zeichnet deine Grafikkarte, bis ×8, mit Breitbild. Für Windows, Linux und macOS (Apple Silicon; Intel ungetestet).'],
  'download.platforms.2.note': [
    "Includes Inazuma Eleven 1, 2 and 3 (Apple silicon tested; Intel untested). This build is not notarized by Apple. Verify the official download and published checksum before using System Settings › Privacy & Security › Open Anyway.",
    "Inclut Inazuma Eleven 1, 2 et 3 (Apple silicon testé ; Intel non testé). Apple n’a pas notarié cette version. Vérifie la source officielle et la somme de contrôle publiée avant d’utiliser Réglages Système › Confidentialité et sécurité › Ouvrir quand même.",
    "Include Inazuma Eleven 1, 2 e 3 (Apple silicon testato; Intel non testato). Apple non ha notarizzato questa versione. Verifica il download ufficiale e la somma di controllo pubblicata prima di usare Impostazioni di Sistema › Privacy e sicurezza › Apri comunque.",
    "イナズマイレブン1・2・3に対応（Appleシリコンで確認済み、Intel未テスト）。 Appleの公証は未取得です。公式の入手元と公開チェックサムを確認してから、「システム設定 › プライバシーとセキュリティ › このまま開く」を使用してください。",
    "Incluye Inazuma Eleven 1, 2 y 3 (Apple silicon probado; Intel sin probar). Esta versión no está notarizada por Apple. Comprueba la descarga oficial y la suma de verificación publicada antes de usar Ajustes del Sistema › Privacidad y seguridad › Abrir igualmente.",
    "Enthält Inazuma Eleven 1, 2 und 3 (Apple Silicon getestet; Intel ungetestet). Diese Version ist noch nicht von Apple notarisiert. Prüfe den offiziellen Download und die veröffentlichte Prüfsumme, bevor du Systemeinstellungen › Datenschutz & Sicherheit › Dennoch öffnen verwendest.",
  ],
  'faq.groups.0.items.0.a': [
    'Yes. With IE Recomp (Inazuma Eleven Recomp) you play your own Inazuma Eleven 2 DS cartridge, Firestorm or Blizzard, natively on Windows, Linux or macOS: dump the cartridge, give the file to the launcher, and it builds the PC version. Inazuma Eleven 1 works the same way, and so does Inazuma Eleven 3 (European 3DS cartridges) on Windows, Linux and macOS (Apple silicon; Intel untested).',
    "Oui. Avec IE Recomp (Inazuma Eleven Recomp), tu joues à ta propre cartouche DS d'Inazuma Eleven 2, Tempête de Feu ou Tempête de Glace, en natif sur Windows, Linux ou macOS : copie la cartouche, donne le fichier au launcher et il construit la version PC. Inazuma Eleven 1 fonctionne de la même façon, et Inazuma Eleven 3 (cartouches 3DS européennes) aussi, sur Windows, Linux et macOS (Apple silicon ; Intel non testé).",
    'Sì. Con IE Recomp (Inazuma Eleven Recomp) giochi alla tua cartuccia DS di Inazuma Eleven 2, Tempesta di Fuoco o Bufera di Neve, in nativo su Windows, Linux o macOS: copia la cartuccia, dai il file al launcher e lui crea la versione PC. Inazuma Eleven 1 funziona allo stesso modo, e anche Inazuma Eleven 3 (cartucce 3DS europee) su Windows, Linux e macOS (Apple silicon; Intel non testato).',
    'はい。IE Recomp（Inazuma Eleven Recomp）なら、お持ちのDS版『イナズマイレブン2』（欧州版 Firestorm / Blizzard）をWindows・Linux・macOSでネイティブに遊べます。カートリッジを吸い出してファイルをランチャーに渡すと、PC版が作成されます。『イナズマイレブン』も同じ方法で、『イナズマイレブン3』（欧州版3DS）もWindows・Linux・macOS（Appleシリコン、Intel未テスト）で遊べます。',
    'Sí. Con IE Recomp (Inazuma Eleven Recomp) juegas a tu propio cartucho de DS de Inazuma Eleven 2, Tormenta de Fuego o Ventisca Eterna, de forma nativa en Windows, Linux o macOS: copia el cartucho, dale el archivo al lanzador y creará la versión de PC. Inazuma Eleven 1 funciona igual, y también Inazuma Eleven 3 (cartuchos europeos de 3DS) en Windows, Linux y macOS (Apple silicon; Intel sin probar).',
    'Ja. Mit IE Recomp (Inazuma Eleven Recomp) spielst du dein eigenes DS-Modul von Inazuma Eleven 2, Firestorm oder Blizzard, nativ unter Windows, Linux oder macOS: Modul auslesen, Datei dem Launcher geben, und er baut die PC-Version. Inazuma Eleven 1 funktioniert genauso, ebenso Inazuma Eleven 3 (europäische 3DS-Module) unter Windows, Linux und macOS (Apple Silicon; Intel ungetestet).'],
  'faq.groups.0.items.1.a': [
    "No. It is a static recompilation: the ARM code of the Nintendo DS or 3DS cartridge is translated once into native C++ and compiled for your PC. Only the console functions the game calls (display, sound, touch, saves) are rebuilt in the open-source engines, which is what makes HD 3D, widescreen and 60 fps possible.",
    "Non. C'est une recompilation statique : le code ARM de la cartouche Nintendo DS ou 3DS est traduit une seule fois en C++ natif et compilé pour ton PC. Seules les fonctions console appelées par le jeu (affichage, son, tactile, sauvegardes) sont reconstruites dans les moteurs open source, ce qui permet la 3D HD, l'écran large et le 60 fps.",
    'No. È una ricompilazione statica: il codice ARM della cartuccia Nintendo DS o 3DS viene tradotto una sola volta in C++ nativo e compilato per il tuo PC. Solo le funzioni della console usate dal gioco (schermo, audio, tocco, salvataggi) sono ricostruite nei motori open source: è ciò che permette 3D HD, schermo panoramico e 60 fps.',
    'いいえ。静的再コンパイルです。ニンテンドーDS・3DSカートリッジのARMコードを一度だけネイティブC++に変換し、お使いのPC用にコンパイルします。ゲームが呼び出す本体機能（画面、音、タッチ、セーブ）だけをオープンソースのエンジンで作り直しており、HD 3D、ワイドスクリーン、60 fpsが可能です。',
    'No. Es una recompilación estática: el código ARM del cartucho de Nintendo DS o 3DS se traduce una sola vez a C++ nativo y se compila para tu PC. Solo las funciones de la consola que usa el juego (pantalla, sonido, táctil, partidas) se reconstruyen en los motores de código abierto, lo que permite el 3D HD, la panorámica y los 60 fps.',
    'Nein. Es ist eine statische Rekompilierung: Der ARM-Code des Nintendo-DS- oder 3DS-Moduls wird einmalig in natives C++ übersetzt und für deinen PC kompiliert. Nur die Konsolenfunktionen, die das Spiel aufruft (Bild, Ton, Touch, Spielstände), sind in den Open-Source-Engines nachgebaut; das ermöglicht HD-3D, Breitbild und 60 fps.'],
  'mods.editors.0.bullets.2': [
    'For the European cartridges of Inazuma Eleven 1, 2 and 3 (not the Japanese one yet). It also changes match rules and formations.', "Pour les cartouches européennes d'Inazuma Eleven 1, 2 et 3 (pas encore la japonaise). Il change aussi les règles des matchs et les formations.", 'Per le cartucce europee di Inazuma Eleven 1, 2 e 3 (non ancora quella giapponese). Cambia anche le regole delle partite e i moduli.',
    'イナズマイレブン1・2・3の欧州版カートリッジに対応（日本版は未対応）。試合ルールとフォーメーションも変更できます。', 'Para los cartuchos europeos de Inazuma Eleven 1, 2 y 3 (el japonés aún no). También cambia las reglas de los partidos y las formaciones.', 'Für die europäischen Module von Inazuma Eleven 1, 2 und 3 (das japanische noch nicht). Er ändert auch Spielregeln und Formationen.'],
  'mods.editors.1.bullets.2': [
    'Works with European saves of Inazuma Eleven 1, 2 and 3 (Japanese YEEJ saves are read-only) and never touches your cartridge.', "Compatible avec les sauvegardes européennes d'Inazuma Eleven 1, 2 et 3 (celles de la cartouche japonaise YEEJ restent en lecture seule), sans toucher ta cartouche.", 'Compatibile con i salvataggi europei di Inazuma Eleven 1, 2 e 3 (quelli della giapponese YEEJ sono in sola lettura), senza toccare la cartuccia.',
    'イナズマイレブン1・2・3の欧州版セーブデータに対応（日本版YEEJは閲覧のみ）。カートリッジには一切触れません。', 'Compatible con las partidas europeas de Inazuma Eleven 1, 2 y 3 (las del cartucho japonés YEEJ son de solo lectura), sin tocar tu cartucho.', 'Für europäische Spielstände von Inazuma Eleven 1, 2 und 3 (japanische YEEJ-Spielstände nur lesbar), ohne dein Modul zu verändern.'],
  'gamePages.ie3.lead': [
    'Play Inazuma Eleven 3 from your own European 3DS cartridge on Windows, Linux and macOS (Apple silicon; Intel untested), in HD 3D and widescreen.', 'Joue à Inazuma Eleven 3 avec ta propre cartouche 3DS européenne sous Windows, Linux et macOS (Apple silicon ; Intel non testé), en 3D HD et écran large.', 'Gioca a Inazuma Eleven 3 dalla tua cartuccia 3DS europea su Windows, Linux e macOS (Apple silicon; Intel non testato), in 3D HD e schermo panoramico.',
    'お持ちの欧州版3DSカートリッジで、『イナズマイレブン3』をWindows・Linux・macOS（Appleシリコン、Intel未テスト）でHD 3D・ワイドスクリーンでプレイ。', 'Juega a Inazuma Eleven 3 con tu propio cartucho europeo de 3DS en Windows, Linux y macOS (Apple silicon; Intel sin probar), en 3D HD y panorámica.', 'Spiele Inazuma Eleven 3 mit deinem eigenen europäischen 3DS-Modul unter Windows, Linux und macOS (Apple Silicon; Intel ungetestet), in HD-3D und Breitbild.'],
  'gamePages.ie3.about.1': [
    'The game came out on Nintendo 3DS in Europe in three editions: Team Ogre Attacks!, Bomb Blast and Lightning Bolt. All three run on our own open-source 3DS engine.', 'Le jeu est sorti sur Nintendo 3DS en Europe en trois versions : Les Ogres attaquent !, Feu Explosif et Foudre Céleste. Les trois tournent sur notre propre moteur 3DS open source.', "Il gioco è uscito su Nintendo 3DS in Europa in tre versioni: Ogre all'attacco!, Fuoco Esplosivo e Lampo Folgorante. Tutte e tre girano sul nostro motore 3DS open source.",
    'ヨーロッパではニンテンドー3DS用として『ボンバー』『スパーク』『ジ・オーガ』の3バージョンが発売されました。3本とも独自のオープンソース3DSエンジンで動きます。', 'El juego salió en Nintendo 3DS en Europa en tres versiones: ¡La amenaza del Ogro!, Fuego Explosivo y Rayo Celeste. Las tres funcionan con nuestro propio motor de 3DS de código abierto.', 'Das Spiel erschien in Europa für Nintendo 3DS in drei Editionen: Team Oger greift an!, Explosion und Kettenblitz. Alle drei laufen auf unserer eigenen quelloffenen 3DS-Engine.'],
  'gamePages.ie3.points.0.text': ['Sharp 3D up to ×8, at 30 or 60 pictures per second, or Unlimited.', "Une 3D nette jusqu'à ×8, à 30 ou 60 images par seconde, ou « Illimité ».", '3D nitido fino a ×8, a 30 o 60 immagini al secondo, o illimitato.', '最大×8のくっきりした3D。30・60 fps、または無制限。', '3D nítido hasta ×8, a 30 o 60 imágenes por segundo, o sin límite.', 'Scharfes 3D bis ×8, mit 30 oder 60 Bildern pro Sekunde oder unbegrenzt.'],
};

export function applyReleased(dict: Dict, lang: Lang): Dict {
  let out = dict;
  for (const [path, texts] of Object.entries(RELEASED)) {
    const patch = path.split('.').reduceRight<unknown>((v, key) => ({ [key]: v }), texts[ORDER.indexOf(lang)]);
    out = merge(out, patch);
  }
  return out;
}
