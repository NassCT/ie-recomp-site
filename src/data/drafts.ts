// Release notes prepared before a release is out (see the top of releases.ts). Nothing in this file
// is built into the site unless SHOW_DRAFTS=1 is set, so it can sit on dev and on main safely.
// Player-facing only: never announce what is not public yet (online play, accounts…).
import type { Lang } from './site.ts';
import type { Release, ReleaseNotes } from './releases.ts';

/** Releases being prepared, newest first. The dates are the expected ones: set the real day on release. */
export const DRAFT_RELEASES: readonly Release[] = [
  { id: 'launcher-0.1.34', product: 'launcher', version: '0.1.34', date: '2026-12-28', draft: true },
  { id: 'kitDs-0.1.65', product: 'kitDs', version: '0.1.65', date: '2026-12-28', draft: true },
];

export const DRAFT_NOTES: Record<Lang, ReleaseNotes> = {
  en: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 in the Editor**: the Editor tab opens the tables of an Inazuma Eleven 3 cartridge: players, special techniques, items and experience curves. Players can be renamed and given another growth curve, position, element or \"Girl\" mark. The changes are saved as a mod made on your PC from your own cartridge: keep it, don't share it.",
        "**Inazuma Eleven 3 saves, as on DS**: delete a save and put it back from \"Deleted saves\", see and delete your quick saves, export the save, and get the \"Play anyway\" question for a save made by another edition.",
        "**Technique counters in the Inazuma Eleven 3 save editor**: each learnt technique shows how many times it was used, from 0 to 255. How many uses make a technique evolve is not known yet.",
        "**Inazuma Eleven 3 game kit**: once the Inazuma Eleven 3 kit is out for your system, the game's page offers to download it. It is checked and kept apart from the DS kit.",
      ],
      changed: [
        "**A tidier launcher**: Home shows the cartridge's original title in large type, Esc or B goes back as its hint says, each page only shows the keys that work, and the help texts are shorter and clearer.",
        "**One style for every label**: region badges, Preview, Coming soon, mod conflicts and the other small labels now share one look and are never cut.",
        "**Inazuma Eleven 3 screens**: Settings › Display speaks of the two 3DS screens and offers \"Stacked (3DS)\", and the labels around the 3DS in Settings › Controls are aligned.",
      ],
      fixed: [
        "**Inazuma Eleven 3 after a kit update**: a new 3DS kit is used right away, instead of the game prepared with the previous one.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Mods: match objectives**: the modding tools of Inazuma Eleven and Inazuma Eleven 2 now export and change the objective of each side in 4-on-4 matches: score the most goals, lead by a number of goals, hold out until the end or steal the ball a number of times.",
        "**Mods: formation positions**: the 14 positions of every formation can be exported and changed in a mod; the players really use them during the match.",
        "**Mods: opponent filter**: the match setting that removes from the other team the players you already have can be changed (read from the game's code, not tried in game yet).",
      ],
      changed: [
        "**Pause menu words in six languages**: \"Savestates\" is now \"Quick saves\" (quick save, quick load), the words match the launcher's in every language, and the yellow help of the small screen says how to place it, resize it and put it back.",
      ],
    },
  },
  fr: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 dans l'Éditeur** : l'onglet Éditeur ouvre les tables d'une cartouche Inazuma Eleven 3 : joueurs, supertechniques, objets et courbes d'expérience. Tu peux renommer un joueur et changer sa courbe de progression, son poste, son élément ou la mention « Fille ». Les changements sont enregistrés dans un mod fait sur ton PC à partir de ta propre cartouche : garde-le, ne le partage pas.",
        "**Les sauvegardes d'Inazuma Eleven 3, comme sur DS** : supprime une sauvegarde et remets-la depuis « Sauvegardes supprimées », vois et supprime tes sauvegardes rapides, exporte la sauvegarde, et retrouve la question « Jouer quand même » pour une sauvegarde faite par une autre édition.",
        "**Compteurs des techniques dans l'éditeur de sauvegarde d'Inazuma Eleven 3** : chaque technique apprise montre combien de fois elle a servi, de 0 à 255. Le nombre d'utilisations qui fait évoluer une technique n'est pas encore connu.",
        "**Kit du jeu Inazuma Eleven 3** : dès que le kit d'Inazuma Eleven 3 sort pour ton système, la page du jeu propose de le télécharger. Il est vérifié et rangé à part du kit DS.",
      ],
      changed: [
        "**Un launcher plus net** : l'Accueil montre en grand le titre d'origine de la cartouche, Échap ou B revient en arrière comme l'indique l'aide, chaque page ne montre que les touches qui marchent, et les textes d'aide sont plus courts et plus clairs.",
        "**Un seul style pour toutes les étiquettes** : badges de région, Aperçu, Bientôt disponible, conflits de mods et les autres petites étiquettes ont maintenant le même aspect et ne sont jamais coupés.",
        "**Les écrans d'Inazuma Eleven 3** : Paramètres › Affichage parle des deux écrans de la 3DS et propose « Superposés (3DS) », et les libellés autour de la 3DS dans Paramètres › Commandes sont alignés.",
      ],
      fixed: [
        "**Inazuma Eleven 3 après une mise à jour du kit** : un nouveau kit 3DS sert tout de suite, au lieu du jeu préparé avec l'ancien.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Mods : objectifs des matchs** : les outils de mods d'Inazuma Eleven et d'Inazuma Eleven 2 exportent et changent l'objectif de chaque camp dans les matchs à 4 contre 4 : marquer le plus de buts, mener de quelques buts, tenir jusqu'à la fin ou prendre le ballon un certain nombre de fois.",
        "**Mods : placements des formations** : les 14 places de chaque formation s'exportent et se modifient dans un mod ; les joueurs s'en servent vraiment pendant le match.",
        "**Mods : filtre des adversaires** : le réglage d'un match qui retire de l'équipe adverse les joueurs que tu as déjà se modifie (lu dans le code du jeu, pas encore essayé en jeu).",
      ],
      changed: [
        "**Les mots du menu pause dans les six langues** : « Savestates » devient « Sauvegardes rapides » (sauvegarde rapide, chargement rapide), le menu tutoie partout, les mots sont ceux du launcher dans chaque langue, et l'aide jaune du petit écran explique comment le placer, changer sa taille et le remettre à sa place.",
      ],
    },
  },
  it: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 nell'Editor**: la scheda Editor apre le tabelle di una cartuccia di Inazuma Eleven 3: giocatori, supertecniche, oggetti e curve di esperienza. Puoi rinominare un giocatore e cambiarne curva di crescita, ruolo, elemento o il segno \"Ragazza\". Le modifiche vengono salvate in una mod creata sul tuo PC dalla tua cartuccia: tienila, non condividerla.",
        "**I salvataggi di Inazuma Eleven 3, come su DS**: elimina un salvataggio e ripristinalo da \"Salvataggi eliminati\", vedi ed elimina i tuoi salvataggi rapidi, esporta il salvataggio e ritrova la domanda \"Gioca comunque\" per un salvataggio di un'altra edizione.",
        "**Contatori delle tecniche nell'editor dei salvataggi di Inazuma Eleven 3**: ogni tecnica imparata mostra quante volte è stata usata, da 0 a 255. Quanti utilizzi fanno evolvere una tecnica non si sa ancora.",
        "**Kit di gioco di Inazuma Eleven 3**: appena il kit di Inazuma Eleven 3 esce per il tuo sistema, la pagina del gioco propone di scaricarlo. Viene verificato e tenuto separato dal kit DS.",
      ],
      changed: [
        "**Un launcher più ordinato**: la Home mostra in grande il titolo originale della cartuccia, Esc o B tornano indietro come dice l'aiuto, ogni pagina mostra solo i tasti che funzionano e i testi d'aiuto sono più brevi e chiari.",
        "**Un solo stile per tutte le etichette**: badge della regione, Anteprima, Prossimamente, conflitti tra mod e le altre piccole etichette hanno ora lo stesso aspetto e non vengono mai tagliate.",
        "**Gli schermi di Inazuma Eleven 3**: Impostazioni › Schermo parla dei due schermi del 3DS e propone \"Sovrapposti (3DS)\", e le etichette intorno al 3DS in Impostazioni › Comandi sono allineate.",
      ],
      fixed: [
        "**Inazuma Eleven 3 dopo un aggiornamento del kit**: un nuovo kit 3DS viene usato subito, invece del gioco preparato con quello precedente.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Mod: obiettivi delle partite**: gli strumenti per le mod di Inazuma Eleven e Inazuma Eleven 2 esportano e cambiano l'obiettivo di ogni squadra nelle partite 4 contro 4: segnare più gol, essere in vantaggio di alcuni gol, resistere fino alla fine o rubare palla un certo numero di volte.",
        "**Mod: posizioni delle formazioni**: le 14 posizioni di ogni formazione si possono esportare e cambiare in una mod; i giocatori le usano davvero durante la partita.",
        "**Mod: filtro degli avversari**: l'impostazione di una partita che toglie dalla squadra avversaria i giocatori che hai già si può cambiare (letta nel codice del gioco, non ancora provata in gioco).",
      ],
      changed: [
        "**Le parole del menu di pausa in sei lingue**: \"Savestates\" diventa \"Salvataggi rapidi\" (salvataggio rapido, caricamento rapido), le parole sono quelle del launcher in ogni lingua e l'aiuto giallo dello schermo piccolo spiega come posizionarlo, ridimensionarlo e rimetterlo al suo posto.",
      ],
    },
  },
  ja: {
    'launcher-0.1.34': {
      added: [
        "**イナズマイレブン3がエディターに対応**：エディタータブでイナズマイレブン3のカートリッジのテーブル（選手、必殺技、アイテム、経験値曲線）を開けます。選手の名前、成長タイプ、ポジション、属性、「女子」の印を変更できます。変更はあなたのカートリッジからPC上で作られるModとして保存されます。保管し、共有しないでください。",
        "**イナズマイレブン3のセーブもDSと同じように**：セーブを削除して「削除したセーブ」から戻す、クイックセーブの表示と削除、セーブのエクスポート、別エディションのセーブでの「このまま遊ぶ」の確認ができます。",
        "**イナズマイレブン3のセーブエディターに技の使用回数**：覚えた技ごとに使用回数（0〜255）が表示され、変更できます。技が進化する回数はまだわかっていません。",
        "**イナズマイレブン3のゲームキット**：お使いのシステム向けにイナズマイレブン3のキットが公開されると、ゲームのページからダウンロードできます。キットは検証され、DSのキットとは別に保管されます。",
      ],
      changed: [
        "**より整ったランチャー**：ホームにカートリッジの元のタイトルを大きく表示し、EscまたはBはヒントどおりに戻り、各ページには使えるキーだけを表示し、ヘルプの文章は短くわかりやすくなりました。",
        "**すべてのラベルを同じスタイルに**：地域バッジ、プレビュー、近日公開、Modの競合などの小さなラベルが同じ見た目になり、切れることがなくなりました。",
        "**イナズマイレブン3の画面**：設定 › 表示で3DSの2つの画面について説明し、「上下 (3DS)」を選べます。設定 › 操作の3DSまわりのラベルもそろいました。",
      ],
      fixed: [
        "**キット更新後のイナズマイレブン3**：新しい3DSキットがすぐに使われ、前のキットで準備したゲームが残らなくなりました。",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Mod：試合の目標**：イナズマイレブンとイナズマイレブン2のMod用ツールで、4対4の試合の両チームの目標（最も多く得点する、数点リードする、最後まで守り切る、決まった回数ボールを奪う）を書き出して変更できます。",
        "**Mod：フォーメーションの配置**：各フォーメーションの14か所の位置を書き出し、Modで変更できます。試合中、選手は実際にこの位置を使います。",
        "**Mod：相手チームのフィルター**：すでに自分のチームにいる選手を相手チームから外す試合の設定を変更できます（ゲームのコードから読み取ったもので、ゲーム内ではまだ試していません）。",
      ],
      changed: [
        "**ポーズメニューの用語を6言語で統一**：「Savestates」は「クイックセーブ」（クイックセーブ、クイックロード）になり、各言語でランチャーと同じ用語を使い、小画面の黄色いヘルプで置き方、サイズの変え方、元に戻し方を説明します。",
      ],
    },
  },
  es: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 en el Editor**: la pestaña Editor abre las tablas de un cartucho de Inazuma Eleven 3: jugadores, supertécnicas, objetos y curvas de experiencia. Puedes cambiar el nombre de un jugador y su curva de crecimiento, posición, elemento o la marca \"Chica\". Los cambios se guardan en un mod creado en tu PC a partir de tu propio cartucho: guárdalo, no lo compartas.",
        "**Las partidas de Inazuma Eleven 3, como en DS**: borra una partida y recupérala desde \"Partidas borradas\", mira y borra tus guardados rápidos, exporta la partida y recibe la pregunta \"Jugar de todos modos\" con una partida de otra edición.",
        "**Contadores de técnicas en el editor de partidas de Inazuma Eleven 3**: cada técnica aprendida muestra cuántas veces se ha usado, de 0 a 255. Aún no se sabe cuántos usos hacen evolucionar una técnica.",
        "**Kit del juego Inazuma Eleven 3**: en cuanto salga el kit de Inazuma Eleven 3 para tu sistema, la página del juego te ofrecerá descargarlo. Se comprueba y se guarda aparte del kit de DS.",
      ],
      changed: [
        "**Un lanzador más ordenado**: el Inicio muestra en grande el título original del cartucho, Esc o B vuelven atrás como indica la ayuda, cada página solo muestra las teclas que funcionan y los textos de ayuda son más cortos y claros.",
        "**Un solo estilo para todas las etiquetas**: las insignias de región, Vista previa, Próximamente, los conflictos de mods y las demás etiquetas pequeñas tienen ahora el mismo aspecto y nunca se cortan.",
        "**Las pantallas de Inazuma Eleven 3**: Ajustes › Pantalla habla de las dos pantallas de la 3DS y ofrece \"Apiladas (3DS)\", y las etiquetas alrededor de la 3DS en Ajustes › Controles están alineadas.",
      ],
      fixed: [
        "**Inazuma Eleven 3 tras actualizar el kit**: un kit de 3DS nuevo se usa enseguida, en lugar del juego preparado con el anterior.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Mods: objetivos de los partidos**: las herramientas de mods de Inazuma Eleven e Inazuma Eleven 2 exportan y cambian el objetivo de cada equipo en los partidos de 4 contra 4: marcar más goles, ir ganando por varios goles, aguantar hasta el final o robar el balón cierto número de veces.",
        "**Mods: posiciones de las formaciones**: las 14 posiciones de cada formación se pueden exportar y cambiar en un mod; los jugadores las usan de verdad durante el partido.",
        "**Mods: filtro de rivales**: el ajuste de un partido que quita del equipo rival a los jugadores que ya tienes se puede cambiar (leído en el código del juego, aún no probado en partida).",
      ],
      changed: [
        "**Las palabras del menú de pausa en seis idiomas**: \"Savestates\" pasa a ser \"Guardados rápidos\" (guardado rápido, carga rápida), las palabras son las del lanzador en cada idioma y la ayuda amarilla de la pantalla pequeña explica cómo colocarla, cambiar su tamaño y devolverla a su sitio.",
      ],
    },
  },
  de: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 im Editor**: Der Editor-Tab öffnet die Tabellen eines Inazuma-Eleven-3-Moduls: Spieler, Spezialtechniken, Gegenstände und Erfahrungskurven. Du kannst Spieler umbenennen und ihre Wachstumskurve, Position, ihr Element oder die Markierung „Mädchen“ ändern. Die Änderungen werden als Mod gespeichert, die auf deinem PC aus deinem eigenen Modul entsteht: Behalte sie, teile sie nicht.",
        "**Spielstände von Inazuma Eleven 3 wie auf dem DS**: Lösche einen Spielstand und hole ihn unter „Gelöschte Spielstände“ zurück, sieh und lösche deine Schnellspeicherungen, exportiere den Spielstand und erhalte die Frage „Trotzdem spielen“ bei einem Spielstand einer anderen Edition.",
        "**Technikzähler im Spielstand-Editor von Inazuma Eleven 3**: Jede gelernte Technik zeigt, wie oft sie benutzt wurde, von 0 bis 255. Wie viele Einsätze eine Technik weiterentwickeln, ist noch nicht bekannt.",
        "**Spiel-Kit von Inazuma Eleven 3**: Sobald das Kit von Inazuma Eleven 3 für dein System erscheint, bietet die Seite des Spiels den Download an. Es wird geprüft und getrennt vom DS-Kit abgelegt.",
      ],
      changed: [
        "**Ein aufgeräumterer Launcher**: Die Seite „Start“ zeigt groß den Originaltitel des Moduls, Esc oder B geht wie angezeigt zurück, jede Seite zeigt nur die Tasten, die funktionieren, und die Hilfetexte sind kürzer und klarer.",
        "**Ein Stil für alle Etiketten**: Regionsabzeichen, Vorschau, Demnächst, Mod-Konflikte und die anderen kleinen Etiketten sehen jetzt gleich aus und werden nie abgeschnitten.",
        "**Die Bildschirme von Inazuma Eleven 3**: Einstellungen › Anzeige spricht von den zwei 3DS-Bildschirmen und bietet „Gestapelt (3DS)“ an, und die Beschriftungen rund um den 3DS in Einstellungen › Steuerung sind ausgerichtet.",
      ],
      fixed: [
        "**Inazuma Eleven 3 nach einem Kit-Update**: Ein neues 3DS-Kit wird sofort benutzt, statt des mit dem alten vorbereiteten Spiels.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Mods: Spielziele**: Die Mod-Werkzeuge von Inazuma Eleven und Inazuma Eleven 2 exportieren und ändern das Ziel jeder Seite in 4-gegen-4-Spielen: die meisten Tore schießen, mit einigen Toren führen, bis zum Ende durchhalten oder den Ball eine bestimmte Anzahl von Malen erobern.",
        "**Mods: Positionen der Formationen**: Die 14 Positionen jeder Formation lassen sich exportieren und in einer Mod ändern; die Spieler nutzen sie im Spiel wirklich.",
        "**Mods: Gegnerfilter**: Die Spieleinstellung, die Spieler, die du schon hast, aus dem gegnerischen Team entfernt, lässt sich ändern (aus dem Code des Spiels gelesen, im Spiel noch nicht ausprobiert).",
      ],
      changed: [
        "**Die Wörter des Pausenmenüs in sechs Sprachen**: Aus „Savestates“ wird „Schnellspeicherungen“ (Schnellspeichern, Schnellladen), die Wörter sind in jeder Sprache die des Launchers, und die gelbe Hilfe des kleinen Bildschirms erklärt, wie man ihn platziert, seine Größe ändert und ihn zurücksetzt.",
      ],
    },
  },
};
