"use client";

import { useEffect, useState } from "react";

export const LIGHT_THEME = "light-plus";
export const DARK_THEME = "github-dark-default";

const htmlCache = new Map<string, string>();
let shikiModulePromise: Promise<typeof import("shiki")> | null = null;

function normalizeLang(lang = "tsx"): string {
  const normalized = (lang || "tsx").toLowerCase().trim();
  switch (normalized) {
    case "react":
      return "tsx";
    case "tailwind":
      return "html";
    case "typescript":
      return "ts";
    case "javascript":
      return "js";
    case "sh":
    case "shell":
      return "bash";
    case "yml":
      return "yaml";
    default:
      return normalized;
  }
}

function resolveShikiTheme(theme = "auto"): string {
  if (theme === "dark" || theme === DARK_THEME) return DARK_THEME;
  if (theme === "light" || theme === LIGHT_THEME) return LIGHT_THEME;
  if (typeof document !== "undefined" && document.documentElement.classList.contains("dark")) {
    return DARK_THEME;
  }
  return LIGHT_THEME;
}

export async function highlightCode(
  code: string,
  lang = "tsx",
  theme = "auto"
): Promise<string> {
  const normalizedLang = normalizeLang(lang);
  const shikiTheme = resolveShikiTheme(theme);
  const cacheKey = `${shikiTheme}:${normalizedLang}:${code}`;
  const cached = htmlCache.get(cacheKey);
  if (cached) return cached;

  if (!shikiModulePromise) {
    shikiModulePromise = import("shiki");
  }
  const { codeToHtml } = await shikiModulePromise;
  const fallbackLangs = Array.from(new Set([normalizedLang, "tsx", "text"]));

  for (const l of fallbackLangs) {
    try {
      const html = await codeToHtml(code, { lang: l, theme: shikiTheme });
      htmlCache.set(cacheKey, html);
      return html;
    } catch {
      // try fallback language
    }
  }
  return "";
}

export function useThemeMode(): "light" | "dark" {
  const [mode, setMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const sync = () => {
      setMode(document.documentElement.classList.contains("dark") ? "dark" : "light");
    };
    sync();

    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      setMode(detail === "dark" ? "dark" : "light");
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === "theme" || e.key === "ssds-theme") {
        setMode(e.newValue === "dark" ? "dark" : "light");
      }
    };

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("ttdk-theme-change", onThemeChange);
    window.addEventListener("storage", onStorage);
    return () => {
      observer.disconnect();
      window.removeEventListener("ttdk-theme-change", onThemeChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return mode;
}
