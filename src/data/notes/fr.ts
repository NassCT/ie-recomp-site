// Release notes in this language, by release id (see src/data/releases.ts). Copy the player-facing
// bullets of the GitHub release body; **Bold** at the start of a bullet is its title.
import type { ReleaseNotes } from '../releases.ts';

const notes: ReleaseNotes = {
  'launcher-0.1.35': {
    added: [
      "**Inazuma Eleven 3 dans RecompLauncher et Quiver** : *Feu Explosif*, *Foudre Céleste* et *Les Ogres attaquent !* ont désormais leur propre entrée, avec le kit 3DS inclus dans les archives Windows, Linux et macOS.",
    ],
    fixed: [
      "**Prérequis Linux** : le manifeste des catalogues demande maintenant glibc 2.39, comme les kits de jeu inclus, afin de prévenir les systèmes plus anciens avant la préparation.",
      "**Préparation plus sûre sur macOS** : les bibliothèques partagées du moteur sont remplacées par copie puis renommage au lieu d'être écrasées sur place, ce qui préserve les signatures macOS.",
    ],
  },
  'launcher-0.1.33': {
    added: [
      "**Cinq nouvelles cartouches** : Inazuma Eleven (Espagne), Inazuma Eleven 2 Tempesta di Fuoco et Bufera di Neve (Italie), et Inazuma Eleven 2 Tormenta de Fuego et Ventisca Eterna (Espagne) se jouent maintenant, chacune avec son mod de texte HD.",
      "**Inazuma Eleven (Japon) en aperçu** : la cartouche japonaise se joue maintenant. Elle reste marquée « Aperçu » le temps d'être testée davantage ; ses sauvegardes s'affichent mais ne se modifient pas encore.",
      "**Inazuma Eleven 3 (3DS) en route** : ta cartouche est reconnue et s'affiche en aperçu ; le jeu arrive bientôt dans sa propre version.",
      "**Espagnol et allemand** : le launcher et le menu pause existent aussi en espagnol et en allemand, soit six langues en tout.",
      "**Écran du bas dans une deuxième fenêtre** : le réglage « Deuxième fenêtre » ouvre l'écran du bas dans sa propre fenêtre, à poser sur un autre moniteur. F4 inverse les deux écrans.",
      "**Limite à 30 i/s** : le jeu affiche une image sur deux pendant que le jeu, le son et les commandes gardent toute leur vitesse. Pratique avec les outils de génération d'images comme Lossless Scaling.",
      "**Écran large 16:10** : un nouveau choix à côté de 16:9 et 21:9. Auto le prend sur les écrans de cette forme, comme le Steam Deck.",
      "**Test de performance** : un bouton de la page Affichage du menu pause mesure les résolutions 3D de ×1 à ×4 pendant environ une minute et conseille la plus haute que ton PC tient sans ralentir.",
      "**Schéma des commandes** : la page Commandes du menu pause montre une DS. Clique sur un de ses boutons, puis appuie sur la touche ou le bouton à lui donner.",
      "**Succès dans RecompLauncher** : le jeu envoie maintenant ses succès à RecompLauncher.",
      "**Discord pour Inazuma Eleven** : sur toutes les cartouches d'Inazuma Eleven, Discord montre où tu es, ton match et son score en direct, comme pour Inazuma Eleven 2.",
      "**Éditeur de sauvegarde pour Inazuma Eleven** : les sauvegardes européennes d'Inazuma Eleven se modifient aussi : points, objets, niveaux et réglages.",
      "**Techniques dans l'éditeur de sauvegarde** : change les six techniques apprises par chaque joueur, dans Inazuma Eleven et Inazuma Eleven 2.",
      "**L'éditeur du jeu sur plus de cartouches** : les cartouches anglaises, italiennes et espagnoles d'Inazuma Eleven et d'Inazuma Eleven 2 ont maintenant l'éditeur du jeu.",
      "**Le Mac dans RecompLauncher et Quiver** : ces catalogues peuvent maintenant installer le jeu sur Mac.",
      "**Image plus nette sur Mac** : FXAA, SMAA et AMD FSR 1 marchent maintenant aussi sur Mac.",
    ],
    changed: [
      "**Titres des cartouches** : chaque jeu montre en grand le titre d'origine de sa cartouche, avec en petit dessous le nom de cette édition dans ta langue quand il est différent. L'étiquette région · langue est toujours exacte, Ctrl K trouve les deux noms, et changer de région ne fait jamais passer de Tempête de Feu à Tempête de Glace.",
      "**Un écran large plus large** : les personnages en 3D sur les côtés de l'image ne disparaissent plus trop tôt, et les cartouches européennes d'Inazuma Eleven ont l'écran tactile élargi et le sac dans les bandes de côté.",
      "**3D plus rapide en haute résolution** : dès la 3D ×2, la 3D est dessinée sur jusqu'à quatre cœurs du processeur ; environ 2,6 fois plus vite en ×4.",
      "**Un launcher plus léger** : il ne lit que les parties de la cartouche dont il a besoin et retient ce qu'il a trouvé, et les longues tâches ne figent plus sa fenêtre.",
      "**Sauvegardes de chaque version** : les sauvegardes de la cartouche jouée viennent en premier. Celles faites avec une autre cartouche (autre région, ou Tempête de Feu sous Tempête de Glace) sont rangées dans « Autres versions » et ne se lancent qu’après un avertissement, avec un bouton « Jouer quand même ». L’import d’une sauvegarde d’un autre jeu nomme sa version exacte. L’import d’une telle sauvegarde demande aussi, avec « Importer quand même ». Les deux questions ont une case « Ne plus afficher ce message » ; Paramètres › Avancé remet la question.",
      "**Réglages pour tous les jeux, ou pour un jeu** : tes préférences (commandes, icônes des boutons, langue, volume, plein écran, synchro verticale, écran large, filtre d’écran, taille de la fenêtre) sont maintenant les mêmes dans tous les jeux. Ce qui dépend de ton PC ou du jeu (résolution 3D, anticrénelage, FSR, lissage des textures, images intermédiaires, moteur de rendu, limite d’images, disposition des écrans) est gardé par jeu, pareil dans toutes ses versions, pour qu’un jeu plus gourmand garde une 3D plus basse. Chaque réglage le dit : « Tous les jeux » ou le nom du jeu.",
    ],
    fixed: [
      "**Choix de la cartouche** : passer vite d'une cartouche à l'autre, par exemple Tempête de Feu → Tempête de Glace → Tempête de Feu, finissait parfois sur la mauvaise. La cartouche choisie est maintenant toujours celle affichée et lancée.",
      "**Clics dans le son** quand le jeu rattrapait son retard après un moment chargé, et retard du son plus long au démarrage.",
      "**Dossiers avec accents** (Windows) : le jeu marche quand le nom de son dossier contient des lettres accentuées ou japonaises.",
      "**Écrans de 120 à 240 Hz** : l'image reste fluide, sans déchirure.",
      "**Nombreuses corrections de stabilité** dans le jeu et le launcher : mémoire, son, tâches de fond et image.",
    ],
  },
  'kitDs-0.1.64': {
    changed: [
      "**Avertissement quand ton PC ne suit pas** : au-dessus de ×2, si les images arrivent en retard ou si le son coupe un moment, le jeu le signale une fois et le menu pause propose une résolution 3D plus basse. Rien ne change sans ton choix.",
      "**Retour en arrière plus léger** : en 3D haute, il garde ses 30 secondes et coûte beaucoup moins.",
    ],
    fixed: [
      "**Le sac en écran large** : un seul toucher ouvre de nouveau le menu après avoir glissé le sac au bord de l'écran.",
      "**Windows : le jeu se prépare de nouveau avec le launcher 0.1.32** : le kit 0.1.63 demandait deux bibliothèques Windows que le launcher 0.1.32 n'ajoute pas, et la préparation s'arrêtait. Elles sont maintenant chargées pendant la partie.",
    ],
  },
};

export default notes;
