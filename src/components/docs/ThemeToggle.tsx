"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md";
}

export function ThemeToggle({ className, size = "md" }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("theme") || localStorage.getItem("ssds-theme");
    const dark =
      saved === "dark" ||
      (!saved && document.documentElement.classList.contains("dark"));

    if (dark) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === "theme" || e.key === "ssds-theme") {
        const nextDark = e.newValue === "dark";
        setIsDark(nextDark);
        document.documentElement.classList.toggle("dark", nextDark);
      }
    };

    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      setIsDark(detail === "dark");
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("ttdk-theme-change", onCustom);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("ttdk-theme-change", onCustom);
    };
  }, []);

  if (!mounted) {
    return (
      <div
        className={cn(
          "w-8 h-8 rounded-xl bg-slate-100 dark:bg-zinc-800 border border-slate-200/80 dark:border-zinc-800 animate-pulse shrink-0",
          size === "sm" && "w-7 h-7",
          className
        )}
        aria-hidden="true"
      />
    );
  }

  const toggle = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    const value = nextDark ? "dark" : "light";
    if (nextDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.documentElement.setAttribute("data-theme", value);
    document.documentElement.style.colorScheme = value;
    localStorage.setItem("theme", value);
    localStorage.setItem("ssds-theme", value);
    window.dispatchEvent(new CustomEvent("ttdk-theme-change", { detail: value }));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "h-8 w-8 rounded-xl border border-slate-200/80 dark:border-[#2e2d3b] bg-slate-100 dark:bg-[#201f28] text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-[#272633] transition-all duration-200 cursor-pointer flex items-center justify-center shrink-0 active:scale-95 shadow-xs",
        size === "sm" && "h-7 w-7",
        className
      )}
      aria-label={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
      title={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
    >
      {isDark ? (
        <Sun
          size={16}
          className="text-amber-400 hover:text-amber-300 transition-transform duration-300 rotate-0 hover:rotate-45"
        />
      ) : (
        <Moon
          size={15}
          className="text-slate-600 hover:text-slate-900 transition-transform duration-300 -rotate-12 hover:rotate-0"
        />
      )}
    </button>
  );
}
