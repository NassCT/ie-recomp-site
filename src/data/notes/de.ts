// Release notes in this language, by release id (see src/data/releases.ts). Copy the player-facing
// bullets of the GitHub release body; **Bold** at the start of a bullet is its title.
import type { ReleaseNotes } from '../releases.ts';

const notes: ReleaseNotes = {
  'launcher-0.1.35': {
    added: [
      "**Inazuma Eleven 3 in RecompLauncher und Quiver**: *Explosion*, *Kettenblitz* und *Team Oger greift an!* haben jetzt eigene Einträge; das 3DS-Kit ist in den Windows-, Linux- und macOS-Archiven enthalten.",
    ],
    fixed: [
      "**Linux-Systemanforderung**: Das Katalog-Manifest verlangt jetzt glibc 2.39 passend zu den enthaltenen Spiel-Kits, damit ältere Systeme vor der Vorbereitung gewarnt werden.",
      "**Sicherere Spielvorbereitung auf macOS**: Gemeinsame Laufzeitbibliotheken werden durch Kopieren und Umbenennen statt direktes Überschreiben ersetzt, sodass macOS-Signaturen erhalten bleiben.",
    ],
  },
  'launcher-0.1.33': {
    added: [
      "**Fünf neue Module**: Inazuma Eleven (Spanien), Inazuma Eleven 2 Tempesta di Fuoco und Bufera di Neve (Italien) sowie Inazuma Eleven 2 Tormenta de Fuego und Ventisca Eterna (Spanien) sind jetzt spielbar, jeweils mit ihrer HD-Text-Mod.",
      "**Inazuma Eleven (Japan) als Vorschau**: Das japanische Modul ist jetzt spielbar. Es bleibt als „Vorschau“ markiert, bis es weiter getestet ist; seine Spielstände werden angezeigt, lassen sich aber noch nicht bearbeiten.",
      "**Inazuma Eleven 3 (3DS) ist unterwegs**: Dein Modul wird erkannt und als Vorschau angezeigt; das Spiel erscheint bald in einer eigenen Version.",
      "**Spanisch und Deutsch**: Launcher und Pausenmenü gibt es jetzt auch auf Spanisch und Deutsch, insgesamt sechs Sprachen.",
      "**Unterer Bildschirm in einem zweiten Fenster**: Die Einstellung „Zweites Fenster“ öffnet den unteren Bildschirm in einem eigenen Fenster, etwa für einen zweiten Monitor. F4 tauscht die beiden Bildschirme.",
      "**30-fps-Begrenzung**: Das Spiel zeigt nur jedes zweite Bild, während Spiel, Ton und Steuerung mit voller Geschwindigkeit weiterlaufen. Praktisch mit Bildgenerierungs-Tools wie Lossless Scaling.",
      "**Breitbild 16:10**: Eine neue Auswahl neben 16:9 und 21:9. „Automatisch“ wählt sie auf Bildschirmen dieser Form, etwa beim Steam Deck.",
      "**Leistungsbenchmark**: Eine Schaltfläche auf der Seite „Anzeige“ im Pausenmenü misst etwa eine Minute lang die 3D-Auflösungen von ×1 bis ×4 und empfiehlt die höchste, die dein PC flüssig hält.",
      "**Steuerungsdiagramm**: Die Seite „Steuerung“ im Pausenmenü zeigt einen DS. Klicke auf eine seiner Tasten und drücke dann die Taste oder den Knopf, die du zuweisen willst.",
      "**Erfolge in RecompLauncher**: Das Spiel sendet seine Erfolge jetzt an RecompLauncher.",
      "**Discord für Inazuma Eleven**: Auf allen Modulen von Inazuma Eleven zeigt Discord, wo du bist, dein Spiel und den Live-Spielstand, wie bei Inazuma Eleven 2.",
      "**Spielstand-Editor für Inazuma Eleven**: Europäische Spielstände von Inazuma Eleven lassen sich jetzt ebenfalls bearbeiten: Punkte, Gegenstände, Level und Einstellungen.",
      "**Techniken im Spielstand-Editor**: Ändere die sechs gelernten Techniken jedes Spielers, in Inazuma Eleven und Inazuma Eleven 2.",
      "**Spiel-Editor für mehr Module**: Die englischen, italienischen und spanischen Module von Inazuma Eleven und Inazuma Eleven 2 haben jetzt den Spiel-Editor.",
      "**Mac in RecompLauncher und Quiver**: Diese Kataloge können das Spiel jetzt auf einem Mac installieren.",
      "**Schärferes Bild auf dem Mac**: FXAA, SMAA und AMD FSR 1 funktionieren jetzt auch auf dem Mac.",
    ],
    changed: [
      "**Modultitel**: Jedes Spiel zeigt groß den Originaltitel seines Moduls und darunter klein den Namen dieser Edition in deiner Sprache, wenn er abweicht. Die Kennzeichnung Region · Sprache ist immer korrekt, Strg K findet beide Namen, und ein Regionswechsel macht nie aus Firestorm Blizzard.",
      "**Breiteres Breitbild**: 3D-Figuren an den Bildrändern verschwinden nicht mehr zu früh, und die europäischen Module von Inazuma Eleven bekommen den breiten Touchscreen und die Tasche in den seitlichen Bereichen.",
      "**Schnelleres 3D bei hoher Auflösung**: Ab 3D ×2 wird das 3D-Bild auf bis zu vier Prozessorkernen gezeichnet; bei ×4 etwa 2,6-mal schneller.",
      "**Ein schlankerer Launcher**: Er liest nur die Teile eines Moduls, die er braucht, merkt sich, was er gefunden hat, und lange Aufgaben frieren sein Fenster nicht mehr ein.",
      "**Spielstände je Version**: Die Spielstände des gespielten Moduls stehen zuerst. Die mit einem anderen Modul erstellten (andere Region, oder Firestorm unter Blizzard) stehen unter „Andere Versionen“ und starten erst nach einer Warnung, mit der Schaltfläche „Trotzdem spielen“. Beim Import eines Spielstands eines anderen Spiels wird seine genaue Version genannt. Auch das Importieren fragt vorher, mit „Trotzdem importieren“. Beide Fragen haben das Kästchen „Diese Meldung nicht mehr anzeigen“; Einstellungen › Erweitert schaltet die Frage wieder ein.",
      "**Einstellungen für alle Spiele oder für ein Spiel**: Deine Vorlieben (Steuerung, Tastensymbole, Sprache, Lautstärke, Vollbild, VSync, Breitbild, Bildschirmfilter, Fenstergröße) sind jetzt in jedem Spiel gleich. Was von deinem PC oder vom Spiel abhängt (3D-Auflösung, Kantenglättung, FSR, Texturglättung, Zwischenbilder, Renderer, Bildratenlimit, Bildschirmanordnung) gilt pro Spiel, gleich in all seinen Versionen, damit ein anspruchsvolleres Spiel ein niedrigeres 3D behalten kann. Jede Einstellung sagt es: „Alle Spiele“ oder der Name des Spiels.",
    ],
    fixed: [
      "**Modulwahl**: Ein schneller Wechsel zwischen Modulen, etwa Tempête de Feu → Tempête de Glace → Tempête de Feu, endete manchmal beim falschen. Das gewählte Modul wird jetzt immer angezeigt und gespielt.",
      "**Knackser im Ton**, wenn das Spiel nach einem fordernden Moment aufholte, und eine längere Tonverzögerung beim Start.",
      "**Ordner mit Akzenten** (Windows): Das Spiel läuft, auch wenn sein Ordnername akzentuierte oder japanische Zeichen enthält.",
      "**Bildschirme mit 120 bis 240 Hz**: Das Bild bleibt flüssig, ohne Tearing.",
      "**Viele Stabilitätskorrekturen** in Spiel und Launcher: Speicher, Ton, Hintergrundaufgaben und Bild.",
    ],
  },
  'kitDs-0.1.64': {
    changed: [
      "**Hinweis, wenn dein PC nicht mitkommt**: Über ×2 meldet das Spiel einmal, wenn Bilder eine Weile zu spät kommen oder der Ton aussetzt, und das Pausenmenü schlägt eine niedrigere 3D-Auflösung vor. Ohne deine Wahl ändert sich nichts.",
      "**Leichteres Zurückspulen**: Bei hoher 3D-Auflösung bleiben die vollen 30 Sekunden, bei viel weniger Aufwand.",
    ],
    fixed: [
      "**Die Tasche im Breitbild**: Ein einziges Tippen öffnet wieder das Menü, nachdem die Tasche an den Bildschirmrand gezogen wurde.",
      "**Windows: Das Spiel lässt sich mit Launcher 0.1.32 wieder vorbereiten**: Kit 0.1.63 brauchte zwei Windows-Bibliotheken, die Launcher 0.1.32 nicht einbindet, und die Vorbereitung brach ab. Sie werden jetzt während des Spiels geladen.",
    ],
  },
};

export default notes;
