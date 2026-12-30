/** Maps the colours in data.json to the CSS variables the styles use. */
export function themeVariables(theme) {
  return {
    "--ink": theme.ink,
    "--paper": theme.paper,
    "--surface": theme.surface,
    "--line": theme.line,
    "--mute": theme.muted,
    "--lumen": theme.accent,
    "--accent-text": theme.accentText,
    "--contact-background": theme.contactBackground,
  };
}
