"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CodeXml, Eye } from "lucide-react";
import { DARK_THEME, highlightCode, LIGHT_THEME, useThemeMode } from "@/lib/shiki";

const snippetCache = new Map<string, string>();

interface CodeSnippetProps {
  code?: string;
  lang?: string;
  className?: string;
  style?: React.CSSProperties;
  defaultMode?: "preview" | "code";
}

export function CodeSnippet({
  code,
  lang = "tsx",
  className = "",
  style,
  defaultMode = "preview",
}: CodeSnippetProps) {
  const source = typeof code === "string" ? code : "";
  const resolvedLang = (lang || "tsx").toLowerCase();
  const shikiTheme = useThemeMode() === "dark" ? DARK_THEME : LIGHT_THEME;
  const cacheKey = `${shikiTheme}:${resolvedLang}:${source}`;

  const blockRef = useRef<HTMLDivElement>(null);
  const [hasCardPortal, setHasCardPortal] = useState(false);
  const [portalHead, setPortalHead] = useState<HTMLElement | null>(null);
  const [cardTitle, setCardTitle] = useState("");
  const [mode, setMode] = useState<"preview" | "code">(defaultMode);
  const [copied, setCopied] = useState(false);

  const cardBodyRef = useRef<HTMLElement | null>(null);
  const titleElRef = useRef<HTMLElement | null>(null);
  const extraHeadChildrenRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    if (!blockRef.current) return;
    const parent = blockRef.current.parentElement;
    if (parent && parent.classList.contains("ttdk-card")) {
      const head = parent.querySelector<HTMLElement>(":scope > .ttdk-card-head, .ttdk-card-head");
      const body = parent.querySelector<HTMLElement>(":scope > .ttdk-card-body, .ttdk-card-body");
      const titleEl = head?.querySelector<HTMLElement>(".ttdk-card-title") || null;

      if (head && body) {
        cardBodyRef.current = body;
        titleElRef.current = titleEl;
        extraHeadChildrenRef.current = Array.from(head.children).filter(
          (el): el is HTMLElement =>
            el instanceof HTMLElement &&
            el !== titleEl &&
            !el.classList.contains("ttdk-portal-header")
        );
        setPortalHead(head);
        setHasCardPortal(true);
        setCardTitle(titleEl?.textContent?.trim() || "");
      }
    }
  }, []);

  useEffect(() => {
    if (!hasCardPortal || !cardBodyRef.current) return;
    const body = cardBodyRef.current;
    const titleEl = titleElRef.current;
    const block = blockRef.current;

    if (mode === "preview") {
      body.style.display = "";
      if (titleEl) titleEl.style.display = "none";
      if (block) block.style.display = "none";
      extraHeadChildrenRef.current.forEach((el) => {
        el.style.display = "";
      });
    } else {
      body.style.display = "none";
      if (titleEl) titleEl.style.display = "none";
      if (block) block.style.display = "";
      extraHeadChildrenRef.current.forEach((el) => {
        el.style.display = "none";
      });
    }

    return () => {
      body.style.display = "";
      if (titleEl) titleEl.style.display = "";
      if (block) block.style.display = "";
      extraHeadChildrenRef.current.forEach((el) => {
        el.style.display = "";
      });
    };
  }, [mode, hasCardPortal]);

  const cached = snippetCache.get(cacheKey);
  const [rendered, setRendered] = useState({ key: cacheKey, html: "" });
  const html = cached ?? (rendered.key === cacheKey ? rendered.html : "");

  useEffect(() => {
    if (!source || snippetCache.has(cacheKey)) return;
    let active = true;
    highlightCode(source, resolvedLang, shikiTheme).then((out) => {
      if (out && out.includes("<span")) {
        snippetCache.set(cacheKey, out);
      }
      if (active) {
        setRendered({ key: cacheKey, html: out });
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
    <>
      {hasCardPortal &&
        portalHead &&
        createPortal(
          <div className="ttdk-portal-header flex items-center justify-between w-full gap-2 select-none">
            <div className="flex items-center gap-2 min-w-0">
              <Eye size={14} className="text-[#00A896] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-[#ececf1] truncate">
                {cardTitle || "Live Preview"}
              </span>
            </div>
            {mode === "preview" ? (
              <button
                type="button"
                onClick={() => setMode("code")}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-white dark:bg-[#282738] text-slate-700 dark:text-[#ececf1] border border-slate-200 dark:border-[#383748] hover:bg-slate-50 dark:hover:bg-[#323145] transition-colors cursor-pointer select-none shrink-0"
                aria-label="Lihat kode"
                title="Tampilkan kode komponen"
              >
                <CodeXml size={13} className="text-blue-400" />
                <span>Lihat Kode</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode("preview")}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#00A896]/10 text-[#00A896] hover:bg-[#00A896]/20 transition-colors cursor-pointer select-none shrink-0"
                aria-label="Lihat preview"
                title="Kembali ke tampilan preview komponen"
              >
                <Eye size={13} />
                <span>Lihat Preview</span>
              </button>
            )}
          </div>,
          portalHead
        )}
      <div
        ref={blockRef}
        className={`ttdk-code-block ${className}`}
        style={{
          ...style,
          display: hasCardPortal && mode === "preview" ? "none" : undefined,
        }}
      >
        <button
          type="button"
          className="ttdk-code-copy-btn"
          onClick={handleCopy}
          aria-label="Salin kode"
          title="Salin kode ke clipboard"
        >
          {copied ? (
            <>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Tersalin</span>
            </>
          ) : (
            <>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>Salin</span>
            </>
          )}
        </button>
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre
            className="p-4 overflow-x-auto text-[13px] font-mono leading-relaxed text-slate-800 dark:text-slate-200 m-0"
          >
            <code>{source}</code>
          </pre>
        )}
      </div>
    </>
  );
}

export default CodeSnippet;
