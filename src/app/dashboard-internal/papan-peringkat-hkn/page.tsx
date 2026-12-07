"use client";

import React, { useMemo, useState } from "react";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Input from "@ttdk-design-system/library-react/web/input";
import "@ttdk-design-system/library-react/web/input/input.css";
import Accordion from "@ttdk-design-system/library-react/web/accordion";
import "@ttdk-design-system/library-react/web/accordion/accordion.css";
import { Award, Medal, ShieldCheck, Trophy } from "lucide-react";

interface KlLeaderboardRow {
  rankPart: number;
  kl: string;
  fullName: string;
  pegawai: number;
  partisipan: number;
  pctPart: number;
  valid: number;
  rankFit: number | null;
  baikAtas: number;
  pctBaik: number;
  levels: [number, number, number, number, number];
}

const KL_LEADERBOARD: KlLeaderboardRow[] = [
  { rankPart: 1, kl: "Kemenko Kumham Impas", fullName: "Kementerian Koordinator Bidang Hukum, Hak Asasi Manusia, Imigrasi, dan Pemasyarakatan", pegawai: 243, partisipan: 95, pctPart: 39.1, valid: 77, rankFit: null, baikAtas: 12, pctBaik: 15.6, levels: [10, 40, 34, 11, 5] },
  { rankPart: 2, kl: "Kemenko PMK", fullName: "Kementerian Koordinator Bidang Pembangunan Manusia dan Kebudayaan", pegawai: 399, partisipan: 136, pctPart: 34.1, valid: 115, rankFit: 3, baikAtas: 18, pctBaik: 15.7, levels: [9, 39, 36, 11, 5] },
  { rankPart: 3, kl: "Kemenpora", fullName: "Kementerian Pemuda dan Olahraga", pegawai: 1380, partisipan: 268, pctPart: 19.4, valid: 213, rankFit: 6, baikAtas: 13, pctBaik: 6.1, levels: [14, 48, 32, 4, 2] },
  { rankPart: 4, kl: "Kemenhaj", fullName: "Kementerian Haji dan Umrah", pegawai: 4654, partisipan: 788, pctPart: 16.5, valid: 647, rankFit: 4, baikAtas: 74, pctBaik: 11.4, levels: [12, 43, 33, 8, 4] },
  { rankPart: 5, kl: "Kemendukbangga/BKKBN", fullName: "Kementerian Kependudukan dan Pembangunan Keluarga / BKKBN", pegawai: 20621, partisipan: 2969, pctPart: 14.4, valid: 2407, rankFit: 5, baikAtas: 203, pctBaik: 8.4, levels: [13, 46, 32, 6, 3] },
  { rankPart: 6, kl: "KemenPPPA", fullName: "Kementerian Pemberdayaan Perempuan dan Perlindungan Anak", pegawai: 548, partisipan: 49, pctPart: 8.9, valid: 38, rankFit: null, baikAtas: 0, pctBaik: 0.0, levels: [18, 52, 30, 0, 0] },
  { rankPart: 7, kl: "Kemenimipas", fullName: "Kementerian Imigrasi dan Pemasyarakatan", pegawai: 64417, partisipan: 3303, pctPart: 5.1, valid: 3305, rankFit: 1, baikAtas: 531, pctBaik: 16.1, levels: [10, 41, 33, 10, 6] },
  { rankPart: 8, kl: "BKN", fullName: "Badan Kepegawaian Negara", pegawai: 3286, partisipan: 115, pctPart: 3.5, valid: 74, rankFit: 8, baikAtas: 4, pctBaik: 5.4, levels: [16, 49, 30, 4, 1] },
  { rankPart: 9, kl: "Kemenkes", fullName: "Kementerian Kesehatan", pegawai: 68712, partisipan: 1408, pctPart: 2.0, valid: 723, rankFit: 2, baikAtas: 115, pctBaik: 15.9, levels: [11, 40, 33, 10, 6] },
  { rankPart: 10, kl: "Kemenko Polkam", fullName: "Kementerian Koordinator Bidang Politik dan Keamanan", pegawai: 450, partisipan: 7, pctPart: 1.6, valid: 4, rankFit: null, baikAtas: 0, pctBaik: 0.0, levels: [25, 50, 25, 0, 0] },
  { rankPart: 11, kl: "Kemenko PM", fullName: "Kementerian Koordinator Bidang Pemberdayaan Masyarakat", pegawai: 78, partisipan: 1, pctPart: 1.3, valid: 1, rankFit: null, baikAtas: 0, pctBaik: 0.0, levels: [0, 100, 0, 0, 0] },
  { rankPart: 12, kl: "Komdigi", fullName: "Kementerian Komunikasi dan Digital", pegawai: 5508, partisipan: 51, pctPart: 0.9, valid: 23, rankFit: null, baikAtas: 8, pctBaik: 34.8, levels: [5, 30, 30, 20, 15] },
  { rankPart: 13, kl: "Kemenaker", fullName: "Kementerian Ketenagakerjaan", pegawai: 3056, partisipan: 29, pctPart: 0.9, valid: 24, rankFit: null, baikAtas: 3, pctBaik: 12.5, levels: [12, 42, 33, 9, 4] },
  { rankPart: 14, kl: "Kemendagri", fullName: "Kementerian Dalam Negeri", pegawai: 7468, partisipan: 43, pctPart: 0.6, valid: 14, rankFit: null, baikAtas: 2, pctBaik: 14.3, levels: [14, 36, 36, 10, 4] },
  { rankPart: 15, kl: "PPN/Bappenas", fullName: "Kementerian Perencanaan Pembangunan Nasional / Bappenas", pegawai: 2353, partisipan: 12, pctPart: 0.5, valid: 8, rankFit: null, baikAtas: 1, pctBaik: 12.5, levels: [12, 40, 35, 8, 5] },
  { rankPart: 16, kl: "Kementerian PU", fullName: "Kementerian Pekerjaan Umum", pegawai: 43201, partisipan: 195, pctPart: 0.5, valid: 108, rankFit: 7, baikAtas: 6, pctBaik: 5.6, levels: [15, 50, 29, 4, 2] },
  { rankPart: 17, kl: "Lemhannas RI", fullName: "Lembaga Ketahanan Nasional Republik Indonesia", pegawai: 285, partisipan: 1, pctPart: 0.4, valid: 1, rankFit: null, baikAtas: 0, pctBaik: 0.0, levels: [0, 100, 0, 0, 0] },
  { rankPart: 18, kl: "LKPP", fullName: "Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah", pegawai: 453, partisipan: 1, pctPart: 0.2, valid: 0, rankFit: null, baikAtas: 0, pctBaik: 0.0, levels: [20, 40, 40, 0, 0] },
  { rankPart: 19, kl: "Kemendikdasmen", fullName: "Kementerian Pendidikan Dasar dan Menengah", pegawai: 13360, partisipan: 14, pctPart: 0.1, valid: 3, rankFit: null, baikAtas: 1, pctBaik: 33.3, levels: [0, 33, 33, 34, 0] },
  { rankPart: 20, kl: "Polri", fullName: "Kepolisian Negara Republik Indonesia", pegawai: 17538, partisipan: 8, pctPart: 0.0, valid: 3, rankFit: null, baikAtas: 1, pctBaik: 33.3, levels: [0, 33, 33, 20, 14] },
  { rankPart: 21, kl: "BPOM", fullName: "Badan Pengawas Obat dan Makanan", pegawai: 5415, partisipan: 4, pctPart: 0.1, valid: 2, rankFit: null, baikAtas: 1, pctBaik: 50.0, levels: [0, 50, 0, 50, 0] },
  { rankPart: 22, kl: "Kementerian Keuangan", fullName: "Kementerian Keuangan Republik Indonesia", pegawai: 77118, partisipan: 38, pctPart: 0.0, valid: 19, rankFit: null, baikAtas: 4, pctBaik: 21.1, levels: [10, 40, 30, 15, 5] },
  { rankPart: 23, kl: "BMKG", fullName: "Badan Meteorologi, Klimatologi, dan Geofisika", pegawai: 5844, partisipan: 3, pctPart: 0.1, valid: 2, rankFit: null, baikAtas: 1, pctBaik: 50.0, levels: [0, 50, 0, 50, 0] },
  { rankPart: 24, kl: "Basarnas", fullName: "Badan Nasional Pencarian dan Pertolongan", pegawai: 3715, partisipan: 2, pctPart: 0.1, valid: 2, rankFit: null, baikAtas: 1, pctBaik: 50.0, levels: [0, 25, 25, 25, 25] },
  { rankPart: 25, kl: "BPS", fullName: "Badan Pusat Statistik", pegawai: 20209, partisipan: 12, pctPart: 0.1, valid: 7, rankFit: null, baikAtas: 2, pctBaik: 28.6, levels: [14, 42, 16, 14, 14] },
];

