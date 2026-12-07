"use client";

import React, { useMemo, useState } from "react";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import { AlertTriangle, Download } from "lucide-react";
import {
  UPD_ANOMALIES,
  UPD_BAG_VARIABLE_GROUPS,
  UPD_BLOOD_BAGS,
  UPD_DONOR_VARIABLE_GROUPS,
  UPD_DONOR_VISITS,
  UPD_FACILITY_SUMMARIES,
} from "@/lib/internal-bsre-upd-data";

function DropletPlusBadge() {
  return (
    <div className="hidden sm:flex h-24 w-24 shrink-0 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#c9ede5] via-[#dff4ef] to-white dark:from-[#1b3630] dark:via-[#172825] dark:to-[#1a1922] border border-white/90 dark:border-teal-800/40 shadow-[0_8px_24px_rgba(0,112,90,0.08)]">
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
        <path
          d="M32 10C32 10 17 28 17 39C17 47.284 23.716 54 32 54C40.284 54 47 47.284 47 39C47 28 32 10 32 10Z"
          stroke="#00796B"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M32 32V44M26 38H38" stroke="#00796B" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function UpdProgressBar({ pct }: { pct: number }) {
  const fillColor =
    pct >= 95 ? "bg-[#22c55e]" : pct >= 85 ? "bg-[#0ea5e9]" : pct >= 75 ? "bg-[#f59e0b]" : "bg-[#ef4444]";
  const deficitPct = Math.max(0, 100 - pct);
  return (
    <div className="flex items-center gap-2 min-w-[120px]">
      <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-[#252434] overflow-hidden flex">
        <div className={`h-full ${fillColor}`} style={{ width: `${Math.min(100, pct)}%` }} />
        {deficitPct > 0 && deficitPct <= 25 && (
          <div className="h-full bg-red-300/70" style={{ width: `${deficitPct * 0.4}%` }} />
        )}
      </div>
      <span className="text-[11px] font-bold tabular-nums w-11 text-right text-slate-700 dark:text-slate-200">
        {pct.toFixed(1).replace(".", ",")}%
      </span>
    </div>
  );
}

export default function MonitoringUnitPengelolaDarahPage() {
  const [envMode, setEnvMode] = useState<"sandbox" | "production">("sandbox");
  const [selectedFaskes, setSelectedFaskes] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");
  const [sectionTab, setSectionTab] = useState<"ringkasan" | "variabel" | "kunjungan" | "kantong" | "anomali">(
    "ringkasan"
  );
  const [visitFilterLayak, setVisitFilterLayak] = useState("all");

  const envFactor = envMode === "production" ? 2.4 : 1;

  const filteredFacilities = useMemo(() => {
    if (selectedFaskes === "all") return UPD_FACILITY_SUMMARIES;
    return UPD_FACILITY_SUMMARIES.filter((f) => f.id === selectedFaskes);
  }, [selectedFaskes]);

  const filteredVisits = useMemo(() => {
    return UPD_DONOR_VISITS.filter((v) => {
      if (selectedFaskes !== "all") {
        const fac = UPD_FACILITY_SUMMARIES.find((f) => f.id === selectedFaskes);
        if (fac && v.faskes !== fac.name) return false;
      }
      if (visitFilterLayak !== "all" && v.layak !== visitFilterLayak) return false;
      return true;
    });
  }, [selectedFaskes, visitFilterLayak]);

  const showSection = (target: typeof sectionTab) =>
    sectionTab === "ringkasan" || sectionTab === target;

  return (
    <div className="-mx-4 sm:-mx-8 -my-6 sm:-my-8 min-h-full bg-[#f4f7f7] dark:bg-[#111017] text-slate-800 dark:text-slate-100">
      {/* Top Bar (Exact Match to 02-upd.webp) */}
      <div className="bg-white dark:bg-[#16151e] border-b border-slate-200/80 dark:border-[#2e2d3b] px-6 sm:px-10 h-13 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 font-bold text-[#0f172a] dark:text-white">
            <img src="/design-system/icons/logo-only.svg" alt="SATUSEHAT" className="w-5 h-5" />
            <span className="text-[13px] tracking-tight">SATUSEHAT</span>
          </div>

          {/* Environment Pill Toggle */}
          <div className="inline-flex rounded-full border border-slate-200 dark:border-[#373547] bg-slate-50 dark:bg-[#222130] p-0.5 font-semibold">
            <button
              type="button"
              onClick={() => setEnvMode("production")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition cursor-pointer ${
                envMode === "production"
                  ? "bg-white dark:bg-[#16151e] text-[#0f172a] dark:text-white shadow-2xs font-bold"
                  : "text-slate-500"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${envMode === "production" ? "bg-[#16a34a]" : "bg-slate-400"}`} />
              Production
            </button>
            <button
              type="button"
              onClick={() => setEnvMode("sandbox")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition cursor-pointer ${
                envMode === "sandbox"
                  ? "bg-white dark:bg-[#16151e] text-[#0f172a] dark:text-white shadow-2xs font-bold"
                  : "text-slate-500"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${envMode === "sandbox" ? "bg-[#eab308]" : "bg-slate-400"}`} />
              Sandbox
            </button>
          </div>

          <span className="h-4 w-px bg-slate-200 dark:bg-[#2e2d3b] hidden md:inline-block" />

          <nav className="hidden md:flex items-center gap-2 font-medium text-slate-600 dark:text-slate-300">
            <span className="px-2.5 py-1 rounded-lg hover:bg-slate-50 cursor-pointer">Pantauan UPD</span>
            <span className="px-2.5 py-1 rounded-lg bg-[#e6f5f1] dark:bg-teal-950/60 text-[#00705a] dark:text-teal-300 font-bold">
              Dashboard
            </span>
            <span className="px-2.5 py-1 rounded-lg hover:bg-slate-50 cursor-pointer">Data layanan</span>
          </nav>
        </div>

        <button
          type="button"
          onClick={() => toast.info("Portal Masuk Admin UPD SATUSEHAT")}
          className="rounded-lg border border-[#7ad3c2] bg-[#f4fbf9] hover:bg-[#e4f7f2] text-[#00705a] px-3 py-1.5 font-semibold text-xs transition cursor-pointer"
        >
          Masuk Admin
        </button>
      </div>

      {/* Full-Bleed Mint Hero Banner */}
      <section className="bg-gradient-to-b from-[#d8efe9] via-[#e6f5f1] to-[#f4f7f7] dark:from-[#152522] dark:via-[#15201e] dark:to-[#111017] px-6 sm:px-10 pt-8 pb-6">
        <div className="max-w-[1160px] mx-auto space-y-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#00705a] dark:text-teal-400">
                MONITORING IMPLEMENTASI · {envMode.toUpperCase()}
              </p>
              <h1 className="text-2xl sm:text-[34px] font-bold tracking-[-0.02em] text-[#0f172a] dark:text-white leading-tight">
                Unit Pengelola Darah (UPD)
              </h1>
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Data donor dan kantong darah per faskes: kelengkapan kiriman per variabel, per kunjungan donor dan per kantong darah.
              </p>
            </div>

            <DropletPlusBadge />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div className="w-full sm:w-56">
              <Selectbox
                label="Faskes"
                size="sm"
                value={selectedFaskes}
                onChange={(v) => setSelectedFaskes(String(v || "all"))}
                options={[
                  { label: "Semua faskes (15)", value: "all" },
                  ...UPD_FACILITY_SUMMARIES.slice(0, 10).map((f) => ({ label: f.name, value: f.id })),
                ]}
                block
              />
            </div>
            <div className="w-full sm:w-40">
              <Selectbox
                label="Tag"
                size="sm"
                value={selectedTag}
                onChange={(v) => setSelectedTag(String(v || "all"))}
                options={[
                  { label: "Semua tag", value: "all" },
                  { label: "Kunjungan donor", value: "kunjungan" },
                  { label: "Kantong darah", value: "kantong" },
                ]}
                block
              />
            </div>
            <div className="pb-0.5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bce0d6] dark:border-emerald-800 bg-white dark:bg-[#1a1922] px-3 py-1.5 text-[11.5px] font-semibold text-[#15803d] dark:text-emerald-300 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                Data per 18 Nov 2026 14:56 WIB
              </span>
              <button
                type="button"
                onClick={() => toast.success("Daftar kekurangan variabel UPD (.csv) diunduh")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7ad3c2] bg-white hover:bg-[#e9f8f4] text-[#00705a] px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh Daftar Kekurangan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 pb-10 space-y-5">
        {envMode === "sandbox" && (
          <div className="rounded-xl border border-[#fde047] bg-[#fefce8] dark:bg-amber-950/30 dark:border-amber-800 px-4 py-3 flex items-start gap-3 text-xs">
            <AlertTriangle className="w-4 h-4 text-[#ca8a04] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#854d0e] dark:text-amber-300">Anda sedang melihat data sandbox</p>
              <p className="text-[#a16207] dark:text-amber-400/90 mt-0.5">
                Data uji dari store sandbox (staging). Semua faskes yang mengirim ke sandbox terlihat oleh siapa pun, tanpa kode akses.
              </p>
            </div>
          </div>
        )}

        {/* Nav Underline Tab Bar matching 02-upd.webp */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-[#2e2d3b] text-xs">
          <div className="flex flex-wrap items-center gap-5">
            {(
              [
                { id: "ringkasan", label: "Ringkasan", count: null },
                { id: "variabel", label: "Variabel", count: null },
                { id: "kunjungan", label: "Kunjungan donor", count: String(Math.round(98 * envFactor)) },
                { id: "kantong", label: "Kantong darah", count: String(Math.round(53 * envFactor)) },
                { id: "anomali", label: "Anomali", count: "30" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSectionTab(tab.id)}
                className={`inline-flex items-center gap-1.5 pb-2.5 border-b-2 transition cursor-pointer ${
                  sectionTab === tab.id
                    ? "border-[#00705a] text-[#00705a] dark:text-teal-300 font-bold"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 font-medium"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count && <span className="text-slate-400 font-semibold tabular-nums">{tab.count}</span>}
              </button>
            ))}
          </div>

          <span className="pb-2 text-[11px] text-slate-500">
            Yang sedang dilihat:{" "}
            <strong className="text-[#0f172a] dark:text-white">
              {selectedFaskes === "all"
                ? "Semua faskes"
                : UPD_FACILITY_SUMMARIES.find((f) => f.id === selectedFaskes)?.name}
            </strong>
          </span>
        </div>

        {/* Section 1: Ringkasan */}
        {sectionTab === "ringkasan" && (
          <section className="space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#e0f2fe] text-[#0284c7] text-[11px] font-bold">
                  1
                </span>
                <h2 className="text-[15px] font-bold text-[#0f172a] dark:text-white">Ringkasan</h2>
              </div>
              <p className="text-xs text-slate-500">
                Kelengkapan dihitung dari item wajib dan item bersyarat yang pemicunya terpenuhi. Item opsional dan informasi tidak masuk hitungan.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: "Faskes mengirim data UPD", val: String(envMode === "production" ? 42 : 15), sub: "dari 15 faskes di whitelist" },
                { label: "Kunjungan donor", val: String(Math.round(98 * envFactor)), sub: "52 donor diterima" },
                { label: "Kelengkapan kunjungan", val: envMode === "production" ? "92%" : "88%", sub: "60 kunjungan lengkap" },
                { label: "Kantong darah", val: String(Math.round(53 * envFactor)), sub: "21 didistribusikan, 5 dimusnahkan" },
                { label: "Kelengkapan kantong", val: envMode === "production" ? "96,2%" : "94,4%", sub: "30 kantong lengkap" },
                { label: "Anomali serius", val: "22", sub: "lihat bagian Anomali", danger: true },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-slate-200/90 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                >
                  <p className="text-[11px] font-medium text-slate-500">{kpi.label}</p>
                  <p
                    className={`text-[24px] font-bold mt-1.5 tabular-nums leading-none ${
                      kpi.danger ? "text-[#b91c1c] dark:text-red-400" : "text-[#0f172a] dark:text-white"
                    }`}
                  >
                    {kpi.val}
                  </p>
                  <p className="text-[10.5px] text-slate-400 mt-1.5 leading-snug">{kpi.sub}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
              <div>
                <h3 className="text-sm font-bold text-[#0f172a] dark:text-white">Kelengkapan per faskes</h3>
                <p className="text-xs text-slate-500">Pilih satu baris untuk menyempitkan seluruh halaman ke faskes itu.</p>
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10px] uppercase text-slate-400">
                    <tr>
                      <th className="py-2.5 px-3 font-bold">Faskes</th>
                      <th className="py-2.5 px-3 font-bold">Status</th>
                      <th className="py-2.5 px-3 font-bold text-right">Kunjungan</th>
                      <th className="py-2.5 px-3 font-bold">Kelengkapan kunjungan</th>
                      <th className="py-2.5 px-3 font-bold text-right">Kantong</th>
                      <th className="py-2.5 px-3 font-bold">Kelengkapan kantong</th>
                      <th className="py-2.5 px-3 font-bold">Item paling kurang</th>
                      <th className="py-2.5 px-3 font-bold text-right">Alergi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                    {filteredFacilities.map((f) => (
                      <tr
                        key={f.id}
                        onClick={() => setSelectedFaskes(selectedFaskes === f.id ? "all" : f.id)}
                        className="hover:bg-teal-50/40 dark:hover:bg-[#1e1d28] cursor-pointer"
                      >
                        <td className="py-2.5 px-3">
                          <p className="font-bold text-[#0f172a] dark:text-white">{f.name}</p>
                          <p className="text-[10.5px] font-mono text-slate-400">{f.utdCode}</p>
                        </td>
                        <td className="py-2.5 px-3 space-y-1">
                          <Badge
                            size="sm"
                            rounded="full"
                            variant={
                              f.status === "Lengkap" ? "success" : f.status === "Perlu Perhatian" ? "info" : "danger"
                            }
                            label={f.status}
                          />
                          <div>
                            <span
                              className={`text-[9.5px] font-semibold px-1.5 py-0.5 rounded ${
                                f.ihsIdentified ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
                              }`}
                            >
                              {f.ihsIdentified ? "IHS Teridentifikasi" : "Belum Mapping IHS"}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold tabular-nums">{f.kunjungan}</td>
                        <td className="py-2.5 px-3">
                          <UpdProgressBar pct={f.pctKunjungan} />
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold tabular-nums">{f.kantong}</td>
                        <td className="py-2.5 px-3">
                          <UpdProgressBar pct={f.pctKantong} />
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex flex-wrap gap-1">
                            {f.errorTags.length === 0 ? (
                              <span className="text-[11px] text-emerald-600 font-semibold">—</span>
                            ) : (
                              f.errorTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-1.5 py-0.5 text-[10px] font-bold text-red-700 dark:text-red-300"
                                >
                                  {tag}
                                </span>
                              ))
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right tabular-nums">{f.alergi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Section 2: Kelengkapan per Variabel */}
        {showSection("variabel") && (
          <section className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-5 shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#e0f2fe] text-[#0284c7] text-[11px] font-bold">
                2
              </span>
              <h2 className="text-sm font-bold text-[#0f172a] dark:text-white">Kelengkapan per variabel</h2>
            </div>

            {selectedTag !== "kantong" && (
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#00705a]">Kunjungan donor</p>
                {UPD_DONOR_VARIABLE_GROUPS.map((grp) => (
                  <div key={grp.groupTitle} className="space-y-1.5">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{grp.groupTitle}</p>
                    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10px] uppercase text-slate-400">
                          <tr>
                            <th className="py-2 px-3 font-bold">Variabel FHIR</th>
                            <th className="py-2 px-3 font-bold">Level</th>
                            <th className="py-2 px-3 font-bold">Kelengkapan</th>
                            <th className="py-2 px-3 font-bold text-right">Terisi</th>
                            <th className="py-2 px-3 font-bold text-right">Kurang</th>
                            <th className="py-2 px-3 font-bold text-right">Error</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                          {grp.items.map((item) => (
                            <tr key={item.code}>
                              <td className="py-2 px-3">
                                <p className="font-semibold text-[#0f172a] dark:text-white">{item.label}</p>
                                <p className="text-[10.5px] font-mono text-slate-400">{item.fhirType}</p>
                              </td>
                              <td className="py-2 px-3">
                                <Badge
                                  size="sm"
                                  rounded="full"
                                  variant={item.level === "Wajib" ? "info" : "neutral"}
                                  label={item.level}
                                />
                              </td>
                              <td className="py-2 px-3">
                                <UpdProgressBar pct={item.pct} />
                              </td>
                              <td className="py-2 px-3 text-right tabular-nums font-semibold">{item.filled}</td>
                              <td className="py-2 px-3 text-right tabular-nums text-amber-600">{item.missing}</td>
                              <td className="py-2 px-3 text-right tabular-nums text-red-600">{item.errors}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedTag !== "kunjungan" && (
              <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-[#2e2d3b]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#00705a]">Kantong darah</p>
                {UPD_BAG_VARIABLE_GROUPS.map((grp) => (
                  <div key={grp.groupTitle} className="space-y-1.5">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{grp.groupTitle}</p>
                    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10px] uppercase text-slate-400">
                          <tr>
                            <th className="py-2 px-3 font-bold">Variabel FHIR</th>
                            <th className="py-2 px-3 font-bold">Level</th>
                            <th className="py-2 px-3 font-bold">Kelengkapan</th>
                            <th className="py-2 px-3 font-bold text-right">Terisi</th>
                            <th className="py-2 px-3 font-bold text-right">Kurang</th>
                            <th className="py-2 px-3 font-bold text-right">Error</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                          {grp.items.map((item) => (
                            <tr key={item.code}>
                              <td className="py-2 px-3">
                                <p className="font-semibold text-[#0f172a] dark:text-white">{item.label}</p>
                                <p className="text-[10.5px] font-mono text-slate-400">{item.fhirType}</p>
                              </td>
                              <td className="py-2 px-3">
                                <Badge
                                  size="sm"
                                  rounded="full"
                                  variant={item.level === "Wajib" ? "info" : "neutral"}
                                  label={item.level}
                                />
                              </td>
                              <td className="py-2 px-3">
                                <UpdProgressBar pct={item.pct} />
                              </td>
                              <td className="py-2 px-3 text-right tabular-nums font-semibold">{item.filled}</td>
                              <td className="py-2 px-3 text-right tabular-nums text-amber-600">{item.missing}</td>
                              <td className="py-2 px-3 text-right tabular-nums text-red-600">{item.errors}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Section 3: Kunjungan Donor */}
        {showSection("kunjungan") && selectedTag !== "kantong" && (
          <section className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#e0f2fe] text-[#0284c7] text-[11px] font-bold">
                  3
                </span>
                <h2 className="text-sm font-bold text-[#0f172a] dark:text-white">Kunjungan donor</h2>
              </div>
              <div className="w-48">
                <Selectbox
                  size="sm"
                  value={visitFilterLayak}
                  onChange={(v) => setVisitFilterLayak(String(v || "all"))}
                  options={[
                    { label: "Semua Status Layak", value: "all" },
                    { label: "Layak", value: "Layak" },
                    { label: "Ditunda sementara", value: "Ditunda sementara" },
                    { label: "Ditolak", value: "Ditolak" },
                  ]}
                  block
                />
              </div>
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10px] uppercase text-slate-400">
                  <tr>
                    <th className="py-2 px-3 font-bold">Tanggal &amp; ID</th>
                    <th className="py-2 px-3 font-bold">Faskes</th>
                    <th className="py-2 px-3 font-bold">Pendonor</th>
                    <th className="py-2 px-3 font-bold">Layak</th>
                    <th className="py-2 px-3 font-bold">IMLTD</th>
                    <th className="py-2 px-3 font-bold">Kelengkapan</th>
                    <th className="py-2 px-3 font-bold">Item kurang</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                  {filteredVisits.map((v) => (
                    <tr key={v.id} className="hover:bg-slate-50/70 dark:hover:bg-[#1e1d28]">
                      <td className="py-2 px-3">
                        <p className="font-semibold text-[#0f172a] dark:text-white">{v.tanggal}</p>
                        <p className="text-[10.5px] font-mono text-slate-400">{v.id}</p>
                      </td>
                      <td className="py-2 px-3 font-medium">{v.faskes}</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-300">{v.pendonor}</td>
                      <td className="py-2 px-3">
                        <Badge
                          size="sm"
                          rounded="full"
                          variant={
                            v.layak === "Layak" ? "success" : v.layak === "Ditunda sementara" ? "warning" : "danger"
                          }
                          label={v.layak}
                        />
                      </td>
                      <td className="py-2 px-3">
                        <Badge
                          size="sm"
                          rounded="full"
                          variant={v.imltd === "Non-Reaktif" ? "success" : v.imltd === "Menunggu" ? "neutral" : "danger"}
                          label={v.imltd}
                        />
                      </td>
                      <td className="py-2 px-3">
                        <UpdProgressBar pct={v.kelengkapan} />
                      </td>
                      <td className="py-2 px-3">
                        <div className="flex flex-wrap gap-1">
                          {v.missingFields.length === 0 ? (
                            <span className="text-emerald-600 font-semibold">—</span>
                          ) : (
                            v.missingFields.map((mf) => (
                              <span
                                key={mf}
                                className="rounded bg-amber-50 border border-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-800"
                              >
                                {mf}
                              </span>
                            ))
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 4: Kantong Darah */}
        {showSection("kantong") && selectedTag !== "kunjungan" && (
          <section className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#e0f2fe] text-[#0284c7] text-[11px] font-bold">
                4
              </span>
              <h2 className="text-sm font-bold text-[#0f172a] dark:text-white">Kantong darah</h2>
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10px] uppercase text-slate-400">
                  <tr>
                    <th className="py-2 px-3 font-bold">Kode Kantong</th>
                    <th className="py-2 px-3 font-bold">Faskes</th>
                    <th className="py-2 px-3 font-bold">Komponen</th>
                    <th className="py-2 px-3 font-bold">Gol.</th>
                    <th className="py-2 px-3 font-bold">IMLTD</th>
                    <th className="py-2 px-3 font-bold">Kedaluwarsa</th>
                    <th className="py-2 px-3 font-bold">Kelengkapan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                  {UPD_BLOOD_BAGS.map((bag) => (
                    <tr key={bag.kode}>
                      <td className="py-2 px-3 font-mono font-bold text-[#0f172a] dark:text-white">{bag.kode}</td>
                      <td className="py-2 px-3">{bag.faskes}</td>
                      <td className="py-2 px-3 font-medium">{bag.komponen}</td>
                      <td className="py-2 px-3 font-bold">{bag.golDarah}</td>
                      <td className="py-2 px-3">
                        <Badge
                          size="sm"
                          rounded="full"
                          variant={
                            bag.imltd === "Lolos IMLTD"
                              ? "success"
                              : bag.imltd === "Karantina"
                              ? "warning"
                              : "danger"
                          }
                          label={bag.imltd}
                        />
                      </td>
                      <td className="py-2 px-3 tabular-nums text-slate-600">{bag.kadaluwarsa}</td>
                      <td className="py-2 px-3">
                        <UpdProgressBar pct={bag.kelengkapan} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 5: Anomali */}
        {showSection("anomali") && (
          <section className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#fee2e2] text-[#dc2626] text-[11px] font-bold">
                5
              </span>
              <h2 className="text-sm font-bold text-[#0f172a] dark:text-white">Anomali serius</h2>
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10px] uppercase text-slate-400">
                  <tr>
                    <th className="py-2 px-3 font-bold">Tingkat</th>
                    <th className="py-2 px-3 font-bold">Aturan Validasi</th>
                    <th className="py-2 px-3 font-bold">Faskes</th>
                    <th className="py-2 px-3 font-bold text-right">Jumlah</th>
                    <th className="py-2 px-3 font-bold">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                  {UPD_ANOMALIES.map((a) => (
                    <tr key={a.id}>
                      <td className="py-2 px-3">
                        <Badge
                          size="sm"
                          rounded="full"
                          variant={a.severity === "Tinggi" ? "danger" : a.severity === "Sedang" ? "warning" : "neutral"}
                          label={a.severity}
                        />
                      </td>
                      <td className="py-2 px-3 font-bold text-[#0f172a] dark:text-white">{a.aturan}</td>
                      <td className="py-2 px-3 font-medium">{a.faskes}</td>
                      <td className="py-2 px-3 text-right font-extrabold tabular-nums">{a.jumlah}</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-300 leading-relaxed">{a.deskripsi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
