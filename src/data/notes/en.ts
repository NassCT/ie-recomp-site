// Release notes in this language, by release id (see src/data/releases.ts). Copy the player-facing
// bullets of the GitHub release body; **Bold** at the start of a bullet is its title.
import type { ReleaseNotes } from '../releases.ts';

const notes: ReleaseNotes = {
  'launcher-0.1.35': {
    added: [
      "**Inazuma Eleven 3 in RecompLauncher and Quiver**: *Bomb Blast*, *Lightning Bolt* and *Team Ogre Attacks!* now have their own entries, with the 3DS kit included in the Windows, Linux and macOS archives.",
    ],
    fixed: [
      "**Linux system requirement**: the catalog manifest now asks for glibc 2.39, matching the included game kits so older systems are warned before setup.",
      "**Safer game preparation on macOS**: shared runtime libraries are replaced by copy-then-rename instead of being overwritten in place, keeping macOS signatures intact.",
    ],
  },
  'launcher-0.1.33': {
    added: [
      "**Five new cartridges**: Inazuma Eleven (Spain), Inazuma Eleven 2 Tempesta di Fuoco and Bufera di Neve (Italy), and Inazuma Eleven 2 Tormenta de Fuego and Ventisca Eterna (Spain) can now be played, each with its HD text mod.",
      "**Inazuma Eleven (Japan) as a preview**: the Japanese cartridge can now be played. It stays labelled \"Preview\" until it has been tested further; its saves are listed but cannot be edited yet.",
      "**Inazuma Eleven 3 (3DS) on its way**: your cartridge is recognised and shown as a preview; the game arrives in its own release soon.",
      "**Spanish and German**: the launcher and the pause menu are now in Spanish and German too, six languages in all.",
      "**Bottom screen in a second window**: the \"Second window\" setting opens the bottom screen in its own window, to place on another monitor. F4 swaps the two screens.",
      "**30 fps cap**: the game shows one picture in two while the game, its sound and its controls keep their full speed. Useful with frame generation tools such as Lossless Scaling.",
      "**16:10 widescreen**: a new choice next to 16:9 and 21:9. Auto picks it on screens of that shape, like the Steam Deck.",
      "**Performance test**: a button in the pause menu's Display page measures the 3D resolutions from ×1 to ×4 for about a minute and recommends the highest one your PC keeps smooth.",
      "**Controls diagram**: the pause menu's Controls page shows a DS. Click a button on it, then press the key or button to bind.",
      "**Achievements in RecompLauncher**: the game now sends its achievements to RecompLauncher.",
      "**Discord for Inazuma Eleven**: on every Inazuma Eleven cartridge, Discord shows where you are, your match and its live score, as for Inazuma Eleven 2.",
      "**Save editor for Inazuma Eleven**: European Inazuma Eleven saves can now be edited too: points, items, levels and settings.",
      "**Techniques in the save editor**: change the six techniques each player has learnt, in Inazuma Eleven and Inazuma Eleven 2.",
      "**Game editor on more cartridges**: the English, Italian and Spanish cartridges of Inazuma Eleven and Inazuma Eleven 2 now have the game editor.",
      "**Mac in RecompLauncher and Quiver**: these catalogs can now install the game on a Mac.",
      "**Sharper picture on Mac**: FXAA, SMAA and AMD FSR 1 now work on Mac too.",
    ],
    changed: [
      "**Cartridge titles**: each game shows its cartridge's original title in large type, with the name of that edition in your language in small type below when it differs. The region · language label is always exact, Ctrl K finds both names, and changing region never swaps Firestorm and Blizzard.",
      "**Wider widescreen**: 3D characters at the sides of the picture no longer disappear too early, and the European Inazuma Eleven cartridges get the wide touch screen and the bag in the side bands.",
      "**Faster 3D at a high resolution**: from 3D ×2, the 3D is drawn on up to four processor cores; about 2.6 times faster at ×4.",
      "**A lighter launcher**: it reads only the parts of a cartridge it needs and remembers what it found, and long tasks no longer freeze its window.",
      "**Saves of each version**: the saves of the cartridge played come first. Those made with another cartridge (another region, or Firestorm under Blizzard) are listed under \"Other versions\" and only start after a warning, with a \"Play anyway\" button. Importing a save of another game names its exact version. Importing one asks first too, with “Import anyway”. Both questions have a “Don't show this message again” box; Settings › Advanced turns the question back on.",
      "**Settings for every game, or for one game**: your preferences (controls, button icons, language, volume, fullscreen, vsync, widescreen, screen filter, window size) are now the same in every game. What depends on your PC or the game (3D resolution, anti-aliasing, FSR, texture smoothing, frames in between, renderer, frame cap, screen layout) is kept per game, the same in all its versions, so a heavier game can keep a lower 3D resolution. Each setting says which: “All games” or the game's name.",
    ],
    fixed: [
      "**Choosing a cartridge**: switching quickly between cartridges, for example Tempête de Feu → Tempête de Glace → Tempête de Feu, sometimes ended on the wrong one. The cartridge you choose is now always the one shown and played.",
      "**Clicks in the sound** when the game caught up after a busy moment, and a longer sound delay at start.",
      "**Folders with accents** (Windows): the game works when its folder name has accented or Japanese letters.",
      "**Screens at 120 to 240 Hz**: the picture stays smooth, without tearing.",
      "**Many stability fixes** in the game and the launcher: memory, sound, background tasks and picture.",
    ],
  },
  'kitDs-0.1.64': {
    changed: [
      "**Warning when your PC can't keep up**: at a 3D resolution above ×2, if frames come late or the sound cuts out for a while, the game says so once and the pause menu offers a lower resolution. Nothing changes unless you choose it.",
      "**Lighter rewind**: at high 3D resolutions, rewind keeps its full 30 seconds and costs much less.",
    ],
    fixed: [
      "**The bag in widescreen**: one tap opens the menu again after the bag was dragged to the edge of the screen.",
      "**Windows: the game builds again with launcher 0.1.32**: kit 0.1.63 needed two Windows libraries that launcher 0.1.32 doesn't link, so the preparation stopped. They are now loaded while the game runs.",
    ],
  },
};

export default notes;
