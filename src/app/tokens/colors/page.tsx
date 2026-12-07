"use client";

import { useMemo, useState } from "react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import { ArrowRight, Check, Copy, Funnel, Layers, Moon, Palette, Sun } from "lucide-react";
import { useThemeMode } from "@/lib/shiki";
import { useMounted } from "@/lib/use-mounted";
import { PRIMITIVE_PALETTES, SEMANTIC_TOKEN_GROUPS } from "./color-data";

const PRIMITIVE_FILTERS = [
  { id: "all", label: "Semua Palet" },
  { id: "neutral", label: "Neutral" },
  { id: "brand-green", label: "Brand Green" },
  { id: "brand-blue", label: "Brand Blue" },
  { id: "blue", label: "Blue" },
  { id: "coral", label: "Coral" },
  { id: "green", label: "Green" },
  { id: "indigo", label: "Indigo" },
  { id: "lime", label: "Lime" },
  { id: "orange", label: "Orange" },
  { id: "pink", label: "Pink" },
  { id: "purple", label: "Purple" },
  { id: "red", label: "Red" },
  { id: "skin", label: "Skin" },
  { id: "turqoise", label: "Turqoise" },
  { id: "violet", label: "Violet" },
  { id: "yellow", label: "Yellow" },
  { id: "brand-aliases", label: "Brand Aliases" },
  { id: "special", label: "Special & Sidebar" },
  { id: "chart-categorical", label: "Chart Categorical" },
  { id: "chart-risk", label: "Chart Risk" },
  { id: "chart-set-data", label: "Chart Set Data" },
];

const SEMANTIC_FILTERS = [
  { id: "all", label: "Semua Semantik" },
  { id: "background", label: "Background (--ttdk-bg-*)" },
  { id: "brand", label: "Brand (--ttdk-brand-*)" },
  { id: "text-icon", label: "Text & Icon (--ttdk-text-icon-*)" },
  { id: "stroke", label: "Stroke / Border (--ttdk-stroke-*)" },
  { id: "shimmer-shadow", label: "Shimmer & Shadow" },
  { id: "chart", label: "Chart (--ttdk-chart-*)" },
];

