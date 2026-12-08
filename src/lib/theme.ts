// Light or dark: "system" follows the phone; a choice made in the app is kept in a cookie, so the server can draw the
// page in the right colours from the first frame (no flash of the wrong theme).
export type Theme = "system" | "light" | "dark";
export const THEME_COOKIE = "cashew_theme";
export const asTheme = (v: string | null | undefined): Theme => (v === "light" || v === "dark" ? v : "system");
/** The browser bar / status bar colour for each look; matches --bg in globals.css. */
export const BAR = { light: "#F2F2F7", dark: "#000000" } as const;