const GLOBAL_DIST = [
  { label: "Kurang Sekali", pct: 12.8, count: 998, color: "#dc2626" },
  { label: "Kurang", pct: 44.4, count: 3455, color: "#f97316" },
  { label: "Cukup", pct: 30.0, count: 2333, color: "#eab308" },
  { label: "Baik", pct: 8.0, count: 624, color: "#16a34a" },
  { label: "Baik Sekali", pct: 4.8, count: 379, color: "#0d9488" },
];

export default function PapanPeringkatKebugaranHknPage() {
  const [searchKl, setSearchKl] = useState("");
  const [showAll, setShowAll] = useState(true);

  const filteredKl = useMemo(() => {
    const q = searchKl.trim().toLowerCase();
    const list = q
      ? KL_LEADERBOARD.filter((r) => r.kl.toLowerCase().includes(q) || r.fullName.toLowerCase().includes(q))
      : KL_LEADERBOARD;
    return showAll ? list : list.slice(0, 15);
  }, [searchKl, showAll]);

  const topFitnessRows = useMemo(
    () =>
      [...KL_LEADERBOARD]
        .filter((r) => r.rankFit !== null)
        .sort((a, b) => (a.rankFit ?? 99) - (b.rankFit ?? 99)),
    []
  );

  return (
    <div className="-mx-4 sm:-mx-8 -my-6 sm:-my-8 min-h-full bg-[#f4f7f7] dark:bg-[#111017] text-slate-800 dark:text-slate-100">
      {/* Top Bar (Matches 05-hkn-papan.webp) */}
      <div className="bg-white dark:bg-[#16151e] border-b border-slate-200/80 dark:border-[#2e2d3b] px-6 sm:px-10 h-12 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 font-bold text-[#0f172a] dark:text-white">
          <img src="/design-system/icons/logo-only.svg" alt="SATUSEHAT" className="w-5 h-5" />
          <span>SATUSEHAT</span>
          <span className="h-4 w-px bg-slate-200 mx-1" />
          <span className="font-normal text-slate-500">Lomba Tes Kebugaran HKN</span>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg bg-[#26b59f] hover:bg-[#1e9e8a] text-white px-3.5 py-1.5 text-[11.5px] font-bold transition cursor-pointer"
        >
          Cetak
        </button>
      </div>

      {/* Full-Bleed Soft Mint Header */}
      <section className="bg-gradient-to-b from-[#d9eee9] via-[#e6f4f0] to-[#f4f7f7] dark:from-[#152522] dark:via-[#15201e] dark:to-[#111017] px-6 sm:px-10 pt-8 pb-6">
        <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#00705a] dark:text-teal-400">
              LOMBA TES KEBUGARAN HKN KE-62
            </p>
            <h1 className="text-2xl sm:text-[32px] font-bold tracking-[-0.02em] text-[#0f172a] dark:text-white leading-tight">
              Papan Peringkat Kebugaran Kementerian dan Lembaga
            </h1>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 pt-0.5">
              <span className="rounded-full bg-white dark:bg-[#1a1922] border border-slate-200 dark:border-[#373547] px-3 py-1 font-semibold">
                Periode HKN 2026 (20 Okt sampai 10 Nov 2026)
              </span>
              <span className="text-slate-500">Terakhir diperbarui 09 Nov 2026, 14:38 WIB</span>
            </div>
          </div>

          {/* Transparent Floating Emblem 62 */}
          <div className="flex flex-col items-center shrink-0 select-none">
            <svg viewBox="0 0 110 72" className="w-24 h-16" fill="none" aria-hidden="true">
              <path d="M40 10C22 14 14 34 20 50C26 62 44 62 48 48C51 37 40 31 32 37" stroke="#00A896" strokeWidth="8.5" strokeLinecap="round" />
              <path d="M52 24C57 12 72 10 80 18C88 26 76 42 54 56H86" stroke="#c0d737" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M84 42L96 30M96 30H88M96 30V38" stroke="#c0d737" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="text-xs font-extrabold text-[#00705a] dark:text-teal-300 -mt-1">Sehat untuk Semua</p>
            <p className="text-[9px] font-semibold text-slate-500">Hari Kesehatan Nasional ke-62</p>
          </div>
        </div>
      </section>

      <div className="max-w-[1140px] mx-auto px-6 sm:px-10 pb-10 space-y-5">
        {/* Row 1: 4 Summary KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { label: "Partisipan", val: "10.219", sub: "dari total 23.335" },
            { label: "K/L Berpartisipasi", val: "52", sub: "dari 94 K/L" },
            { label: "Baik ke Atas", val: "12.9%", sub: "1.000 dari 7.779" },
            { label: "Tes Valid", val: "7.779", sub: "dari 8.332 sesi" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-slate-200/90 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-4 shadow-2xs"
            >
              <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
              <p className="text-[28px] font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums leading-none">
                {kpi.val}
              </p>
              <p className="text-[11px] text-slate-500 mt-1.5 tabular-nums">{kpi.sub}</p>
            </div>
          ))}
        </section>

        {/* Row 2: Exact Pastel Aqua + Mint-Green Side-by-Side Winner Cards matching 05-hkn-papan-full.webp */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Card: Pastel Cyan Gradient */}
          <div className="rounded-2xl border border-[#bce3ea] dark:border-cyan-900/50 bg-gradient-to-b from-[#d9f1f5] via-[#ebf7f9] to-white dark:from-[#13262b] dark:via-[#152226] dark:to-[#16151e] p-5 space-y-4 shadow-2xs">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Lomba Partisipasi Terbanyak</h2>
              <p className="text-[11.5px] text-slate-600 dark:text-slate-300">K/L dengan jumlah partisipan terbanyak.</p>
            </div>

            <div className="rounded-xl border border-white/90 dark:border-[#2e2d3b] bg-white/95 dark:bg-[#1a1924] p-4 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-12 w-12 rounded-full bg-amber-100 border-2 border-amber-300 flex items-center justify-center shrink-0 text-amber-700">
                  <Trophy className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">PERINGKAT 1</span>
                  <p className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                    Kemenko Kumham Impas
                  </p>
                  <p className="text-[10.5px] text-slate-500 truncate">
                    Kementerian Koordinator Bidang Hukum, HAM, Imigrasi, dan Pemasyarakatan
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">39.1%</p>
                <p className="text-[10.5px] text-slate-500 tabular-nums">95 dari 243 pegawai</p>
              </div>
            </div>

            <ul className="divide-y divide-slate-200/60 dark:divide-[#2e2d3b] text-xs">
              {KL_LEADERBOARD.slice(1, 10).map((r) => (
                <li key={r.kl} className="py-2 grid grid-cols-12 items-center gap-2">
                  <div className="col-span-5 flex items-center gap-2 min-w-0">
                    <span className="w-4 text-center font-bold tabular-nums text-slate-500">{r.rankPart}</span>
                    <span className="h-5 w-5 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 text-[#00705a]">
                      <ShieldCheck className="w-3 h-3" />
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">{r.kl}</span>
                  </div>
                  <div className="col-span-4 px-1">
                    <div className="h-1.5 w-full rounded-full bg-white/80 dark:bg-[#252434] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#00A896]"
                        style={{ width: `${Math.min(100, Math.round((r.pctPart / 39.1) * 100))}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 text-right tabular-nums">
                    <span className="font-bold text-slate-900 dark:text-white">{r.pctPart.toFixed(1)}%</span>
                    <span className="block text-[9.5px] text-slate-400">
                      {new Intl.NumberFormat("id-ID").format(r.partisipan)}/{new Intl.NumberFormat("id-ID").format(r.pegawai)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Card: Pastel Mint-Lime Gradient */}
          <div className="rounded-2xl border border-[#bcebc5] dark:border-emerald-900/50 bg-gradient-to-b from-[#dcf7e1] via-[#ecfbf0] to-white dark:from-[#13261a] dark:via-[#14221a] dark:to-[#16151e] p-5 space-y-4 shadow-2xs">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Lomba Kebugaran Terbaik</h2>
              <p className="text-[11.5px] text-slate-600 dark:text-slate-300">
                Persentase partisipan valid berkategori Baik atau Baik Sekali (minimal 100 partisipan).
              </p>
            </div>

            <div className="rounded-xl border border-white/90 dark:border-[#2e2d3b] bg-white/95 dark:bg-[#1a1924] p-4 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-12 w-12 rounded-full bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center shrink-0 text-[#00705a]">
                  <Award className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#00705a]">PERINGKAT 1</span>
                  <p className="font-extrabold text-sm text-slate-900 dark:text-white truncate">Kemenimipas</p>
                  <p className="text-[10.5px] text-slate-500 truncate">
                    Kementerian Imigrasi dan Pemasyarakatan
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xl font-extrabold text-[#00705a] dark:text-teal-300 tabular-nums">16.1%</p>
                <p className="text-[10.5px] text-slate-500 tabular-nums">531 Baik ke atas dari 3.305</p>
              </div>
            </div>

            <ul className="divide-y divide-slate-200/60 dark:divide-[#2e2d3b] text-xs">
              {topFitnessRows.slice(1).map((r) => (
                <li key={r.kl} className="py-2 grid grid-cols-12 items-center gap-2">
                  <div className="col-span-5 flex items-center gap-2 min-w-0">
                    <span className="w-4 text-center font-bold tabular-nums text-slate-500">{r.rankFit}</span>
                    <Medal className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">{r.kl}</span>
                  </div>
                  <div className="col-span-4 px-1">
                    <div className="h-1.5 w-full rounded-full bg-white/80 dark:bg-[#252434] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#16a34a]"
                        style={{ width: `${Math.min(100, Math.round((r.pctBaik / 16.1) * 100))}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 text-right tabular-nums">
                    <span className="font-bold text-slate-900 dark:text-white">{r.pctBaik.toFixed(1)}%</span>
                    <span className="block text-[9.5px] text-slate-400">
                      {r.baikAtas}/{new Intl.NumberFormat("id-ID").format(r.valid)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Row 3: Global Level Distribution */}
        <section className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Sebaran Level Tes Terbaik (Semua Kementerian &amp; Lembaga)
            </h2>
            <p className="text-[11.5px] text-slate-500">
              Satu orang satu tes terbaik dalam periode perlombaan. Kategori Baik dan Baik Sekali menjadi pembanding metrik.
            </p>
          </div>

          <div className="h-6 w-full rounded-full overflow-hidden flex text-[10px] font-bold text-white shadow-inner">
            {GLOBAL_DIST.map((seg) => (
              <div
                key={seg.label}
                className="flex items-center justify-center truncate px-1"
                style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
                title={`${seg.label}: ${seg.count} peserta (${seg.pct}%)`}
              >
                {seg.pct}%
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px]">
            {GLOBAL_DIST.map((seg) => (
              <span key={seg.label} className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
                <span className="font-semibold text-slate-700 dark:text-slate-200">{seg.label}</span>
                <span className="text-slate-500 tabular-nums">
                  {new Intl.NumberFormat("id-ID").format(seg.count)} ({seg.pct}%)
                </span>
              </span>
            ))}
          </div>
        </section>

        {/* Row 4: Full Leaderboard Table */}
        <section className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Papan Peringkat Lengkap K/L</h2>
              <p className="text-xs text-slate-500">Urutan berdasarkan metrik partisipasi L1 atau kebugaran L2 dengan mengikuti pola kolom standar.</p>
            </div>
            <div className="w-full sm:w-64">
              <Input
                size="sm"
                placeholder="Cari nama K/L..."
                value={searchKl}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchKl(e?.target?.value ?? "")}
                block
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10px] uppercase text-slate-500">
                <tr>
                  <th className="py-2.5 px-3 font-bold">L1</th>
                  <th className="py-2.5 px-3 font-bold">Kementerian / Lembaga</th>
                  <th className="py-2.5 px-3 font-bold text-right">Total Pegawai</th>
                  <th className="py-2.5 px-3 font-bold text-right">Partisipan</th>
                  <th className="py-2.5 px-3 font-bold text-right">% Partisipasi</th>
                  <th className="py-2.5 px-3 font-bold text-right">Valid</th>
                  <th className="py-2.5 px-3 font-bold text-center">L2</th>
                  <th className="py-2.5 px-3 font-bold text-right">Baik ke Atas</th>
                  <th className="py-2.5 px-3 font-bold text-right">% Baik</th>
                  <th className="py-2.5 px-3 font-bold">Sebaran Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                {filteredKl.map((row) => (
                  <tr key={row.kl} className="hover:bg-slate-50/70 dark:hover:bg-[#1e1d28]">
                    <td className="py-2 px-3">
                      {row.rankPart <= 3 ? (
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold ${
                            row.rankPart === 1
                              ? "bg-amber-100 text-amber-700 border border-amber-300"
                              : row.rankPart === 2
                              ? "bg-slate-100 text-slate-600 border border-slate-300"
                              : "bg-orange-100 text-orange-700 border border-orange-300"
                          }`}
                        >
                          {row.rankPart}
                        </span>
                      ) : (
                        <span className="font-bold tabular-nums text-slate-500 px-1.5">{row.rankPart}</span>
                      )}
                    </td>
                    <td className="py-2 px-3 max-w-[260px]">
                      <p className="font-bold text-slate-900 dark:text-white">{row.kl}</p>
                      <p className="text-[10.5px] text-slate-500 truncate">{row.fullName}</p>
                    </td>
                    <td className="py-2 px-3 text-right tabular-nums">
                      {new Intl.NumberFormat("id-ID").format(row.pegawai)}
                    </td>
                    <td className="py-2 px-3 text-right tabular-nums font-semibold">
                      {new Intl.NumberFormat("id-ID").format(row.partisipan)}
                    </td>
                    <td className="py-2 px-3 text-right tabular-nums font-bold text-[#00705a]">
                      {row.pctPart.toFixed(1)}%
                    </td>
                    <td className="py-2 px-3 text-right tabular-nums">
                      {new Intl.NumberFormat("id-ID").format(row.valid)}
                    </td>
                    <td className="py-2 px-3 text-center">
                      {row.rankFit ? (
                        <Badge size="sm" rounded="full" variant="warning" label={String(row.rankFit)} />
                      ) : (
                        <span className="text-slate-400">–</span>
                      )}
                    </td>
                    <td className="py-2 px-3 text-right tabular-nums font-semibold">{row.baikAtas}</td>
                    <td className="py-2 px-3 text-right tabular-nums font-bold">{row.pctBaik.toFixed(1)}%</td>
                    <td className="py-2 px-3">
                      <div className="h-2 w-24 rounded-full overflow-hidden flex bg-slate-100">
                        {row.levels.map((p, idx) => (
                          <div key={idx} style={{ width: `${p}%`, backgroundColor: GLOBAL_DIST[idx].color }} />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="text-xs font-semibold text-[#00705a] hover:underline cursor-pointer"
            >
              {showAll ? "Ringkas ke 15 baris" : `Tampilkan seluruh ${KL_LEADERBOARD.length} K/L`}
            </button>
          </div>
        </section>

        {/* Row 5: Standar Ambang Batas KMK */}
        <section className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Standar Ambang Batas Interpretasi KMK Kemenkes
            </h2>
            <p className="text-[11px] text-slate-500">
              Keputusan Menteri Kesehatan Nomor HK.01.07/MENKES/2018/2023 tentang Pedoman Penilaian Tes Kebugaran Jasmani.
            </p>
          </div>

          <Accordion
            variant="default"
            size="md"
            items={[
              {
                value: "rockport",
                title: "Metode Rockport 1,6 km (Usia 18 sampai 59 Tahun)",
                subtitle: "Standar waktu tempuh jalan cepat 1.600 meter bagi usia produktif",
                content:
                  "Mengukur waktu tempuh jalan cepat sejauh 1.600 meter untuk usia produktif (VO2max dihitung dari waktu tempuh, usia, jenis kelamin, berat badan, dan denyut nadi pascatest).",
              },
              {
                value: "jalan6",
                title: "Metode Tes Jalan 6 Menit (Usia 60 Tahun ke Atas / Lansia)",
                subtitle: "Standar jarak tempuh jalan datar selama 6 menit",
                content:
                  "Mengukur jarak tempuh berjalan pada lintasan datar selama 6 menit tanpa berlari; sangat aman bagi peserta lansia maupun memiliki komorbid terkontrol.",
              },
              {
                value: "singletest",
                title: "Single Test (Usia 10 sampai 19 Tahun / Anak Sekolah)",
                subtitle: "Jarak 1,0 km (10–12 tahun) dan 1,6 km (13–19 tahun)",
                content:
                  "Menggunakan jarak tempuh 1.000 meter (kelompok usia 10–12 tahun) dan 1.600 meter (kelompok usia 13–19 tahun).",
              },
            ]}
          />
        </section>

        <footer className="flex items-center justify-between text-[11px] text-slate-500 pt-2">
          <span>Dashboard Lomba Tes Kebugaran HKN ke-62</span>
          <span>SATUSEHAT · Kementerian Kesehatan RI</span>
        </footer>
      </div>
    </div>
  );
}