export default function ColorsTokensPage() {
  const mounted = useMounted();
  const themeMode = useThemeMode();
  const isDark = mounted && themeMode === "dark";

  const [tab, setTab] = useState("primitives");
  const [primitiveFilter, setPrimitiveFilter] = useState("all");
  const [semanticFilter, setSemanticFilter] = useState("all");
  const [search] = useState("");
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const handleCopy = (token: string, label?: string) => {
    navigator.clipboard.writeText(token);
    setCopiedName(token);
    setTimeout(() => setCopiedName(null), 1800);
    toast.success(`Disalin: ${label || token}`);
  };

  const filteredPrimitives = useMemo(() => {
    let list = PRIMITIVE_PALETTES;
    if (primitiveFilter !== "all") {
      list = list.filter((p) => p.id === primitiveFilter);
    }
    if (!search.trim()) return list;
    const q = search.toLowerCase();
    return list
      .map((p) => ({
        ...p,
        colors: p.colors.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            (c.label && c.label.toLowerCase().includes(q)) ||
            c.hex.toLowerCase().includes(q)
        ),
      }))
      .filter((p) => p.colors.length > 0);
  }, [primitiveFilter, search]);

  const filteredSemantic = useMemo(() => {
    let list = SEMANTIC_TOKEN_GROUPS;
    if (semanticFilter !== "all") {
      list = list.filter((g) => g.id === semanticFilter);
    }
    if (!search.trim()) return list;
    const q = search.toLowerCase();
    return list
      .map((g) => ({
        ...g,
        tokens: g.tokens.filter((tok) => {
          const active = isDark ? tok.dark : tok.light;
          return (
            tok.name.toLowerCase().includes(q) ||
            tok.label.toLowerCase().includes(q) ||
            tok.description.toLowerCase().includes(q) ||
            tok.light.hex.toLowerCase().includes(q) ||
            tok.dark.hex.toLowerCase().includes(q) ||
            active.ref.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((g) => g.tokens.length > 0);
  }, [semanticFilter, search, isDark]);

  const totalSemantic = SEMANTIC_TOKEN_GROUPS.reduce((acc, g) => acc + g.tokens.length, 0);

  return (
    <div className="ttdk-colors-token-page">
      <div className="ttdk-page-head">
        <h1 className="ttdk-page-title">Token Desain: Palet Warna</h1>
        <p className="ttdk-page-desc">
          Standar resmi variabel CSS warna TTDK Design System v4 (16 skala primitif 50–900,
          token semantik Light &amp; Dark, serta palet chart).
        </p>
      </div>

      <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="w-full">
          <Tabs
            value={tab}
            onChange={(v) => setTab(v)}
            items={[
              {
                value: "primitives",
                label: "Primitif (Skala 50–900)",
                icon: <Palette size={14} className="shrink-0" />,
                badge: `${PRIMITIVE_PALETTES.length} Palet`,
              },
              {
                value: "semantic",
                label: "Semantik (Light & Dark)",
                icon: <Layers size={14} className="shrink-0" />,
                badge: `${totalSemantic} Token`,
              },
            ]}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        <span className="text-slate-400 dark:text-zinc-500 flex items-center gap-1 mr-1 shrink-0 font-medium">
          <Funnel size={12} /> Filter:
        </span>
        {tab === "primitives"
          ? PRIMITIVE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setPrimitiveFilter(f.id)}
                className={`px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all cursor-pointer ${
                  primitiveFilter === f.id
                    ? "bg-emerald-600 text-white font-semibold shadow-xs"
                    : "bg-[#f4f4f5] dark:bg-[#27272a] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))
          : SEMANTIC_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSemanticFilter(f.id)}
                className={`px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all cursor-pointer ${
                  semanticFilter === f.id
                    ? "bg-emerald-600 text-white font-semibold shadow-xs"
                    : "bg-[#f4f4f5] dark:bg-[#27272a] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
      </div>

      {tab === "primitives" && (
        <div className="mt-8 flex flex-col gap-8">
          {filteredPrimitives.length === 0 ? (
            <div className="text-center py-12 text-sm text-slate-500 dark:text-zinc-400 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800">
              Tidak ada warna primitif yang cocok dengan kueri &quot;{search}&quot;.
            </div>
          ) : (
            filteredPrimitives.map((group) => (
              <div
                key={group.id}
                className="p-5 md:p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 shadow-xs"
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {group.title}
                    </h2>
                    <span className="text-[11px] font-mono text-slate-400 dark:text-zinc-500">
                      {group.colors.length} nilai
                    </span>
                  </div>
                  {group.description && (
                    <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-mono">
                      {group.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                  {group.colors.map((c, idx) => {
                    const isLightBorder = c.hex.toLowerCase() === "#ffffff" || c.border;
                    const isDarkBg = [
                      "#141313",
                      "#062f2d",
                      "#0d3255",
                      "#0a0c29",
                    ].includes(c.hex.toLowerCase());
                    const isCopied = copiedName === c.name;

                    return (
                      <div
                        key={idx}
                        onClick={() => handleCopy(c.name, c.label)}
                        className="group relative rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/60 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
                        title={`Klik untuk menyalin ${c.name}`}
                      >
                        <div
                          className="h-16 w-full relative transition-transform duration-200 group-hover:scale-102"
                          style={{
                            backgroundColor: c.hex,
                            borderBottom: isLightBorder
                              ? "1px solid rgba(0,0,0,0.08)"
                              : isDarkBg
                              ? "1px solid rgba(255,255,255,0.08)"
                              : "none",
                          }}
                        >
                          {c.isBase && (
                            <span className="absolute top-1.5 right-1.5 bg-black/70 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider shadow-xs">
                              BASE
                            </span>
                          )}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <span className="p-1 rounded-md bg-white/90 text-slate-900 shadow-xs">
                              {isCopied ? (
                                <Check size={13} className="text-emerald-600" />
                              ) : (
                                <Copy size={13} />
                              )}
                            </span>
                          </div>
                        </div>

                        <div className="p-2.5 bg-white dark:bg-zinc-900">
                          <div className="text-[11px] font-mono font-bold text-slate-800 dark:text-zinc-100 truncate">
                            {c.name
                              .replace(/^var\(--ttdk-color-|\)$/g, "")
                              .replace(/^var\(--ttdk-|\)$/g, "")}
                          </div>
                          <div className="mt-1 text-[10px] font-mono font-semibold text-slate-600 dark:text-zinc-400 uppercase">
                            {c.hex}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "semantic" && (
        <div className="mt-8 flex flex-col gap-8">
          {filteredSemantic.length === 0 ? (
            <div className="text-center py-12 text-sm text-slate-500 dark:text-zinc-400 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800">
              Tidak ada token semantik yang cocok dengan kueri &quot;{search}&quot;.
            </div>
          ) : (
            filteredSemantic.map((group) => (
              <div
                key={group.id}
                className="p-5 md:p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 shadow-xs"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {group.title}
                    </h2>
                    {group.description && (
                      <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-mono">
                        {group.description}
                      </p>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-zinc-400 font-mono bg-slate-100 dark:bg-zinc-800 px-2.5 py-1 rounded-lg shrink-0">
                    <span>{group.tokens.length} token</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {group.tokens.map((tok, idx) => {
                    const active = isDark ? tok.dark : tok.light;
                    const isCopied = copiedName === tok.name;
                    const alphaBg = tok.isAlpha
                      ? {
                          backgroundImage: `
                            linear-gradient(45deg, #e2e8f0 25%, transparent 25%),
                            linear-gradient(-45deg, #e2e8f0 25%, transparent 25%),
                            linear-gradient(45deg, transparent 75%, #e2e8f0 75%),
                            linear-gradient(-45deg, transparent 75%, #e2e8f0 75%)
                          `,
                          backgroundSize: "10px 10px",
                          backgroundPosition: "0 0, 0 5px, 5px -5px, -5px 0px",
                        }
                      : undefined;

                    return (
                      <div
                        key={idx}
                        className="group rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 shadow-xs hover:shadow-md hover:border-slate-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between"
                      >
                        <div
                          className="relative h-20 w-full overflow-hidden cursor-pointer"
                          style={alphaBg}
                          onClick={() => handleCopy(tok.name)}
                          title={`Klik untuk menyalin token ${tok.name}`}
                        >
                          <div
                            className="w-full h-full transition-transform duration-200 group-hover:scale-102 flex items-center justify-center"
                            style={{
                              backgroundColor: `var(${tok.name.replace(/^var\(|\)$/g, "")}, ${active.hex})`,
                              borderBottom: active.border
                                ? isDark
                                  ? "1px solid rgba(255,255,255,0.15)"
                                  : "1px solid rgba(0,0,0,0.08)"
                                : "none",
                            }}
                          >
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                              <span className="px-2 py-1 rounded-md bg-white/95 text-slate-900 text-xs font-mono font-medium shadow-sm flex items-center gap-1.5">
                                {isCopied ? (
                                  <>
                                    <Check size={12} className="text-emerald-600" /> Disalin!
                                  </>
                                ) : (
                                  <>
                                    <Copy size={12} /> Salin Token
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="p-3.5 flex flex-col justify-between flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div
                              onClick={() => handleCopy(tok.name)}
                              className="font-mono text-xs font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer break-all"
                              title="Klik untuk menyalin token"
                            >
                              {tok.name}
                            </div>
                          </div>
                          {tok.description && (
                            <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1 line-clamp-2">
                              {tok.description}
                            </p>
                          )}
                          <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-zinc-800/80 flex flex-col gap-1 text-[11px] font-mono">
                            <div
                              className={`flex items-center justify-between ${
                                !isDark
                                  ? "font-bold text-slate-800 dark:text-zinc-100"
                                  : "text-slate-400 dark:text-zinc-500"
                              }`}
                            >
                              <span className="flex items-center gap-1.5 truncate">
                                <Sun
                                  size={11}
                                  className={
                                    isDark
                                      ? "text-slate-400 dark:text-zinc-600 shrink-0"
                                      : "text-amber-500 shrink-0"
                                  }
                                />
                                <span className="truncate">
                                  {tok.light.ref
                                    .replace(/^var\(--ttdk-color-|\)$/g, "")
                                    .replace(/^var\(--ttdk-|\)$/g, "")}
                                </span>
                              </span>
                              <span className="uppercase font-semibold shrink-0">
                                {tok.light.hex}
                              </span>
                            </div>
                            <div
                              className={`flex items-center justify-between ${
                                isDark
                                  ? "font-bold text-slate-800 dark:text-zinc-100"
                                  : "text-slate-400 dark:text-zinc-500"
                              }`}
                            >
                              <span className="flex items-center gap-1.5 truncate">
                                <Moon
                                  size={11}
                                  className={
                                    isDark
                                      ? "text-indigo-400 shrink-0"
                                      : "text-slate-400 dark:text-zinc-600 shrink-0"
                                  }
                                />
                                <span className="truncate">
                                  {tok.dark.ref
                                    .replace(/^var\(--ttdk-color-|\)$/g, "")
                                    .replace(/^var\(--ttdk-|\)$/g, "")}
                                </span>
                              </span>
                              <span className="uppercase font-semibold shrink-0">
                                {tok.dark.hex}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <div className="mt-12 p-4 md:p-5 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 shrink-0">
          <ArrowRight size={16} />
        </div>
        <div className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
          <strong className="text-slate-900 dark:text-white block mb-0.5">
            Panduan Penggunaan Token Warna di Kode CSS &amp; Tailwind
          </strong>
          Gunakan token semantik <code>var(--ttdk-bg-*)</code>,{" "}
          <code>var(--ttdk-text-icon-*)</code>, <code>var(--ttdk-stroke-*)</code>, dan{" "}
          <code>var(--ttdk-brand-*)</code> dalam styling komponen agar tema warna otomatis
          beradaptasi dengan mulus saat pengguna berpindah antara mode Light dan Dark
          tanpa perlu menuliskan style manual secara berulang.
        </div>
      </div>
    </div>
  );
}
