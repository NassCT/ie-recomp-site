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
          "title": "HD 3D up to ×8",
          "text": "Render from Original DS (256 × 192) up to 2048 × 1536 or Auto scale, with SMAA, texture filtering and optional HD text."
        },
        "2": {
          "title": "Smooth, at your pace",
          "text": "60 pictures per second or \"Unlimited\", fast-forward, rewind, quick saves, and matches on Normal, Hard or Expert."
        },
        "4": {
          "title": "Editors, mods and Randomizer",
          "text": "Edit your saves with safety copies, change players, teams and shops, shuffle the game with the Randomizer, or play against a friend's team without the internet."
        },
        "5": {
          "title": "Achievements, weather and Nintendo's gifts",
          "text": "Achievements for each save, snow, rain or night in the DS games, and Nintendo's old online gifts back, without a connection."
        },
        "6": {
          "text": "Six languages (English, French, Spanish, Italian, German, Japanese) in the launcher, pause menu, guides and website, plus Portuguese (Brazil) and Polish menus translated by players."
        }
      },
      "lead": "IE Recomp translates your Nintendo DS cartridge code once into native C++ for your computer: crisp 3D up to ×8, 16:9 & 21:9 widescreen, 60 fps, full controller support, mods, and a built-in editor. Free, MIT open source, zero game data included."
    },
    "games": {
      "cards": {
        "0": {
          "features": {
            "1": "HD 3D ×1–×8"
          }
        },
        "1": {
          "features": {
            "1": "HD 3D ×1–×8"
          }
        }
      },
      "matrixRows": {
        "0": {
          "3": "✓ Up to ×8"
        },
        "1": {
          "3": "✓ Up to ×8"
        }
      }
    },
    "guide": {
      "steps": {
        "3": {
          "bullets": {
            "0": "3D resolution starts on Auto and goes up to ×8 (2048 × 1536)."
          }
        }
      },
      "trouble": {
        "1": {
          "a": "3D runs on the processor and costs much more as it gets larger. Set the 3D resolution to ×2 or Auto and \"Pictures per second\" to \"DS original\" in Pause menu › Display."
        }
      }
    },
    "gamePages": {
      "ie1": {
        "points": {
          "1": {
            "text": "From the original DS picture up to ×8, with 60 fps 3D as an option."
          }
        }
      },
      "ie2": {
        "points": {
          "1": {
            "text": "Matches and special moves fill the screen in 16:9 or 21:9, with 3D up to ×8."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "3": {
          "items": {
            "1": {
              "a": "On the DS games, 3D runs on the processor: in Pause menu › Display, set the 3D resolution to ×2 (512 × 384) or Auto, and \"Pictures per second\" to \"DS original\". For upcoming Inazuma Eleven 3 (3DS), rendering runs on the GPU via Vulkan, or Metal on Mac, at crisp ×2 or ×4."
            }
          }
        }
      }
    }
  },
  ie3: typeof __NEXT_IE3__ !== 'undefined' && !__NEXT_IE3__ ? {} : {
    "seo": {
      "ie3": {
        "title": "Inazuma Eleven 3 on PC (3DS) — IE Recomp",
        "description": "Inazuma Eleven 3 on PC, with your own European 3DS cartridge: HD 3D, widescreen, quick saves, achievements. Free and open source."
      },
      "compat": {
        "description": "Is your cartridge playable on PC? Inazuma Eleven, Inazuma Eleven 2 (DS) and Inazuma Eleven 3 (3DS) are playable with IE Recomp."
      }
    },
    "home": {
      "compare": {
        "scenes": {
          "2": {
            "caption": "Inazuma Eleven 3: Team Ogre Attacks!: native HD 3D and 16:9 widescreen."
          }
        }
      },
      "ie3": {
        "h": "Inazuma Eleven 3 is here",
        "p": "Our own open-source 3DS engine runs Inazuma Eleven 3 natively on PC, with the pause menu and comfort of the DS games. The story of Team Ogre Attacks! has been played to its end; Bomb Blast and Lightning Bolt have been tried for less time.",
        "points": [
          "Playable",
          "Six European cartridges",
          "Decrypted .3ds / .cci dump of your own cartridge"
        ]
      },
      "gamesPreview": {
        "2": {
          "status": "Playable",
          "desc": "Sharp HD 3D, widescreen, quick saves, rewind, matches without a mouse and 32 achievements."
        }
      }
    },
    "games": {
      "cards": {
        "2": {
          "status": "Playable",
          "summary": "Runs on ie-recomp-engine-3ds, our own MIT engine for Nintendo 3DS. You need a decrypted .3ds / .cci dump of your own European cartridge. It has sharp HD 3D (×2 to ×8), widescreen, quick saves and rewind, 32 achievements, Discord status and save summaries in the launcher."
        }
      },
      "gallery": {
        "2": {
          "title": "IE3 3DS"
        }
      },
      "matrixRows": {
        "2": [
          "Inazuma Eleven 3 (6 EU cartridges)",
          "Nintendo 3DS",
          "✓ Auto / 16:9 / 21:9",
          "✓ Up to ×8",
          "✓ Built-in",
          "✓ Built-in",
          "✓ 32 (585 pts)",
          "Playable"
        ]
      }
    },
    "compat": {
      "notes": {
        "ie3First": "Story played to its end.",
        "ie3Next": "Same engine, tried for less time: tell us what goes wrong."
      },
      "needP": "Your own cartridge and a computer running Windows 10/11, Linux (Steam Deck included) or macOS. The launcher builds the game from a dump of your cartridge; IE Recomp never includes game data. Inazuma Eleven 3 needs a decrypted dump of your own European cartridge."
    },
    "download": {
      "platforms": {
        "3": {
          "note": "Not publicly released yet."
        }
      },
      "cartridgeText": "IE Recomp never includes, hosts, or downloads any Nintendo DS or 3DS game files. You must provide a .nds file (or a decrypted .3ds / .cci for Inazuma Eleven 3) dumped from a cartridge you own."
    },
    "guide": {
      "steps": {
        "0": {
          "bullets": {
            "1": "For Inazuma Eleven 3 (3DS): a decrypted .3ds or .cci dump made from your own European cartridge — IE Recomp never includes decryption keys."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "0": {
          "items": {
            "2": {
              "a": "Never. IE Recomp contains zero game data, zero copyrighted artwork, and zero encryption keys, and it never downloads any game files. You must dump your own physical cartridge (.nds, or a decrypted .3ds / .cci for Inazuma Eleven 3) and provide it locally to the launcher."
            },
            "4": {
              "a": "No. Inazuma Eleven: Victory Road is LEVEL-5's new game and Inazuma Eleven Re is LEVEL-5's official remake. IE Recomp is an independent, unofficial fan project that recompiles the original Nintendo DS and Nintendo 3DS games from your own cartridges."
            },
            "5": {
              "a": "19 verified cartridges (13 Nintendo DS + 6 Nintendo 3DS Europe) are detected automatically with Region · Language badges: Inazuma Eleven (5 DS: YEEF FR, YEEP EU-EN, YEEI IT, YEES ES, and the Japanese 2008 YEEJ as a Preview), Inazuma Eleven 2 Firestorm & Blizzard (8 DS: BEEF/BEBF FR, BEEP/BEBP EU-EN, BEEI/BEBI IT, BEES/BEBS ES), and Inazuma Eleven 3 on Nintendo 3DS Europe (6 editions: Team Ogre Attacks! AXGP/AXGZ, Bomb Blast AXBP/AXBZ, Lightning Bolt AXSP/AXSZ). The Compatibility page lists them all."
            }
          }
        },
        "1": {
          "items": {
            "0": {
              "a": "Yes. Open the Saves tab (or click Import on the home screen) to import a standard .sav or .dsv file for DS — and validated ina3{O,B,S}_save.dat saves (with real save summary reading) for Inazuma Eleven 3 (3DS). Before every play session, the launcher automatically keeps safety backups (up to 250 MB, including quick saves) so you never lose progress."
            }
          }
        },
        "3": {
          "items": {
            "1": {
              "a": "On the DS games, 3D runs on the processor: in Pause menu › Display, set the 3D resolution to ×2 (512 × 384) or Auto, and \"Pictures per second\" to \"DS original\". For Inazuma Eleven 3 (3DS), rendering runs on the GPU via Vulkan, or Metal on Mac, up to a crisp ×8."
            },
            "2": {
              "a": "Yes! IE Recomp is listed on both Decomp Buddy and RecompLauncher. Since launcher 0.1.33 the game sends its achievements to RecompLauncher, and 32 achievements (585 pts) are ready in Inazuma Eleven 3 (3DS)."
            }
          }
        }
      }
    },
    "mods": {
      "howP": "Open the Mods tab, click \"Install a mod\" or drag a folder / .zip onto the window. IE Recomp supports DS override packs, BPS patches, HD textures, and translation mods, as well as Inazuma Eleven 3 (3DS) HD texture packs (hd/textures/ and textures/, with automatic .zip unpacking in the launcher). Every enabled mod is numbered in load order: if two mods touch the same file, the launcher highlights the conflict and lets you move mods Earlier or Later.",
      "packs": {
        "0": {
          "text": "Replace low-resolution textures with crisp community packs above Original DS (×1), or load Inazuma Eleven 3 (3DS) packs from hd/textures/ and textures/ — .zip archives unpack automatically in the launcher."
        }
      }
    },
    "discord": {
      "channels": {
        "0": {
          "text": "Verified release notes for the launcher, DS engine and 3DS engine."
        }
      }
    },
    "gamePages": {
      "ie3": {
        "lead": "Play Inazuma Eleven 3 from your own European 3DS cartridge on Windows, Linux and macOS, in HD 3D and widescreen.",
        "points": {
          "3": {
            "text": "With Discord status and save summaries in the launcher."
          }
        },
        "faq": {
          "0": {
            "a": "Yes: add your own European cartridge to the launcher. Keep a copy of your save and tell us what goes wrong."
          },
          "1": {
            "q": "Which edition works best?",
            "a": "All three editions are recognised. Team Ogre Attacks! is the one whose story has been played furthest."
          }
        }
      }
    }
  },
};

export default next;
