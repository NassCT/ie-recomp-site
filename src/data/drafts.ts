// Release notes prepared before a release is out (see the top of releases.ts). Nothing in this file
// is built into the site unless SHOW_DRAFTS=1 is set, so it can sit on dev and on main safely.
// Player-facing only: never announce what is not public yet (online play, accounts…).
import type { Lang } from './site.ts';
import type { Release, ReleaseNotes } from './releases.ts';

/** Releases being prepared, newest first. The dates are the expected ones: set the real day on release. */
export const DRAFT_RELEASES: readonly Release[] = [
  { id: 'launcher-0.1.34', product: 'launcher', version: '0.1.34', date: '2026-12-28', draft: true },
  { id: 'kitDs-0.1.65', product: 'kitDs', version: '0.1.65', date: '2026-12-28', draft: true },
  { id: 'kit3ds-0.1.0', product: 'kit3ds', version: '0.1.0', date: '2026-12-28', draft: true },
];

export const DRAFT_NOTES: Record<Lang, ReleaseNotes> = {
  en: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 in the Editor**: the Editor tab opens the tables of an Inazuma Eleven 3 cartridge: players, special techniques, items and experience curves. Players can be renamed and given another growth curve, position, element or \"Girl\" mark. The changes are saved as a mod made on your PC from your own cartridge: keep it, don't share it.",
        "**Inazuma Eleven 3 Editor: stats, special techniques and teams**: change a player's FP, TP and seven stats at level 1 and level 99, and their four special techniques with the level each one is learnt at. A Special techniques page changes a technique's type, element, power, TP and name, and a Teams page a team's name, formation, kits, captain and shirt numbers.",
        "**Renamed names shown everywhere in Inazuma Eleven 3**: some names are pictures in the game (special techniques in the menus, teams on the \"VS\" screen and the scoreboard). When you rename a technique or a team, the Editor now draws the new name into those pictures too, with the game's own letters and style.",
        "**Inazuma Eleven 3 saves, as on DS**: delete a save and put it back from \"Deleted saves\", see and delete your quick saves, export the save, and get the \"Play anyway\" question for a save made by another edition.",
        "**Technique counters in the Inazuma Eleven 3 save editor**: each learnt technique shows how many times it was used, from 0 to 255. How many uses make a technique evolve is not known yet.",
        "**Inazuma Eleven 3 game kit**: once the Inazuma Eleven 3 kit is out for your system, the game's page offers to download it. It is checked and kept apart from the DS kit.",
        "**Mods › Randomizer**: choose a seed (or roll one with 🎲) and the options (special techniques, opponents, formations, kits, shops, recruits…), with a folded \"Chaos\" section for wilder changes. \"Generate and enable\" makes the mod from your own cartridge and turns it on. The same seed and options always give the same mod, and the spoiler stays apart until you open it. Inazuma Eleven, Inazuma Eleven 2 and Inazuma Eleven 3, with nothing else to install.",
        "**Editor: match rules and formations**: the Matches tab shows each side's objective (score the most goals, lead by some goals, hold out to the end, take the ball a number of times) and the length of the first half, and lets you change them. A new Formations tab draws the pitch: drag each position with the mouse, move it with the keyboard or a controller, or put the game's back.",
        "**Settings › Accessibility**: interface size from 90 to 150 %, Reduce motion and High contrast for the launcher, and the game's own options next to them: colour filters for colour blindness, pause menu size, high contrast, fewer flashes and \"Press instead of hold\".",
        "**A new \"In game\" page in Settings**: match difficulty (Normal, Hard, Expert), match statistics, the goal replay, the photo size and the speedrun timer, for each game. Settings › Controls gets the Photo mode (F10) and \"Watch the last goal again\" (G) shortcuts.",
        "**Code mods on the Mods page**: a mod that brings code gets a \"</> code\" badge and shows what it changes and what it needs. A mod that cannot run on your PC says why and stays off. The first time you turn one on, the launcher reminds you that it runs code on your PC: only install mods from sources you trust.",
      ],
      changed: [
        "**A redesigned launcher**: Home shows the cartridge's original title in large type with a single region · language line, Esc or B goes back as its hint says, each page only shows the keys that work, and the help texts are shorter and clearer.",
        "**One style for every label**: region badges, Preview, Coming soon, mod conflicts and the other small labels now share one look and are never cut.",
        "**Inazuma Eleven 3 screens**: Settings › Display speaks of the two 3DS screens and offers \"Stacked (3DS)\", and the labels around the 3DS in Settings › Controls are aligned.",
        "**Checked for accessibility**: every page now passes an accessibility audit: clear landmarks for screen readers, every switch named after its row, real tabs and clearer focus outlines.",
      ],
      fixed: [
        "**Inazuma Eleven 3 after a kit update**: a new 3DS kit is used right away, instead of the game prepared with the previous one.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Photo mode (F10)**: the game freezes and you move a free camera around the 3D scene with the mouse, the keyboard or a controller. Contrast, saturation, brightness, vignette and tints (black and white, sepia, warm, cold); the photo is saved as a PNG up to 4 times the 3D resolution.",
        "**Watch the last goal again (G)**: right after a goal, replay the last 10 seconds in slow motion (100, 50 or 25 %), pause it and turn the camera, then the match goes on exactly where it was.",
        "**Match difficulty: Normal, Hard, Expert** (pause menu › General): in Hard and Expert the other team plays smarter without cheating. It presses your ball carrier, marks your forwards, chases loose balls and runs into space, and its players are 10 or 20 % stronger. Normal is the original game. Measured on the French cartridges.",
        "**Match statistics**: after the final whistle, a card shows each team's goals, possession, shots, saves, passes, balls won and techniques used, and the pause menu's Match page shows them live. Complete on the French Inazuma Eleven 2 cartridges; the other versions show the goals for now.",
        "**Speedrun timer with splits** (off by default): a timer in a corner counts the game time, and splits fall by themselves at each story match won, each new chapter and the end of the story. Personal best, best segments and LiveSplit colours, with a file LiveSplit opens. Rewind, fast-forward, quick loads and cheats mark the run as \"assisted\".",
        "**Accessibility** (pause menu › General): a colour filter that corrects for protanopia, deuteranopia or tritanopia, a pause menu from 75 to 200 % of its size, high contrast, fewer flashes (the white flashes of special techniques are softened) and \"Press instead of hold\" for fast-forward and auto A. All off by default.",
        "**Randomizer**: the launcher's new Randomizer page makes a mod from a seed: special techniques, opponents, formations, kits, shops and recruits are shuffled, and the story stays winnable (Raimon keeps what it knows at level 1, captains stay). Same cartridge, seed and options: the same mod.",
        "**Code mods**: a mod can now change the game's code, not only its files: a small library that hooks the game's functions, reads its memory and can add options to the Mods page. Three examples come with their source: \"No touch\" (the start of Inazuma Eleven with buttons only, name keyboard included), \"Fast walk\" (×1.25 to ×2 on the field) and \"Debug overlay\".",
        "**Native music (trial, off by default)**: pause menu › Sound › \"Native music (trial)\" plays the game's music with the port's own player instead of the DS's 16 channels, in higher quality, in time with the game, with optional reverb. Sound effects and voices don't change.",
        "**Mods: loose game files**: for modders, a folder of game files laid out like a mod's replaces the game's files without a mod.ini or a patch, and the session log says where each opened file comes from.",
        "**Mods: match objectives**: the modding tools of Inazuma Eleven and Inazuma Eleven 2 now export and change the objective of each side in 4-on-4 matches: score the most goals, lead by a number of goals, hold out until the end or steal the ball a number of times.",
        "**Mods: formation positions**: the 14 positions of every formation can be exported and changed in a mod; the players really use them during the match.",
        "**Mods: opponent filter**: the match setting that removes from the other team the players you already have can be changed (read from the game's code, not tried in game yet).",
      ],
      changed: [
        "**Pause menu words in six languages**: \"Savestates\" is now \"Quick saves\" (quick save, quick load), the words match the launcher's in every language, and the yellow help of the small screen says how to place it, resize it and put it back.",
        "**Saves written in one go**: the game's save now reaches the file all at once, when it is complete, so closing the game in the middle of a save can no longer leave a half-written file.",
      ],
      fixed: [
        "**Quick saves**: a quick save that is loaded then saved again is now exactly the same, which makes rewind and replays more reliable.",
      ],
    },
    'kit3ds-0.1.0': {
      added: [
        "**Inazuma Eleven 3 on PC, in Preview**: the six European cartridges of Bomb Blast, Lightning Bolt and Team Ogre Attacks! are prepared by the launcher from your own cartridge and play with the same comfort as the DS games.",
        "**The pause menu of the DS games**: the same pages, words and shortcuts as Inazuma Eleven and Inazuma Eleven 2, in six languages: quick saves, rewind, fast-forward up to ×10, auto A, the 3DS controls diagram and the game language (Auto by default).",
        "**A sharper picture**: 3D resolution up to ×4 (with an Auto choice), widescreen with one screen large and the other small on top, edge smoothing, FSR 1, crisp 2D sprites and text, and a second window for the other screen. The game tells you when your PC can't keep up with the chosen resolution.",
        "**Photo mode and goal replay, as on DS**: F10 for a free camera with filters, G to watch the last goal again in slow motion.",
        "**Accessibility, as on DS**: colour filters for colour blindness, pause menu size, high contrast, fewer flashes and \"Press instead of hold\".",
        "**Achievements and Discord**: 32 story achievements in six languages, and a Discord presence that shows where you are and the score of a match.",
        "**Mods**: data mods and HD texture packs, music mods (a WAV file is converted for the game) and mod options in the pause menu; the launcher's Editor and Randomizer make mods from your own cartridge.",
        "**Play with a controller only**: a stick moves a stylus cursor on the bottom screen, so the touch screen works on a TV or a handheld PC.",
      ],
    },
  },
  fr: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 dans l'Éditeur** : l'onglet Éditeur ouvre les tables d'une cartouche Inazuma Eleven 3 : joueurs, supertechniques, objets et courbes d'expérience. Tu peux renommer un joueur et changer sa courbe de progression, son poste, son élément ou la mention « Fille ». Les changements sont enregistrés dans un mod fait sur ton PC à partir de ta propre cartouche : garde-le, ne le partage pas.",
        "**Éditeur d'Inazuma Eleven 3 : statistiques, supertechniques et équipes** : change les PF, les PT et les sept statistiques d'un joueur au niveau 1 et au niveau 99, et ses quatre supertechniques avec le niveau où il les apprend. Une page Supertechniques change le type, l'élément, la puissance, les PT et le nom d'une technique, et une page Équipes le nom, la formation, les tenues, le capitaine et les numéros d'une équipe.",
        "**Les noms changés se voient partout dans Inazuma Eleven 3** : certains noms sont des images dans le jeu (supertechniques dans les menus, équipes sur l'écran « VS » et le tableau des scores). Quand tu renommes une technique ou une équipe, l'Éditeur dessine maintenant le nouveau nom dans ces images aussi, avec les lettres et le style du jeu.",
        "**Les sauvegardes d'Inazuma Eleven 3, comme sur DS** : supprime une sauvegarde et remets-la depuis « Sauvegardes supprimées », vois et supprime tes sauvegardes rapides, exporte la sauvegarde, et retrouve la question « Jouer quand même » pour une sauvegarde faite par une autre édition.",
        "**Compteurs des techniques dans l'éditeur de sauvegarde d'Inazuma Eleven 3** : chaque technique apprise montre combien de fois elle a servi, de 0 à 255. Le nombre d'utilisations qui fait évoluer une technique n'est pas encore connu.",
        "**Kit du jeu Inazuma Eleven 3** : dès que le kit d'Inazuma Eleven 3 sort pour ton système, la page du jeu propose de le télécharger. Il est vérifié et rangé à part du kit DS.",
        "**Mods › Randomizer** : choisis une graine (ou tires-en une avec 🎲) et les options (supertechniques, adversaires, formations, tenues, boutiques, recrues…), avec une section « Chaos » repliée pour des changements plus fous. « Générer et activer » fabrique le mod à partir de ta propre cartouche et l'active. La même graine et les mêmes options donnent toujours le même mod, et les révélations restent à part tant que tu ne les ouvres pas. Inazuma Eleven, Inazuma Eleven 2 et Inazuma Eleven 3, sans rien d'autre à installer.",
        "**Éditeur : règles des matchs et formations** : l'onglet Matchs montre l'objectif de chaque camp (marquer le plus de buts, mener de quelques buts, tenir jusqu'à la fin, prendre le ballon un certain nombre de fois) et la durée de la première mi-temps, et te laisse les changer. Un nouvel onglet Formations dessine le terrain : déplace chaque place à la souris, au clavier ou à la manette, ou remets celle du jeu.",
        "**Paramètres › Accessibilité** : taille de l'interface de 90 à 150 %, Réduire les animations et Contraste élevé pour le launcher, et à côté les options du jeu : filtres de couleurs pour le daltonisme, taille du menu pause, contraste élevé, moins d'éclairs et « Appuyer au lieu de maintenir ».",
        "**Une nouvelle page « En jeu » dans les Paramètres** : difficulté des matchs (Normal, Difficile, Expert), statistiques de match, ralenti des buts, taille des photos et chrono de speedrun, pour chaque jeu. Paramètres › Commandes reçoit les raccourcis Mode photo (F10) et « Revoir le dernier but » (G).",
        "**Mods de code dans la page Mods** : un mod qui apporte du code porte un badge « </> code » et montre ce qu'il change et ce qu'il demande. Un mod qui ne peut pas tourner sur ton PC dit pourquoi et reste coupé. La première fois que tu en actives un, le launcher te rappelle qu'il fait tourner du code sur ton PC : n'installe que des mods de sources de confiance.",
      ],
      changed: [
        "**Un launcher refait** : l'Accueil montre en grand le titre d'origine de la cartouche avec une seule ligne région · langue, Échap ou B revient en arrière comme l'indique l'aide, chaque page ne montre que les touches qui marchent, et les textes d'aide sont plus courts et plus clairs.",
        "**Un seul style pour toutes les étiquettes** : badges de région, Aperçu, Bientôt disponible, conflits de mods et les autres petites étiquettes ont maintenant le même aspect et ne sont jamais coupés.",
        "**Les écrans d'Inazuma Eleven 3** : Paramètres › Affichage parle des deux écrans de la 3DS et propose « Superposés (3DS) », et les libellés autour de la 3DS dans Paramètres › Commandes sont alignés.",
        "**Accessibilité vérifiée** : chaque page passe maintenant un audit d'accessibilité : repères clairs pour les lecteurs d'écran, chaque interrupteur nommé d'après sa ligne, de vrais onglets et un contour de sélection plus net.",
      ],
      fixed: [
        "**Inazuma Eleven 3 après une mise à jour du kit** : un nouveau kit 3DS sert tout de suite, au lieu du jeu préparé avec l'ancien.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Mode photo (F10)** : le jeu se fige et tu déplaces une caméra libre autour de la scène 3D, à la souris, au clavier ou à la manette. Contraste, saturation, luminosité, vignettage et teintes (noir et blanc, sépia, chaud, froid) ; la photo est enregistrée en PNG jusqu'à 4 fois la résolution 3D.",
        "**Revoir le dernier but (G)** : juste après un but, revois les 10 dernières secondes au ralenti (100, 50 ou 25 %), mets en pause et tourne la caméra, puis le match reprend exactement où il en était.",
        "**Difficulté des matchs : Normal, Difficile, Expert** (menu pause › Général) : en Difficile et en Expert, l'équipe adverse joue plus intelligemment sans tricher. Elle presse ton porteur du ballon, marque tes attaquants, va chercher les ballons libres et fait des appels dans l'espace, et ses joueurs sont 10 ou 20 % plus forts. Normal est le jeu d'origine. Mesuré sur les cartouches françaises.",
        "**Statistiques de match** : après le coup de sifflet final, une carte montre pour chaque équipe les buts, la possession, les tirs, les arrêts, les passes, les ballons récupérés et les techniques utilisées, et la page Match du menu pause les montre en direct. Complètes sur les cartouches françaises d'Inazuma Eleven 2 ; les autres versions montrent les buts pour l'instant.",
        "**Chrono de speedrun avec temps intermédiaires** (désactivé par défaut) : un chrono dans un coin compte le temps de jeu, et les temps intermédiaires tombent tout seuls à chaque match de l'histoire gagné, à chaque nouveau chapitre et à la fin de l'histoire. Record personnel, meilleurs segments et couleurs de LiveSplit, avec un fichier que LiveSplit ouvre. Retour en arrière, accélération, chargements rapides et triches marquent la run « assistée ».",
        "**Accessibilité** (menu pause › Général) : un filtre de couleurs qui corrige la protanopie, la deutéranopie ou la tritanopie, un menu pause de 75 à 200 % de sa taille, un contraste élevé, moins d'éclairs (les éclairs blancs des supertechniques sont adoucis) et « Appuyer au lieu de maintenir » pour l'accélération et le A automatique. Tout est désactivé par défaut.",
        "**Randomizer** : la nouvelle page Randomizer du launcher fabrique un mod à partir d'une graine : supertechniques, adversaires, formations, tenues, boutiques et recrues sont mélangés, et l'histoire reste gagnable (Raimon garde ce qu'il sait au niveau 1, les capitaines restent). Même cartouche, même graine, mêmes options : le même mod.",
        "**Mods de code** : un mod peut maintenant changer le code du jeu, pas seulement ses fichiers : une petite bibliothèque qui s'accroche aux fonctions du jeu, lit sa mémoire et peut ajouter des options à la page Mods. Trois exemples viennent avec leur source : « Sans tactile » (le début d'Inazuma Eleven avec les seuls boutons, clavier du nom compris), « Marche rapide » (×1,25 à ×2 sur le terrain) et « Debug overlay ».",
        "**Musique native (essai, désactivée par défaut)** : menu pause › Son › « Musique native (essai) » joue les musiques du jeu avec le lecteur du portage au lieu des 16 canaux de la DS, en meilleure qualité, calées sur le jeu, avec une réverbération en option. Bruitages et voix ne changent pas.",
        "**Mods : fichiers du jeu en vrac** : pour les moddeurs, un dossier de fichiers du jeu rangé comme celui d'un mod remplace les fichiers du jeu sans mod.ini ni patch, et le journal de la session dit d'où vient chaque fichier ouvert.",
        "**Mods : objectifs des matchs** : les outils de mods d'Inazuma Eleven et d'Inazuma Eleven 2 exportent et changent l'objectif de chaque camp dans les matchs à 4 contre 4 : marquer le plus de buts, mener de quelques buts, tenir jusqu'à la fin ou prendre le ballon un certain nombre de fois.",
        "**Mods : placements des formations** : les 14 places de chaque formation s'exportent et se modifient dans un mod ; les joueurs s'en servent vraiment pendant le match.",
        "**Mods : filtre des adversaires** : le réglage d'un match qui retire de l'équipe adverse les joueurs que tu as déjà se modifie (lu dans le code du jeu, pas encore essayé en jeu).",
      ],
      changed: [
        "**Les mots du menu pause dans les six langues** : « Savestates » devient « Sauvegardes rapides » (sauvegarde rapide, chargement rapide), le menu tutoie partout, les mots sont ceux du launcher dans chaque langue, et l'aide jaune du petit écran explique comment le placer, changer sa taille et le remettre à sa place.",
        "**Sauvegardes écrites d'un coup** : la sauvegarde du jeu arrive maintenant dans le fichier en une seule fois, quand elle est complète ; fermer le jeu au milieu d'une sauvegarde ne peut plus laisser un fichier à moitié écrit.",
      ],
      fixed: [
        "**Sauvegardes rapides** : une sauvegarde rapide chargée puis sauvegardée de nouveau est maintenant exactement la même, ce qui rend le retour en arrière et les ralentis plus fiables.",
      ],
    },
    'kit3ds-0.1.0': {
      added: [
        "**Inazuma Eleven 3 sur PC, en Aperçu** : les six cartouches européennes de Bomb Blast, Lightning Bolt et Team Ogre Attacks! sont préparées par le launcher à partir de ta propre cartouche et se jouent avec le même confort que les jeux DS.",
        "**Le menu pause des jeux DS** : les mêmes pages, les mêmes mots et les mêmes raccourcis qu'Inazuma Eleven et Inazuma Eleven 2, dans les six langues : sauvegardes rapides, retour en arrière, accélération jusqu'à ×10, A automatique, schéma des commandes de la 3DS et langue du jeu (Auto par défaut).",
        "**Une image plus nette** : résolution 3D jusqu'à ×4 (avec un choix Auto), écran large avec un écran en grand et l'autre en petit par-dessus, lissage des contours, FSR 1, sprites 2D et texte nets, et une deuxième fenêtre pour l'autre écran. Le jeu te prévient quand ton PC ne suit pas la résolution choisie.",
        "**Mode photo et ralenti des buts, comme sur DS** : F10 pour une caméra libre avec des filtres, G pour revoir le dernier but au ralenti.",
        "**Accessibilité, comme sur DS** : filtres de couleurs pour le daltonisme, taille du menu pause, contraste élevé, moins d'éclairs et « Appuyer au lieu de maintenir ».",
        "**Succès et Discord** : 32 succès d'histoire dans les six langues, et une présence Discord qui montre où tu en es et le score d'un match.",
        "**Mods** : mods de données et packs de textures HD, mods de musique (un fichier WAV est converti pour le jeu) et options des mods dans le menu pause ; l'Éditeur et le Randomizer du launcher fabriquent des mods à partir de ta propre cartouche.",
        "**Jouer seulement à la manette** : un stick déplace un curseur de stylet sur l'écran du bas, pour que l'écran tactile marche sur une télé ou une console PC portable.",
      ],
    },
  },
  it: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 nell'Editor**: la scheda Editor apre le tabelle di una cartuccia di Inazuma Eleven 3: giocatori, supertecniche, oggetti e curve di esperienza. Puoi rinominare un giocatore e cambiarne curva di crescita, ruolo, elemento o il segno \"Ragazza\". Le modifiche vengono salvate in una mod creata sul tuo PC dalla tua cartuccia: tienila, non condividerla.",
        "**Editor di Inazuma Eleven 3: statistiche, supertecniche e squadre**: cambia i PF, i PT e le sette statistiche di un giocatore al livello 1 e al livello 99, e le sue quattro supertecniche con il livello in cui le impara. Una pagina Supertecniche cambia tipo, elemento, potenza, PT e nome di una tecnica, e una pagina Squadre nome, modulo, divise, capitano e numeri di maglia di una squadra.",
        "**I nomi cambiati si vedono ovunque in Inazuma Eleven 3**: alcuni nomi nel gioco sono immagini (supertecniche nei menu, squadre nella schermata \"VS\" e nel tabellone). Quando rinomini una tecnica o una squadra, l'Editor ora disegna il nuovo nome anche in quelle immagini, con le lettere e lo stile del gioco.",
        "**I salvataggi di Inazuma Eleven 3, come su DS**: elimina un salvataggio e ripristinalo da \"Salvataggi eliminati\", vedi ed elimina i tuoi salvataggi rapidi, esporta il salvataggio e ritrova la domanda \"Gioca comunque\" per un salvataggio di un'altra edizione.",
        "**Contatori delle tecniche nell'editor dei salvataggi di Inazuma Eleven 3**: ogni tecnica imparata mostra quante volte è stata usata, da 0 a 255. Quanti utilizzi fanno evolvere una tecnica non si sa ancora.",
        "**Kit di gioco di Inazuma Eleven 3**: appena il kit di Inazuma Eleven 3 esce per il tuo sistema, la pagina del gioco propone di scaricarlo. Viene verificato e tenuto separato dal kit DS.",
        "**Mod › Randomizer**: scegli un seme (o tirane uno con 🎲) e le opzioni (supertecniche, avversari, moduli, divise, negozi, reclute…), con una sezione \"Caos\" chiusa per modifiche più folli. \"Genera e attiva\" crea la mod dalla tua cartuccia e la attiva. Lo stesso seme e le stesse opzioni danno sempre la stessa mod, e gli spoiler restano a parte finché non li apri. Inazuma Eleven, Inazuma Eleven 2 e Inazuma Eleven 3, senza nient'altro da installare.",
        "**Editor: regole delle partite e moduli**: la scheda Partite mostra l'obiettivo di ogni squadra (segnare più gol, essere in vantaggio di qualche gol, resistere fino alla fine, rubare palla un certo numero di volte) e la durata del primo tempo, e ti permette di cambiarli. Una nuova scheda Moduli disegna il campo: trascina ogni posizione con il mouse, spostala con la tastiera o il controller, oppure rimetti quella del gioco.",
        "**Impostazioni › Accessibilità**: dimensione dell'interfaccia dal 90 al 150 %, Riduci animazioni e Contrasto elevato per il launcher, e accanto le opzioni del gioco: filtri colore per il daltonismo, dimensione del menu di pausa, contrasto elevato, meno lampi e \"Premi invece di tenere premuto\".",
        "**Una nuova pagina \"In gioco\" nelle Impostazioni**: difficoltà delle partite (Normale, Difficile, Esperto), statistiche della partita, replay dei gol, dimensione delle foto e timer per speedrun, per ogni gioco. Impostazioni › Comandi riceve le scorciatoie Modalità foto (F10) e \"Rivedi l'ultimo gol\" (G).",
        "**Mod di codice nella pagina Mod**: una mod che porta codice ha un badge \"</> codice\" e mostra cosa cambia e cosa le serve. Una mod che non può funzionare sul tuo PC dice perché e resta disattivata. La prima volta che ne attivi una, il launcher ti ricorda che esegue codice sul tuo PC: installa solo mod da fonti di cui ti fidi.",
      ],
      changed: [
        "**Un launcher rifatto**: la Home mostra in grande il titolo originale della cartuccia con una sola riga regione · lingua, Esc o B tornano indietro come dice l'aiuto, ogni pagina mostra solo i tasti che funzionano e i testi d'aiuto sono più brevi e chiari.",
        "**Un solo stile per tutte le etichette**: badge della regione, Anteprima, Prossimamente, conflitti tra mod e le altre piccole etichette hanno ora lo stesso aspetto e non vengono mai tagliate.",
        "**Gli schermi di Inazuma Eleven 3**: Impostazioni › Schermo parla dei due schermi del 3DS e propone \"Sovrapposti (3DS)\", e le etichette intorno al 3DS in Impostazioni › Comandi sono allineate.",
        "**Accessibilità verificata**: ogni pagina ora supera un controllo di accessibilità: punti di riferimento chiari per i lettori di schermo, ogni interruttore chiamato come la sua riga, vere schede e un contorno di selezione più netto.",
      ],
      fixed: [
        "**Inazuma Eleven 3 dopo un aggiornamento del kit**: un nuovo kit 3DS viene usato subito, invece del gioco preparato con quello precedente.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Modalità foto (F10)**: il gioco si ferma e muovi una telecamera libera intorno alla scena 3D con il mouse, la tastiera o il controller. Contrasto, saturazione, luminosità, vignettatura e tinte (bianco e nero, seppia, calda, fredda); la foto viene salvata in PNG fino a 4 volte la risoluzione 3D.",
        "**Rivedi l'ultimo gol (G)**: subito dopo un gol, rivedi gli ultimi 10 secondi al rallentatore (100, 50 o 25 %), metti in pausa e gira la telecamera, poi la partita riprende esattamente da dove era.",
        "**Difficoltà delle partite: Normale, Difficile, Esperto** (menu di pausa › Generale): in Difficile ed Esperto la squadra avversaria gioca in modo più intelligente senza barare. Pressa il tuo portatore di palla, marca i tuoi attaccanti, va a prendere i palloni liberi e si smarca nello spazio, e i suoi giocatori sono più forti del 10 o del 20 %. Normale è il gioco originale. Misurato sulle cartucce francesi.",
        "**Statistiche della partita**: dopo il fischio finale, una scheda mostra per ogni squadra gol, possesso palla, tiri, parate, passaggi, palloni recuperati e tecniche usate, e la pagina Partita del menu di pausa le mostra in diretta. Complete sulle cartucce francesi di Inazuma Eleven 2; le altre versioni per ora mostrano i gol.",
        "**Timer per speedrun con tempi intermedi** (disattivato di base): un timer in un angolo conta il tempo di gioco, e i tempi intermedi scattano da soli a ogni partita della storia vinta, a ogni nuovo capitolo e alla fine della storia. Record personale, migliori segmenti e colori di LiveSplit, con un file che LiveSplit apre. Riavvolgimento, avanzamento rapido, caricamenti rapidi e trucchi segnano la run come \"assistita\".",
        "**Accessibilità** (menu di pausa › Generale): un filtro colore che corregge protanopia, deuteranopia o tritanopia, un menu di pausa dal 75 al 200 % della sua dimensione, contrasto elevato, meno lampi (i lampi bianchi delle supertecniche sono attenuati) e \"Premi invece di tenere premuto\" per l'avanzamento rapido e la A automatica. Tutto disattivato di base.",
        "**Randomizer**: la nuova pagina Randomizer del launcher crea una mod da un seme: supertecniche, avversari, moduli, divise, negozi e reclute vengono mescolati, e la storia resta vincibile (la Raimon tiene ciò che sa al livello 1, i capitani restano). Stessa cartuccia, stesso seme, stesse opzioni: la stessa mod.",
        "**Mod di codice**: una mod ora può cambiare il codice del gioco, non solo i suoi file: una piccola libreria che si aggancia alle funzioni del gioco, ne legge la memoria e può aggiungere opzioni alla pagina Mod. Tre esempi arrivano con il loro sorgente: \"Senza touch\" (l'inizio di Inazuma Eleven con i soli pulsanti, tastiera del nome compresa), \"Passo veloce\" (da ×1,25 a ×2 sulla mappa) e \"Debug overlay\".",
        "**Musica nativa (prova, disattivata di base)**: menu di pausa › Audio › \"Musica nativa (prova)\" suona le musiche del gioco con il lettore del port invece dei 16 canali del DS, in qualità migliore, a tempo con il gioco, con un riverbero opzionale. Effetti sonori e voci non cambiano.",
        "**Mod: file di gioco sciolti**: per i modder, una cartella di file di gioco organizzata come quella di una mod sostituisce i file del gioco senza mod.ini né patch, e il registro della sessione dice da dove viene ogni file aperto.",
        "**Mod: obiettivi delle partite**: gli strumenti per le mod di Inazuma Eleven e Inazuma Eleven 2 esportano e cambiano l'obiettivo di ogni squadra nelle partite 4 contro 4: segnare più gol, essere in vantaggio di alcuni gol, resistere fino alla fine o rubare palla un certo numero di volte.",
        "**Mod: posizioni delle formazioni**: le 14 posizioni di ogni formazione si possono esportare e cambiare in una mod; i giocatori le usano davvero durante la partita.",
        "**Mod: filtro degli avversari**: l'impostazione di una partita che toglie dalla squadra avversaria i giocatori che hai già si può cambiare (letta nel codice del gioco, non ancora provata in gioco).",
      ],
      changed: [
        "**Le parole del menu di pausa in sei lingue**: \"Savestates\" diventa \"Salvataggi rapidi\" (salvataggio rapido, caricamento rapido), le parole sono quelle del launcher in ogni lingua e l'aiuto giallo dello schermo piccolo spiega come posizionarlo, ridimensionarlo e rimetterlo al suo posto.",
        "**Salvataggi scritti in un colpo solo**: il salvataggio del gioco ora arriva nel file tutto insieme, quando è completo; chiudere il gioco a metà di un salvataggio non può più lasciare un file scritto a metà.",
      ],
      fixed: [
        "**Salvataggi rapidi**: un salvataggio rapido caricato e poi salvato di nuovo ora è esattamente lo stesso, il che rende più affidabili il riavvolgimento e i replay.",
      ],
    },
    'kit3ds-0.1.0': {
      added: [
        "**Inazuma Eleven 3 su PC, in Anteprima**: le sei cartucce europee di Bomb Blast, Lightning Bolt e Team Ogre Attacks! vengono preparate dal launcher a partire dalla tua cartuccia e si giocano con la stessa comodità dei giochi DS.",
        "**Il menu di pausa dei giochi DS**: le stesse pagine, le stesse parole e le stesse scorciatoie di Inazuma Eleven e Inazuma Eleven 2, in sei lingue: salvataggi rapidi, riavvolgimento, avanzamento rapido fino a ×10, A automatica, schema dei comandi del 3DS e lingua del gioco (Auto di base).",
        "**Un'immagine più nitida**: risoluzione 3D fino a ×4 (con una scelta Auto), schermo largo con uno schermo grande e l'altro piccolo sopra, smussatura dei bordi, FSR 1, sprite 2D e testo nitidi, e una seconda finestra per l'altro schermo. Il gioco ti avvisa quando il tuo PC non regge la risoluzione scelta.",
        "**Modalità foto e replay dei gol, come su DS**: F10 per una telecamera libera con filtri, G per rivedere l'ultimo gol al rallentatore.",
        "**Accessibilità, come su DS**: filtri colore per il daltonismo, dimensione del menu di pausa, contrasto elevato, meno lampi e \"Premi invece di tenere premuto\".",
        "**Obiettivi e Discord**: 32 obiettivi della storia in sei lingue, e una presenza Discord che mostra dove sei e il punteggio di una partita.",
        "**Mod**: mod di dati e pacchetti di texture HD, mod musicali (un file WAV viene convertito per il gioco) e opzioni delle mod nel menu di pausa; l'Editor e il Randomizer del launcher creano mod dalla tua cartuccia.",
        "**Gioca solo con il controller**: uno stick muove un cursore del pennino sullo schermo inferiore, così lo schermo touch funziona anche su una TV o un PC portatile da gioco.",
      ],
    },
  },
  ja: {
    'launcher-0.1.34': {
      added: [
        "**イナズマイレブン3がエディターに対応**：エディタータブでイナズマイレブン3のカートリッジのテーブル（選手、必殺技、アイテム、経験値曲線）を開けます。選手の名前、成長タイプ、ポジション、属性、「女子」の印を変更できます。変更はあなたのカートリッジからPC上で作られるModとして保存されます。保管し、共有しないでください。",
        "**イナズマイレブン3のエディター：能力値、必殺技、チーム**：選手のFP、TP、7つの能力値（レベル1とレベル99）と、4つの必殺技および習得レベルを変更できます。「必殺技」ページでは技のタイプ、属性、威力、TP、名前を、「チーム」ページではチーム名、フォーメーション、ユニフォーム、キャプテン、背番号を変更できます。",
        "**変更した名前がイナズマイレブン3のすべての画面に**：ゲーム内の一部の名前は画像です（メニューの必殺技、「VS」画面やスコアボードのチーム名）。技やチームの名前を変えると、エディターがゲームの文字とスタイルでその画像にも新しい名前を描くようになりました。",
        "**イナズマイレブン3のセーブもDSと同じように**：セーブを削除して「削除したセーブ」から戻す、クイックセーブの表示と削除、セーブのエクスポート、別エディションのセーブでの「このまま遊ぶ」の確認ができます。",
        "**イナズマイレブン3のセーブエディターに技の使用回数**：覚えた技ごとに使用回数（0〜255）が表示され、変更できます。技が進化する回数はまだわかっていません。",
        "**イナズマイレブン3のゲームキット**：お使いのシステム向けにイナズマイレブン3のキットが公開されると、ゲームのページからダウンロードできます。キットは検証され、DSのキットとは別に保管されます。",
        "**Mod › ランダマイザー**：シード（🎲でランダムにも）とオプション（必殺技、対戦相手、フォーメーション、ユニフォーム、ショップ、スカウト…）を選べます。さらに大胆な変更は折りたたまれた「カオス」セクションにあります。「生成して有効にする」で、あなたのカートリッジからModを作って有効にします。同じシードとオプションなら必ず同じModになり、ネタバレは開くまで別に保管されます。イナズマイレブン、イナズマイレブン2、イナズマイレブン3に対応し、ほかに何もインストールする必要はありません。",
        "**エディター：試合のルールとフォーメーション**：「試合」タブで両チームの目標（最も多く得点する、数点リードする、最後まで守り切る、決まった回数ボールを奪う）と前半の長さを確認・変更できます。新しい「フォーメーション」タブではピッチが表示され、各ポジションをマウスでドラッグしたり、キーボードやコントローラーで動かしたり、ゲームの配置に戻したりできます。",
        "**設定 › アクセシビリティ**：ランチャーの表示サイズ（90〜150 %）、「動きを減らす」と「ハイコントラスト」に加え、ゲーム側のオプション（色覚サポートのカラーフィルター、ポーズメニューのサイズ、ハイコントラスト、フラッシュの軽減、「長押しの代わりに押す」）も並びました。",
        "**設定に新しい「ゲーム内」ページ**：試合の難易度（ノーマル、ハード、エキスパート）、試合の統計、ゴールのリプレイ、写真のサイズ、スピードランタイマーをゲームごとに設定できます。設定 › 操作には「フォトモード」（F10）と「最後のゴールをもう一度見る」（G）のショートカットが加わりました。",
        "**ModページでコードModに対応**：コードを含むModには「</> コード」バッジが付き、何を変更し何が必要かが表示されます。お使いのPCで動かせないModは理由を表示し、オフのままになります。初めて有効にするときは、PC上でコードを実行することが表示されます。信頼できる入手元のModだけをインストールしてください。",
      ],
      changed: [
        "**新しくなったランチャー**：ホームにカートリッジの元のタイトルを大きく、地域 · 言語を1行で表示し、EscまたはBはヒントどおりに戻り、各ページには使えるキーだけを表示し、ヘルプの文章は短くわかりやすくなりました。",
        "**すべてのラベルを同じスタイルに**：地域バッジ、プレビュー、近日公開、Modの競合などの小さなラベルが同じ見た目になり、切れることがなくなりました。",
        "**イナズマイレブン3の画面**：設定 › 表示で3DSの2つの画面について説明し、「上下 (3DS)」を選べます。設定 › 操作の3DSまわりのラベルもそろいました。",
        "**アクセシビリティを確認済み**：すべてのページがアクセシビリティ監査に合格しました。スクリーンリーダー向けのわかりやすい構造、行の名前が付いたスイッチ、本物のタブ、見やすいフォーカス枠。",
      ],
      fixed: [
        "**キット更新後のイナズマイレブン3**：新しい3DSキットがすぐに使われ、前のキットで準備したゲームが残らなくなりました。",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**フォトモード（F10）**：ゲームが止まり、マウス、キーボード、コントローラーで3Dシーンの周りを自由カメラで動けます。コントラスト、彩度、明るさ、周辺減光、色調（白黒、セピア、暖色、寒色）を調整でき、写真は3D解像度の最大4倍のPNGで保存されます。",
        "**最後のゴールをもう一度見る（G）**：ゴールの直後に、直前の10秒間をスローモーション（100、50、25 %）で再生し、一時停止やカメラの回転もできます。その後、試合はそのままの状態から続きます。",
        "**試合の難易度：ノーマル、ハード、エキスパート**（ポーズメニュー › 全般）：ハードとエキスパートでは、相手チームがズルをせずに賢くプレーします。ボールを持つ選手にプレスをかけ、フォワードをマークし、こぼれ球を追い、スペースへ走り込みます。選手の能力も10 %または20 %上がります。ノーマルは元のゲームのままです。フランス版カートリッジで計測しました。",
        "**試合の統計**：試合終了の笛のあと、両チームの得点、ボール支配率、シュート、セーブ、パス、ボール奪取、使った技がカードで表示され、ポーズメニューの「試合」ページでは試合中もリアルタイムで見られます。フランス版のイナズマイレブン2ではすべての項目に対応し、ほかのバージョンでは今のところ得点のみ表示します。",
        "**ラップ付きスピードランタイマー**（初期設定はオフ）：画面の隅のタイマーがプレイ時間を数え、ストーリーの試合に勝つたび、新しい章ごと、ストーリーの最後に自動でラップを記録します。自己ベスト、ベストセグメント、LiveSplitの色に対応し、LiveSplitで開けるファイルも作ります。巻き戻し、早送り、クイックロード、チートを使うと、そのランは「アシストあり」になります。",
        "**アクセシビリティ**（ポーズメニュー › 全般）：1型・2型・3型色覚を補正するカラーフィルター、75〜200 %のポーズメニュー、ハイコントラスト、フラッシュの軽減（必殺技の白い閃光を和らげます）、早送りと自動Aのための「長押しの代わりに押す」。すべて初期設定はオフです。",
        "**ランダマイザー**：ランチャーの新しい「ランダマイザー」ページで、シードからModを作れます。必殺技、対戦相手、フォーメーション、ユニフォーム、ショップ、スカウトがシャッフルされ、ストーリーはクリアできるまま保たれます（雷門はレベル1で覚えている技を保ち、キャプテンはそのまま）。同じカートリッジ、シード、オプションなら同じModになります。",
        "**コードMod**：Modがファイルだけでなくゲームのコードも変えられるようになりました。ゲームの関数にフックし、メモリを読み、Modページにオプションを追加できる小さなライブラリです。ソース付きの例が3つあります：「タッチなし」（名前入力も含め、イナズマイレブンの序盤をボタンだけで）、「早歩き」（フィールドで×1.25〜×2）、「デバッグオーバーレイ」。",
        "**ネイティブ音楽（試験版、初期設定はオフ）**：ポーズメニュー › サウンド › 「ネイティブ音楽（試験版）」で、DSの16チャンネルの代わりに移植版のプレーヤーでゲームの音楽を再生します。より高音質で、ゲームとタイミングが合い、リバーブも選べます。効果音とボイスは変わりません。",
        "**Mod：ゲームファイルをそのまま**：Mod制作者向けに、Modと同じ構成のゲームファイルのフォルダーを置くと、mod.iniやパッチなしでゲームのファイルを置き換えます。セッションのログには、開いた各ファイルの出どころが記録されます。",
        "**Mod：試合の目標**：イナズマイレブンとイナズマイレブン2のMod用ツールで、4対4の試合の両チームの目標（最も多く得点する、数点リードする、最後まで守り切る、決まった回数ボールを奪う）を書き出して変更できます。",
        "**Mod：フォーメーションの配置**：各フォーメーションの14か所の位置を書き出し、Modで変更できます。試合中、選手は実際にこの位置を使います。",
        "**Mod：相手チームのフィルター**：すでに自分のチームにいる選手を相手チームから外す試合の設定を変更できます（ゲームのコードから読み取ったもので、ゲーム内ではまだ試していません）。",
      ],
      changed: [
        "**ポーズメニューの用語を6言語で統一**：「Savestates」は「クイックセーブ」（クイックセーブ、クイックロード）になり、各言語でランチャーと同じ用語を使い、小画面の黄色いヘルプで置き方、サイズの変え方、元に戻し方を説明します。",
        "**セーブを一度に書き込み**：ゲームのセーブは、完成したときに一度にファイルへ書き込まれるようになりました。セーブの途中でゲームを閉じても、書きかけのファイルが残ることはありません。",
      ],
      fixed: [
        "**クイックセーブ**：読み込んでからもう一度保存したクイックセーブが、元とまったく同じになりました。巻き戻しとリプレイがより確実になります。",
      ],
    },
    'kit3ds-0.1.0': {
      added: [
        "**イナズマイレブン3がPCで、プレビュー版**：Bomb Blast、Lightning Bolt、Team Ogre Attacks!のヨーロッパ版カートリッジ6本を、ランチャーがあなたのカートリッジから準備します。DSのゲームと同じ快適さで遊べます。",
        "**DSのゲームと同じポーズメニュー**：イナズマイレブン、イナズマイレブン2と同じページ、用語、ショートカットを6言語で。クイックセーブ、巻き戻し、最大×10の早送り、自動A、3DSの操作図、ゲームの言語（初期設定は自動）。",
        "**よりくっきりした映像**：3D解像度は最大×4（自動も選べます）、片方の画面を大きく、もう片方を小さく重ねるワイド画面、エッジのスムージング、FSR 1、くっきりした2Dスプライトと文字、もう一方の画面用の2つ目のウィンドウ。選んだ解像度にPCが追いつかないときはゲームがお知らせします。",
        "**フォトモードとゴールのリプレイ、DSと同じく**：F10でフィルター付きの自由カメラ、Gで最後のゴールをスローモーションでもう一度。",
        "**アクセシビリティ、DSと同じく**：色覚サポートのカラーフィルター、ポーズメニューのサイズ、ハイコントラスト、フラッシュの軽減、「長押しの代わりに押す」。",
        "**実績とDiscord**：6言語のストーリー実績32個と、今いる場所や試合のスコアを表示するDiscordのステータス。",
        "**Mod**：データModとHDテクスチャパック、音楽Mod（WAVファイルをゲーム用に変換）、ポーズメニューでのModのオプション。ランチャーのエディターとランダマイザーで、あなたのカートリッジからModを作れます。",
        "**コントローラーだけで遊べる**：スティックで下画面のタッチペンカーソルを動かせるので、テレビや携帯ゲーミングPCでもタッチ画面を使えます。",
      ],
    },
  },
  es: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 en el Editor**: la pestaña Editor abre las tablas de un cartucho de Inazuma Eleven 3: jugadores, supertécnicas, objetos y curvas de experiencia. Puedes cambiar el nombre de un jugador y su curva de crecimiento, posición, elemento o la marca \"Chica\". Los cambios se guardan en un mod creado en tu PC a partir de tu propio cartucho: guárdalo, no lo compartas.",
        "**Editor de Inazuma Eleven 3: estadísticas, supertécnicas y equipos**: cambia los PE, los PT y las siete estadísticas de un jugador en el nivel 1 y el nivel 99, y sus cuatro supertécnicas con el nivel en que las aprende. Una página Supertécnicas cambia el tipo, el elemento, la potencia, los PT y el nombre de una técnica, y una página Equipos el nombre, la formación, las equipaciones, el capitán y los dorsales de un equipo.",
        "**Los nombres cambiados se ven en todas partes en Inazuma Eleven 3**: algunos nombres son imágenes en el juego (supertécnicas en los menús, equipos en la pantalla \"VS\" y el marcador). Cuando cambias el nombre de una técnica o de un equipo, el Editor ahora también dibuja el nuevo nombre en esas imágenes, con las letras y el estilo del juego.",
        "**Las partidas de Inazuma Eleven 3, como en DS**: borra una partida y recupérala desde \"Partidas borradas\", mira y borra tus guardados rápidos, exporta la partida y recibe la pregunta \"Jugar de todos modos\" con una partida de otra edición.",
        "**Contadores de técnicas en el editor de partidas de Inazuma Eleven 3**: cada técnica aprendida muestra cuántas veces se ha usado, de 0 a 255. Aún no se sabe cuántos usos hacen evolucionar una técnica.",
        "**Kit del juego Inazuma Eleven 3**: en cuanto salga el kit de Inazuma Eleven 3 para tu sistema, la página del juego te ofrecerá descargarlo. Se comprueba y se guarda aparte del kit de DS.",
        "**Mods › Randomizer**: elige una semilla (o saca una con 🎲) y las opciones (supertécnicas, rivales, formaciones, equipaciones, tiendas, fichajes…), con una sección \"Caos\" plegada para cambios más locos. \"Generar y activar\" crea el mod a partir de tu propio cartucho y lo activa. La misma semilla y las mismas opciones dan siempre el mismo mod, y los spoilers quedan aparte hasta que los abras. Inazuma Eleven, Inazuma Eleven 2 e Inazuma Eleven 3, sin nada más que instalar.",
        "**Editor: reglas de los partidos y formaciones**: la pestaña Partidos muestra el objetivo de cada equipo (marcar más goles, ir ganando por varios goles, aguantar hasta el final, robar el balón cierto número de veces) y la duración de la primera parte, y te deja cambiarlos. Una nueva pestaña Formaciones dibuja el campo: arrastra cada posición con el ratón, muévela con el teclado o el mando, o vuelve a poner la del juego.",
        "**Ajustes › Accesibilidad**: tamaño de la interfaz del 90 al 150 %, Reducir movimiento y Alto contraste para el lanzador, y al lado las opciones del juego: filtros de color para el daltonismo, tamaño del menú de pausa, alto contraste, menos destellos y \"Pulsar en vez de mantener\".",
        "**Una nueva página \"En el juego\" en Ajustes**: dificultad de los partidos (Normal, Difícil, Experto), estadísticas del partido, repetición de goles, tamaño de las fotos y cronómetro de speedrun, para cada juego. Ajustes › Controles recibe los atajos Modo foto (F10) y \"Ver de nuevo el último gol\" (G).",
        "**Mods de código en la página Mods**: un mod que trae código lleva una insignia \"</> código\" y muestra qué cambia y qué necesita. Un mod que no puede funcionar en tu PC dice por qué y se queda desactivado. La primera vez que activas uno, el lanzador te recuerda que ejecuta código en tu PC: instala solo mods de fuentes de confianza.",
      ],
      changed: [
        "**Un lanzador renovado**: el Inicio muestra en grande el título original del cartucho con una sola línea región · idioma, Esc o B vuelven atrás como indica la ayuda, cada página solo muestra las teclas que funcionan y los textos de ayuda son más cortos y claros.",
        "**Un solo estilo para todas las etiquetas**: las insignias de región, Vista previa, Próximamente, los conflictos de mods y las demás etiquetas pequeñas tienen ahora el mismo aspecto y nunca se cortan.",
        "**Las pantallas de Inazuma Eleven 3**: Ajustes › Pantalla habla de las dos pantallas de la 3DS y ofrece \"Apiladas (3DS)\", y las etiquetas alrededor de la 3DS en Ajustes › Controles están alineadas.",
        "**Accesibilidad comprobada**: cada página supera ahora una auditoría de accesibilidad: puntos de referencia claros para los lectores de pantalla, cada interruptor con el nombre de su fila, pestañas de verdad y un contorno de selección más claro.",
      ],
      fixed: [
        "**Inazuma Eleven 3 tras actualizar el kit**: un kit de 3DS nuevo se usa enseguida, en lugar del juego preparado con el anterior.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Modo foto (F10)**: el juego se congela y mueves una cámara libre alrededor de la escena 3D con el ratón, el teclado o el mando. Contraste, saturación, brillo, viñeta y tonos (blanco y negro, sepia, cálido, frío); la foto se guarda en PNG hasta 4 veces la resolución 3D.",
        "**Ver de nuevo el último gol (G)**: justo después de un gol, repite los últimos 10 segundos a cámara lenta (100, 50 o 25 %), pausa y gira la cámara, y luego el partido sigue exactamente donde estaba.",
        "**Dificultad de los partidos: Normal, Difícil, Experto** (menú de pausa › General): en Difícil y Experto el equipo rival juega con más cabeza sin hacer trampas. Presiona a tu jugador con el balón, marca a tus delanteros, va a por los balones sueltos y se desmarca al espacio, y sus jugadores son un 10 o un 20 % más fuertes. Normal es el juego original. Medido en los cartuchos franceses.",
        "**Estadísticas del partido**: tras el pitido final, una tarjeta muestra para cada equipo los goles, la posesión, los tiros, las paradas, los pases, los balones recuperados y las técnicas usadas, y la página Partido del menú de pausa las muestra en directo. Completas en los cartuchos franceses de Inazuma Eleven 2; las demás versiones muestran por ahora los goles.",
        "**Cronómetro de speedrun con parciales** (desactivado por defecto): un cronómetro en una esquina cuenta el tiempo de juego, y los parciales se marcan solos en cada partido de la historia ganado, cada capítulo nuevo y el final de la historia. Récord personal, mejores segmentos y colores de LiveSplit, con un archivo que LiveSplit abre. Rebobinar, avanzar rápido, las cargas rápidas y los trucos marcan la partida como \"asistida\".",
        "**Accesibilidad** (menú de pausa › General): un filtro de color que corrige la protanopía, la deuteranopía o la tritanopía, un menú de pausa del 75 al 200 % de su tamaño, alto contraste, menos destellos (los destellos blancos de las supertécnicas se suavizan) y \"Pulsar en vez de mantener\" para el avance rápido y la A automática. Todo desactivado por defecto.",
        "**Randomizer**: la nueva página Randomizer del lanzador crea un mod a partir de una semilla: supertécnicas, rivales, formaciones, equipaciones, tiendas y fichajes se mezclan, y la historia se puede seguir ganando (el Raimon conserva lo que sabe en el nivel 1, los capitanes se quedan). Mismo cartucho, misma semilla, mismas opciones: el mismo mod.",
        "**Mods de código**: un mod ahora puede cambiar el código del juego, no solo sus archivos: una pequeña biblioteca que se engancha a las funciones del juego, lee su memoria y puede añadir opciones a la página Mods. Tres ejemplos vienen con su código fuente: \"Sin táctil\" (el inicio de Inazuma Eleven solo con botones, teclado del nombre incluido), \"Paso rápido\" (de ×1,25 a ×2 en el mapa) y \"Debug overlay\".",
        "**Música nativa (prueba, desactivada por defecto)**: menú de pausa › Sonido › \"Música nativa (prueba)\" toca la música del juego con el reproductor del port en lugar de los 16 canales de la DS, con más calidad, al ritmo del juego y con reverberación opcional. Los efectos de sonido y las voces no cambian.",
        "**Mods: archivos del juego sueltos**: para los modders, una carpeta de archivos del juego organizada como la de un mod sustituye los archivos del juego sin mod.ini ni parche, y el registro de la sesión dice de dónde viene cada archivo abierto.",
        "**Mods: objetivos de los partidos**: las herramientas de mods de Inazuma Eleven e Inazuma Eleven 2 exportan y cambian el objetivo de cada equipo en los partidos de 4 contra 4: marcar más goles, ir ganando por varios goles, aguantar hasta el final o robar el balón cierto número de veces.",
        "**Mods: posiciones de las formaciones**: las 14 posiciones de cada formación se pueden exportar y cambiar en un mod; los jugadores las usan de verdad durante el partido.",
        "**Mods: filtro de rivales**: el ajuste de un partido que quita del equipo rival a los jugadores que ya tienes se puede cambiar (leído en el código del juego, aún no probado en partida).",
      ],
      changed: [
        "**Las palabras del menú de pausa en seis idiomas**: \"Savestates\" pasa a ser \"Guardados rápidos\" (guardado rápido, carga rápida), las palabras son las del lanzador en cada idioma y la ayuda amarilla de la pantalla pequeña explica cómo colocarla, cambiar su tamaño y devolverla a su sitio.",
        "**Partidas guardadas de una vez**: la partida del juego llega ahora al archivo toda de una vez, cuando está completa; cerrar el juego en medio de un guardado ya no puede dejar un archivo a medio escribir.",
      ],
      fixed: [
        "**Guardados rápidos**: un guardado rápido cargado y vuelto a guardar es ahora exactamente igual, lo que hace más fiables el rebobinado y las repeticiones.",
      ],
    },
    'kit3ds-0.1.0': {
      added: [
        "**Inazuma Eleven 3 en PC, en Vista previa**: el lanzador prepara los seis cartuchos europeos de Bomb Blast, Lightning Bolt y Team Ogre Attacks! a partir de tu propio cartucho, y se juegan con la misma comodidad que los juegos de DS.",
        "**El menú de pausa de los juegos de DS**: las mismas páginas, palabras y atajos que Inazuma Eleven e Inazuma Eleven 2, en seis idiomas: guardados rápidos, rebobinado, avance rápido hasta ×10, A automática, esquema de los controles de la 3DS e idioma del juego (Auto por defecto).",
        "**Una imagen más nítida**: resolución 3D hasta ×4 (con una opción Auto), pantalla panorámica con una pantalla grande y la otra pequeña encima, suavizado de bordes, FSR 1, sprites 2D y texto nítidos, y una segunda ventana para la otra pantalla. El juego te avisa cuando tu PC no puede con la resolución elegida.",
        "**Modo foto y repetición de goles, como en DS**: F10 para una cámara libre con filtros, G para ver de nuevo el último gol a cámara lenta.",
        "**Accesibilidad, como en DS**: filtros de color para el daltonismo, tamaño del menú de pausa, alto contraste, menos destellos y \"Pulsar en vez de mantener\".",
        "**Logros y Discord**: 32 logros de la historia en seis idiomas, y una presencia de Discord que muestra dónde estás y el marcador de un partido.",
        "**Mods**: mods de datos y paquetes de texturas HD, mods de música (un archivo WAV se convierte para el juego) y opciones de los mods en el menú de pausa; el Editor y el Randomizer del lanzador crean mods a partir de tu propio cartucho.",
        "**Jugar solo con el mando**: un stick mueve un cursor de lápiz por la pantalla inferior, para que la pantalla táctil funcione en una tele o un PC portátil de juegos.",
      ],
    },
  },
  de: {
    'launcher-0.1.34': {
      added: [
        "**Inazuma Eleven 3 im Editor**: Der Editor-Tab öffnet die Tabellen eines Inazuma-Eleven-3-Moduls: Spieler, Spezialtechniken, Gegenstände und Erfahrungskurven. Du kannst Spieler umbenennen und ihre Wachstumskurve, Position, ihr Element oder die Markierung „Mädchen“ ändern. Die Änderungen werden als Mod gespeichert, die auf deinem PC aus deinem eigenen Modul entsteht: Behalte sie, teile sie nicht.",
        "**Editor von Inazuma Eleven 3: Werte, Spezialtechniken und Teams**: Ändere die FP, die TP und die sieben Werte eines Spielers auf Stufe 1 und Stufe 99 sowie seine vier Spezialtechniken mit der Stufe, auf der er sie lernt. Eine Seite „Spezialtechniken“ ändert Typ, Element, Stärke, TP und Namen einer Technik, eine Seite „Teams“ Namen, Formation, Trikots, Kapitän und Rückennummern eines Teams.",
        "**Geänderte Namen überall in Inazuma Eleven 3**: Manche Namen sind im Spiel Bilder (Spezialtechniken in den Menüs, Teams auf dem „VS“-Bildschirm und der Anzeigetafel). Wenn du eine Technik oder ein Team umbenennst, zeichnet der Editor den neuen Namen jetzt auch in diese Bilder, mit den Buchstaben und dem Stil des Spiels.",
        "**Spielstände von Inazuma Eleven 3 wie auf dem DS**: Lösche einen Spielstand und hole ihn unter „Gelöschte Spielstände“ zurück, sieh und lösche deine Schnellspeicherungen, exportiere den Spielstand und erhalte die Frage „Trotzdem spielen“ bei einem Spielstand einer anderen Edition.",
        "**Technikzähler im Spielstand-Editor von Inazuma Eleven 3**: Jede gelernte Technik zeigt, wie oft sie benutzt wurde, von 0 bis 255. Wie viele Einsätze eine Technik weiterentwickeln, ist noch nicht bekannt.",
        "**Spiel-Kit von Inazuma Eleven 3**: Sobald das Kit von Inazuma Eleven 3 für dein System erscheint, bietet die Seite des Spiels den Download an. Es wird geprüft und getrennt vom DS-Kit abgelegt.",
        "**Mods › Randomizer**: Wähle einen Seed (oder würfle einen mit 🎲) und die Optionen (Spezialtechniken, Gegner, Formationen, Trikots, Läden, Rekruten…), mit einem eingeklappten Bereich „Chaos“ für wildere Änderungen. „Erstellen und aktivieren“ baut die Mod aus deinem eigenen Modul und schaltet sie ein. Derselbe Seed und dieselben Optionen ergeben immer dieselbe Mod, und die Spoiler bleiben getrennt, bis du sie öffnest. Inazuma Eleven, Inazuma Eleven 2 und Inazuma Eleven 3, ohne weitere Installation.",
        "**Editor: Spielregeln und Formationen**: Der Tab „Spiele“ zeigt das Ziel jeder Seite (die meisten Tore schießen, mit einigen Toren führen, bis zum Ende durchhalten, den Ball eine bestimmte Anzahl von Malen erobern) und die Länge der ersten Halbzeit, und du kannst sie ändern. Ein neuer Tab „Formationen“ zeigt das Spielfeld: Ziehe jede Position mit der Maus, bewege sie mit der Tastatur oder dem Controller oder stelle die des Spiels wieder her.",
        "**Einstellungen › Barrierefreiheit**: Oberflächengröße von 90 bis 150 %, „Bewegung reduzieren“ und „Hoher Kontrast“ für den Launcher, daneben die Optionen des Spiels: Farbfilter bei Farbenblindheit, Größe des Pausenmenüs, hoher Kontrast, weniger Blitze und „Drücken statt halten“.",
        "**Eine neue Seite „Im Spiel“ in den Einstellungen**: Spielschwierigkeit (Normal, Schwer, Experte), Spielstatistiken, die Torwiederholung, die Fotogröße und der Speedrun-Timer, für jedes Spiel. Einstellungen › Steuerung erhält die Kurzbefehle Fotomodus (F10) und „Letztes Tor nochmal ansehen“ (G).",
        "**Code-Mods auf der Mods-Seite**: Eine Mod, die Code mitbringt, trägt ein Abzeichen „</> Code“ und zeigt, was sie ändert und was sie braucht. Eine Mod, die auf deinem PC nicht laufen kann, sagt warum und bleibt aus. Wenn du zum ersten Mal eine einschaltest, erinnert dich der Launcher daran, dass sie Code auf deinem PC ausführt: Installiere nur Mods aus Quellen, denen du vertraust.",
      ],
      changed: [
        "**Ein überarbeiteter Launcher**: Die Seite „Start“ zeigt groß den Originaltitel des Moduls mit einer einzigen Zeile Region · Sprache, Esc oder B geht wie angezeigt zurück, jede Seite zeigt nur die Tasten, die funktionieren, und die Hilfetexte sind kürzer und klarer.",
        "**Ein Stil für alle Etiketten**: Regionsabzeichen, Vorschau, Demnächst, Mod-Konflikte und die anderen kleinen Etiketten sehen jetzt gleich aus und werden nie abgeschnitten.",
        "**Die Bildschirme von Inazuma Eleven 3**: Einstellungen › Anzeige spricht von den zwei 3DS-Bildschirmen und bietet „Gestapelt (3DS)“ an, und die Beschriftungen rund um den 3DS in Einstellungen › Steuerung sind ausgerichtet.",
        "**Auf Barrierefreiheit geprüft**: Jede Seite besteht jetzt eine Barrierefreiheitsprüfung: klare Orientierungspunkte für Screenreader, jeder Schalter nach seiner Zeile benannt, echte Tabs und deutlichere Fokusrahmen.",
      ],
      fixed: [
        "**Inazuma Eleven 3 nach einem Kit-Update**: Ein neues 3DS-Kit wird sofort benutzt, statt des mit dem alten vorbereiteten Spiels.",
      ],
    },
    'kitDs-0.1.65': {
      added: [
        "**Fotomodus (F10)**: Das Spiel hält an, und du bewegst eine freie Kamera mit Maus, Tastatur oder Controller um die 3D-Szene. Kontrast, Sättigung, Helligkeit, Vignette und Farbtöne (Schwarzweiß, Sepia, warm, kalt); das Foto wird als PNG mit bis zur 4-fachen 3D-Auflösung gespeichert.",
        "**Letztes Tor nochmal ansehen (G)**: Direkt nach einem Tor siehst du die letzten 10 Sekunden in Zeitlupe (100, 50 oder 25 %), kannst pausieren und die Kamera drehen, dann geht das Spiel genau dort weiter, wo es war.",
        "**Spielschwierigkeit: Normal, Schwer, Experte** (Pausenmenü › Allgemein): Auf Schwer und Experte spielt das gegnerische Team klüger, ohne zu schummeln. Es setzt deinen Ballführer unter Druck, deckt deine Stürmer, holt sich freie Bälle und läuft sich frei, und seine Spieler sind 10 oder 20 % stärker. Normal ist das Originalspiel. Gemessen mit den französischen Modulen.",
        "**Spielstatistiken**: Nach dem Schlusspfiff zeigt eine Karte für jedes Team Tore, Ballbesitz, Schüsse, Paraden, Pässe, eroberte Bälle und benutzte Techniken, und die Seite „Spiel“ des Pausenmenüs zeigt sie live. Vollständig auf den französischen Modulen von Inazuma Eleven 2; die anderen Versionen zeigen vorerst die Tore.",
        "**Speedrun-Timer mit Zwischenzeiten** (standardmäßig aus): Ein Timer in einer Ecke zählt die Spielzeit, und Zwischenzeiten fallen von selbst bei jedem gewonnenen Story-Spiel, jedem neuen Kapitel und am Ende der Story. Persönliche Bestzeit, beste Segmente und LiveSplit-Farben, mit einer Datei, die LiveSplit öffnet. Zurückspulen, Vorspulen, Schnellladen und Cheats markieren den Run als „unterstützt“.",
        "**Barrierefreiheit** (Pausenmenü › Allgemein): ein Farbfilter, der Protanopie, Deuteranopie oder Tritanopie ausgleicht, ein Pausenmenü mit 75 bis 200 % seiner Größe, hoher Kontrast, weniger Blitze (die weißen Blitze der Spezialtechniken werden abgeschwächt) und „Drücken statt halten“ für Vorspulen und Auto-A. Alles standardmäßig aus.",
        "**Randomizer**: Die neue Randomizer-Seite des Launchers erstellt eine Mod aus einem Seed: Spezialtechniken, Gegner, Formationen, Trikots, Läden und Rekruten werden gemischt, und die Story bleibt gewinnbar (Raimon behält, was es auf Stufe 1 kann, die Kapitäne bleiben). Gleiches Modul, gleicher Seed, gleiche Optionen: dieselbe Mod.",
        "**Code-Mods**: Eine Mod kann jetzt den Code des Spiels ändern, nicht nur seine Dateien: eine kleine Bibliothek, die sich in die Funktionen des Spiels einklinkt, seinen Speicher liest und der Mods-Seite Optionen hinzufügen kann. Drei Beispiele kommen mit ihrem Quellcode: „Ohne Touch“ (der Anfang von Inazuma Eleven nur mit Tasten, Namenstastatur inklusive), „Schnell gehen“ (×1,25 bis ×2 auf dem Feld) und „Debug overlay“.",
        "**Native Musik (Test, standardmäßig aus)**: Pausenmenü › Ton › „Native Musik (Test)“ spielt die Musik des Spiels mit dem eigenen Player der Portierung statt mit den 16 Kanälen des DS, in besserer Qualität, im Takt des Spiels, mit optionalem Hall. Soundeffekte und Stimmen ändern sich nicht.",
        "**Mods: lose Spieldateien**: Für Modder ersetzt ein Ordner mit Spieldateien, aufgebaut wie der einer Mod, die Dateien des Spiels ohne mod.ini oder Patch, und das Sitzungsprotokoll sagt, woher jede geöffnete Datei kommt.",
        "**Mods: Spielziele**: Die Mod-Werkzeuge von Inazuma Eleven und Inazuma Eleven 2 exportieren und ändern das Ziel jeder Seite in 4-gegen-4-Spielen: die meisten Tore schießen, mit einigen Toren führen, bis zum Ende durchhalten oder den Ball eine bestimmte Anzahl von Malen erobern.",
        "**Mods: Positionen der Formationen**: Die 14 Positionen jeder Formation lassen sich exportieren und in einer Mod ändern; die Spieler nutzen sie im Spiel wirklich.",
        "**Mods: Gegnerfilter**: Die Spieleinstellung, die Spieler, die du schon hast, aus dem gegnerischen Team entfernt, lässt sich ändern (aus dem Code des Spiels gelesen, im Spiel noch nicht ausprobiert).",
      ],
      changed: [
        "**Die Wörter des Pausenmenüs in sechs Sprachen**: Aus „Savestates“ wird „Schnellspeicherungen“ (Schnellspeichern, Schnellladen), die Wörter sind in jeder Sprache die des Launchers, und die gelbe Hilfe des kleinen Bildschirms erklärt, wie man ihn platziert, seine Größe ändert und ihn zurücksetzt.",
        "**Spielstände in einem Zug geschrieben**: Der Spielstand landet jetzt auf einmal in der Datei, sobald er vollständig ist; wer das Spiel mitten im Speichern schließt, hinterlässt keine halb geschriebene Datei mehr.",
      ],
      fixed: [
        "**Schnellspeicherungen**: Eine geladene und erneut gespeicherte Schnellspeicherung ist jetzt genau gleich, was Zurückspulen und Wiederholungen zuverlässiger macht.",
      ],
    },
    'kit3ds-0.1.0': {
      added: [
        "**Inazuma Eleven 3 auf dem PC, als Vorschau**: Der Launcher bereitet die sechs europäischen Module von Bomb Blast, Lightning Bolt und Team Ogre Attacks! aus deinem eigenen Modul vor, und sie spielen sich so bequem wie die DS-Spiele.",
        "**Das Pausenmenü der DS-Spiele**: dieselben Seiten, Wörter und Kurzbefehle wie Inazuma Eleven und Inazuma Eleven 2, in sechs Sprachen: Schnellspeicherungen, Zurückspulen, Vorspulen bis ×10, Auto-A, das Steuerungsschema des 3DS und die Spielsprache (standardmäßig Auto).",
        "**Ein schärferes Bild**: 3D-Auflösung bis ×4 (mit einer Auto-Wahl), Breitbild mit einem großen Bildschirm und dem anderen klein darüber, Kantenglättung, FSR 1, scharfe 2D-Sprites und Texte und ein zweites Fenster für den anderen Bildschirm. Das Spiel sagt dir, wenn dein PC mit der gewählten Auflösung nicht mitkommt.",
        "**Fotomodus und Torwiederholung wie auf dem DS**: F10 für eine freie Kamera mit Filtern, G, um das letzte Tor in Zeitlupe nochmal anzusehen.",
        "**Barrierefreiheit wie auf dem DS**: Farbfilter bei Farbenblindheit, Größe des Pausenmenüs, hoher Kontrast, weniger Blitze und „Drücken statt halten“.",
        "**Erfolge und Discord**: 32 Story-Erfolge in sechs Sprachen und ein Discord-Status, der zeigt, wo du bist und wie ein Spiel steht.",
        "**Mods**: Daten-Mods und HD-Texturpakete, Musik-Mods (eine WAV-Datei wird für das Spiel umgewandelt) und Mod-Optionen im Pausenmenü; Editor und Randomizer des Launchers erstellen Mods aus deinem eigenen Modul.",
        "**Nur mit dem Controller spielen**: Ein Stick bewegt einen Stift-Cursor auf dem unteren Bildschirm, damit der Touchscreen auch am Fernseher oder auf einem Handheld-PC funktioniert.",
      ],
    },
  },
};
