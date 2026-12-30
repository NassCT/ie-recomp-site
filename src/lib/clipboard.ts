/** Clipboard APIs can be unavailable or denied (e.g. on a local preview). Never claim a copy
 * succeeded before the browser actually confirms it. */
export async function copyText(clipboard: Pick<Clipboard, 'writeText'> | undefined, text: string): Promise<boolean> {
  try {
    if (!clipboard) return false;
    await clipboard.writeText(text);
    return true;
  } catch { return false; }
}
