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
          "title": "Résolution 3D jusqu'à ×8",
          "text": "De la DS d'origine (256 × 192) jusqu'à 2048 × 1536 ou Auto, avec SMAA, lissage des textures et texte HD en option."
        },
        "2": {
          "title": "Fluide, à ton rythme",
          "text": "60 images par seconde ou « Illimité », accélération, retour en arrière, sauvegardes rapides, et matchs en Normal, Difficile ou Expert."
        },
        "4": {
          "title": "Éditeurs, mods et Randomizer",
          "text": "Modifie tes sauvegardes avec des copies de sécurité, change joueurs, équipes et boutiques, mélange le jeu avec le Randomizer, ou affronte l'équipe d'un ami sans Internet."
        },
        "5": {
          "title": "Succès, météo et cadeaux de Nintendo",
          "text": "Des succès pour chaque sauvegarde, la neige, la pluie ou la nuit dans les jeux DS, et les anciens cadeaux en ligne de Nintendo de retour, sans connexion."
        },
        "6": {
          "text": "Six langues (français, anglais, espagnol, italien, allemand, japonais) dans le launcher, le menu pause, les guides et le site, plus des menus en portugais (Brésil) et en polonais traduits par des joueurs."
        }
      },
      "lead": "IE Recomp traduit une seule fois le code de ta cartouche Nintendo DS en C++ natif pour ton ordinateur : 3D nette jusqu'à ×8, écran large 16:9 et 21:9, 60 fps, manette, mods et éditeur intégré. Gratuit, open source MIT, aucune donnée de jeu incluse."
    },
    "games": {
      "cards": {
        "0": {
          "features": {
            "1": "3D HD ×1–×8"
          }
        },
        "1": {
          "features": {
            "1": "3D HD ×1–×8"
          }
        }
      },
      "matrixRows": {
        "0": {
          "3": "✓ Jusqu'à ×8"
        },
        "1": {
          "3": "✓ Jusqu'à ×8"
        }
      }
    },
    "guide": {
      "steps": {
        "3": {
          "bullets": {
            "0": "La résolution 3D démarre sur Auto et monte jusqu'à ×8 (2048 × 1536)."
          }
        }
      },
      "trouble": {
        "1": {
          "a": "La 3D est calculée par le processeur et coûte bien plus quand elle est plus grande. Mets la résolution 3D sur ×2 ou Auto, et « Images par seconde » sur « DS d’origine » dans Menu pause › Affichage."
        }
      }
    },
    "gamePages": {
      "ie1": {
        "points": {
          "1": {
            "text": "De l'image DS d'origine jusqu'à ×8, avec la 3D à 60 images par seconde en option."
          }
        }
      },
      "ie2": {
        "points": {
          "1": {
            "text": "Les matchs et les supertechniques remplissent l'écran en 16:9 ou en 21:9, avec une 3D jusqu'à ×8."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "3": {
          "items": {
            "1": {
              "a": "Sur les jeux DS, la 3D est calculée par le processeur : dans Menu pause › Affichage, mets la résolution 3D sur ×2 (512 × 384) ou Auto, et « Images par seconde » sur « DS d’origine ». Sur Inazuma Eleven 3 (3DS, à venir), le rendu passe par le GPU en Vulkan, ou Metal sur Mac, en ×2 ou ×4 net."
            }
          }
        }
      }
    }
  },
  ie3: typeof __NEXT_IE3__ !== 'undefined' && !__NEXT_IE3__ ? {} : {
    "seo": {
      "ie3": {
        "title": "Inazuma Eleven 3 sur PC (3DS) — IE Recomp",
        "description": "Inazuma Eleven 3 sur PC, avec ta cartouche 3DS européenne : 3D HD, écran large, sauvegardes rapides, succès. Gratuit et open source."
      },
      "compat": {
        "description": "Ta cartouche marche-t-elle sur PC ? Inazuma Eleven, Inazuma Eleven 2 (DS) et Inazuma Eleven 3 (3DS) sont jouables avec IE Recomp."
      }
    },
    "home": {
      "compare": {
        "scenes": {
          "2": {
            "caption": "Inazuma Eleven 3 : Les Ogres attaquent ! : 3D HD native et écran large 16:9."
          }
        }
      },
      "ie3": {
        "h": "Inazuma Eleven 3 est là",
        "p": "Notre propre moteur 3DS open source fait tourner Inazuma Eleven 3 nativement sur PC, avec le menu pause et le confort des jeux DS. L'histoire des Ogres attaquent ! a été jouée jusqu'au bout ; Feu Explosif et Foudre Céleste ont été essayés moins longtemps.",
        "points": [
          "Jouable",
          "Six cartouches européennes",
          "Copie .3ds / .cci déchiffrée de ta cartouche"
        ]
      },
      "gamesPreview": {
        "2": {
          "status": "Jouable",
          "desc": "3D HD nette, écran large, sauvegardes rapides, retour en arrière, matchs sans souris et 32 succès."
        }
      }
    },
    "games": {
      "cards": {
        "2": {
          "status": "Jouable",
          "summary": "Tourne sur ie-recomp-engine-3ds, notre moteur MIT pour Nintendo 3DS. Il te faut un dump .3ds / .cci déchiffré de ta propre cartouche européenne. Il apporte une 3D HD nette (×2 à ×8), l'écran large, les sauvegardes rapides et le retour en arrière, 32 succès, la présence Discord et le résumé de tes sauvegardes dans le launcher."
        }
      },
      "gallery": {
        "2": {
          "title": "IE3 3DS"
        }
      },
      "matrixRows": {
        "2": [
          "Inazuma Eleven 3 (6 cartouches EU)",
          "Nintendo 3DS",
          "✓ Auto / 16:9 / 21:9",
          "✓ Jusqu'à ×8",
          "✓ Intégré",
          "✓ Intégré",
          "✓ 32 (585 pts)",
          "Jouable"
        ]
      }
    },
    "compat": {
      "notes": {
        "ie3First": "Histoire jouée jusqu'au bout.",
        "ie3Next": "Même moteur, essayé moins longtemps : dis-nous ce qui ne va pas."
      },
      "needP": "Ta propre cartouche et un ordinateur sous Windows 10/11, Linux (Steam Deck compris) ou macOS. Le launcher construit le jeu à partir d'une copie de ta cartouche ; IE Recomp ne contient jamais de données du jeu. Pour Inazuma Eleven 3, il faut une copie déchiffrée de ta propre cartouche européenne."
    },
    "download": {
      "platforms": {
        "3": {
          "note": "Pas encore publié."
        }
      },
      "cartridgeText": "IE Recomp ne contient, n'héberge et ne télécharge jamais de fichier de jeu Nintendo DS ou 3DS. Tu dois fournir un fichier .nds (ou .3ds / .cci déchiffré pour Inazuma Eleven 3) copié depuis une cartouche qui t'appartient."
    },
    "guide": {
      "steps": {
        "0": {
          "bullets": {
            "1": "Pour Inazuma Eleven 3 (3DS) : un dump .3ds ou .cci déjà déchiffré depuis ta propre cartouche européenne — IE Recomp ne fournit aucune clé."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "0": {
          "items": {
            "2": {
              "a": "Jamais. IE Recomp ne contient aucune donnée de jeu, aucun visuel officiel de LEVEL-5 ni aucune clé de chiffrement, et n'en télécharge jamais. Tu dois copier ta propre cartouche physique (.nds, ou un dump .3ds / .cci déchiffré pour Inazuma Eleven 3) et la fournir localement au launcher."
            },
            "4": {
              "a": "Non. Inazuma Eleven: Victory Road est le nouveau jeu de LEVEL-5 et Inazuma Eleven Re son remake officiel. IE Recomp est un projet indépendant et non officiel créé par des fans pour recompiler les jeux Nintendo DS et 3DS d'origine depuis tes propres cartouches."
            },
            "5": {
              "a": "19 cartouches vérifiées (13 Nintendo DS + 6 Nintendo 3DS Europe) sont détectées automatiquement avec leurs étiquettes Région · Langue : Inazuma Eleven (5 DS : YEEF FR, YEEP EU-EN, YEEI IT, YEES ES et le japonais 2008 YEEJ en Aperçu), Inazuma Eleven 2 Tempête de Feu et Tempête de Glace (8 DS : BEEF/BEBF FR, BEEP/BEBP EU-EN, BEEI/BEBI IT, BEES/BEBS ES) et Inazuma Eleven 3 sur Nintendo 3DS Europe (6 éditions : Les Ogres attaquent ! AXGP/AXGZ, Feu Explosif AXBP/AXBZ, Foudre Céleste AXSP/AXSZ). La page Compatibilité les liste toutes."
            }
          }
        },
        "1": {
          "items": {
            "0": {
              "a": "Oui. Ouvre l'onglet Sauvegardes (ou clique sur Importer à l'accueil) pour importer un fichier .sav ou .dsv standard sur DS, ainsi que des sauvegardes ina3{O,B,S}_save.dat vérifiées (avec lecture réelle du résumé) pour Inazuma Eleven 3 (3DS). Avant chaque partie, le launcher conserve des copies de sécurité automatiques (jusqu'à 250 Mo, sauvegardes rapides comprises)."
            }
          }
        },
        "3": {
          "items": {
            "1": {
              "a": "Sur les jeux DS, la 3D est calculée par le processeur : dans Menu pause › Affichage, mets la résolution 3D sur ×2 (512 × 384) ou Auto, et « Images par seconde » sur « DS d’origine ». Sur Inazuma Eleven 3 (3DS), le rendu passe par le GPU en Vulkan, ou Metal sur Mac, net jusqu'à ×8."
            },
            "2": {
              "a": "Oui ! IE Recomp est référencé sur Decomp Buddy et RecompLauncher. Depuis le launcher 0.1.33, le jeu envoie ses succès à RecompLauncher, et 32 succès (585 pts) sont disponibles dans Inazuma Eleven 3 (3DS)."
            }
          }
        }
      }
    },
    "mods": {
      "howP": "Dans l'onglet Mods, clique sur « Installer un mod » ou glisse un dossier ou un .zip dans la fenêtre. IE Recomp gère les packs DS, patchs BPS, textures HD et traductions, ainsi que les packs de textures HD d'Inazuma Eleven 3 (3DS) (dossiers hd/textures/ et textures/, avec décompression automatique des archives .zip dans le launcher). Les mods activés sont numérotés dans leur ordre de chargement : en cas de conflit sur un fichier, le launcher le signale et te laisse les déplacer Plus tôt ou Plus tard.",
      "packs": {
        "0": {
          "text": "Remplace les textures basse définition par des packs communautaires plus nets au-delà de la résolution DS d'origine (×1), ou charge des packs Inazuma Eleven 3 (3DS) depuis hd/textures/ et textures/ (archives .zip décompressées automatiquement par le launcher)."
        }
      }
    },
    "discord": {
      "channels": {
        "0": {
          "text": "Toutes les nouveautés vérifiées du launcher, du moteur DS et du moteur 3DS."
        }
      }
    },
    "gamePages": {
      "ie3": {
        "lead": "Joue à Inazuma Eleven 3 avec ta propre cartouche 3DS européenne sous Windows, Linux et macOS, en 3D HD et écran large.",
        "points": {
          "3": {
            "text": "Avec la présence Discord et le résumé des sauvegardes dans le launcher."
          }
        },
        "faq": {
          "0": {
            "a": "Oui : ajoute ta propre cartouche européenne dans le launcher. Garde une copie de ta sauvegarde et dis-nous ce qui ne va pas."
          },
          "1": {
            "q": "Quelle version marche le mieux ?",
            "a": "Les trois versions sont reconnues. Les Ogres attaquent ! est celle dont l'histoire a été jouée le plus loin."
          }
        }
      }
    }
  },
};

export default next;
