"use client";

import React, { useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import {
  DashboardDocLayout,
  DoDontSection,
  SpecRuleGrid,
  TokenUsageTable,
  type DashboardRuleCard,
  type DashboardTokenRow,
  type DoDontItem,
} from "@/components/dashboard/DashboardDocLayout";

type PaletteMode = "brand" | "risk";

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const HOURS = ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];

// Load pasien per [dayIdx][hourIdx]
const PEAK_MATRIX: number[][] = [
  [18, 86, 134, 92, 118, 76, 44, 22],
  [21, 94, 148, 102, 126, 82, 48, 25],
  [16, 82, 129, 88, 112, 74, 41, 20],
  [19, 89, 139, 96, 121, 79, 46, 24],
  [17, 78, 122, 74, 98, 65, 38, 19],
  [12, 54, 79, 68, 52, 34, 28, 16],
  [9, 32, 45, 41, 35, 29, 26, 15],
];

const COMPLIANCE_MONTHS = ["Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const COMPLIANCE_ROWS: { facility: string; scores: (number | null)[] }[] = [
  { facility: "RSUD Provinsi DKI", scores: [94, 96, 98, 97, 99, 98] },
  { facility: "Puskesmas Kecamatan A", scores: [72, 79, 84, 88, 91, 93] },
  { facility: "Klinik Pratama Mitra", scores: [48, 61, 58, 74, 82, null] },
  { facility: "RS Swasta Harapan", scores: [88, 90, 92, 91, 95, 94] },
];

function getHeatBin(value: number): number {
  if (value >= 125) return 5;
  if (value >= 95) return 4;
  if (value >= 65) return 3;
  if (value >= 35) return 2;
  return 1;
}

function getHeatColor(bin: number, mode: PaletteMode): string {
  if (mode === "brand") {
    const map: Record<number, string> = {
      1: "var(--ttdk-chart-set-data-01, #cee6fe)",
      2: "var(--ttdk-chart-set-data-02, #98cafe)",
      3: "var(--ttdk-chart-set-data-03, #60adfe)",
      4: "var(--ttdk-chart-set-data-05, #1e81e8)",
      5: "var(--ttdk-chart-set-data-07, #144e8c)",
    };
    return map[bin];
  }
  const map: Record<number, string> = {
    1: "var(--ttdk-chart-risk-02, #3cc14e)",
    2: "var(--ttdk-chart-risk-03, #bbed56)",
    3: "var(--ttdk-chart-risk-04, #ffcc14)",
    4: "var(--ttdk-chart-risk-06, #ff6a38)",
    5: "var(--ttdk-chart-risk-08, #d50b0b)",
  };
  return map[bin];
}

function getComplianceStyle(score: number | null): { bg: string; color: string } {
  if (score === null) {
    return {
      bg: "var(--ttdk-bg-secondary-disabled, #f1f2f3)",
      color: "var(--ttdk-text-icon-disabled, #969ba2)",
    };
  }
  if (score >= 90) {
    return { bg: "var(--ttdk-chart-set-data-06, #1968bd)", color: "#ffffff" };
  }
  if (score >= 75) {
    return { bg: "var(--ttdk-chart-set-data-04, #3899fe)", color: "#ffffff" };
  }
  if (score >= 60) {
    return { bg: "var(--ttdk-chart-set-data-02, #98cafe)", color: "#141313" };
  }
  return { bg: "var(--ttdk-chart-set-data-01, #cee6fe)", color: "#141313" };
}

const CODE_HEATMAP = `// Pedoman Matriks Heatmap dengan Skala Bin Diskret (--ttdk-chart-set-data-* / --ttdk-chart-risk-*)
const BIN_COLORS = [
  "var(--ttdk-chart-set-data-01)", // Level 1 (Terendah)
  "var(--ttdk-chart-set-data-02)", // Level 2
  "var(--ttdk-chart-set-data-03)", // Level 3
  "var(--ttdk-chart-set-data-05)", // Level 4
  "var(--ttdk-chart-set-data-07)", // Level 5 (Tertinggi)
];

export function HeatmapCell({ value, max }: { value: number | null; max: number }) {
  if (value === null) {
    return <div className="rounded bg-(--ttdk-bg-secondary-disabled) border border-dashed" title="Belum ada data" />;
  }
  const idx = Math.min(4, Math.floor((value / max) * 5));
  return <div className="rounded transition-opacity" style={{ background: BIN_COLORS[idx] }} />;
}`;

