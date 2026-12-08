"use client";
import { useEffect, useState } from "react";
import { BAR, THEME_COOKIE, type Theme } from "@/lib/theme";
import { Icon } from "./icons";

const dark = () => typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;

/** Puts a theme on the page straight away and remembers it for a year. */
function apply(t: Theme) {
  const root = document.documentElement;
  if (t === "system") delete root.dataset.theme;
  else root.dataset.theme = t;
  document.cookie = `${THEME_COOKIE}=${t}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  const shown = t === "system" ? (dark() ? "dark" : "light") : t;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
    m.setAttribute("content", BAR[shown]);
    m.removeAttribute("media");
  });
  window.dispatchEvent(new CustomEvent("cashew-theme", { detail: t }));
}

/** The theme in force now, and a way to change it, kept in step across every switch on the page. */
function useTheme(initial: Theme): [Theme, "light" | "dark", (t: Theme) => void] {
  const [theme, setTheme] = useState(initial);
  const [sysDark, setSysDark] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setSysDark(mq.matches);
    const onSys = () => setSysDark(mq.matches);
    const onPick = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    mq.addEventListener("change", onSys);
    window.addEventListener("cashew-theme", onPick);
    return () => { mq.removeEventListener("change", onSys); window.removeEventListener("cashew-theme", onPick); };
  }, []);
  const shown = theme === "system" ? (sysDark ? "dark" : "light") : theme;
  return [theme, shown, apply];
}

/** One tap swaps light and dark. */
export function ThemeToggle({ initial, className = "" }: { initial: Theme; className?: string }) {
  const [, shown, set] = useTheme(initial);
  const next = shown === "dark" ? "light" : "dark";
  return (
    <button type="button" onClick={() => set(next)} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}
      className={`grid size-9 flex-none cursor-pointer place-items-center rounded-full border-0 bg-subtle text-ink active:opacity-60 [&_svg]:size-5 ${className}`}>
      <Icon name={shown === "dark" ? "sun" : "moon"} />
    </button>
  );
}

/** On the settings pages: Automatic (follow the phone), Light or Dark. */
export function ThemePicker({ initial }: { initial: Theme }) {
  const [theme, , set] = useTheme(initial);
  const opts: [Theme, string][] = [["system", "Automatic"], ["light", "Light"], ["dark", "Dark"]];
  return (
    <div className="card mt-6 grid max-w-[560px] gap-3">
      <div className="section-title">Appearance</div>
      <div className="seg" role="group" aria-label="Appearance">
        {opts.map(([v, label]) => (
          <button key={v} type="button" aria-pressed={theme === v} onClick={() => set(v)}>{label}</button>
        ))}
      </div>
      <p className="caption m-0">Automatic follows your phone&apos;s setting.</p>
    </div>
  );
}
