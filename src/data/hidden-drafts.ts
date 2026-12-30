// Internal descriptions kept for the disabled features. Never import this file into the site runtime.
// Original row positions are retained so a future approved release can restore them.
import type { Lang } from './site.ts';
import type { Support } from './drafts-pages.ts';

export const HIDDEN_FEATURE_SUPPORT: readonly { index: number; support: readonly [Support, Support, Support] }[] = [
  { index: 2, support: ['yes', 'yes', 'yes'] },
  { index: 3, support: ['part', 'part', 'part'] },
  { index: 14, support: ['yes', 'yes', 'yes'] },
  { index: 15, support: ['yes', 'yes', 'yes'] },
];

export const HIDDEN_DRAFT_PAGES: Record<Lang, { whatsNew: readonly { index: number; title: string; text: string }[]; features: readonly { index: number; name: string; note?: string }[] }> = {
  en: {
    whatsNew: [
      { index: 0, title: 'Matches without a mouse', text: 'Run, pass, shoot, win duels and place your players with the keyboard or a controller. The mouse still works. European cartridges.' },
      { index: 1, title: 'Your keys in the game\'s texts', text: 'Dialogues, tutorials and menus name your own keys or buttons instead of the stylus. French, English, Spanish and Italian cartridges.' },
    ],
    features: [
      { index: 2, name: 'Matches without a mouse', note: 'European cartridges.' },
      { index: 3, name: 'Your keys in the game\'s texts', note: 'European cartridges; German too for Inazuma Eleven 3.' },
      { index: 14, name: 'Match statistics', note: 'European cartridges.' },
      { index: 15, name: 'Speedrun timer' },
    ],
  },
  fr: {
    whatsNew: [
      { index: 0, title: 'Des matchs sans souris', text: 'Cours, passe, tire, gagne tes duels et place tes joueurs au clavier ou à la manette. La souris marche toujours. Cartouches européennes.' },
      { index: 1, title: 'Tes touches dans les textes du jeu', text: 'Les dialogues, tutoriels et menus nomment tes touches ou tes boutons au lieu du stylet. Cartouches françaises, anglaises, espagnoles et italiennes.' },
    ],
    features: [
      { index: 2, name: 'Matchs sans souris', note: 'Cartouches européennes.' },
      { index: 3, name: 'Tes touches dans les textes du jeu', note: 'Cartouches européennes ; en allemand aussi pour Inazuma Eleven 3.' },
      { index: 14, name: 'Statistiques de match', note: "Complètes sur les cartouches françaises d'Inazuma Eleven 2 ; les buts ailleurs." },
      { index: 15, name: 'Chrono de speedrun' },
    ],
  },
  it: {
    whatsNew: [
      { index: 0, title: 'Partite senza mouse', text: 'Corri, passa, tira, vinci i duelli e schiera i giocatori con la tastiera o il controller. Il mouse funziona ancora. Cartucce europee.' },
      { index: 1, title: 'I tuoi tasti nei testi del gioco', text: 'Dialoghi, tutorial e menu indicano i tuoi tasti o pulsanti al posto dello stilo. Cartucce francesi, inglesi, spagnole e italiane.' },
    ],
    features: [
      { index: 2, name: 'Partite senza mouse', note: 'Cartucce europee.' },
      { index: 3, name: 'I tuoi tasti nei testi del gioco', note: 'Cartucce europee; anche in tedesco per Inazuma Eleven 3.' },
      { index: 14, name: 'Statistiche della partita', note: 'Cartucce europee.' },
      { index: 15, name: 'Timer per speedrun' },
    ],
  },
  ja: {
    whatsNew: [
      { index: 0, title: 'マウスなしで試合', text: 'キーボードやコントローラーで走る、パス、シュート、勝負、選手の配置ができます。マウスも引き続き使えます。欧州版カートリッジ。' },
      { index: 1, title: 'ゲーム内の文章が自分のキー表示に', text: '会話、チュートリアル、メニューがタッチペンの代わりに自分のキーやボタンを示します。フランス版、英語版、スペイン版、イタリア版。' },
    ],
    features: [
      { index: 2, name: 'マウスなしの試合', note: '欧州版カートリッジ。' },
      { index: 3, name: 'ゲーム内の文章に自分のキー', note: 'ヨーロッパ版。イナズマイレブン3はドイツ語も。' },
      { index: 14, name: '試合の統計', note: 'ヨーロッパ版。' },
      { index: 15, name: 'スピードランタイマー' },
    ],
  },
  es: {
    whatsNew: [
      { index: 0, title: 'Partidos sin ratón', text: 'Corre, pasa, chuta, gana duelos y coloca a tus jugadores con el teclado o el mando. El ratón sigue funcionando. Cartuchos europeos.' },
      { index: 1, title: 'Tus teclas en los textos del juego', text: 'Los diálogos, tutoriales y menús nombran tus teclas o botones en lugar del lápiz táctil. Cartuchos franceses, ingleses, españoles e italianos.' },
    ],
    features: [
      { index: 2, name: 'Partidos sin ratón', note: 'Cartuchos europeos.' },
      { index: 3, name: 'Tus teclas en los textos del juego', note: 'Cartuchos europeos; también en alemán en Inazuma Eleven 3.' },
      { index: 14, name: 'Estadísticas del partido', note: 'Cartuchos europeos.' },
      { index: 15, name: 'Cronómetro de speedrun' },
    ],
  },
  de: {
    whatsNew: [
      { index: 0, title: 'Spiele ohne Maus', text: 'Laufen, passen, schießen, Duelle gewinnen und deine Spieler aufstellen – mit Tastatur oder Controller. Die Maus geht weiterhin. Europäische Module.' },
      { index: 1, title: 'Deine Tasten in den Spieltexten', text: 'Dialoge, Tutorials und Menüs nennen deine Tasten statt des Stylus. Französische, englische, spanische und italienische Module.' },
    ],
    features: [
      { index: 2, name: 'Spiele ohne Maus', note: 'Europäische Module.' },
      { index: 3, name: 'Deine Tasten in den Spieltexten', note: 'Europäische Module; bei Inazuma Eleven 3 auch Deutsch.' },
      { index: 14, name: 'Spielstatistiken', note: 'Europäische Module.' },
      { index: 15, name: 'Speedrun-Timer' },
    ],
  },
};
