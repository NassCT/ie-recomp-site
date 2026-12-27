// Release notes in this language, by release id (see src/data/releases.ts). Copy the player-facing
// bullets of the GitHub release body; **Bold** at the start of a bullet is its title.
import type { ReleaseNotes } from '../releases.ts';

const notes: ReleaseNotes = {
  'launcher-0.1.35': {
    added: [
      "**Inazuma Eleven 3 en RecompLauncher y Quiver**: *Fuego Explosivo*, *Rayo Celeste* y *¡La amenaza del Ogro!* ya tienen su propia entrada, con el kit de 3DS incluido en los archivos de Windows, Linux y macOS.",
    ],
    fixed: [
      "**Requisito de Linux**: el manifiesto de los catálogos pide ahora glibc 2.39, igual que los kits de juego incluidos, para avisar a los sistemas más antiguos antes de preparar el juego.",
      "**Preparación más segura en macOS**: las bibliotecas compartidas del motor se reemplazan copiando y renombrando en lugar de sobrescribirse en el sitio, lo que conserva las firmas de macOS.",
    ],
  },
  'launcher-0.1.33': {
    added: [
      "**Cinco cartuchos nuevos**: Inazuma Eleven (España), Inazuma Eleven 2 Tempesta di Fuoco y Bufera di Neve (Italia), e Inazuma Eleven 2 Tormenta de Fuego y Ventisca Eterna (España) ya se pueden jugar, cada uno con su mod de texto HD.",
      "**Inazuma Eleven (Japón) en vista previa**: ya se puede jugar el cartucho japonés. Sigue marcado como «Vista previa» hasta que se pruebe más; sus partidas guardadas aparecen en la lista, pero todavía no se pueden editar.",
      "**Inazuma Eleven 3 (3DS) en camino**: tu cartucho se reconoce y aparece como vista previa; el juego llegará pronto en su propia versión.",
      "**Español y alemán**: el lanzador y el menú de pausa ya están también en español y en alemán, seis idiomas en total.",
      "**Pantalla inferior en una segunda ventana**: el ajuste «Segunda ventana» abre la pantalla inferior en su propia ventana, para colocarla en otro monitor. F4 intercambia las dos pantallas.",
      "**Límite de 30 fps**: el juego muestra un fotograma de cada dos mientras el juego, el sonido y los controles mantienen toda su velocidad. Útil con herramientas de generación de fotogramas como Lossless Scaling.",
      "**Pantalla panorámica 16:10**: una nueva opción junto a 16:9 y 21:9. Automático la elige en pantallas con esa forma, como la Steam Deck.",
      "**Prueba de rendimiento**: un botón en la página Pantalla del menú de pausa mide las resoluciones 3D de ×1 a ×4 durante un minuto aproximadamente y recomienda la más alta que tu ordenador mantiene fluida.",
      "**Esquema de los controles**: la página Controles del menú de pausa muestra una DS. Haz clic en uno de sus botones y pulsa la tecla o el botón que quieras asignarle.",
      "**Logros en RecompLauncher**: el juego ahora envía sus logros a RecompLauncher.",
      "**Discord para Inazuma Eleven**: en todos los cartuchos de Inazuma Eleven, Discord muestra dónde estás, tu partido y su marcador en directo, como en Inazuma Eleven 2.",
      "**Editor de partidas guardadas para Inazuma Eleven**: las partidas guardadas europeas de Inazuma Eleven ya se pueden editar también: puntos, objetos, niveles y ajustes.",
      "**Técnicas en el editor de partidas guardadas**: cambia las seis técnicas aprendidas por cada jugador, en Inazuma Eleven e Inazuma Eleven 2.",
      "**El editor del juego en más cartuchos**: los cartuchos en inglés, italiano y español de Inazuma Eleven e Inazuma Eleven 2 ya tienen el editor del juego.",
      "**Mac en RecompLauncher y Quiver**: estos catálogos ya pueden instalar el juego en un Mac.",
      "**Imagen más nítida en Mac**: FXAA, SMAA y AMD FSR 1 ya funcionan también en Mac.",
    ],
    changed: [
      "**Títulos de los cartuchos**: cada juego muestra en grande el título original de su cartucho y, debajo y en pequeño, el nombre de esa edición en tu idioma cuando es distinto. La etiqueta región · idioma siempre es exacta, Ctrl K encuentra los dos nombres y cambiar de región nunca pasa de Firestorm a Blizzard.",
      "**Una pantalla panorámica más amplia**: los personajes en 3D de los lados de la imagen ya no desaparecen demasiado pronto, y los cartuchos europeos de Inazuma Eleven tienen la pantalla táctil ampliada y la bolsa en las bandas laterales.",
      "**3D más rápido a alta resolución**: desde 3D ×2, el 3D se dibuja en hasta cuatro núcleos del procesador; unas 2,6 veces más rápido en ×4.",
      "**Un lanzador más ligero**: solo lee las partes del cartucho que necesita y recuerda lo que ha encontrado, y las tareas largas ya no congelan su ventana.",
      "**Partidas de cada versión**: primero aparecen las partidas del cartucho en uso. Las creadas con otro cartucho (otra región, o Tormenta de Fuego en Ventisca Eterna) se agrupan en «Otras versiones» y solo se inician tras un aviso, con un botón «Jugar de todos modos». Al importar una partida de otro juego se indica su versión exacta. Importar una de esas partidas también pregunta antes, con « Importar de todos modos ». Ambas preguntas tienen la casilla « No volver a mostrar este mensaje »; Ajustes › Avanzado vuelve a activar la pregunta.",
      "**Ajustes para todos los juegos, o para un juego**: tus preferencias (controles, iconos de los botones, idioma, volumen, pantalla completa, sincronización vertical, pantalla panorámica, filtro de pantalla, tamaño de la ventana) ahora son las mismas en todos los juegos. Lo que depende de tu PC o del juego (resolución 3D, antialiasing, FSR, suavizado de texturas, fotogramas intermedios, motor de renderizado, límite de fotogramas, disposición de las pantallas) se guarda por juego, igual en todas sus versiones, para que un juego más exigente pueda tener un 3D más bajo. Cada ajuste lo indica: « Todos los juegos » o el nombre del juego.",
    ],
    fixed: [
      "**Elegir el cartucho**: cambiar rápido de un cartucho a otro, por ejemplo Tempête de Feu → Tempête de Glace → Tempête de Feu, a veces acababa en el equivocado. El cartucho que eliges es ahora siempre el que se muestra y se juega.",
      "**Chasquidos en el sonido** cuando el juego recuperaba el retraso tras un momento exigente, y un retraso del sonido más largo al arrancar.",
      "**Carpetas con acentos** (Windows): el juego funciona cuando el nombre de su carpeta tiene letras acentuadas o japonesas.",
      "**Pantallas de 120 a 240 Hz**: la imagen sigue fluida, sin cortes de imagen.",
      "**Muchas correcciones de estabilidad** en el juego y en el lanzador: memoria, sonido, tareas en segundo plano e imagen.",
    ],
  },
  'kitDs-0.1.64': {
    changed: [
      "**Aviso cuando tu PC no puede**: por encima de ×2, si las imágenes llegan tarde o el sonido se corta un rato, el juego lo avisa una vez y el menú de pausa propone una resolución 3D más baja. Nada cambia sin tu elección.",
      "**Rebobinado más ligero**: con la 3D alta conserva sus 30 segundos y cuesta mucho menos.",
    ],
    fixed: [
      "**La bolsa en pantalla panorámica**: un solo toque vuelve a abrir el menú después de arrastrar la bolsa al borde de la pantalla.",
      "**Windows: el juego vuelve a prepararse con el launcher 0.1.32**: el kit 0.1.63 pedía dos bibliotecas de Windows que el launcher 0.1.32 no enlaza, y la preparación se detenía. Ahora se cargan durante la partida.",
    ],
  },
};

export default notes;
