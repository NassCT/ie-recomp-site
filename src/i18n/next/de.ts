// Texts the next release changes (see ../next.ts); only used once their switch is on.
import type { NextTexts } from '../next.ts';

// A build with a switch off leaves that part out altogether (the flags are defined by Vite).
declare const __NEXT_DESKTOP__: boolean;
declare const __NEXT_IE3__: boolean;

const next: NextTexts = {
  desktop: typeof __NEXT_DESKTOP__ !== 'undefined' && !__NEXT_DESKTOP__ ? {} : {
    "home": {
      "features": {
        "1": {
          "title": "3D-Auflösung bis ×8",
          "text": "Rendere von Original-DS (256 × 192) bis 2048 × 1536 oder Automatisch — mit SMAA, Texturfilterung und HD-Text."
        },
        "2": {
          "title": "Flüssig, in deinem Tempo",
          "text": "60 Bilder pro Sekunde oder „Unbegrenzt“, Vorspulen, Zurückspulen, Schnellspeicherungen und Spiele auf Normal, Schwer oder Experte."
        },
        "4": {
          "title": "Editoren, Mods und Randomizer",
          "text": "Bearbeite Spielstände mit Sicherheitskopien, ändere Spieler, Teams und Läden, mische das Spiel mit dem Randomizer oder tritt ohne Internet gegen das Team eines Freundes an."
        },
        "5": {
          "title": "Erfolge, Wetter und Nintendos Geschenke",
          "text": "Erfolge für jeden Spielstand, Schnee, Regen oder Nacht in den DS-Spielen, und Nintendos frühere Online-Geschenke sind zurück, ohne Verbindung."
        },
        "6": {
          "text": "Sechs Sprachen (Deutsch, Englisch, Französisch, Spanisch, Italienisch, Japanisch) in Launcher, Pausenmenü, Anleitungen und Website, dazu von Spielern übersetzte Menüs auf Portugiesisch (Brasilien) und Polnisch."
        }
      },
      "lead": "IE Recomp übersetzt den Code deines Nintendo-DS-Moduls einmalig in natives C++ für deinen PC: gestochen scharfes 3D bis ×8, 16:9- und 21:9-Breitbild, 60 fps, Controller, Mods und integrierter Editor. Kostenlos, MIT Open Source, ohne Spieldaten."
    },
    "games": {
      "cards": {
        "0": {
          "features": {
            "1": "HD-3D ×1–×8"
          }
        },
        "1": {
          "features": {
            "1": "HD-3D ×1–×8"
          }
        }
      },
      "matrixRows": {
        "0": {
          "3": "✓ Bis ×8"
        },
        "1": {
          "3": "✓ Bis ×8"
        }
      }
    },
    "guide": {
      "steps": {
        "3": {
          "bullets": {
            "0": "Die 3D-Auflösung startet auf Automatisch und reicht bis ×8 (2048 × 1536)."
          }
        }
      },
      "trouble": {
        "1": {
          "a": "3D läuft auf dem Prozessor und kostet viel mehr, je größer es ist. Stelle im Pausenmenü › Anzeige die 3D-Auflösung auf ×2 oder Automatisch und „Bilder pro Sekunde“ auf „Original-DS“."
        }
      }
    },
    "gamePages": {
      "ie1": {
        "points": {
          "1": {
            "text": "Vom originalen DS-Bild bis ×8, auf Wunsch mit 3D in 60 fps."
          }
        }
      },
      "ie2": {
        "points": {
          "1": {
            "text": "Spiele und Spezialtechniken füllen den Bildschirm in 16:9 oder 21:9, mit 3D bis ×8."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "3": {
          "items": {
            "1": {
              "a": "Bei den DS-Spielen läuft 3D auf dem Prozessor: Stelle im Pausenmenü › Anzeige die 3D-Auflösung auf ×2 (512 × 384) oder Automatisch und „Bilder pro Sekunde“ auf „Original-DS“. Beim kommenden Inazuma Eleven 3 (3DS) läuft die Grafik auf der GPU über Vulkan (auf dem Mac Metal) in scharfem ×2 oder ×4."
            }
          }
        }
      }
    }
  },
  ie3: typeof __NEXT_IE3__ !== 'undefined' && !__NEXT_IE3__ ? {} : {
    "seo": {
      "ie3": {
        "title": "Inazuma Eleven 3 am PC (3DS) — IE Recomp",
        "description": "Inazuma Eleven 3 am PC, mit deinem europäischen 3DS-Modul: HD-3D, Breitbild, Schnellspeichern, Erfolge. Kostenlos und Open Source."
      },
      "compat": {
        "description": "Läuft dein Modul am PC? Inazuma Eleven, Inazuma Eleven 2 (DS) und Inazuma Eleven 3 (3DS) sind mit IE Recomp spielbar."
      }
    },
    "home": {
      "compare": {
        "scenes": {
          "2": {
            "caption": "Inazuma Eleven 3: Team Oger greift an!: natives HD-3D und 16:9-Breitbild."
          }
        }
      },
      "ie3": {
        "h": "Inazuma Eleven 3 ist da",
        "p": "Unsere eigene Open-Source-3DS-Engine bringt Inazuma Eleven 3 nativ auf den PC, mit dem Pausenmenü und dem Komfort der DS-Spiele. Die Geschichte von Team Oger greift an! wurde bis zum Ende gespielt; Explosion und Kettenblitz wurden kürzer getestet.",
        "points": [
          "Spielbar",
          "Sechs europäische Module",
          "Entschlüsselter .3ds- / .cci-Dump deines Moduls"
        ]
      },
      "gamesPreview": {
        "2": {
          "status": "Spielbar",
          "desc": "Scharfes HD-3D, Breitbild, Schnellspeichern, Zurückspulen, Spiele ohne Maus und 32 Erfolge."
        }
      }
    },
    "games": {
      "cards": {
        "2": {
          "status": "Spielbar",
          "summary": "Läuft auf ie-recomp-engine-3ds, unserer eigenen MIT-Engine für Nintendo 3DS. Du brauchst einen entschlüsselten .3ds- / .cci-Dump deines eigenen europäischen Moduls. Es bietet scharfes HD-3D (×2 bis ×8), Breitbild, Schnellspeichern und Zurückspulen, 32 Erfolge, Discord-Status und Spielstand-Übersichten im Launcher."
        }
      },
      "gallery": {
        "2": {
          "title": "IE3 3DS"
        }
      },
      "matrixRows": {
        "2": [
          "Inazuma Eleven 3 (6 EU-Module)",
          "Nintendo 3DS",
          "✓ Auto / 16:9 / 21:9",
          "✓ Bis ×8",
          "✓ Integriert",
          "✓ Integriert",
          "✓ 32 (585 Pkt.)",
          "Spielbar"
        ]
      }
    },
    "compat": {
      "notes": {
        "ie3First": "Geschichte bis zum Ende gespielt.",
        "ie3Next": "Dieselbe Engine, kürzer getestet: Sag uns, was nicht klappt."
      },
      "needP": "Dein eigenes Modul und einen Computer mit Windows 10/11, Linux (inklusive Steam Deck) oder macOS. Der Launcher erstellt das Spiel aus einer Kopie deines Moduls; IE Recomp enthält nie Spieldaten. Für Inazuma Eleven 3 brauchst du eine entschlüsselte Kopie deines eigenen europäischen Moduls."
    },
    "download": {
      "platforms": {
        "3": {
          "note": "Noch nicht veröffentlicht."
        }
      },
      "cartridgeText": "IE Recomp enthält, hostet und lädt niemals Nintendo-DS- oder 3DS-Spieldateien herunter. Du benötigst eine .nds-Datei (für Inazuma Eleven 3 eine entschlüsselte .3ds- / .cci-Datei) von deinem eigenen Modul."
    },
    "guide": {
      "steps": {
        "0": {
          "bullets": {
            "1": "Für Inazuma Eleven 3 (3DS): ein bereits entschlüsselter .3ds- oder .cci-Dump deines eigenen europäischen Moduls — IE Recomp liefert niemals Schlüssel mit."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "0": {
          "items": {
            "2": {
              "a": "Niemals. IE Recomp enthält keine Spieldaten, kein offizielles LEVEL-5-Artwork und keine Entschlüsselungsschlüssel und lädt niemals Spieldateien herunter. Du liest dein eigenes physisches Modul aus (.nds, oder für Inazuma Eleven 3 ein entschlüsseltes .3ds / .cci) und gibst es lokal an den Launcher."
            },
            "4": {
              "a": "Nein. Inazuma Eleven: Victory Road ist das neue Spiel von LEVEL-5 und Inazuma Eleven Re das offizielle Remake. IE Recomp ist ein unabhängiges, inoffizielles Fanprojekt, das die ursprünglichen DS- und 3DS- Spiele aus deinen eigenen Modulen neu kompiliert."
            },
            "5": {
              "a": "19 verifizierte Module (13 Nintendo DS + 6 Nintendo 3DS Europa) werden automatisch mit Region-·-Sprache-Kennung erkannt: Inazuma Eleven (5 DS: YEEF FR, YEEP EU-EN, YEEI IT, YEES ES sowie Japanisch 2008 YEEJ als Vorschau), Inazuma Eleven 2 Feuersturm & Eissturm (8 DS: BEEF/BEBF FR, BEEP/BEBP EU-EN, BEEI/BEBI IT, BEES/BEBS ES) und Inazuma Eleven 3 für Nintendo 3DS Europa (6 Editionen: Team Oger greift an! AXGP/AXGZ, Explosion AXBP/AXBZ, Kettenblitz AXSP/AXSZ). Die Seite Kompatibilität listet sie alle auf."
            }
          }
        },
        "1": {
          "items": {
            "0": {
              "a": "Ja. Öffne den Tab Spielstände (oder klicke auf Importieren auf der Startseite), um eine normale .sav- oder .dsv-Datei für DS sowie geprüfte ina3{O,B,S}_save.dat-Spielstände (mit echter Zusammenfassung) für Inazuma Eleven 3 (3DS) einzulesen. Vor jeder Spielsitzung legt der Launcher automatische Sicherungen an (bis 250 MB inkl. Schnellspeicherungen)."
            }
          }
        },
        "3": {
          "items": {
            "1": {
              "a": "Bei den DS-Spielen läuft 3D auf dem Prozessor: Stelle im Pausenmenü › Anzeige die 3D-Auflösung auf ×2 (512 × 384) oder Automatisch und „Bilder pro Sekunde“ auf „Original-DS“. Bei Inazuma Eleven 3 (3DS) läuft die Grafik auf der GPU über Vulkan (auf dem Mac Metal) scharf bis ×8."
            },
            "2": {
              "a": "Ja! IE Recomp ist auf Decomp Buddy und RecompLauncher gelistet. Seit Launcher 0.1.33 sendet das Spiel seine Erfolge an RecompLauncher, und 32 Erfolge (585 Pkt.) gibt es in Inazuma Eleven 3 (3DS)."
            }
          }
        }
      }
    },
    "mods": {
      "howP": "Öffne den Tab Mods, klicke auf „Mod installieren“ oder ziehe einen Ordner bzw. eine .zip-Datei ins Fenster. IE Recomp unterstützt DS-Overrides, BPS-Patches, HD-Texturen und Übersetzungs-Mods sowie HD-Texturpakete für Inazuma Eleven 3 (3DS) (Ordner hd/textures/ und textures/, mit automatischem .zip-Entpacken im Launcher). Aktivierte Mods werden nach Ladereihenfolge nummeriert: Bearbeiten zwei Mods dieselbe Datei, markiert der Launcher den Konflikt und du kannst sie Früher oder Später einordnen.",
      "packs": {
        "0": {
          "text": "Ersetze niedrig aufgelöste Texturen ab einer 3D-Auflösung über Original-DS (×1) durch schärfere Community-Pakete oder lade Pakete für Inazuma Eleven 3 (3DS) aus hd/textures/ und textures/ (.zip-Archive entpackt der Launcher automatisch)."
        }
      }
    },
    "discord": {
      "channels": {
        "0": {
          "text": "Verifizierte Versionshinweise für Launcher, DS-Engine und 3DS-Engine."
        }
      }
    },
    "gamePages": {
      "ie3": {
        "lead": "Spiele Inazuma Eleven 3 mit deinem eigenen europäischen 3DS-Modul unter Windows, Linux und macOS, in HD-3D und Breitbild.",
        "points": {
          "3": {
            "text": "Mit Discord-Status und Spielstand-Übersicht im Launcher."
          }
        },
        "faq": {
          "0": {
            "a": "Ja: Füge dein eigenes europäisches Modul im Launcher hinzu. Behalte eine Kopie deines Spielstands und sag uns, was nicht klappt."
          },
          "1": {
            "q": "Welche Edition läuft am besten?",
            "a": "Alle drei Editionen werden erkannt. In Team Oger greift an! ist die Geschichte am weitesten durchgespielt."
          }
        }
      }
    }
  },
};

export default next;
