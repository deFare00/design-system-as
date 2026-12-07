"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { DARK_THEME, highlightCode, LIGHT_THEME, useThemeMode } from "@/lib/shiki";

const renderedCache = new Map<string, string>();

interface CodeBlockProps {
  code?: string;
  children?: React.ReactNode;
  lang?: string;
  language?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function CodeBlock({
  code,
  children,
  lang,
  language,
  className = "",
  style,
}: CodeBlockProps) {
  const source = code ?? (typeof children === "string" ? children : "") ?? "";
  const resolvedLang = (lang ?? language ?? "tsx").toLowerCase();
  const shikiTheme = useThemeMode() === "dark" ? DARK_THEME : LIGHT_THEME;
  const cacheKey = `${shikiTheme}:${resolvedLang}:${source}`;

  const cached = renderedCache.get(cacheKey);
  const [state, setState] = useState({ key: cacheKey, html: "" });
  const html = cached ?? (state.key === cacheKey ? state.html : "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!source || renderedCache.has(cacheKey)) return;
    let active = true;
    highlightCode(source, resolvedLang, shikiTheme).then((out) => {
      if (out && out.includes("<span")) {
        renderedCache.set(cacheKey, out);
      }
      if (active) {
        setState({ key: cacheKey, html: out });
      }
    });
    return () => {
      active = false;
    };
  }, [source, resolvedLang, shikiTheme, cacheKey]);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code snippet:", err);
    }
  };

  return (
    <div
      className={`relative group my-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#18171e] ${className}`}
      style={style}
    >
      <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400 select-none">
        <span className="uppercase font-semibold tracking-wider">{resolvedLang}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2 py-0.5 rounded text-xs text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          aria-label="Salin kode"
          title="Salin kode ke clipboard"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-500" />
              <span className="text-emerald-500 font-medium">Tersalin</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Salin</span>
            </>
          )}
        </button>
      </div>
      <div className="p-4 overflow-x-auto text-sm font-mono leading-relaxed [&_pre]:bg-transparent! [&_pre]:m-0! [&_pre]:p-0! [&_code]:bg-transparent!">
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre className="text-slate-800 dark:text-slate-200 m-0 p-0">
            <code>{source}</code>
          </pre>
        )}
      </div>
    </div>
  );
}

export default CodeBlock;