const TOKEN_ROWS: DashboardTokenRow[] = [
  {
    token: "--ttdk-chart-set-data-01..07",
    role: "Skala kepadatan berurutan (Sequential)",
    swatch: "var(--ttdk-chart-set-data-05, #1e81e8)",
    usage: "Cocok untuk matriks kunjungan/aktivitas non-bahaya (misal jumlah kunjungan per jam, tingkat kepatuhan pelaporan).",
  },
  {
    token: "--ttdk-chart-risk-01..08",
    role: "Skala beban / kedaruratan (Risk)",
    swatch: "var(--ttdk-chart-risk-06, #ff6a38)",
    usage: "Digunakan jika nilai tinggi berarti kepadatan berlebih/risiko (misal BOR tempat tidur ICU, antrean IGD).",
  },
  {
    token: "--ttdk-bg-secondary-disabled",
    role: "Sel null / faskes tutup",
    swatch: "var(--ttdk-bg-secondary-disabled, #f1f2f3)",
    usage: "Bedakan sel kosong/tutup dari sel bernilai 0 atau rendah dengan latar disabled & garis putus-putus.",
  },
];

const SPEC_CARDS: DashboardRuleCard[] = [
  {
    title: "Jumlah Kelas Warna (Stepped Bins)",
    badge: "5 Kelas Optimal",
    items: [
      "Gunakan 5 langkah warna diskret (bukan gradasi mulus kontinyu) agar mata manusia langsung mengenali klaster tinggi vs sedang.",
      "Izinkan pengguna mengklik blok legenda untuk menyorot hanya sel pada level intensitas tersebut.",
    ],
  },
  {
    title: "Geometri Sel, Spasi & Kontras Teks",
    badge: "WCAG AA",
    items: [
      "Gunakan celah antar-sel 3px–4px dan radius --ttdk-radius-xs (4px–6px) agar batas tiap slot jam/hari tegas.",
      "Jika menampilkan angka di dalam sel (hanya bila lebar sel >= 44px), balik warna teks otomatis antara #141313 (level 1–2) dan #ffffff (level 4–5).",
    ],
  },
  {
    title: "Crosshair Baris & Kolom",
    badge: "Interaksi Matriks",
    items: [
      "Saat sel di-hover atau difokuskan keyboard, sorot label baris dan label kolom yang bersinggungan untuk meminimalkan salah baca baris.",
      "Tampilkan tooltip terstruktur berisi label baris, slot waktu, angka absolut, serta perbandingan terhadap rata-rata slot tersebut.",
    ],
  },
  {
    title: "Kalibrasi Sumbu Waktu",
    badge: "Urutan Kronologis",
    items: [
      "Susun hari Senin -> Minggu dan jam secara berurutan dari kiri/atas ke kanan/bawah.",
      "Jika fasilitas tutup pada jam/hari tertentu, tandai eksplisit sebagai 'Tutup / Null' agar tidak diartikan sebagai kinerja lambat.",
    ],
  },
];

const DO_DONT_ITEMS: DoDontItem[] = [
  {
    doText: "Batasi skala intensitas ke 5 kelas diskret serta balik warna teks sel gelap/putih agar kontras >= 4.5:1 tetap terjaga.",
    dontText: "Menulis teks abu-abu muda tetap di atas sel heatmap terang ataupun teks hitam di atas sel merah/biru pekat.",
  },
  {
    doText: "Sembunyikan angka di dalam sel saat grid sangat padat (misal matriks 365 hari x 1) dan tampilkan angka di tooltip saat hover.",
    dontText: "Memaksakan label 3–4 digit di dalam kotak kecil 18x18px sehingga angka bertumpuk.",
  },
  {
    doText: "Sediakan sorotan legenda interaktif agar analis bisa langsung melihat semua jam puncak (Peak Hours).",
    dontText: "Membuat legenda statis tanpa rentang angka pasti (hanya label 'Sedikit - Banyak').",
  },
  {
    doText: "Pisahkan tampilan nilai 0 dari nilai null (belum lapor / tutup).",
    dontText: "Mewarnai sel yang belum mengirim laporan dengan warna yang sama dengan angka terendah.",
  },
];

