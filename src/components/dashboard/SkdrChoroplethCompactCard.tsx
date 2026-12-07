"use client";

import React, { useEffect, useMemo, useState } from "react";
import Chip from "@ttdk-design-system/library-react/web/chip";
import "@ttdk-design-system/library-react/web/chip/chip.css";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import {
  buildChoroClasses,
  classOfValue,
  fmtPct,
  getProvinceMetricValue,
  nf,
  PROVINCE_EPID_STATS,
  SKDR_CHORO_PALETTE,
  type IndonesiaGeoMapPayload,
  type ProvinceGeoShape,
  type SpasialMetricKey,
} from "@/lib/skdr-spatial-data";

export function SkdrChoroplethCompactCard() {
  const [shapes, setShapes] = useState<ProvinceGeoShape[]>([]);
  const [metric, setMetric] = useState<SpasialMetricKey>("kasus");
  const [viewMode, setViewMode] = useState<"map" | "table">("map");
  const [hoverInfo, setHoverInfo] = useState<{ name: string; val: number | null; binLabel: string } | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    fetch("/design-system/data/indonesia_simplified_geomap.json")
      .then((res) => res.json() as Promise<IndonesiaGeoMapPayload>)
      .then((payload) => {
        if (!cancelled) setShapes(payload.provinces);
      })
      .catch(() => {
        /* fallback handled in UI */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const metricValues = useMemo(() => {
    const out: Record<string, number | null> = {};
    for (const st of PROVINCE_EPID_STATS) {
      out[st.name] = getProvinceMetricValue(st, metric, 4);
    }
    return out;
  }, [metric]);

  const bins = useMemo(
    () => buildChoroClasses(Object.values(metricValues), metric),
    [metricValues, metric]
  );

  const sortedRows = useMemo(() => {
    return PROVINCE_EPID_STATS.map((st) => {
      const val = metricValues[st.name];
      return {
        stat: st,
        val,
        bin: classOfValue(val, bins, metric),
      };
    }).sort((a, b) => (b.val ?? -9999) - (a.val ?? -9999));
  }, [metricValues, bins, metric]);

  const formatVal = (v: number | null) => {
    if (v === null) return "N/A";
    if (metric === "cfr" || metric === "chg_minggu") return fmtPct(v, metric === "chg_minggu");
    return nf(v);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["kasus", "cfr", "chg_minggu"] as SpasialMetricKey[]).map((mKey) => {
            return (
              <Chip
                key={mKey}
                size="sm"
                selected={metric === mKey}
                variant={metric === mKey ? "primary" : "neutral"}
                appearance={metric === mKey ? "solid" : "outline"}
                label={
                  mKey === "kasus"
                    ? "Kuantil 5-Kelas (Kasus)"
                    : mKey === "cfr"
                    ? "Skala Klinis Tetap (CFR)"
                    : "Divergen (Perubahan %)"
                }
                onClick={() => setMetric(mKey)}
              />
            );
          })}
        </div>

        <Tabs
          value={viewMode}
          onChange={(v) => setViewMode(v as "map" | "table")}
          variant="pills"
          size="sm"
          items={[
            { label: "Choropleth Ringkas", value: "map" },
            { label: "Tabel Aksesibel (38 Prov)", value: "table" },
          ]}
        />
      </div>

      {viewMode === "map" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50/70 dark:bg-[#1a1922] p-3 relative">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Peta Kuantil SKDR (PR 018) · Minggu M44
              </span>
              {hoverInfo ? (
                <span className="text-teal-800 dark:text-teal-300 font-semibold tabular-nums">
                  {hoverInfo.name}: {formatVal(hoverInfo.val)} ({hoverInfo.binLabel})
                </span>
              ) : (
                <span className="text-slate-400">Arahkan kursor pada provinsi</span>
              )}
            </div>

            {shapes.length === 0 ? (
              <div className="h-[240px] flex items-center justify-center text-xs text-slate-400">
                Memuat geometri 38 provinsi...
              </div>
            ) : (
              <svg viewBox="30 60 900 320" className="w-full h-auto max-h-[260px]" role="img" aria-label="Peta choropleth ringkas 38 provinsi">
                {shapes.map((p) => {
                  const val = metricValues[p.name] ?? null;
                  const bin = classOfValue(val, bins, metric);
                  const hovered = hoverInfo?.name === p.name;
                  return (
                    <path
                      key={p.name}
                      d={p.d}
                      fill={bin.color}
                      stroke={hovered ? "#0f172a" : "#ffffff"}
                      strokeWidth={hovered ? 1.8 : 0.7}
                      className="cursor-pointer transition-colors duration-150"
                      onMouseEnter={() => setHoverInfo({ name: p.name, val, binLabel: bin.label })}
                      onMouseLeave={() => setHoverInfo(null)}
                    />
                  );
                })}
              </svg>
            )}

            {/* SKDR ChoroLegend Component Pattern */}
            <div className="mt-2 pt-2 border-t border-slate-200/80 dark:border-[#2e2d3b] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]">
              {bins.map((b, i) => (
                <span key={`${b.label}-${i}`} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-3 w-5 rounded-[3px] border border-slate-300 dark:border-slate-600"
                    style={{ backgroundColor: b.color }}
                  />
                  <span className="tabular-nums text-slate-700 dark:text-slate-200">{b.label}</span>
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-3 w-5 rounded-[3px] border border-slate-300 dark:border-slate-600"
                  style={{ backgroundColor: SKDR_CHORO_PALETTE.naColor }}
                />
                <span className="text-slate-500">N/A (kosong)</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-3.5 text-xs space-y-2.5">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Konfigurasi Kelas Aktif (PR 018)
            </h4>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {metric === "kasus"
                ? "Mesin `buildChoroClasses` memisahkan nilai 0 ke `#E3ECEA` lalu membagi provinsi bernilai >0 ke 4 interval kuartil (25% / 50% / 75%) otomatis."
                : metric === "cfr"
                ? "Metrik fatalitas (CFR %) menggunakan ambang klinis tetap agar tingkat bahaya konsisten lintas periode tanpa dipengaruhi pergeseran distribusi."
                : "Perubahan mingguan memakai palet divergen simetris: biru untuk penurunan kasus, abu-abu netral untuk stabil (±10%), dan merah untuk lonjakan."}
            </p>
            <div className="space-y-1.5 pt-1">
              {bins.map((b, idx) => (
                <div
                  key={`${b.label}-row-${idx}`}
                  className="flex items-center justify-between rounded-md border border-slate-100 dark:border-[#2e2d3b] px-2.5 py-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-5 rounded-[3px] border border-slate-300" style={{ backgroundColor: b.color }} />
                    <span className="font-semibold tabular-nums text-slate-800 dark:text-slate-100">{b.label}</span>
                  </div>
                  <code className="text-[10.5px] text-slate-500">{b.color}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="max-h-[300px] overflow-auto rounded-xl border border-slate-200 dark:border-[#2e2d3b]">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="sticky top-0 bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-slate-600 dark:text-slate-300">
              <tr>
                <th className="py-2 px-3 font-semibold">Kode</th>
                <th className="py-2 px-3 font-semibold">Provinsi</th>
                <th className="py-2 px-3 font-semibold">Regional</th>
                <th className="py-2 px-3 font-semibold text-right">Nilai</th>
                <th className="py-2 px-3 font-semibold">Kelas Kuantil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
              {sortedRows.map(({ stat, val, bin }) => (
                <tr key={stat.code} className="hover:bg-slate-50/80 dark:hover:bg-[#1e1d28]">
                  <td className="py-1.5 px-3 font-mono text-slate-500">{stat.code}</td>
                  <td className="py-1.5 px-3 font-semibold text-slate-900 dark:text-white">{stat.name}</td>
                  <td className="py-1.5 px-3 text-slate-600 dark:text-slate-300">{stat.regionGroup}</td>
                  <td className="py-1.5 px-3 text-right font-bold tabular-nums text-slate-900 dark:text-white">
                    {formatVal(val)}
                  </td>
                  <td className="py-1.5 px-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px]">
                      <span className="h-2.5 w-4 rounded-[2px] border border-slate-300" style={{ backgroundColor: bin.color }} />
                      <span className="tabular-nums text-slate-700 dark:text-slate-200">{bin.label}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
