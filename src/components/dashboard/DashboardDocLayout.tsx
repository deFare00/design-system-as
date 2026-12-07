"use client";

import React, { useEffect, useState } from "react";
import { Check, CircleCheck, CircleX, Copy, Eye, Layers, ShieldCheck } from "lucide-react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";

export interface DashboardTokenRow {
  token: string;
  role: string;
  swatch?: string;
  usage: string;
}

export interface DashboardRuleCard {
  title: string;
  badge?: string;
  items: string[];
}

export interface DoDontItem {
  doText: string;
  dontText: string;
  context?: string;
}

interface DashboardDocLayoutProps {
  title: string;
  desc: string;
  patternTag: string;
  recommendedLib?: string;
  children: React.ReactNode;
  rulesContent: React.ReactNode;
  doDontContent: React.ReactNode;
}

/**
 * Shared documentation wrapper for SATUSEHAT Dashboard development guideline pages.
 * Keeps visual hierarchy, tabs, token copy interaction, and light/dark parity consistent.
 */
export function DashboardDocLayout({
  title,
  desc,
  patternTag,
  recommendedLib,
  children,
  rulesContent,
  doDontContent,
}: DashboardDocLayoutProps) {
  const [activeTab, setActiveTab] = useState("preview");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  const handleCopyTag = () => {
    navigator.clipboard.writeText(patternTag);
    setCopied(true);
    toast.success(`Referensi disalin: ${patternTag}`);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="ttdk-component-page">
      <div className="ttdk-page-head">
        <h1 className="ttdk-page-title">{title}</h1>
        <p className="ttdk-page-desc">{desc}</p>
        <div className="ttdk-meta-row">
          <span className="ttdk-category-badge">Dashboard Guideline</span>
          <div className="ttdk-pkg-badge">
            <span>{patternTag}</span>
            <button
              type="button"
              className="ttdk-pkg-copy-btn"
              onClick={handleCopyTag}
              title="Salin referensi token/pola"
              aria-label="Salin referensi token/pola"
            >
              {copied ? (
                <Check size={13} className="text-[#00A896]" />
              ) : (
                <Copy size={13} />
              )}
            </button>
          </div>
          {recommendedLib && (
            <span className="ttdk-category-badge" style={{ textTransform: "none" }}>
              Pola: {recommendedLib}
            </span>
          )}
        </div>
      </div>

      <div className="mb-6">
        <Tabs
          value={activeTab}
          onChange={setActiveTab}
          items={[
            {
              value: "preview",
              label: "Pola & Pratinjau",
              icon: <Eye size={14} className="shrink-0" />,
            },
            {
              value: "rules",
              label: "Aturan & Token Visual",
              icon: <Layers size={14} className="shrink-0" />,
            },
            {
              value: "governance",
              label: "Do & Don't + Aksesibilitas",
              icon: <ShieldCheck size={14} className="shrink-0" />,
            },
          ]}
        />
      </div>

      {activeTab === "preview" && (
        <div className="ttdk-tab-content-overview flex flex-col gap-6">{children}</div>
      )}
      {activeTab === "rules" && (
        <div className="ttdk-tab-content-api flex flex-col gap-6">{rulesContent}</div>
      )}
      {activeTab === "governance" && (
        <div className="ttdk-tab-content-guidelines flex flex-col gap-6">{doDontContent}</div>
      )}
    </div>
  );
}

/**
 * Click-to-copy table of TTDK CSS custom properties used in dashboard widgets.
 */
export function TokenUsageTable({
  title = "Token TTDK yang Digunakan",
  rows,
}: {
  title?: string;
  rows: DashboardTokenRow[];
}) {
  const copyToken = (token: string) => {
    navigator.clipboard.writeText(`var(${token})`);
    toast.success(`Disalin: var(${token})`);
  };

  return (
    <div className="ttdk-card">
      <div className="ttdk-card-head">
        <span className="ttdk-card-title">{title}</span>
      </div>
      <div className="ttdk-card-body p-0">
        <div className="overflow-x-auto">
          <table className="ttdk-table">
            <thead>
              <tr>
                <th>Token CSS</th>
                <th>Peran Visual</th>
                <th>Pedoman Penggunaan</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.token}>
                  <td>
                    <button
                      type="button"
                      onClick={() => copyToken(row.token)}
                      className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer text-left"
                      title="Klik untuk menyalin var(...)"
                    >
                      {row.swatch && (
                        <span
                          className="w-3.5 h-3.5 rounded border border-black/15 dark:border-white/20 shrink-0"
                          style={{ background: row.swatch }}
                        />
                      )}
                      <span>{row.token}</span>
                    </button>
                  </td>
                  <td className="text-xs sm:text-sm font-medium">{row.role}</td>
                  <td className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {row.usage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/**
 * Structured specification cards covering anatomy, spacing, states, and responsive rules.
 */
export function SpecRuleGrid({
  title = "Spesifikasi Desain & Perilaku Teknis",
  cards,
}: {
  title?: string;
  cards: DashboardRuleCard[];
}) {
  return (
    <div className="ttdk-card">
      <div className="ttdk-card-head">
        <span className="ttdk-card-title">{title}</span>
      </div>
      <div className="ttdk-card-body">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50/70 dark:bg-[#1a1922] space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white m-0">
                  {card.title}
                </h4>
                {card.badge && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 border border-teal-200/70 dark:border-teal-800/60 shrink-0">
                    {card.badge}
                  </span>
                )}
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc pl-4 m-0 leading-relaxed">
                {card.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Do & Don't side-by-side comparison cards + accessibility checklist.
 */
export function DoDontSection({
  items,
  accessibilityNotes,
}: {
  items: DoDontItem[];
  accessibilityNotes: string[];
}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Lakukan (Do) &amp; Hindari (Don&apos;t)</span>
        </div>
        <div className="ttdk-card-body space-y-4">
          {items.map((pair, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-4 border-b border-slate-100 dark:border-[#2e2d3b] last:border-b-0 last:pb-0"
            >
              <div className="p-3.5 rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  <CircleCheck size={15} />
                  <span>Lakukan (Do)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 m-0 leading-relaxed">
                  {pair.doText}
                </p>
              </div>
              <div className="p-3.5 rounded-xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-rose-700 dark:text-rose-400">
                  <CircleX size={15} />
                  <span>Hindari (Don&apos;t)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 m-0 leading-relaxed">
                  {pair.dontText}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Standar Aksesibilitas (WCAG 2.1 AA) &amp; Lokalisasi</span>
        </div>
        <div className="ttdk-card-body">
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc pl-5 m-0 leading-relaxed">
            {accessibilityNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