const A11Y_NOTES = [
  "Setiap sel matriks pada contoh berbasis grid/tabel dapat difokuskan via keyboard serta menyertakan aria-label deskriptif (contoh: 'Selasa pukul 10:00, 148 pasien, beban sangat tinggi').",
  "Sertakan keterangan kelas angka ('Rendah <35', 'Kritis >=125') berdampingan dengan warna agar informasi tidak bergantung pada persepsi warna saja.",
];

export default function HeatmapGuidelinePage() {
  const [palette, setPalette] = useState<PaletteMode>("brand");
  const [activeBin, setActiveBin] = useState<number | null>(null);
  const [hoveredCell, setHoveredCell] = useState<{ dayIdx: number; hourIdx: number; value: number } | null>({
    dayIdx: 1,
    hourIdx: 2,
    value: 148,
  });

  const binLabels =
    palette === "brand"
      ? ["1: 0–34", "2: 35–64", "3: 65–94", "4: 95–124", "5: >= 125"]
      : ["Aman (0–34)", "Normal (35–64)", "Padat (65–94)", "Tinggi (95–124)", "Kritis (>=125)"];

  return (
    <DashboardDocLayout
      title="Dashboard: Heatmap"
      desc="Pedoman visualisasi matriks intensitas (Jam x Hari, Kepatuhan Bulanan Faskes) dengan skala 5 kelas diskret, crosshair baris-kolom, serta kontras teks adaptif."
      patternTag="--ttdk-chart-set-data-* · --ttdk-chart-risk-* · Matrix Grid"
      recommendedLib="CSS Grid / SVG Matrix + TTDK Stepped Palette"
      rulesContent={
        <>
          <TokenUsageTable rows={TOKEN_ROWS} />
          <SpecRuleGrid cards={SPEC_CARDS} />
        </>
      }
      doDontContent={
        <DoDontSection items={DO_DONT_ITEMS} accessibilityNotes={A11Y_NOTES} />
      }
    >
      {/* Card 1: Peak Load Matrix */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            1. Matriks Kepadatan Jam &times; Hari (Skala Intensitas vs Risiko &amp; Filter Legenda)
          </span>
          <Tabs
            variant="pills"
            size="sm"
            value={palette}
            onChange={(v) => setPalette(v as PaletteMode)}
            items={[
              { label: "Intensitas Brand", value: "brand" },
              { label: "Skala Risiko Beban", value: "risk" },
            ]}
          />
        </div>
        <div className="ttdk-card-body space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-500">Klik Legenda untuk Sorot:</span>
              {binLabels.map((lbl, idx) => {
                const bin = idx + 1;
                const isPicked = activeBin === bin;
                return (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setActiveBin((cur) => (cur === bin ? null : bin))}
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-xs transition-all cursor-pointer ${
                      isPicked
                        ? "border-slate-900 dark:border-white font-bold bg-slate-100 dark:bg-[#252433]"
                        : "border-slate-200 dark:border-[#2e2d3b] hover:bg-slate-50 dark:hover:bg-[#1f1e29]"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-xs shrink-0"
                      style={{ background: getHeatColor(bin, palette) }}
                    />
                    <span>{lbl}</span>
                  </button>
                );
              })}
              {activeBin !== null && (
                <Button size="sm" variant="neutral" appearance="ghost" onClick={() => setActiveBin(null)}>
                  Reset Sorot
                </Button>
              )}
            </div>

            {hoveredCell && (
              <Badge
                size="sm"
                variant="primary"
                label={`${DAYS[hoveredCell.dayIdx]} ${HOURS[hoveredCell.hourIdx]} · ${hoveredCell.value} pasien`}
              />
            )}
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[520px] select-none">
              <div className="grid grid-cols-[64px_repeat(8,minmax(0,1fr))] gap-1.5 mb-1.5">
                <div />
                {HOURS.map((h, hIdx) => (
                  <div
                    key={h}
                    className={`text-center text-[11px] font-mono py-1 rounded ${
                      hoveredCell?.hourIdx === hIdx
                        ? "font-bold text-teal-700 dark:text-teal-400 bg-teal-50/70 dark:bg-teal-950/40"
                        : "text-slate-500"
                    }`}
                  >
                    {h}
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                {DAYS.map((day, dIdx) => (
                  <div key={day} className="grid grid-cols-[64px_repeat(8,minmax(0,1fr))] gap-1.5 items-center">
                    <div
                      className={`text-xs font-semibold px-2 py-1.5 rounded ${
                        hoveredCell?.dayIdx === dIdx
                          ? "text-teal-700 dark:text-teal-400 bg-teal-50/70 dark:bg-teal-950/40"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {day}
                    </div>
                    {PEAK_MATRIX[dIdx].map((val, hIdx) => {
                      const bin = getHeatBin(val);
                      const dimmed = activeBin !== null && activeBin !== bin;
                      const isHovered = hoveredCell?.dayIdx === dIdx && hoveredCell?.hourIdx === hIdx;
                      return (
                        <button
                          key={`${dIdx}-${hIdx}`}
                          type="button"
                          onMouseEnter={() => setHoveredCell({ dayIdx: dIdx, hourIdx: hIdx, value: val })}
                          onFocus={() => setHoveredCell({ dayIdx: dIdx, hourIdx: hIdx, value: val })}
                          aria-label={`${day} jam ${HOURS[hIdx]}: ${val} pasien`}
                          className="h-9 rounded-md border transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#00A896]"
                          style={{
                            background: getHeatColor(bin, palette),
                            opacity: dimmed ? 0.2 : 1,
                            borderColor: isHovered ? "#141313" : "rgba(0,0,0,0.06)",
                            transform: isHovered ? "scale(1.04)" : undefined,
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_HEATMAP} lang="tsx" />
      </div>

      {/* Card 2: Annotated Table Heatmap + Null State */}
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">
            2. Tabel Matriks Beranotasi (%) dengan Kontras Teks Otomatis &amp; Status Null
          </span>
        </div>
        <div className="ttdk-card-body space-y-3">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 m-0">
            Saat ukuran sel cukup lebar (&gt;= 44px), angka metrik boleh ditampilkan langsung di
            dalam sel asalkan warna teks otomatis menyesuaikan tingkat kecerahan latar (kontras
            WCAG &gt;= 4.5:1) dan data yang belum masuk ditandai sebagai <code>N/A</code>.
          </p>
          <div className="overflow-x-auto">
            <table className="ttdk-table min-w-[540px]">
              <thead>
                <tr>
                  <th>Fasilitas Kesehatan</th>
                  {COMPLIANCE_MONTHS.map((m) => (
                    <th key={m} className="text-center">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPLIANCE_ROWS.map((row) => (
                  <tr key={row.facility}>
                    <td className="font-semibold text-xs sm:text-sm">{row.facility}</td>
                    {row.scores.map((score, i) => {
                      const st = getComplianceStyle(score);
                      return (
                        <td key={i} className="p-1.5!">
                          <div
                            className="h-9 rounded-md flex items-center justify-center text-xs font-bold tabular-nums border border-black/5"
                            style={{
                              background: st.bg,
                              color: st.color,
                              borderStyle: score === null ? "dashed" : "solid",
                            }}
                          >
                            {score === null ? "N/A" : `${score}%`}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <CodeSnippet
          code={`// Kontras Teks Otomatis untuk Sel Beranotasi:
// - Skor < 75% (bin terang --ttdk-chart-set-data-01..02) -> teks gelap #141313
// - Skor >= 75% (bin pekat --ttdk-chart-set-data-04..07) -> teks putih #ffffff
// - Skor === null -> tampilkan 'N/A' dengan latar --ttdk-bg-secondary-disabled dan border dashed.`}
          lang="tsx"
        />
      </div>
    </DashboardDocLayout>
  );
}
