// Original 24 × 24 line icons, drawn for this site (no icon font, no CDN). "discord" is filled, as in the launcher.
const ICONS = {
  "download": "<path d=\"M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 18.5h16\"/>",
  "github": "<path d=\"M9 19c-4.5 1.4-4.5-2.3-6.3-2.8m12.6 5.6v-3.5a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.3a4.9 4.9 0 0 0-1.3-3.4 4.6 4.6 0 0 0-.1-3.4s-1.1-.3-3.5 1.3a12.1 12.1 0 0 0-6.4 0C6.6 2.6 5.5 2.9 5.5 2.9a4.6 4.6 0 0 0-.1 3.4 4.9 4.9 0 0 0-1.3 3.4c0 4.9 3 6 5.8 6.3a3 3 0 0 0-.8 2.3v3.5\"/>",
  "discord": "<path fill=\"currentColor\" stroke=\"none\" fill-rule=\"evenodd\" d=\"M5 5.5c2-1.2 4-1.8 5-2l.6 1.2h2.8l.6-1.2c1 .2 3 .8 5 2 2 3 3 7 2.8 11.5-1.8 1.4-3.6 2.2-5.2 2.6l-1.2-1.8c.8-.3 1.5-.7 2.1-1.1l-.5-.4c-3.4 1.6-7.6 1.6-11 0l-.5.4c.6.4 1.3.8 2.1 1.1l-1.2 1.8C5.2 19.2 3.4 18.4 1.6 17 1.4 12.5 3 8.5 5 5.5zM6.1 12.2a2.3 2.6 0 1 0 4.6 0a2.3 2.6 0 1 0-4.6 0zM13.3 12.2a2.3 2.6 0 1 0 4.6 0a2.3 2.6 0 1 0-4.6 0z\"/>",
  "book": "<path d=\"M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z\"/><path d=\"M4 18.5A2.5 2.5 0 0 1 6.5 16H20\"/>",
  "gamepad": "<rect x=\"2.5\" y=\"7\" width=\"19\" height=\"10.5\" rx=\"4.5\"/><path d=\"M7 10.5v4M5 12.5h4M15.5 11.2h.01M17.8 13.5h.01\"/>",
  "monitor": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/>",
  "widescreen": "<rect x=\"2\" y=\"5.5\" width=\"20\" height=\"13\" rx=\"2\"/><path d=\"M6 12l2.5-2.5M6 12l2.5 2.5M18 12l-2.5-2.5M18 12l-2.5 2.5\"/>",
  "bolt": "<path d=\"M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z\"/>",
  "sliders": "<path d=\"M4 7h4m4 0h8M4 12h10m4 0h2M4 17h6m4 0h6\"/><circle cx=\"10\" cy=\"7\" r=\"2\"/><circle cx=\"16\" cy=\"12\" r=\"2\"/><circle cx=\"12\" cy=\"17\" r=\"2\"/>",
  "trophy": "<path d=\"M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H5a2 2 0 0 0 0 4h3M16 6h3a2 2 0 0 1 0 4h-3M12 13v4M9 20h6M10 17h4\"/>",
  "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18\"/>",
  "shield": "<path d=\"M12 3l7.5 3v6c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6L12 3z\"/><path d=\"M9.2 12.2l2 2 3.8-4\"/>",
  "cpu": "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/><rect x=\"9.5\" y=\"9.5\" width=\"5\" height=\"5\" rx=\"0.5\"/><path d=\"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4\"/>",
  "layers": "<path d=\"M12 3l9 4.8-9 4.8-9-4.8L12 3z\"/><path d=\"M3 12.5l9 4.8 9-4.8M3 17l9 4.8 9-4.8\"/>",
  "puzzle": "<path d=\"M10 3.5a2 2 0 1 1 4 0V6h4a2 2 0 0 1 2 2v3.5h-2a2 2 0 1 0 0 4h2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3.5h2a2 2 0 1 0 0-4H4V8a2 2 0 0 1 2-2h4V3.5z\"/>",
  "windows": "<path d=\"M3.5 5.5l7.5-1.2v7.2H3.5zm8.8-1.4L20.5 3v8.5h-8.2zM3.5 12.8H11v7.2l-7.5-1.2zm8.8 0h8.2V21l-8.2-1.1z\"/>",
  "terminal": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7.5 9.5l3 2.5-3 2.5M12.5 14.5h4\"/>",
  "apple": "<path d=\"M15.5 12.6c0-2 1.6-3 1.7-3.1a3.6 3.6 0 0 0-2.9-1.5c-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2 1 0 1.4-.6 2.6-.6 1.2 0 1.5.6 2.6.6 1.1 0 1.8-1 2.4-2a8.4 8.4 0 0 0 1.1-2.3 3.4 3.4 0 0 1-2.1-3.1z\"/><path d=\"M14 5.8a3.2 3.2 0 0 0 .8-2.3 3.3 3.3 0 0 0-2.2 1.1 3.1 3.1 0 0 0-.8 2.2 2.8 2.8 0 0 0 2.2-1z\"/>",
  "smartphone": "<rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"19\" rx=\"2.5\"/><path d=\"M10.5 18.5h3\"/>",
  "check": "<path d=\"M5 12.5l4.2 4.2L19 7\"/>",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/>",
  "wrench": "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-.7-.7-2.1 2.1-2.5z\"/>",
  "menu": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>",
  "close": "<path d=\"M6 6l12 12M18 6L6 18\"/>",
  "chevron": "<path d=\"M6.5 9.5L12 15l5.5-5.5\"/>",
  "external": "<path d=\"M14 4h6v6M10 14L20 4M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6\"/>",
  "alert": "<path d=\"M12 3.5L2.8 19.5h18.4L12 3.5z\"/><path d=\"M12 9.5v4.5M12 17h.01\"/>",
  "lock": "<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10.5V7.5a4 4 0 0 1 8 0v3\"/>",
  "copy": "<rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1\"/>",
  "scale": "<path d=\"M12 3v17M5 20h14M6 7h12M6 7l-2.5 6h5L6 7zm12 0l-2.5 6h5L18 7z\"/>",
  "heart": "<path d=\"M12 20.5s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.2-7.5 10.2z\"/>",
  "arrow-right": "<path d=\"M5 12h14m-5-5l5 5-5 5\"/>",
  "cartridge": "<path d=\"M5 4h11l3 3v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4z\"/><rect x=\"8\" y=\"10\" width=\"8\" height=\"7\" rx=\"1\"/>",
  "search": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/>",
  "star": "<path d=\"M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z\"/>",
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = 'ic' }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}
