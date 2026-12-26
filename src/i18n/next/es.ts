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
          "title": "Resolución 3D hasta ×8",
          "text": "Renderiza desde DS original (256 × 192) hasta 2048 × 1536 o Automático, con SMAA, filtrado de texturas y texto HD."
        },
        "2": {
          "title": "Fluido, a tu ritmo",
          "text": "60 imágenes por segundo o «Ilimitado», avance rápido, rebobinado, guardados rápidos, y partidos en Normal, Difícil o Experto."
        },
        "4": {
          "title": "Editores, mods y Randomizer",
          "text": "Edita tus partidas con copias de seguridad, cambia jugadores, equipos y tiendas, mezcla el juego con el Randomizer, o juega contra el equipo de un amigo sin internet."
        },
        "5": {
          "title": "Logros, clima y regalos de Nintendo",
          "text": "Logros para cada partida, nieve, lluvia o noche en los juegos de DS, y los antiguos regalos en línea de Nintendo de vuelta, sin conexión."
        },
        "6": {
          "text": "Seis idiomas (español, inglés, francés, italiano, alemán, japonés) en el lanzador, el menú de pausa, las guías y el sitio, y además menús en portugués (Brasil) y polaco traducidos por jugadores."
        }
      },
      "lead": "IE Recomp traduce una sola vez el código de tu cartucho de Nintendo DS a C++ nativo para tu ordenador: 3D nítido hasta ×8, pantalla panorámica 16:9 y 21:9, 60 fps, mando, mods y editor integrado. Gratis, código abierto MIT y sin datos del juego."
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
          "3": "✓ Hasta ×8"
        },
        "1": {
          "3": "✓ Hasta ×8"
        }
      }
    },
    "guide": {
      "steps": {
        "3": {
          "bullets": {
            "0": "La resolución 3D empieza en Automático y llega hasta ×8 (2048 × 1536)."
          }
        }
      },
      "trouble": {
        "1": {
          "a": "El 3D se calcula en el procesador y cuesta mucho más cuanto más grande es. Pon la resolución 3D en ×2 o Automático e «Imágenes por segundo» en «DS original» en Menú de pausa › Pantalla."
        }
      }
    },
    "gamePages": {
      "ie1": {
        "points": {
          "1": {
            "text": "Desde la imagen original de la DS hasta ×8, con el 3D a 60 fps como opción."
          }
        }
      },
      "ie2": {
        "points": {
          "1": {
            "text": "Los partidos y las supertécnicas llenan la pantalla en 16:9 o 21:9, con 3D hasta ×8."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "3": {
          "items": {
            "1": {
              "a": "En los juegos de DS el 3D se calcula en el procesador: en Menú de pausa › Pantalla, pon la resolución 3D en ×2 (512 × 384) o Automático e «Imágenes por segundo» en «DS original». En el futuro Inazuma Eleven 3 (3DS), el 3D corre en la GPU con Vulkan, o Metal en Mac, en ×2 o ×4 nítido."
            }
          }
        }
      }
    }
  },
  ie3: typeof __NEXT_IE3__ !== 'undefined' && !__NEXT_IE3__ ? {} : {
    "seo": {
      "ie3": {
        "title": "Inazuma Eleven 3 en PC (3DS) — IE Recomp",
        "description": "Inazuma Eleven 3 en PC, con tu cartucho 3DS europeo: 3D HD, panorámico, guardados rápidos, logros. Gratis y de código abierto."
      },
      "compat": {
        "description": "¿Funciona tu cartucho en PC? Inazuma Eleven, Inazuma Eleven 2 (DS) e Inazuma Eleven 3 (3DS) se juegan con IE Recomp."
      }
    },
    "home": {
      "compare": {
        "scenes": {
          "2": {
            "caption": "Inazuma Eleven 3: ¡La amenaza del Ogro!: 3D HD nativo y pantalla panorámica 16:9."
          }
        }
      },
      "ie3": {
        "h": "Inazuma Eleven 3 ya está aquí",
        "p": "Nuestro motor 3DS de código abierto ejecuta Inazuma Eleven 3 de forma nativa en PC, con el menú de pausa y las comodidades de los juegos de DS. La historia de ¡La amenaza del Ogro! se ha jugado hasta el final; Fuego Explosivo y Rayo Celeste se han probado menos tiempo.",
        "points": [
          "Jugable",
          "Seis cartuchos europeos",
          "Volcado .3ds / .cci descifrado de tu cartucho"
        ]
      },
      "gamesPreview": {
        "2": {
          "status": "Jugable",
          "desc": "3D HD nítido, panorámico, guardados rápidos, rebobinado, partidos sin ratón y 32 logros."
        }
      }
    },
    "games": {
      "cards": {
        "2": {
          "status": "Jugable",
          "summary": "Funciona con ie-recomp-engine-3ds, nuestro motor MIT para Nintendo 3DS. Necesitas un volcado .3ds / .cci descifrado de tu propio cartucho europeo. Ofrece 3D HD nítido (de ×2 a ×8), pantalla panorámica, guardados rápidos y rebobinado, 32 logros, estado de Discord y el resumen de tus partidas en el lanzador."
        }
      },
      "gallery": {
        "2": {
          "title": "IE3 3DS"
        }
      },
      "matrixRows": {
        "2": [
          "Inazuma Eleven 3 (6 cartuchos EU)",
          "Nintendo 3DS",
          "✓ Auto / 16:9 / 21:9",
          "✓ Hasta ×8",
          "✓ Integrado",
          "✓ Integrado",
          "✓ 32 (585 pts)",
          "Jugable"
        ]
      }
    },
    "compat": {
      "notes": {
        "ie3First": "Historia jugada hasta el final.",
        "ie3Next": "El mismo motor, probada menos tiempo: dinos qué falla."
      },
      "needP": "Tu propio cartucho y un ordenador con Windows 10/11, Linux (Steam Deck incluida) o macOS. El lanzador crea el juego a partir de una copia de tu cartucho; IE Recomp nunca incluye datos del juego. Para Inazuma Eleven 3 hace falta una copia descifrada de tu propio cartucho europeo."
    },
    "download": {
      "platforms": {
        "3": {
          "note": "Aún no publicada."
        }
      },
      "cartridgeText": "IE Recomp nunca incluye, aloja ni descarga archivos de juegos de Nintendo DS o 3DS. Debes aportar un archivo .nds (o .3ds / .cci descifrado para Inazuma Eleven 3) volcado desde un cartucho de tu propiedad."
    },
    "guide": {
      "steps": {
        "0": {
          "bullets": {
            "1": "Para Inazuma Eleven 3 (3DS): un volcado .3ds o .cci ya descifrado de tu cartucho europeo — IE Recomp nunca incluye claves."
          }
        }
      }
    },
    "faq": {
      "groups": {
        "0": {
          "items": {
            "2": {
              "a": "Nunca. IE Recomp no contiene datos del juego, arte oficial de LEVEL-5 ni claves de descifrado, y jamás descarga archivos del juego. Debes volcar tu propio cartucho físico (.nds o un volcado .3ds / .cci descifrado para Inazuma Eleven 3) y dárselo localmente al lanzador."
            },
            "4": {
              "a": "No. Inazuma Eleven: Victory Road es el nuevo juego de LEVEL-5 e Inazuma Eleven Re es su remake oficial. IE Recomp es un proyecto independiente y no oficial de fans que recompila los juegos originales de Nintendo DS y 3DS desde tus propios cartuchos."
            },
            "5": {
              "a": "Se detectan automáticamente 19 cartuchos verificados (13 de Nintendo DS + 6 de Nintendo 3DS Europa) con etiquetas Región · Idioma: Inazuma Eleven (5 DS: YEEF FR, YEEP EU-EN, YEEI IT, YEES ES y el japonés 2008 YEEJ en Vista previa), Inazuma Eleven 2 Tormenta de Fuego y Ventisca Eterna (8 DS: BEEF/BEBF FR, BEEP/BEBP EU-EN, BEEI/BEBI IT, BEES/BEBS ES) e Inazuma Eleven 3 en Nintendo 3DS Europa (6 ediciones: ¡La amenaza del Ogro! AXGP/AXGZ, Fuego Explosivo AXBP/AXBZ, Rayo Celeste AXSP/AXSZ). La página Compatibilidad los muestra todos."
            }
          }
        },
        "1": {
          "items": {
            "0": {
              "a": "Sí. Abre la pestaña Partidas (o pulsa Importar en el inicio) para cargar archivos .sav o .dsv estándar de DS, y partidas ina3{O,B,S}_save.dat validadas (con lectura real del resumen) para Inazuma Eleven 3 (3DS). Antes de cada sesión, el lanzador guarda copias de seguridad automáticas (hasta 250 MB, incluidos guardados rápidos)."
            }
          }
        },
        "3": {
          "items": {
            "1": {
              "a": "En los juegos de DS el 3D se calcula en el procesador: en Menú de pausa › Pantalla, pon la resolución 3D en ×2 (512 × 384) o Automático e «Imágenes por segundo» en «DS original». En Inazuma Eleven 3 (3DS), el 3D corre en la GPU con Vulkan, o Metal en Mac, nítido hasta ×8."
            },
            "2": {
              "a": "¡Sí! IE Recomp aparece en Decomp Buddy y RecompLauncher. Desde el lanzador 0.1.33 el juego envía sus logros a RecompLauncher, y 32 logros (585 pts) ya están en Inazuma Eleven 3 (3DS)."
            }
          }
        }
      }
    },
    "mods": {
      "howP": "Abre la pestaña Mods, pulsa «Instalar un mod» o arrastra una carpeta o archivo .zip a la ventana. IE Recomp admite paquetes DS, parches BPS, texturas HD y traducciones, además de paquetes de texturas HD para Inazuma Eleven 3 (3DS) (carpetas hd/textures/ y textures/, con descompresión automática de archivos .zip en el lanzador). Los mods activos se numeran por orden de carga: si dos mods modifican el mismo archivo, el lanzador marca el conflicto y te deja moverlos Antes o Después.",
      "packs": {
        "0": {
          "text": "Sustituye las texturas originales por paquetes comunitarios nítidos por encima de DS original (×1), o carga paquetes de Inazuma Eleven 3 (3DS) en hd/textures/ y textures/ (los archivos .zip se descomprimen automáticamente en el lanzador)."
        }
      }
    },
    "discord": {
      "channels": {
        "0": {
          "text": "Novedades verificadas del lanzador, el motor DS y el motor 3DS."
        }
      }
    },
    "gamePages": {
      "ie3": {
        "lead": "Juega a Inazuma Eleven 3 con tu cartucho 3DS europeo en Windows, Linux y macOS, en 3D HD y panorámico.",
        "points": {
          "3": {
            "text": "Con el estado de Discord y el resumen de partidas en el lanzador."
          }
        },
        "faq": {
          "0": {
            "a": "Sí: añade tu cartucho europeo al lanzador. Guarda una copia de tu partida y dinos qué falla."
          },
          "1": {
            "q": "¿Qué edición funciona mejor?",
            "a": "Se reconocen las tres ediciones. ¡La amenaza del Ogro! es la que más lejos se ha jugado."
          }
        }
      }
    }
  },
};

export default next;
