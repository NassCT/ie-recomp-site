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
          "title": "Risoluzione 3D fino a ×8",
          "text": "Renderizza il 3D da DS originale (256 × 192) fino a 2048 × 1536 o Auto, con SMAA, filtro texture e testo HD."
        },
        "6": {
          "text": "Sei lingue (italiano, inglese, francese, spagnolo, tedesco, giapponese) in launcher, menu di pausa, guide e sito, più i menu in portoghese (Brasile) e polacco tradotti dai giocatori."
        }
      },
      "lead": "IE Recomp traduce una sola volta il codice della tua cartuccia Nintendo DS in C++ nativo per il tuo PC: il 3D nitido fino a ×8, schermo panoramico 16:9 e 21:9, 60 fps, controller, mod ed editor integrato. Gratis, open source MIT e senza dati di gioco."
    },
    "games": {
      "cards": {
        "0": {
          "features": {
            "1": "Il 3D HD ×1–×8"
          }
        },
        "1": {
          "features": {
            "1": "Il 3D HD ×1–×8"
          }
        }
      },
      "matrixRows": {
        "0": {
          "3": "✓ Fino a ×8"
        },
        "1": {
          "3": "✓ Fino a ×8"
        }
      }
    },
    "guide": {
      "steps": {
        "3": {
          "bullets": {
            "0": "La risoluzione 3D parte da Auto e arriva fino a ×8 (2048 × 1536)."
          }
        }
      },
      "trouble": {
        "1": {
          "a": "Il 3D è calcolato dal processore e costa molto di più quando è più grande. Imposta la risoluzione 3D su ×2 o Auto e \"Immagini al secondo\" su \"DS originale\" in Menu pausa › Schermo."
        }
      }
    },
    "gamePages": {
      "ie1": {
        "points": {
          "1": {
            "text": "Dall'immagine originale del DS fino a ×8, con il 3D a 60 fps come opzione."
          }
        }
      },
      "ie2": {
        "points": {
          "1": {
            "text": "Partite e tecniche speciali riempiono lo schermo in 16:9 o 21:9, con il 3D fino a ×8."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "3": {
          "items": {
            "1": {
              "a": "Nei giochi DS il 3D è calcolato dal processore: in Menu pausa › Schermo imposta la risoluzione 3D su ×2 (512 × 384) o Auto e \"Immagini al secondo\" su \"DS originale\". Su Inazuma Eleven 3 (3DS, in arrivo), il 3D gira su GPU tramite Vulkan, o Metal su Mac, a ×2 o ×4 nitido."
            }
          }
        }
      }
    }
  },
  ie3: typeof __NEXT_IE3__ !== 'undefined' && !__NEXT_IE3__ ? {} : {
    "seo": {
      "ie3": {
        "title": "Inazuma Eleven 3 su PC (3DS, Anteprima) — IE Recomp",
        "description": "Inazuma Eleven 3 su PC in Anteprima, con la tua cartuccia 3DS europea: 3D HD, schermo largo, salvataggi rapidi, obiettivi. Gratis e open source."
      },
      "compat": {
        "description": "La tua cartuccia funziona su PC? Inazuma Eleven e Inazuma Eleven 2 (DS) sono giocabili con IE Recomp; Inazuma Eleven 3 (3DS) è in Anteprima."
      }
    },
    "home": {
      "compare": {
        "scenes": {
          "2": {
            "caption": "Inazuma Eleven 3: Team Ogre Attacks! nell'Anteprima: 3D HD nativo e schermo largo 16:9."
          }
        }
      },
      "ie3": {
        "h": "Inazuma Eleven 3 è in Anteprima",
        "p": "Il nostro motore 3DS open source fa girare Inazuma Eleven 3 in modo nativo su PC, con il menu di pausa e le comodità dei giochi DS. È un'anteprima: la storia è stata giocata più a fondo su Team Ogre Attacks!",
        "points": [
          "Anteprima",
          "Sei cartucce europee",
          "Dump .3ds / .cci decifrato della tua cartuccia"
        ]
      },
      "gamesPreview": {
        "2": {
          "status": "Anteprima",
          "desc": "3D HD nitido, schermo largo, salvataggi rapidi, riavvolgimento, partite senza mouse e 32 obiettivi."
        }
      }
    },
    "games": {
      "cards": {
        "2": {
          "status": "Anteprima",
          "summary": "Funziona su ie-recomp-engine-3ds, il nostro motore MIT per Nintendo 3DS. Serve un dump .3ds / .cci decifrato della tua cartuccia europea. L'anteprima offre 3D HD nitido (da ×2 a ×4), schermo largo, salvataggi rapidi e riavvolgimento, 32 obiettivi, stato Discord e il riepilogo dei salvataggi nel launcher."
        }
      },
      "gallery": {
        "2": {
          "title": "IE3 3DS (Anteprima)"
        }
      },
      "matrixRows": {
        "2": [
          "Inazuma Eleven 3 (6 cartucce EU)",
          "Nintendo 3DS",
          "✓ Auto / 16:9 / 21:9",
          "✓ Fino a ×4",
          "✓ Integrato",
          "✓ Integrato",
          "✓ 32 (585 pt)",
          "Anteprima"
        ]
      }
    },
    "compat": {
      "notes": {
        "ie3First": "Anteprima: gioca con la tua cartuccia; è qui che la storia è stata giocata più a fondo.",
        "ie3Next": "Anteprima: provata solo fino all'inizio della storia."
      },
      "needP": "La tua cartuccia e un computer con Windows 10/11, Linux (Steam Deck compreso) o macOS. Il launcher costruisce il gioco da una copia della tua cartuccia; IE Recomp non include mai dati di gioco. Per Inazuma Eleven 3 serve una copia decifrata della tua cartuccia europea."
    },
    "download": {
      "platforms": {
        "3": {
          "note": "Non ancora pubblicata."
        }
      },
      "cartridgeText": "IE Recomp non contiene, non ospita e non scarica mai file di gioco Nintendo DS o 3DS. Devi fornire un file .nds (o .3ds / .cci decifrato per Inazuma Eleven 3) estratto da una cartuccia che possiedi."
    },
    "guide": {
      "steps": {
        "0": {
          "bullets": {
            "1": "Per Inazuma Eleven 3 (3DS): un dump .3ds o .cci già decifrato della tua cartuccia europea — IE Recomp non include mai chiavi."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "0": {
          "items": {
            "2": {
              "a": "Mai. IE Recomp non contiene dati di gioco, artwork ufficiali LEVEL-5 né chiavi di decifratura, e non scarica mai file di gioco. Devi estrarre la tua cartuccia fisica (.nds, o un dump .3ds / .cci decifrato per Inazuma Eleven 3) e fornirla in locale al launcher."
            },
            "4": {
              "a": "No. Inazuma Eleven: Victory Road è il nuovo gioco di LEVEL-5 e Inazuma Eleven Re è il suo remake ufficiale. IE Recomp è un progetto amatoriale indipendente e non ufficiale che ricompila i giochi Nintendo DS e 3DS originali dalle tue cartucce."
            },
            "5": {
              "a": "Vengono riconosciute automaticamente 19 cartucce verificate (13 Nintendo DS + 6 Nintendo 3DS Europa) con etichette Regione · Lingua: Inazuma Eleven (5 DS: YEEF FR, YEEP EU-EN, YEEI IT, YEES ES e il giapponese 2008 YEEJ in Anteprima), Inazuma Eleven 2 Tempesta di Fuoco e Bufera di Neve (8 DS: BEEF/BEBF FR, BEEP/BEBP EU-EN, BEEI/BEBI IT, BEES/BEBS ES) e Inazuma Eleven 3 su Nintendo 3DS Europa (6 edizioni in anteprima: Team Ogre Attacks! AXGP/AXGZ, Bomb Blast AXBP/AXBZ, Lightning Bolt AXSP/AXSZ). La pagina Compatibilità le elenca tutte."
            }
          }
        },
        "1": {
          "items": {
            "0": {
              "a": "Sì. Apri la scheda Salvataggi (o clicca Importa nella home) per importare file .sav o .dsv standard per DS, e salvataggi ina3{O,B,S}_save.dat verificati (con lettura reale del riepilogo) per Inazuma Eleven 3 (3DS). Prima di ogni partita il launcher conserva copie di backup automatiche (fino a 250 MB, salvataggi rapidi inclusi)."
            }
          }
        },
        "3": {
          "items": {
            "1": {
              "a": "Nei giochi DS il 3D è calcolato dal processore: in Menu pausa › Schermo imposta la risoluzione 3D su ×2 (512 × 384) o Auto e \"Immagini al secondo\" su \"DS originale\". Su Inazuma Eleven 3 (3DS), il 3D gira su GPU tramite Vulkan, o Metal su Mac, a ×2 o ×4 nitido."
            },
            "2": {
              "a": "Sì! IE Recomp è presente su Decomp Buddy e RecompLauncher. Dal launcher 0.1.33 il gioco invia i suoi obiettivi a RecompLauncher, e 32 obiettivi (585 pt) sono disponibili nell'anteprima di Inazuma Eleven 3 (3DS)."
            }
          }
        }
      }
    },
    "mods": {
      "howP": "Apri la scheda Mod, clicca «Installa una mod» o trascina una cartella o uno .zip nella finestra. IE Recomp supporta pacchetti DS, patch BPS, texture HD e traduzioni, oltre ai pacchetti texture HD per Inazuma Eleven 3 (3DS) (cartelle hd/textures/ e textures/, con estrazione automatica degli archivi .zip nel launcher). Le mod attive sono numerate per ordine di caricamento: se due mod modificano lo stesso file, il launcher evidenzia il conflitto e ti permette di spostarle Prima o Dopo.",
      "packs": {
        "0": {
          "text": "Sostituisci le texture a bassa risoluzione con pacchetti HD creati dalla community oltre la risoluzione DS originale (×1), oppure carica pacchetti per Inazuma Eleven 3 (3DS) da hd/textures/ e textures/ (gli archivi .zip si estraggono automaticamente nel launcher)."
        }
      }
    },
    "discord": {
      "channels": {
        "0": {
          "text": "Note di versione verificate per launcher, motore DS e motore 3DS."
        }
      }
    },
    "gamePages": {
      "ie3": {
        "lead": "Gioca a Inazuma Eleven 3 con la tua cartuccia 3DS europea su Windows, Linux e macOS, in 3D HD e schermo largo. È un'anteprima.",
        "points": {
          "3": {
            "text": "Con lo stato Discord e il riepilogo dei salvataggi nel launcher."
          }
        },
        "faq": {
          "0": {
            "a": "Sì, in anteprima: aggiungi la tua cartuccia europea al launcher. Alcune cose sono ancora in prova."
          },
          "1": {
            "q": "Quale edizione funziona meglio?",
            "a": "Tutte e tre le edizioni sono riconosciute. Team Ogre Attacks! è quella la cui storia è stata giocata più a fondo."
          }
        }
      }
    }
  },
};

export default next;
