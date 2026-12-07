"use client";

import React, { useMemo, useState } from "react";
import { Info } from "lucide-react";
import type { DailySeriesPoint } from "@/lib/internal-bsre-upd-data";

export interface NestedKpiMetric {
  label: string;
  value: string;
  sub: string;
  tone?: "default" | "green" | "red";
}

export function DailyStackedBarChart({
  title,
  subtitle,
  metrics,
  series,
  peakLabel,
  mintShell = true,
  maxBarHeight = 148,
}: {
  title: string;
  subtitle: string;
  metrics?: NestedKpiMetric[];
  series: DailySeriesPoint[];
  peakLabel?: string;
  mintShell?: boolean;
  maxBarHeight?: number;
}) {
  const [mode, setMode] = useState<"grafik" | "tabel">("grafik");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const totalOk = useMemo(() => series.reduce((s, d) => s + d.ok, 0), [series]);
  const totalFail = useMemo(() => series.reduce((s, d) => s + d.fail, 0), [series]);
  const maxTotal = useMemo(() => Math.max(4, ...series.map((d) => d.ok + d.fail)), [series]);

  const yMax = Math.ceil(maxTotal / 5) * 5;
  const ticks = [yMax, Math.round(yMax * 0.75), Math.round(yMax * 0.5), Math.round(yMax * 0.25), 0];

  return (
    <section
      className={`rounded-2xl border p-6 space-y-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] ${
        mintShell
          ? "border-[#cce7e0] dark:border-[#2a3f3a] bg-gradient-to-b from-[#d8efe9] via-[#ebf7f4] via-45% to-white dark:from-[#152421] dark:via-[#161f1e] dark:to-[#16151e]"
          : "border-slate-200/90 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e]"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1 max-w-4xl">
          <h2 className="text-[15px] font-bold tracking-tight text-[#0f172a] dark:text-white">{title}</h2>
          <p className="text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
            {subtitle}
          </p>
        </div>

        {/* Toggle Grafik | Tabel */}
        <div className="inline-flex shrink-0 rounded-lg border border-slate-200 dark:border-[#373547] bg-white dark:bg-[#1e1d28] p-0.5 text-[11.5px] font-semibold shadow-2xs">
          <button
            type="button"
            onClick={() => setMode("grafik")}
            className={`px-3 py-1 rounded-[6px] transition cursor-pointer ${
              mode === "grafik"
                ? "bg-slate-100 dark:bg-teal-950/60 text-[#0f172a] dark:text-teal-300 font-bold"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Grafik
          </button>
          <button
            type="button"
            onClick={() => setMode("tabel")}
            className={`px-3 py-1 rounded-[6px] transition cursor-pointer ${
              mode === "tabel"
                ? "bg-slate-100 dark:bg-teal-950/60 text-[#0f172a] dark:text-teal-300 font-bold"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Tabel
          </button>
        </div>
      </div>

      {/* Nested 4 KPI Cards inside Seamless Mint-to-White Container */}
      {metrics && metrics.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {metrics.map((m) => {
            const valColor =
              m.tone === "green"
                ? "text-[#15803d] dark:text-emerald-400"
                : m.tone === "red"
                ? "text-[#b91c1c] dark:text-red-400"
                : "text-[#0f172a] dark:text-white";
            return (
              <div
                key={m.label}
                className="rounded-xl border border-white dark:border-[#2e2d3b] bg-white/95 dark:bg-[#1a1924] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-start justify-between gap-2 text-[11.5px] font-medium text-slate-600 dark:text-slate-300">
                  <span>{m.label}</span>
                  <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                </div>
                <p className={`text-[24px] font-bold mt-2 tabular-nums leading-none ${valColor}`}>
                  {m.value}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-snug">{m.sub}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Seamless Bar Chart Area (no nested border inside mint card!) */}
      {mode === "grafik" ? (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center gap-4 text-[11px] font-medium text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#22c55e]" />
              Berhasil <strong className="tabular-nums font-bold text-[#0f172a] dark:text-white">{totalOk}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#ef4444]" />
              Gagal <strong className="tabular-nums font-bold text-[#0f172a] dark:text-white">{totalFail}</strong>
            </span>
            {hoverIdx !== null && series[hoverIdx] ? (
              <span className="ml-auto text-[#00705a] dark:text-teal-300 font-semibold tabular-nums">
                {series[hoverIdx].dateLabel}: {series[hoverIdx].ok} berhasil, {series[hoverIdx].fail} gagal
              </span>
            ) : null}
          </div>

          <div className="relative h-48 w-full select-none flex gap-2 pt-3">
            <div className="flex flex-col justify-between text-[10px] text-slate-400 tabular-nums pb-5 pr-1 text-right w-7 shrink-0">
              {ticks.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>

            <div className="relative flex-1 flex flex-col">
              <div className="flex-1 border-b border-slate-200 dark:border-[#2e2d3b] relative flex items-end gap-1 px-1">
                {ticks.slice(0, -1).map((_, idx) => (
                  <div
                    key={idx}
                    className="absolute inset-x-0 border-t border-slate-200/70 dark:border-[#262533] pointer-events-none"
                    style={{ top: `${(idx / (ticks.length - 1)) * 100}%` }}
                  />
                ))}

                {series.map((d, idx) => {
                  const total = d.ok + d.fail;
                  const hOk = Math.round((d.ok / yMax) * maxBarHeight);
                  const hFail = Math.round((d.fail / yMax) * maxBarHeight);
                  const isPeak = peakLabel && String(total) === peakLabel;

                  return (
                    <div
                      key={d.dateLabel}
                      onMouseEnter={() => setHoverIdx(idx)}
                      onMouseLeave={() => setHoverIdx(null)}
                      className="flex-1 flex flex-col items-center justify-end h-full relative z-10 group cursor-pointer"
                    >
                      {isPeak && (
                        <span className="text-[10px] font-bold text-slate-700 dark:text-slate-200 tabular-nums mb-0.5">
                          {total}
                        </span>
                      )}
                      {total > 0 ? (
                        <div className="w-full max-w-[14px] flex flex-col items-stretch justify-end transition-opacity group-hover:opacity-80">
                          {hFail > 0 && (
                            <div
                              className="bg-[#ef4444] rounded-t-[2px]"
                              style={{ height: `${Math.max(2, hFail)}px` }}
                            />
                          )}
                          {hOk > 0 && (
                            <div
                              className={`bg-[#22c55e] ${hFail === 0 ? "rounded-t-[2px]" : ""}`}
                              style={{ height: `${Math.max(2, hOk)}px` }}
                            />
                          )}
                        </div>
                      ) : (
                        <div className="w-full max-w-[14px] h-[1px] bg-slate-200/70" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="h-5 flex items-center justify-between text-[10px] text-slate-400 tabular-nums pt-1 px-1">
                {series
                  .filter((_, idx) => idx % 3 === 0 || idx === series.length - 1)
                  .map((d) => (
                    <span key={d.dateLabel}>{d.dateLabel}</span>
                  ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e]">
          <table className="w-full text-xs text-left">
            <thead className="sticky top-0 bg-slate-50 dark:bg-[#1b1a24] border-b border-slate-200 dark:border-[#2e2d3b] text-slate-600 dark:text-slate-300">
              <tr>
                <th className="py-2 px-3 font-semibold">Tanggal (WIB)</th>
                <th className="py-2 px-3 font-semibold text-right">Berhasil</th>
                <th className="py-2 px-3 font-semibold text-right">Gagal</th>
                <th className="py-2 px-3 font-semibold text-right">Total Harian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
              {series.map((row) => (
                <tr key={row.dateLabel} className="hover:bg-slate-50 dark:hover:bg-[#1e1d28]">
                  <td className="py-1.5 px-3 font-medium">{row.dateLabel}</td>
                  <td className="py-1.5 px-3 text-right tabular-nums text-emerald-700 font-semibold">{row.ok}</td>
                  <td className="py-1.5 px-3 text-right tabular-nums text-red-600 font-semibold">{row.fail}</td>
                  <td className="py-1.5 px-3 text-right tabular-nums font-bold">{row.ok + row.fail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
