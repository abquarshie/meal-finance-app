import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/Toaster";
import { APPS } from "@/lib/apps";
import { currentSpace, currentTheme } from "@/lib/space";
import { BAR } from "@/lib/theme";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const app = APPS[await currentSpace()];
  return {
    title: { default: app.name, template: `%s · ${app.name}` },
    description: app.tagline,
    applicationName: app.name,
    manifest: app.manifest,
    icons: { icon: { url: app.icon, type: "image/svg+xml" }, apple: app.apple },
    appleWebApp: { capable: true, title: app.name, statusBarStyle: "default" },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const theme = await currentTheme();
  return {
    width: "device-width", initialScale: 1, viewportFit: "cover",
    themeColor: theme === "system"
      ? [{ media: "(prefers-color-scheme: light)", color: BAR.light }, { media: "(prefers-color-scheme: dark)", color: BAR.dark }]
      : BAR[theme],
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = await currentTheme();
  return (
    <html lang="en-GB" data-theme={theme === "system" ? undefined : theme} suppressHydrationWarning>
      <body><Toaster>{children}</Toaster></body>
    </html>
  );
}
