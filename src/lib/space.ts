import "server-only";
import { cookies, headers } from "next/headers";
import { asSpace, SPACE_COOKIE, SPACE_HEADER, type Space } from "./apps";
import { asTheme, THEME_COOKIE, type Theme } from "./theme";

/** The app this request is being shown in, as the proxy worked it out. */
export async function currentSpace(): Promise<Space> {
  const [h, c] = await Promise.all([headers(), cookies()]);
  return asSpace(h.get(SPACE_HEADER) ?? c.get(SPACE_COOKIE)?.value);
}

/** The light/dark choice saved on this device, or "system". */
export async function currentTheme(): Promise<Theme> {
  return asTheme((await cookies()).get(THEME_COOKIE)?.value);
}
