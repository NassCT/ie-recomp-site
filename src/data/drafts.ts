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
        "**Quick saves and updates**: a quick save (F5) only loads in the version of the game that made it. Before an update, the What's new window now says how many will stop working and asks you to save in the game's own menu first.",
        "**Wiki**: the places, chests, shops and players to recruit in your games, on the game's own maps. Search a name to see where it is, read from your own cartridge.",
        "**Friends' teams** (Saves › More): put your team in a small file, add a friend's to your save and play against it, without the internet, from the game's Multiplayer menu. A safety copy is made first.",
        "**Randomizer** (Mods page): pick a seed and what to shuffle: special techniques, opponents, formations, kits, shops, recruits. The same seed and options always give the same game, made from your own cartridge.",
        "**Editor: match rules and formations**: change what each side must do to win and how long the first half lasts, and drag each position of a formation on the pitch.",
        "**Mods with code**: they show a \"</> code\" badge, what they change and why one cannot run on your PC. They run code on your PC, so only install mods from people you trust.",
        "**Accessibility**: interface size from 90 to 150 %, less motion and high contrast for the launcher, with the game's own options beside them: colour filters, menu size, fewer flashes, pressing instead of holding.",
        "**Polish and Brazilian Portuguese**: the launcher and the pause menu, translated by players who are credited in Settings › About. What is not translated yet shows in English.",
      ],
      changed: [
        "**Simpler settings**: eight pages instead of ten, with the same names and choices as the games' own pause menu. Backups now always include quick saves, within the space you choose.",
        "**First start in your PC's language** when the launcher speaks it, in English otherwise. If you already use the launcher, nothing changes.",
        "**A clearer, sharper look**: one style on every page, sharp pictures from your cartridge, faces no longer cut, and text and buttons that grow with the window. The window can also be smaller, down to 960 × 600.",
        "**Easier with a screen reader or without a mouse**: every page was checked for accessibility, and the yellow frame only shows when you use the keyboard or a controller.",
      ],
      fixed: [
        "**Inazuma Eleven 2 save editor**: the list only shows the players of your team. Someone who had left and come back could be listed twice.",
        "**Drop-down lists on Linux** can be read again.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)**: the game's page downloads its own kit, checked and kept apart from the DS one, prepares the game from your cartridge and keeps it up to date.",
        "**Inazuma Eleven 3 in the Editor and the Randomizer**: players, stats, special techniques and teams. Renamed techniques and teams also change in the pictures of the menus and the scoreboard.",
        "**Inazuma Eleven 3 saves, as on DS**: export, delete and put back a save, manage its quick saves, and change how far a technique has evolved.",
      ],
    },
    kitDs: {
      added: [
        "**Matches without a mouse**: the keyboard or a controller now runs, passes, shoots, wins duels, takes penalties and places your players, and goes through every screen that asked for the stylus. The mouse still works, and Controls › \"Play with the buttons\" turns this off. All cartridges, the Japanese one included.",
        "**Your keys in the game's texts**: dialogues, tutorials and menus name your own keys or controller buttons instead of the stylus, on the French, English, Spanish, Italian and Japanese cartridges.",
        "**Match difficulty: Normal, Hard, Expert** (General): the other team presses, marks and chooses its actions better, and is never far weaker than yours. Normal is the original game. On the Japanese cartridge, rivals do not play duels better yet.",
        "**Match statistics**: goals, possession, shots, saves, passes and techniques of each team after the final whistle, and live in the pause menu. The Japanese cartridge only shows the goals.",
        "**Nintendo's online gifts are back**: Multiplayer › Download gives again the 12 items and 60 players of the service closed in 2014. In Inazuma Eleven 2, Multiplayer › Secret works without a second console. The Japanese cartridge gives fewer.",
        "**Play against a friend's team offline**: add it to your save with the launcher, then choose it in the game's Multiplayer menu.",
        "**Text speed** (General): as in the game, fast or instant.",
        "**Camera zoom** (Display): see more of the town around you. 100, the game's own view, is the start.",
        "**Game font** (Display): \"Modern\" is another font, sharp at your screen's resolution. \"Original\", the game's own letters, is the start.",
        "**Smooth 3D up to 144 Hz** (Display › Pictures per second): it now follows the pace of your screen instead of stopping at 60. Off at the start. \"Unlimited\" makes as many pictures as your PC can.",
        "**The game's own options** (General): speakers or headphones, and running or walking with B, without going through the game's menus. On the French, English, Spanish and Italian cartridges.",
        "**Accessibility** (General): colour filters for colour blindness, menu size, high contrast, fewer flashes, pressing instead of holding. All off at the start.",
        "**Speedrun timer** (General): game time and splits by themselves at each story match, chapter and the end, with a file LiveSplit opens. Off at the start.",
        "**Mods can do more**: change the game's code, the main menu's texts, match rules and formations.",
        "**Pause menu in Polish and Brazilian Portuguese**, translated by players.",
        "**Weather and time of day** (Misc page): snow, rain, storm, fog or petals, evening, night, or a day that goes by in 24 minutes. Off at the start.",
      ],
      changed: [
        "**Quick saves from before this update no longer load**, as after each update of the game. Save in the game's own menu before you update. Your saves, settings and achievements are kept.",
        "**3D about twice as fast** with the same picture: ×4 now runs at full speed on more PCs.",
        "**A tidier pause menu**: the settings in order, one short help each. Edge smoothing is now SMAA alone, FXAA and FSR 1 are gone, and the 3D resolution now stops at ×8.",
        "**The small screen no longer hides the game**: in widescreen it moves up during dialogues and duels and fades when it has nothing to show. It stays where you put it with the mouse.",
        "**A picture closer to the DS**: outlines, light, shadows and colours of the 3D were compared with a DS emulator and corrected.",
        "**Screenshots show what you see** (F12): one picture of the window instead of the DS's two screens. A quick save's picture now shows the scene instead of the map.",
      ],
      fixed: [
        "**The game's save is written in one go**: closing the game while it saves no longer leaves half a file. Not on the Japanese cartridge yet.",
        "**Widescreen**: players missing at the edges of the pitch, and stripes of colour at the sides of the town map.",
        "**Special techniques**: large creatures were half transparent.",
        "**HD texture mods**: dialogue boxes are no longer shifted.",
        "**Smooth 3D**: wrong pictures, holes and cut flames during special techniques.",
        "**Gamepad**: one plugged in or reconnected during the game now works in the pause menu too.",
      ],
    },
    kit3ds: {
      added: [
        "**Matches without the touch screen**: run, pass, shoot, time-outs and duels with the keyboard or a controller, with a line that says what each key does.",
        "**Your keys in the game's texts**: on the English, French and German texts, dialogues and menus show your own keys instead of the stylus.",
        "**Match difficulty and text speed, as on DS**: Normal, Hard or Expert in 11-on-11 matches, and text at the game's pace, fast or instant.",
        "**Your save, safer**: the game is also kept in a readable .iesave file; the console's save file stays next to it for the launcher and the editors.",
        "**Speedrun timer and match statistics, as on DS**.",
        "**Inazuma Eleven 3 on PC**: the six European cartridges of Bomb Blast, Lightning Bolt and Team Ogre Attacks! are prepared by the launcher from your own cartridge and play with the same comfort as the DS games.",
        "**The pause menu of the DS games**: the same pages, words and shortcuts as Inazuma Eleven and Inazuma Eleven 2, in six languages: quick saves, rewind, fast-forward up to ×10, auto A, the 3DS controls diagram and the game language (Auto by default).",
        "**A sharper picture**: 3D resolution up to ×4 (with an Auto choice), widescreen with one screen large and the other small on top, edge smoothing, FSR 1, crisp 2D sprites and text, and a second window for the other screen. The game tells you when your PC can't keep up with the chosen resolution.",
        "**Accessibility, as on DS**: colour filters for colour blindness, pause menu size, high contrast, fewer flashes and \"Press instead of hold\".",
        "**Achievements and Discord**: 32 story achievements in six languages, and a Discord presence that shows where you are and the score of a match.",
        "**Mods**: data mods and HD texture packs, music mods (a WAV file is converted for the game) and mod options in the pause menu; the launcher's Editor and Randomizer make mods from your own cartridge.",
        "**Play with a controller only**: a stick moves a stylus cursor on the bottom screen, so the touch screen works on a TV or a handheld PC.",
      ],
    },
  },
  fr: {
    launcher: {
      added: [
        "**Sauvegardes rapides et mises à jour** : une sauvegarde rapide (F5) ne se charge que dans la version du jeu qui l'a faite. Avant une mise à jour, la fenêtre Nouveautés dit maintenant combien ne marcheront plus et te demande de sauvegarder d'abord dans le menu du jeu.",
        "**Wiki** : les lieux, coffres, boutiques et joueurs à recruter de tes jeux, sur les cartes du jeu. Cherche un nom pour voir où il est ; tout est lu dans ta propre cartouche.",
        "**Équipes d'amis** (Sauvegardes › Plus) : mets ton équipe dans un petit fichier, ajoute celle d'un ami à ta sauvegarde et joue contre elle, sans Internet, depuis le menu Multijoueur du jeu. Une copie de sécurité est faite avant.",
        "**Randomizer** (page Mods) : choisis une graine et ce qu'il faut mélanger : supertechniques, adversaires, formations, tenues, boutiques, recrues. La même graine et les mêmes options donnent toujours le même jeu, fabriqué à partir de ta cartouche.",
        "**Éditeur : règles des matchs et formations** : change ce que chaque camp doit faire pour gagner et la durée de la première mi-temps, et déplace chaque place d'une formation sur le terrain.",
        "**Mods de code** : ils portent un badge « </> code » et disent ce qu'ils changent, ou pourquoi ils ne peuvent pas tourner sur ton PC. Ils font tourner du code sur ton PC : n'installe que ceux de personnes de confiance.",
        "**Accessibilité** : taille de l'interface de 90 à 150 %, moins d'animations et contraste élevé pour le launcher, avec à côté les options du jeu : filtres de couleurs, taille du menu, moins d'éclairs, appuyer au lieu de maintenir.",
        "**Polonais et portugais du Brésil** : le launcher et le menu pause, traduits par des joueurs crédités dans Paramètres › À propos. Ce qui n'est pas encore traduit s'affiche en anglais.",
      ],
      changed: [
        "**Des paramètres plus simples** : huit pages au lieu de dix, avec les mêmes noms et les mêmes choix que le menu pause des jeux. Les copies de sécurité comprennent maintenant toujours les sauvegardes rapides, dans la place que tu choisis.",
        "**Premier démarrage dans la langue de ton PC** quand le launcher la parle, sinon en anglais. Si tu utilises déjà le launcher, rien ne change.",
        "**Plus clair et plus net** : un seul style sur toutes les pages, des images nettes tirées de ta cartouche, des visages qui ne sont plus coupés, et un texte et des boutons qui grandissent avec la fenêtre. Elle peut aussi être plus petite, jusqu'à 960 × 600.",
        "**Plus facile avec un lecteur d'écran ou sans souris** : l'accessibilité de chaque page a été vérifiée, et le cadre jaune ne s'affiche que si tu utilises le clavier ou la manette.",
      ],
      fixed: [
        "**Éditeur de sauvegarde d'Inazuma Eleven 2** : la liste ne montre que les joueurs de ton équipe. Un joueur parti puis revenu pouvait y être deux fois.",
        "**Les listes déroulantes sous Linux** sont de nouveau lisibles.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)** : la page du jeu télécharge son propre kit, vérifié et rangé à part de celui de la DS, prépare le jeu à partir de ta cartouche et le tient à jour.",
        "**Inazuma Eleven 3 dans l'Éditeur et le Randomizer** : joueurs, statistiques, supertechniques et équipes. Une technique ou une équipe renommée change aussi dans les images des menus et du tableau des scores.",
        "**Les sauvegardes d'Inazuma Eleven 3, comme sur DS** : exporte, supprime et remets une sauvegarde, gère ses sauvegardes rapides, et change l'évolution d'une technique.",
      ],
    },
    kitDs: {
      added: [
        "**Des matchs sans souris** : le clavier ou la manette permettent de courir, passer, tirer, gagner les duels, tirer les penaltys et placer tes joueurs, et de passer tous les écrans qui demandaient le stylet. La souris marche toujours, et Commandes › « Jouer avec les boutons » coupe tout cela. Sur toutes les cartouches, la japonaise comprise.",
        "**Tes touches dans les textes du jeu** : les dialogues, tutoriels et menus nomment tes touches ou tes boutons au lieu du stylet, sur les cartouches françaises, anglaises, espagnoles, italiennes et japonaise.",
        "**Difficulté des matchs : Normal, Difficile, Expert** (Général) : l'équipe adverse presse, marque et choisit mieux ses actions, et n'est jamais beaucoup plus faible que la tienne. Normal est le jeu d'origine. Sur la cartouche japonaise, les adversaires ne jouent pas encore mieux les duels.",
        "**Statistiques de match** : buts, possession, tirs, arrêts, passes et techniques de chaque équipe après le coup de sifflet final, et en direct dans le menu pause. La cartouche japonaise ne montre que les buts.",
        "**Les cadeaux en ligne de Nintendo sont de retour** : Multijoueur › Téléchargement donne de nouveau les 12 objets et les 60 joueurs du service fermé en 2014. Dans Inazuma Eleven 2, Multijoueur › Secret marche sans deuxième console. La cartouche japonaise en donne moins.",
        "**Jouer hors ligne contre l'équipe d'un ami** : ajoute-la à ta sauvegarde avec le launcher, puis choisis-la dans le menu Multijoueur du jeu.",
        "**Vitesse du texte** (Général) : comme dans le jeu, rapide ou instantanée.",
        "**Zoom caméra** (Affichage) : vois plus de la ville autour de toi. 100, la vue du jeu, est le réglage de départ.",
        "**Police du jeu** (Affichage) : « Moderne » est une autre police, nette à la résolution de ton écran. « Originale », les lettres du jeu, est le réglage de départ.",
        "**3D fluide jusqu'à 144 Hz** (Affichage › Images par seconde) : elle suit maintenant le rythme de ton écran au lieu de s'arrêter à 60. Désactivée au départ. « Sans limite » en fait autant que ton PC le peut.",
        "**Les options du jeu lui-même** (Général) : haut-parleurs ou écouteurs, et courir ou marcher avec B, sans passer par les menus du jeu. Sur les cartouches françaises, anglaises, espagnoles et italiennes.",
        "**Accessibilité** (Général) : filtres de couleurs pour le daltonisme, taille du menu, contraste élevé, moins d'éclairs, appuyer au lieu de maintenir. Tout est désactivé au départ.",
        "**Chrono de speedrun** (Général) : temps de jeu et temps intermédiaires tout seuls à chaque match de l'histoire, chapitre et à la fin, avec un fichier que LiveSplit ouvre. Désactivé au départ.",
        "**Les mods peuvent en faire plus** : changer le code du jeu, les textes du menu principal, les règles des matchs et les formations.",
        "**Menu pause en polonais et en portugais du Brésil**, traduit par des joueurs.",
        "**Météo et heure du jour** (page Divers) : neige, pluie, orage, brouillard ou pétales, le soir, la nuit, ou une journée qui passe en 24 minutes. Désactivé au départ.",
      ],
      changed: [
        "**Les sauvegardes rapides d'avant cette mise à jour ne se chargent plus**, comme après chaque mise à jour du jeu. Sauvegarde dans le menu du jeu avant de mettre à jour. Tes sauvegardes, tes réglages et tes succès sont gardés.",
        "**Une 3D environ deux fois plus rapide**, avec la même image : ×4 tourne à pleine vitesse sur plus de PC.",
        "**Un menu pause mieux rangé** : les réglages en ordre, une petite phrase d'aide chacun. Le lissage des bords est maintenant SMAA seul, FXAA et FSR 1 disparaissent, et la résolution 3D s'arrête maintenant à ×8.",
        "**Le petit écran ne cache plus le jeu** : en écran large, il monte pendant les dialogues et les duels et s'efface quand il n'a rien à montrer. Il reste là où tu le places à la souris.",
        "**Une image plus proche de la DS** : contours, lumière, ombres et couleurs de la 3D comparés à un émulateur DS et corrigés.",
        "**Les captures montrent ce que tu vois** (F12) : une seule image de la fenêtre au lieu des deux écrans de la DS. L'image d'une sauvegarde rapide montre la scène au lieu de la carte.",
      ],
      fixed: [
        "**La sauvegarde du jeu s'écrit d'un coup** : fermer le jeu pendant qu'il sauvegarde ne laisse plus un fichier à moitié écrit. Pas encore sur la cartouche japonaise.",
        "**Écran large** : joueurs absents sur les bords du terrain, et traînées de couleur sur les côtés de la carte de la ville.",
        "**Supertechniques** : les grandes créatures étaient à moitié transparentes.",
        "**Mods de textures HD** : les boîtes de dialogue ne sont plus décalées.",
        "**3D fluide** : images fausses, trous et flammes coupées pendant les supertechniques.",
        "**Manette** : branchée ou reconnectée pendant le jeu, elle marche maintenant aussi dans le menu pause.",
      ],
    },
    kit3ds: {
      added: [
        "**Des matchs sans écran tactile** : courir, passer, tirer, temps morts et duels au clavier ou à la manette, avec une ligne qui dit ce que fait chaque touche.",
        "**Tes touches dans les textes du jeu** : sur les textes anglais, français et allemands, les dialogues et menus montrent tes touches au lieu du stylet.",
        "**Difficulté des matchs et vitesse du texte, comme sur DS** : Normal, Difficile ou Expert dans les matchs à 11, et un texte au rythme du jeu, rapide ou instantané.",
        "**Ta sauvegarde, plus sûre** : la partie est aussi gardée dans un fichier .iesave lisible ; le fichier de la console reste à côté pour le launcher et les éditeurs.",
        "**Chrono de speedrun et statistiques de match, comme sur DS**.",
        "**Inazuma Eleven 3 sur PC** : les six cartouches européennes de Bomb Blast, Lightning Bolt et Team Ogre Attacks! sont préparées par le launcher à partir de ta propre cartouche et se jouent avec le même confort que les jeux DS.",
        "**Le menu pause des jeux DS** : les mêmes pages, les mêmes mots et les mêmes raccourcis qu'Inazuma Eleven et Inazuma Eleven 2, dans les six langues : sauvegardes rapides, retour en arrière, accélération jusqu'à ×10, A automatique, schéma des commandes de la 3DS et langue du jeu (Auto par défaut).",
        "**Une image plus nette** : résolution 3D jusqu'à ×4 (avec un choix Auto), écran large avec un écran en grand et l'autre en petit par-dessus, lissage des contours, FSR 1, sprites 2D et texte nets, et une deuxième fenêtre pour l'autre écran. Le jeu te prévient quand ton PC ne suit pas la résolution choisie.",
        "**Accessibilité, comme sur DS** : filtres de couleurs pour le daltonisme, taille du menu pause, contraste élevé, moins d'éclairs et « Appuyer au lieu de maintenir ».",
        "**Succès et Discord** : 32 succès d'histoire dans les six langues, et une présence Discord qui montre où tu en es et le score d'un match.",
        "**Mods** : mods de données et packs de textures HD, mods de musique (un fichier WAV est converti pour le jeu) et options des mods dans le menu pause ; l'Éditeur et le Randomizer du launcher fabriquent des mods à partir de ta propre cartouche.",
        "**Jouer seulement à la manette** : un stick déplace un curseur de stylet sur l'écran du bas, pour que l'écran tactile marche sur une télé ou une console PC portable.",
      ],
    },
  },
  it: {
    launcher: {
      added: [
        "**Salvataggi rapidi e aggiornamenti**: un salvataggio rapido (F5) si carica solo nella versione del gioco che l'ha creato. Prima di un aggiornamento, la finestra Novità ora dice quanti smetteranno di funzionare e ti chiede di salvare prima nel menu del gioco.",
        "**Wiki**: i luoghi, i forzieri, i negozi e i giocatori da reclutare dei tuoi giochi, sulle mappe del gioco. Cerca un nome per vedere dov'è, letto dalla tua cartuccia.",
        "**Squadre degli amici** (Salvataggi › Altro): metti la tua squadra in un piccolo file, aggiungi quella di un amico al tuo salvataggio e giocaci contro, senza internet, dal menu Multigiocatore del gioco. Prima viene fatta una copia di sicurezza.",
        "**Randomizer** (pagina Mod): scegli un seed e cosa rimescolare: tecniche speciali, avversari, moduli, divise, negozi, reclute. Lo stesso seed e le stesse opzioni danno sempre lo stesso gioco, creato dalla tua cartuccia.",
        "**Editor: regole delle partite e moduli**: cambia cosa deve fare ogni squadra per vincere e quanto dura il primo tempo, e trascina ogni posizione di un modulo sul campo.",
        "**Mod con codice**: mostrano il badge «</> codice», cosa cambiano e perché una non può funzionare sul tuo PC. Eseguono codice sul tuo PC, quindi installa solo mod di persone di cui ti fidi.",
        "**Accessibilità**: dimensione dell'interfaccia da 90 a 150 %, meno animazioni e alto contrasto per il launcher, con accanto le opzioni del gioco: filtro colori, dimensione del menu, meno lampi, premere invece di tenere premuto.",
        "**Polacco e portoghese brasiliano**: il launcher e il menu di pausa, tradotti da giocatori citati in Impostazioni › Informazioni. Ciò che non è ancora tradotto appare in inglese.",
      ],
      changed: [
        "**Impostazioni più semplici**: otto pagine invece di dieci, con gli stessi nomi e le stesse scelte del menu di pausa dei giochi. Le copie di sicurezza ora comprendono sempre i salvataggi rapidi, nello spazio che scegli.",
        "**Primo avvio nella lingua del tuo PC** quando il launcher la parla, altrimenti in inglese. Se usi già il launcher, non cambia nulla.",
        "**Un aspetto più chiaro e nitido**: un solo stile su tutte le pagine, immagini nitide dalla tua cartuccia, volti non più tagliati, e testo e pulsanti che crescono con la finestra. La finestra può anche essere più piccola, fino a 960 × 600.",
        "**Più facile con un lettore di schermo o senza mouse**: l'accessibilità di ogni pagina è stata controllata, e la cornice gialla appare solo quando usi la tastiera o un controller.",
      ],
      fixed: [
        "**Editor dei salvataggi di Inazuma Eleven 2**: l'elenco mostra solo i giocatori della tua squadra. Chi se n'era andato ed era tornato poteva comparire due volte.",
        "**Gli elenchi a discesa su Linux** si leggono di nuovo.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)**: la pagina del gioco scarica il suo kit, controllato e tenuto separato da quello del DS, prepara il gioco dalla tua cartuccia e lo tiene aggiornato.",
        "**Inazuma Eleven 3 nell'Editor e nel Randomizer**: giocatori, statistiche, tecniche speciali e squadre. Le tecniche e le squadre rinominate cambiano anche nelle immagini dei menu e del tabellone.",
        "**Salvataggi di Inazuma Eleven 3, come su DS**: esporta, elimina e rimetti un salvataggio, gestisci i suoi salvataggi rapidi e cambia l'evoluzione di una tecnica.",
      ],
    },
    kitDs: {
      added: [
        "**Partite senza mouse**: con la tastiera o un controller ora corri, passi, tiri, vinci i duelli, calci i rigori e posizioni i tuoi giocatori, e superi tutte le schermate che chiedevano lo stilo. Il mouse funziona ancora, e Comandi › «Giocare con i pulsanti» disattiva tutto questo. Tutte le cartucce, compresa quella giapponese.",
        "**I tuoi tasti nei testi del gioco**: dialoghi, tutorial e menu nominano i tuoi tasti o pulsanti del controller invece dello stilo, sulle cartucce francesi, inglesi, spagnole, italiane e giapponese.",
        "**Difficoltà delle partite: Normale, Difficile, Esperto** (Generale): l'altra squadra pressa, marca e sceglie meglio le sue azioni, e non è mai molto più debole della tua. Normale è il gioco originale. Sulla cartuccia giapponese gli avversari non giocano ancora meglio i duelli.",
        "**Statistiche della partita**: gol, possesso palla, tiri, parate, passaggi e tecniche di ogni squadra dopo il fischio finale, e in diretta nel menu di pausa. La cartuccia giapponese mostra solo i gol.",
        "**Tornano i regali online di Nintendo**: Multigiocatore › Download ridà i 12 oggetti e i 60 giocatori del servizio chiuso nel 2014. In Inazuma Eleven 2, Multigiocatore › Segreto funziona senza una seconda console. La cartuccia giapponese ne dà meno.",
        "**Gioca offline contro la squadra di un amico**: aggiungila al tuo salvataggio con il launcher, poi sceglila nel menu Multigiocatore del gioco.",
        "**Velocità del testo** (Generale): come nel gioco, veloce o istantaneo.",
        "**Zoom telecamera** (Schermo): vedi più città intorno a te. All'inizio è 100, la vista del gioco.",
        "**Carattere del gioco** (Schermo): \"Moderno\" è un altro carattere, nitido alla risoluzione del tuo schermo. All'inizio c'è \"Originale\", con le lettere del gioco.",
        "**3D fluido fino a 144 Hz** (Schermo › Immagini al secondo): ora segue il ritmo del tuo schermo invece di fermarsi a 60. Disattivo all'inizio. \"Senza limite\" ne fa quante ne riesce a fare il tuo PC.",
        "**Le opzioni del gioco stesso** (Generale): altoparlanti o cuffie, e correre o camminare con B, senza passare dai menu del gioco. Sulle cartucce francesi, inglesi, spagnole e italiane.",
        "**Accessibilità** (Generale): filtro colori per il daltonismo, dimensione del menu, alto contrasto, meno lampi, premere invece di tenere premuto. Tutto disattivo all'inizio.",
        "**Timer speedrun** (Generale): tempo di gioco e intermedi automatici a ogni partita della storia, capitolo e alla fine, con un file che LiveSplit apre. Disattivo all'inizio.",
        "**Le mod possono fare di più**: cambiare il codice del gioco, i testi del menu principale, le regole delle partite e i moduli.",
        "**Menu di pausa in polacco e portoghese brasiliano**, tradotto dai giocatori.",
        "**Meteo e ora del giorno** (pagina Varie): neve, pioggia, temporale, nebbia o petali, la sera, la notte, o una giornata che passa in 24 minuti. Disattivato all'inizio.",
      ],
      changed: [
        "**I salvataggi rapidi precedenti a questo aggiornamento non si caricano più**, come dopo ogni aggiornamento del gioco. Salva nel menu del gioco prima di aggiornare. I tuoi salvataggi, impostazioni e obiettivi restano.",
        "**3D circa due volte più veloce** con la stessa immagine: ×4 ora gira a piena velocità su più PC.",
        "**Un menu di pausa più ordinato**: le impostazioni in ordine, un breve aiuto ciascuna. Per smussare i bordi resta solo SMAA, FXAA e FSR 1 non ci sono più, e la risoluzione 3D ora si ferma a ×8.",
        "**Lo schermo piccolo non nasconde più il gioco**: in schermo panoramico sale durante dialoghi e duelli e sfuma quando non ha nulla da mostrare. Resta dove lo metti con il mouse.",
        "**Un'immagine più vicina al DS**: contorni, luce, ombre e colori del 3D sono stati confrontati con un emulatore DS e corretti.",
        "**Gli screenshot mostrano ciò che vedi** (F12): una sola immagine della finestra invece dei due schermi del DS. L'immagine di un salvataggio rapido mostra la scena invece della mappa.",
      ],
      fixed: [
        "**Il salvataggio del gioco viene scritto in un colpo solo**: chiudere il gioco mentre salva non lascia più un file a metà. Non ancora sulla cartuccia giapponese.",
        "**Schermo panoramico**: giocatori mancanti ai bordi del campo, e strisce di colore ai lati della mappa della città.",
        "**Tecniche speciali**: le creature grandi erano semitrasparenti.",
        "**Mod di texture HD**: i riquadri di dialogo non sono più spostati.",
        "**3D fluido**: immagini sbagliate, buchi e fiamme tagliate durante le tecniche speciali.",
        "**Controller**: se lo colleghi o ricolleghi durante il gioco, ora funziona anche nel menu di pausa.",
      ],
    },
    kit3ds: {
      added: [
        "**Partite senza touch screen**: corsa, passaggi, tiri, time-out e duelli con tastiera o controller, con una riga che dice cosa fa ogni tasto.",
        "**I tuoi tasti nei testi del gioco**: nei testi inglesi, francesi e tedeschi, dialoghi e menu mostrano i tuoi tasti al posto dello stilo.",
        "**Difficoltà delle partite e velocità del testo, come su DS**: Normale, Difficile o Esperto nelle partite a 11, e testo al ritmo del gioco, veloce o istantaneo.",
        "**Il tuo salvataggio, più sicuro**: la partita è salvata anche in un file .iesave leggibile; il file della console resta accanto per il launcher e gli editor.",
        "**Timer per speedrun e statistiche della partita, come su DS**.",
        "**Inazuma Eleven 3 su PC**: le sei cartucce europee di Bomb Blast, Lightning Bolt e Team Ogre Attacks! vengono preparate dal launcher a partire dalla tua cartuccia e si giocano con la stessa comodità dei giochi DS.",
        "**Il menu di pausa dei giochi DS**: le stesse pagine, le stesse parole e le stesse scorciatoie di Inazuma Eleven e Inazuma Eleven 2, in sei lingue: salvataggi rapidi, riavvolgimento, avanzamento rapido fino a ×10, A automatica, schema dei comandi del 3DS e lingua del gioco (Auto di base).",
        "**Un'immagine più nitida**: risoluzione 3D fino a ×4 (con una scelta Auto), schermo largo con uno schermo grande e l'altro piccolo sopra, smussatura dei bordi, FSR 1, sprite 2D e testo nitidi, e una seconda finestra per l'altro schermo. Il gioco ti avvisa quando il tuo PC non regge la risoluzione scelta.",
        "**Accessibilità, come su DS**: filtri colore per il daltonismo, dimensione del menu di pausa, contrasto elevato, meno lampi e \"Premi invece di tenere premuto\".",
        "**Obiettivi e Discord**: 32 obiettivi della storia in sei lingue, e una presenza Discord che mostra dove sei e il punteggio di una partita.",
        "**Mod**: mod di dati e pacchetti di texture HD, mod musicali (un file WAV viene convertito per il gioco) e opzioni delle mod nel menu di pausa; l'Editor e il Randomizer del launcher creano mod dalla tua cartuccia.",
        "**Gioca solo con il controller**: uno stick muove un cursore del pennino sullo schermo inferiore, così lo schermo touch funziona anche su una TV o un PC portatile da gioco.",
      ],
    },
  },
  ja: {
    launcher: {
      added: [
        "**クイックセーブとアップデート**：クイックセーブ（F5）は、作ったときのゲームのバージョンでしか読み込めません。アップデートの前に、新機能のウィンドウが使えなくなる数を知らせ、先にゲーム内のメニューでセーブするようお願いします。",
        "**Wiki**：あなたのゲームの場所、宝箱、ショップ、仲間にできる選手を、ゲーム内の地図で表示します。名前で検索すると場所がわかります。情報はあなたのカートリッジから読み取ります。",
        "**友だちのチーム**（セーブ › その他）：自分のチームを小さなファイルにして、友だちのチームを自分のセーブに追加し、インターネットなしでゲームの通信メニューから対戦できます。先に安全のためのコピーを作ります。",
        "**ランダマイザー**（MODページ）：シードとシャッフルするものを選びます：必殺技、対戦相手、フォーメーション、ユニフォーム、ショップ、仲間。同じシードと設定なら、いつも同じゲームになります。あなたのカートリッジから作ります。",
        "**エディター：試合のルールとフォーメーション**：両チームの勝つ条件と前半の長さを変えたり、フォーメーションの各ポジションをピッチ上でドラッグしたりできます。",
        "**コード入りのMOD**：「</> コード」のバッジ、変える内容、PCで動かない場合はその理由が表示されます。あなたのPCでコードを実行するので、信頼できる人のMODだけを入れてください。",
        "**アクセシビリティ**：ランチャーの画面の大きさ（90〜150%）、動きの軽減、ハイコントラスト。その横にゲームの設定もあります：色のフィルター、メニューの大きさ、フラッシュをやわらげる、押し続けずに切り替え。",
        "**ポーランド語とブラジルポルトガル語**：ランチャーとポーズメニューに対応しました。翻訳したプレイヤーの名前は設定 › 情報にあります。未翻訳の部分は英語で表示されます。",
      ],
      changed: [
        "**設定をシンプルに**：10ページから8ページになり、名前と選択肢はゲームのポーズメニューと同じです。バックアップには、選んだ容量の範囲で、常にクイックセーブも含まれます。",
        "**初回起動はPCの言語で**：ランチャーが対応していればその言語、なければ英語です。すでにランチャーを使っている場合は変わりません。",
        "**より見やすく、くっきりした画面**：全ページを同じスタイルにし、カートリッジの画像は鮮明に、顔は切れなくなり、文字とボタンはウィンドウに合わせて大きくなります。ウィンドウは960 × 600まで小さくできます。",
        "**画面読み上げやマウスなしでも使いやすく**：全ページのアクセシビリティを確認しました。黄色い枠は、キーボードかコントローラーを使うときだけ表示されます。",
      ],
      fixed: [
        "**イナズマイレブン2のセーブエディター**：一覧には自分のチームの選手だけが表示されます。一度抜けて戻った選手が2回表示されることがありました。",
        "**Linuxのドロップダウンリスト**がまた読めるようになりました。",
      ],
    },
    launcherIe3: {
      added: [
        "**イナズマイレブン3（3DS）**：ゲームのページが専用キットをダウンロードします。キットは確認され、DS用とは別に保管されます。あなたのカートリッジからゲームを準備し、最新に保ちます。",
        "**エディターとランダマイザーがイナズマイレブン3に対応**：選手、ステータス、必殺技、チーム。名前を変えた必殺技やチームは、メニューやスコアボードの画像にも反映されます。",
        "**イナズマイレブン3のセーブもDSと同じように**：セーブのエクスポート、削除、復元、クイックセーブの管理、必殺技の進化の変更ができます。",
      ],
    },
    kitDs: {
      added: [
        "**マウスなしで試合**：キーボードかコントローラーで、走る、パス、シュート、競り合い、PK、選手の配置ができ、タッチペンが必要だった画面もすべて進めます。マウスも使えます。操作 › 「ボタンで遊ぶ」でオフにできます。日本版を含むすべてのカートリッジが対象です。",
        "**ゲーム内の文章にあなたのキー**：会話、チュートリアル、メニューで、タッチペンの代わりにあなたのキーやコントローラーのボタン名が表示されます。フランス版、英語版、スペイン版、イタリア版、日本版が対象です。",
        "**試合のレベル：ノーマル、ハード、エキスパート**（一般）：相手チームのプレス、マーク、行動の選び方がうまくなり、あなたのチームよりずっと弱くなることはありません。ノーマルは元のゲームと同じです。日本版では、相手の勝負の選び方はまだ変わりません。",
        "**試合のデータ**：試合終了後に、両チームのゴール、ポゼッション、シュート、セーブ、パス、テクニックを表示します。ポーズメニューでは試合中も見られます。日本版はゴールのみです。",
        "**任天堂の配信アイテムと選手が復活**：通信 › ダウンロードで、2014年に終了したサービスの12個のアイテムと60人の選手がまた手に入ります。イナズマイレブン2の通信 › シークレットは、本体が1台でも使えます。日本版でもらえる数は少なめです。",
        "**友だちのチームとオフラインで対戦**：ランチャーで自分のセーブに追加してから、ゲームの通信メニューで選びます。",
        "**テキストのはやさ**（一般）：ゲームどおり、はやい、すぐ。",
        "**カメラズーム**（表示）：町の周りをより広く見られます。最初はゲーム本来の視点の100です。",
        "**ゲームの文字**（表示）：「モダン」は画面の解像度でもくっきりした別のフォントです。最初は元のゲームの文字です。",
        "**最大144 Hzのなめらかな3D**（表示 › 1秒あたりの画像数）：60で止まらず、画面の速さに合わせるようになりました。最初はオフです。「できるだけ多く」は、PCが作れるだけの画像を作ります。",
        "**ゲーム本体の設定**（一般）：スピーカーかヘッドホンか、Bボタンで走るか歩くかを、ゲームのメニューを開かずに選べます。フランス版、英語版、スペイン版、イタリア版が対象です。",
        "**アクセシビリティ**（一般）：色覚に配慮した色のフィルター、メニューの大きさ、ハイコントラスト、フラッシュをやわらげる、押し続けずに切り替え。最初はすべてオフです。",
        "**スピードランタイマー**（一般）：ストーリーの各試合、各章、クリア時に、ゲーム時間とラップを自動で記録します。ファイルはLiveSplitで開けます。最初はオフです。",
        "**MODでできることが増加**：ゲームのコード、メインメニューの文章、試合のルール、フォーメーションを変えられます。",
        "**ポーズメニューがポーランド語とブラジルポルトガル語に対応**。プレイヤーによる翻訳です。",
        "**天気と時間帯**（「いろいろ」のページ）：雪、雨、嵐、霧、花びら、夕方、夜、または24分で過ぎる1日。最初はオフです。",
      ],
      changed: [
        "**このアップデートより前のクイックセーブは読み込めなくなります**。ゲームのアップデートのたびに同じです。アップデートの前にゲーム内のメニューでセーブしてください。セーブ、設定、実績は残ります。",
        "**3Dが約2倍速く**：画像は同じで、より多くのPCで×4がフルスピードで動きます。",
        "**ポーズメニューを整理**：設定を順番に並べ、説明は1つずつ短くなりました。輪郭の補正はSMAAだけになり、FXAAとFSR 1はなくなり、3D解像度は×8までになりました。",
        "**小画面がゲームを隠さないように**：ワイドスクリーンでは、会話や競り合いの間は上に移動し、表示するものがないときは薄くなります。マウスで置いた場所にはそのまま残ります。",
        "**DSにより近い画面**：3Dの輪郭、光、影、色をDSエミュレーターと比べて直しました。",
        "**スクリーンショットは見たままに**（F12）：DSの2画面ではなく、ウィンドウの画像を1枚保存します。クイックセーブの画像は、マップではなくその場面になりました。",
      ],
      fixed: [
        "**ゲームのセーブは一度にまとめて書き込まれます**：セーブ中にゲームを閉じても、書きかけのファイルが残らなくなりました。日本版はまだ対象外です。",
        "**ワイドスクリーン**：ピッチの端の選手が表示されない問題と、町の地図の左右に色の筋が出る問題を直しました。",
        "**必殺技**：大きな生き物が半透明になっていました。",
        "**HDテクスチャーMOD**：会話の枠がずれなくなりました。",
        "**なめらかな3D**：必殺技の途中で、間違った画像、穴、途切れた炎が出る問題。",
        "**コントローラー**：ゲーム中に接続、または再接続したコントローラーが、ポーズメニューでも使えるようになりました。",
      ],
    },
    kit3ds: {
      added: [
        "**タッチ画面なしで試合**：走る、パス、シュート、タイム、勝負をキーボードやコントローラーで。各キーの働きは画面の一行で分かります。",
        "**ゲーム内の文章が自分のキー表示に**：英語・フランス語・ドイツ語のテキストで、会話やメニューがタッチペンの代わりに自分のキーを示します。",
        "**試合の難易度とテキスト速度もDS版と同じ**：11人の試合でノーマル、ハード、エキスパート。テキストはゲーム本来、速い、一括。",
        "**より安全なセーブ**：進行は読みやすい.iesaveファイルにも保存され、本体のセーブファイルはランチャーとエディター用に隣に残ります。",
        "**スピードランタイマーと試合の統計もDS版と同じ**。",
        "**イナズマイレブン3がPCで**：Bomb Blast、Lightning Bolt、Team Ogre Attacks!のヨーロッパ版カートリッジ6本を、ランチャーがあなたのカートリッジから準備します。DSのゲームと同じ快適さで遊べます。",
        "**DSのゲームと同じポーズメニュー**：イナズマイレブン、イナズマイレブン2と同じページ、用語、ショートカットを6言語で。クイックセーブ、巻き戻し、最大×10の早送り、自動A、3DSの操作図、ゲームの言語（初期設定は自動）。",
        "**よりくっきりした映像**：3D解像度は最大×4（自動も選べます）、片方の画面を大きく、もう片方を小さく重ねるワイド画面、エッジのスムージング、FSR 1、くっきりした2Dスプライトと文字、もう一方の画面用の2つ目のウィンドウ。選んだ解像度にPCが追いつかないときはゲームがお知らせします。",
        "**アクセシビリティ、DSと同じく**：色覚サポートのカラーフィルター、ポーズメニューのサイズ、ハイコントラスト、フラッシュの軽減、「長押しの代わりに押す」。",
        "**実績とDiscord**：6言語のストーリー実績32個と、今いる場所や試合のスコアを表示するDiscordのステータス。",
        "**Mod**：データModとHDテクスチャパック、音楽Mod（WAVファイルをゲーム用に変換）、ポーズメニューでのModのオプション。ランチャーのエディターとランダマイザーで、あなたのカートリッジからModを作れます。",
        "**コントローラーだけで遊べる**：スティックで下画面のタッチペンカーソルを動かせるので、テレビや携帯ゲーミングPCでもタッチ画面を使えます。",
      ],
    },
  },
  es: {
    launcher: {
      added: [
        "**Guardados rápidos y actualizaciones**: un guardado rápido (F5) solo se carga en la versión del juego que lo hizo. Antes de una actualización, la ventana Novedades ahora dice cuántos dejarán de funcionar y te pide guardar antes en el menú del juego.",
        "**Wiki**: los lugares, cofres, tiendas y jugadores por fichar de tus juegos, en los mapas del propio juego. Busca un nombre para ver dónde está, leído de tu propio cartucho.",
        "**Equipos de amigos** (Partidas › Más): pon tu equipo en un archivo pequeño, añade el de un amigo a tu partida y juega contra él, sin internet, desde el menú Multijugador del juego. Antes se hace una copia de seguridad.",
        "**Randomizer** (página Mods): elige una semilla y qué mezclar: supertécnicas, rivales, formaciones, equipaciones, tiendas, fichajes. La misma semilla y las mismas opciones dan siempre el mismo juego, hecho con tu propio cartucho.",
        "**Editor: reglas de partido y formaciones**: cambia lo que debe hacer cada equipo para ganar y cuánto dura la primera parte, y arrastra cada posición de una formación por el campo.",
        "**Mods con código**: muestran la etiqueta «</> código», qué cambian y por qué alguno no puede funcionar en tu PC. Ejecutan código en tu PC, así que instala solo mods de gente de confianza.",
        "**Accesibilidad**: tamaño de la interfaz del 90 al 150 %, menos animaciones y alto contraste para el lanzador, con las opciones del juego al lado: filtro de color, tamaño del menú, menos destellos, pulsar en vez de mantener.",
        "**Polaco y portugués de Brasil**: el lanzador y el menú de pausa, traducidos por jugadores que aparecen en Ajustes › Acerca de. Lo que aún no está traducido se ve en inglés.",
      ],
      changed: [
        "**Ajustes más sencillos**: ocho páginas en vez de diez, con los mismos nombres y opciones que el menú de pausa de los juegos. Las copias de seguridad ahora incluyen siempre los guardados rápidos, dentro del espacio que elijas.",
        "**Primer arranque en el idioma de tu PC** cuando el lanzador lo tiene, y en inglés si no. Si ya usas el lanzador, nada cambia.",
        "**Un aspecto más claro y nítido**: un solo estilo en todas las páginas, imágenes nítidas de tu cartucho, caras que ya no se cortan, y texto y botones que crecen con la ventana. La ventana también puede ser más pequeña, hasta 960 × 600.",
        "**Más fácil con lector de pantalla o sin ratón**: se ha revisado la accesibilidad de todas las páginas, y el marco amarillo solo aparece cuando usas el teclado o un mando.",
      ],
      fixed: [
        "**Editor de partidas de Inazuma Eleven 2**: la lista solo muestra los jugadores de tu equipo. Alguien que se había ido y había vuelto podía salir dos veces.",
        "**Las listas desplegables en Linux** se pueden leer de nuevo.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)**: la página del juego descarga su propio kit, comprobado y separado del de DS, prepara el juego con tu cartucho y lo mantiene al día.",
        "**Inazuma Eleven 3 en el Editor y el Randomizer**: jugadores, estadísticas, supertécnicas y equipos. Las técnicas y equipos renombrados cambian también en las imágenes de los menús y del marcador.",
        "**Partidas de Inazuma Eleven 3, como en DS**: exporta, borra y recupera una partida, gestiona sus guardados rápidos y cambia la evolución de una técnica.",
      ],
    },
    kitDs: {
      added: [
        "**Partidos sin ratón**: con el teclado o un mando ahora corres, pasas, tiras, ganas duelos, lanzas penaltis y colocas a tus jugadores, y pasas todas las pantallas que pedían el lápiz táctil. El ratón sigue funcionando, y Controles › «Jugar con los botones» lo desactiva. Todos los cartuchos, incluido el japonés.",
        "**Tus teclas en los textos del juego**: diálogos, tutoriales y menús nombran tus teclas o botones del mando en vez del lápiz táctil, en los cartuchos francés, inglés, español, italiano y japonés.",
        "**Dificultad de los partidos: Normal, Difícil, Experto** (General): el otro equipo presiona, marca y elige mejor sus acciones, y nunca es mucho más débil que el tuyo. Normal es el juego original. En el cartucho japonés, los rivales aún no juegan mejor los duelos.",
        "**Estadísticas del partido**: goles, posesión, tiros, paradas, pases y supertécnicas de cada equipo tras el pitido final, y en directo en el menú de pausa. El cartucho japonés solo muestra los goles.",
        "**Vuelven los regalos en línea de Nintendo**: Multijugador › Descargar vuelve a dar los 12 objetos y 60 jugadores del servicio cerrado en 2014. En Inazuma Eleven 2, Multijugador › Secreto funciona sin una segunda consola. El cartucho japonés da menos.",
        "**Juega sin conexión contra el equipo de un amigo**: añádelo a tu partida con el lanzador y elígelo en el menú Multijugador del juego.",
        "**Velocidad del texto** (General): como en el juego, rápido o instantáneo.",
        "**Zoom de cámara** (Pantalla): ve más ciudad a tu alrededor. Empieza en 100, la vista del juego.",
        "**Fuente del juego** (Pantalla): «Moderna» es otra fuente, nítida a la resolución de tu pantalla. Al principio está «Original», con las letras del juego.",
        "**3D fluido hasta 144 Hz** (Pantalla › Imágenes por segundo): ahora sigue el ritmo de tu pantalla en vez de quedarse en 60. Desactivado al principio. «Sin límite» hace tantas como pueda tu PC.",
        "**Las opciones del propio juego** (General): altavoces o auriculares, y correr o andar con B, sin pasar por los menús del juego. En los cartuchos francés, inglés, español e italiano.",
        "**Accesibilidad** (General): filtro de color para el daltonismo, tamaño del menú, alto contraste, menos destellos, pulsar en vez de mantener. Todo desactivado al principio.",
        "**Cronómetro de speedrun** (General): tiempo de juego y parciales automáticos en cada partido de la historia, capítulo y al final, con un archivo que LiveSplit abre. Desactivado al principio.",
        "**Los mods pueden hacer más**: cambiar el código del juego, los textos del menú principal, las reglas de partido y las formaciones.",
        "**Menú de pausa en polaco y portugués de Brasil**, traducido por jugadores.",
        "**Tiempo y hora del día** (página Varios): nieve, lluvia, tormenta, niebla o pétalos, la tarde, la noche, o un día que pasa en 24 minutos. Desactivado al principio.",
      ],
      changed: [
        "**Los guardados rápidos anteriores a esta actualización ya no se cargan**, como tras cada actualización del juego. Guarda en el menú del juego antes de actualizar. Tus partidas, ajustes y logros se conservan.",
        "**3D unas dos veces más rápido** con la misma imagen: ×4 ahora va a velocidad completa en más PC.",
        "**Un menú de pausa más ordenado**: los ajustes en orden, con una ayuda breve cada uno. El suavizado de bordes es ahora solo SMAA, FXAA y FSR 1 desaparecen, y la resolución 3D ahora llega hasta ×8.",
        "**La pantalla pequeña ya no tapa el juego**: en pantalla panorámica sube durante diálogos y duelos y se desvanece cuando no tiene nada que mostrar. Se queda donde la pongas con el ratón.",
        "**Una imagen más parecida a la de DS**: contornos, luz, sombras y colores del 3D se compararon con un emulador de DS y se corrigieron.",
        "**Las capturas muestran lo que ves** (F12): una sola imagen de la ventana en vez de las dos pantallas de la DS. La imagen de un guardado rápido muestra la escena en vez del mapa.",
      ],
      fixed: [
        "**La partida del juego se escribe de una vez**: cerrar el juego mientras guarda ya no deja un archivo a medias. Aún no en el cartucho japonés.",
        "**Pantalla panorámica**: faltaban jugadores en los bordes del campo, y había franjas de color a los lados del mapa de la ciudad.",
        "**Supertécnicas**: las criaturas grandes se veían medio transparentes.",
        "**Mods de texturas HD**: los cuadros de diálogo ya no aparecen desplazados.",
        "**3D fluido**: imágenes erróneas, huecos y llamas cortadas durante las supertécnicas.",
        "**Mando**: si lo conectas o reconectas durante el juego, ahora también funciona en el menú de pausa.",
      ],
    },
    kit3ds: {
      added: [
        "**Partidos sin pantalla táctil**: correr, pasar, chutar, tiempos muertos y duelos con el teclado o el mando, con una línea que dice qué hace cada tecla.",
        "**Tus teclas en los textos del juego**: en los textos en inglés, francés y alemán, diálogos y menús muestran tus teclas en lugar del lápiz táctil.",
        "**Dificultad de los partidos y velocidad del texto, como en DS**: Normal, Difícil o Experto en los partidos de 11, y texto al ritmo del juego, rápido o instantáneo.",
        "**Tu partida, más segura**: también se guarda en un archivo .iesave legible; el archivo de la consola queda al lado para el lanzador y los editores.",
        "**Cronómetro de speedrun y estadísticas del partido, como en DS**.",
        "**Inazuma Eleven 3 en PC**: el lanzador prepara los seis cartuchos europeos de Bomb Blast, Lightning Bolt y Team Ogre Attacks! a partir de tu propio cartucho, y se juegan con la misma comodidad que los juegos de DS.",
        "**El menú de pausa de los juegos de DS**: las mismas páginas, palabras y atajos que Inazuma Eleven e Inazuma Eleven 2, en seis idiomas: guardados rápidos, rebobinado, avance rápido hasta ×10, A automática, esquema de los controles de la 3DS e idioma del juego (Auto por defecto).",
        "**Una imagen más nítida**: resolución 3D hasta ×4 (con una opción Auto), pantalla panorámica con una pantalla grande y la otra pequeña encima, suavizado de bordes, FSR 1, sprites 2D y texto nítidos, y una segunda ventana para la otra pantalla. El juego te avisa cuando tu PC no puede con la resolución elegida.",
        "**Accesibilidad, como en DS**: filtros de color para el daltonismo, tamaño del menú de pausa, alto contraste, menos destellos y \"Pulsar en vez de mantener\".",
        "**Logros y Discord**: 32 logros de la historia en seis idiomas, y una presencia de Discord que muestra dónde estás y el marcador de un partido.",
        "**Mods**: mods de datos y paquetes de texturas HD, mods de música (un archivo WAV se convierte para el juego) y opciones de los mods en el menú de pausa; el Editor y el Randomizer del lanzador crean mods a partir de tu propio cartucho.",
        "**Jugar solo con el mando**: un stick mueve un cursor de lápiz por la pantalla inferior, para que la pantalla táctil funcione en una tele o un PC portátil de juegos.",
      ],
    },
  },
  de: {
    launcher: {
      added: [
        "**Schnellspeicherungen und Updates**: Eine Schnellspeicherung (F5) lädt nur in der Spielversion, die sie erstellt hat. Vor einem Update sagt das Fenster Neuigkeiten jetzt, wie viele nicht mehr funktionieren werden, und bittet dich, zuerst im Menü des Spiels zu speichern.",
        "**Wiki**: die Orte, Truhen, Läden und anwerbbaren Spieler deiner Spiele, auf den Karten des Spiels. Suche einen Namen, um zu sehen, wo er ist, ausgelesen aus deinem eigenen Modul.",
        "**Teams von Freunden** (Spielstände › Mehr): Pack dein Team in eine kleine Datei, füge das eines Freundes zu deinem Spielstand hinzu und spiele ohne Internet dagegen, über das Menü Mehrspieler des Spiels. Vorher wird eine Sicherung erstellt.",
        "**Randomizer** (Seite Mods): Wähle einen Seed und was gemischt wird: Spezialtechniken, Gegner, Formationen, Trikots, Läden, Rekruten. Derselbe Seed und dieselben Optionen ergeben immer dasselbe Spiel, erstellt aus deinem eigenen Modul.",
        "**Editor: Spielregeln und Formationen**: Ändere, was jede Seite zum Gewinnen tun muss und wie lange die erste Halbzeit dauert, und ziehe jede Position einer Formation über das Spielfeld.",
        "**Mods mit Code**: Sie zeigen das Abzeichen „</> Code“, was sie ändern und warum eine auf deinem PC nicht laufen kann. Sie führen Code auf deinem PC aus, also installiere nur Mods von Leuten, denen du vertraust.",
        "**Barrierefreiheit**: Größe der Oberfläche von 90 bis 150 %, weniger Bewegung und hoher Kontrast für den Launcher, daneben die Optionen des Spiels: Farbfilter, Menügröße, weniger Blitze, Drücken statt halten.",
        "**Polnisch und brasilianisches Portugiesisch**: Launcher und Pausenmenü, übersetzt von Spielern, die unter Einstellungen › Über genannt werden. Was noch nicht übersetzt ist, erscheint auf Englisch.",
      ],
      changed: [
        "**Einfachere Einstellungen**: acht Seiten statt zehn, mit denselben Namen und Auswahlen wie im Pausenmenü der Spiele. Sicherungen enthalten jetzt immer die Schnellspeicherungen, innerhalb des Platzes, den du wählst.",
        "**Erster Start in der Sprache deines PCs**, wenn der Launcher sie spricht, sonst auf Englisch. Wenn du den Launcher schon nutzt, ändert sich nichts.",
        "**Ein klareres, schärferes Aussehen**: ein Stil auf allen Seiten, scharfe Bilder aus deinem Modul, keine abgeschnittenen Gesichter mehr, und Text und Schaltflächen wachsen mit dem Fenster. Das Fenster kann auch kleiner sein, bis 960 × 600.",
        "**Leichter mit Screenreader oder ohne Maus**: Jede Seite wurde auf Barrierefreiheit geprüft, und der gelbe Rahmen erscheint nur, wenn du Tastatur oder Controller benutzt.",
      ],
      fixed: [
        "**Spielstand-Editor von Inazuma Eleven 2**: Die Liste zeigt nur die Spieler deines Teams. Wer gegangen und zurückgekommen war, konnte doppelt erscheinen.",
        "**Auswahllisten unter Linux** sind wieder lesbar.",
      ],
    },
    launcherIe3: {
      added: [
        "**Inazuma Eleven 3 (3DS)**: Die Seite des Spiels lädt ihr eigenes Kit herunter, geprüft und getrennt vom DS-Kit, bereitet das Spiel aus deinem Modul vor und hält es aktuell.",
        "**Inazuma Eleven 3 im Editor und im Randomizer**: Spieler, Werte, Spezialtechniken und Teams. Umbenannte Techniken und Teams ändern sich auch in den Bildern der Menüs und der Anzeigetafel.",
        "**Spielstände von Inazuma Eleven 3, wie auf dem DS**: Exportiere, lösche und stelle einen Spielstand wieder her, verwalte seine Schnellspeicherungen und ändere, wie weit eine Technik entwickelt ist.",
      ],
    },
    kitDs: {
      added: [
        "**Spiele ohne Maus**: Mit Tastatur oder Controller kannst du jetzt laufen, passen, schießen, Duelle gewinnen, Elfmeter schießen und deine Spieler aufstellen, und du kommst durch jeden Bildschirm, der den Touchpen verlangte. Die Maus geht weiterhin, und Steuerung › „Mit den Tasten spielen“ schaltet das aus. Alle Module, auch das japanische.",
        "**Deine Tasten in den Texten des Spiels**: Dialoge, Tutorials und Menüs nennen deine Tasten oder Controller-Knöpfe statt des Touchpens, bei den französischen, englischen, spanischen, italienischen und japanischen Modulen.",
        "**Spielschwierigkeit: Normal, Schwer, Experte** (Allgemein): Das andere Team presst, deckt und wählt seine Aktionen besser und ist nie viel schwächer als deins. Normal ist das Originalspiel. Beim japanischen Modul spielen die Gegner Duelle noch nicht besser.",
        "**Spielstatistik**: Tore, Ballbesitz, Schüsse, Paraden, Pässe und Techniken jedes Teams nach dem Abpfiff, und live im Pausenmenü. Das japanische Modul zeigt nur die Tore.",
        "**Nintendos Online-Geschenke sind zurück**: Mehrspieler › Download gibt wieder die 12 Items und 60 Spieler des 2014 eingestellten Dienstes. In Inazuma Eleven 2 funktioniert Mehrspieler › Geheim ohne zweite Konsole. Das japanische Modul gibt weniger.",
        "**Offline gegen das Team eines Freundes spielen**: Füge es mit dem Launcher zu deinem Spielstand hinzu und wähle es dann im Menü Mehrspieler des Spiels.",
        "**Textgeschwindigkeit** (Allgemein): wie im Spiel, schnell oder sofort.",
        "**Kamerazoom** (Anzeige): Sieh mehr von der Stadt um dich herum. Am Anfang steht 100, die Ansicht des Spiels.",
        "**Schrift des Spiels** (Anzeige): „Modern“ ist eine andere Schrift, scharf in der Auflösung deines Bildschirms. Am Anfang steht „Original“, die Buchstaben des Spiels.",
        "**Flüssiges 3D bis 144 Hz** (Anzeige › Bilder pro Sekunde): Es folgt jetzt dem Takt deines Bildschirms, statt bei 60 aufzuhören. Am Anfang aus. „Unbegrenzt“ macht so viele, wie dein PC schafft.",
        "**Die Optionen des Spiels selbst** (Allgemein): Lautsprecher oder Kopfhörer, und Laufen oder Gehen mit B, ohne den Weg durch die Menüs des Spiels. Bei den französischen, englischen, spanischen und italienischen Modulen.",
        "**Barrierefreiheit** (Allgemein): Farbfilter gegen Farbenblindheit, Menügröße, hoher Kontrast, weniger Blitze, Drücken statt halten. Am Anfang alles aus.",
        "**Speedrun-Timer** (Allgemein): Spielzeit und Zwischenzeiten von selbst bei jedem Story-Spiel, Kapitel und am Ende, mit einer Datei, die LiveSplit öffnet. Am Anfang aus.",
        "**Mods können mehr**: den Code des Spiels, die Texte des Hauptmenüs, Spielregeln und Formationen ändern.",
        "**Pausenmenü auf Polnisch und brasilianischem Portugiesisch**, von Spielern übersetzt.",
        "**Wetter und Tageszeit** (Seite Sonstiges): Schnee, Regen, Gewitter, Nebel oder Blütenblätter, Abend, Nacht oder ein Tag, der in 24 Minuten vergeht. Am Anfang aus.",
      ],
      changed: [
        "**Schnellspeicherungen von vor diesem Update laden nicht mehr**, wie nach jedem Update des Spiels. Speichere im Menü des Spiels, bevor du aktualisierst. Deine Spielstände, Einstellungen und Erfolge bleiben erhalten.",
        "**3D etwa doppelt so schnell** bei gleichem Bild: ×4 läuft jetzt auf mehr PCs mit voller Geschwindigkeit.",
        "**Ein aufgeräumteres Pausenmenü**: die Einstellungen in Ordnung, je eine kurze Hilfe. Zur Kantenglättung bleibt nur SMAA, FXAA und FSR 1 sind weg, und die 3D-Auflösung endet jetzt bei ×8.",
        "**Der kleine Bildschirm verdeckt das Spiel nicht mehr**: Im Breitbild rückt er bei Dialogen und Duellen nach oben und blendet aus, wenn er nichts zu zeigen hat. Er bleibt, wo du ihn mit der Maus hinlegst.",
        "**Ein Bild näher am DS**: Umrisse, Licht, Schatten und Farben des 3D wurden mit einem DS-Emulator verglichen und korrigiert.",
        "**Screenshots zeigen, was du siehst** (F12): ein Bild des Fensters statt der beiden DS-Bildschirme. Das Bild einer Schnellspeicherung zeigt die Szene statt der Karte.",
      ],
      fixed: [
        "**Der Spielstand des Spiels wird in einem Zug geschrieben**: Das Spiel während des Speicherns zu schließen, hinterlässt keine halbe Datei mehr. Beim japanischen Modul noch nicht.",
        "**Breitbild**: fehlende Spieler am Rand des Spielfelds und Farbstreifen an den Seiten der Stadtkarte.",
        "**Spezialtechniken**: Große Kreaturen waren halb durchsichtig.",
        "**HD-Textur-Mods**: Dialogfelder sind nicht mehr verschoben.",
        "**Flüssiges 3D**: falsche Bilder, Löcher und abgeschnittene Flammen bei Spezialtechniken.",
        "**Controller**: Wird er während des Spiels angeschlossen oder neu verbunden, funktioniert er jetzt auch im Pausenmenü.",
      ],
    },
    kit3ds: {
      added: [
        "**Spiele ohne Touchscreen**: Laufen, Passen, Schießen, Auszeiten und Duelle mit Tastatur oder Controller, mit einer Zeile, die jede Taste erklärt.",
        "**Deine Tasten in den Spieltexten**: In den englischen, französischen und deutschen Texten zeigen Dialoge und Menüs deine Tasten statt des Stylus.",
        "**Spielschwierigkeit und Textgeschwindigkeit wie auf DS**: Normal, Schwer oder Experte in 11-gegen-11-Spielen, Text im Spieltempo, schnell oder sofort.",
        "**Dein Spielstand, sicherer**: Er liegt zusätzlich in einer lesbaren .iesave-Datei; die Datei der Konsole bleibt für Launcher und Editoren daneben.",
        "**Speedrun-Timer und Spielstatistiken wie auf DS**.",
        "**Inazuma Eleven 3 auf dem PC**: Der Launcher bereitet die sechs europäischen Module von Bomb Blast, Lightning Bolt und Team Ogre Attacks! aus deinem eigenen Modul vor, und sie spielen sich so bequem wie die DS-Spiele.",
        "**Das Pausenmenü der DS-Spiele**: dieselben Seiten, Wörter und Kurzbefehle wie Inazuma Eleven und Inazuma Eleven 2, in sechs Sprachen: Schnellspeicherungen, Zurückspulen, Vorspulen bis ×10, Auto-A, das Steuerungsschema des 3DS und die Spielsprache (standardmäßig Auto).",
        "**Ein schärferes Bild**: 3D-Auflösung bis ×4 (mit einer Auto-Wahl), Breitbild mit einem großen Bildschirm und dem anderen klein darüber, Kantenglättung, FSR 1, scharfe 2D-Sprites und Texte und ein zweites Fenster für den anderen Bildschirm. Das Spiel sagt dir, wenn dein PC mit der gewählten Auflösung nicht mitkommt.",
        "**Barrierefreiheit wie auf dem DS**: Farbfilter bei Farbenblindheit, Größe des Pausenmenüs, hoher Kontrast, weniger Blitze und „Drücken statt halten“.",
        "**Erfolge und Discord**: 32 Story-Erfolge in sechs Sprachen und ein Discord-Status, der zeigt, wo du bist und wie ein Spiel steht.",
        "**Mods**: Daten-Mods und HD-Texturpakete, Musik-Mods (eine WAV-Datei wird für das Spiel umgewandelt) und Mod-Optionen im Pausenmenü; Editor und Randomizer des Launchers erstellen Mods aus deinem eigenen Modul.",
        "**Nur mit dem Controller spielen**: Ein Stick bewegt einen Stift-Cursor auf dem unteren Bildschirm, damit der Touchscreen auch am Fernseher oder auf einem Handheld-PC funktioniert.",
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
