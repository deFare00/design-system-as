"use client";

import React, { useMemo, useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Modal from "@ttdk-design-system/library-react/web/modal";
import "@ttdk-design-system/library-react/web/modal/modal.css";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import { ArrowUp, Download, Info, Search } from "lucide-react";
import { DailyStackedBarChart } from "@/components/dashboard-internal/DailyStackedBarChart";
import {
  BSRE_FASKES_OPTIONS,
  BSRE_PERIOD_OPTIONS,
  BSRE_PRACTITIONER_ROWS,
  ISSUE_DAILY_SERIES,
  KYC_DAILY_SERIES,
  SIGNING_DAILY_SERIES,
  type BsrePractitionerRow,
} from "@/lib/internal-bsre-upd-data";

function SignatureIllustrationBadge() {
  return (
    <div className="hidden sm:flex h-24 w-24 shrink-0 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#c9ede5] via-[#dff4ef] to-white dark:from-[#1b3630] dark:via-[#172825] dark:to-[#1a1922] border border-white/90 dark:border-teal-800/40 shadow-[0_8px_24px_rgba(0,112,90,0.08)]">
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
        <path
          d="M42.5 14.5L49.5 21.5L26 45L17 47L19 38L42.5 14.5Z"
          stroke="#00796B"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M36.5 20.5L43.5 27.5" stroke="#00796B" strokeWidth="3" strokeLinecap="round" />
        <path d="M31 47H48" stroke="#00796B" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function StatusPill({ label, tone }: { label: string; tone: "green" | "amber" | "red" }) {
  const cls =
    tone === "green"
      ? "bg-[#e6f6ec] text-[#15803d] border-[#bbf7d0]"
      : tone === "red"
      ? "bg-[#fef2f2] text-[#b91c1c] border-[#fecaca]"
      : "bg-[#fef9e7] text-[#a16207] border-[#fde68a]";
  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${cls}`}>
      {label}
    </span>
  );
}

export default function MonitoringSertifikatElektronikPage() {
  const [faskes, setFaskes] = useState("org-11111111111");
  const [period, setPeriod] = useState("90d");
  const [searchText, setSearchText] = useState("");
  const [filterCert, setFilterCert] = useState("all");
  const [filterIsdk, setFilterIsdk] = useState("all");
  const [filterKyc, setFilterKyc] = useState("all");
  const [activeTab, setActiveTab] = useState<"praktisi" | "pengajuan" | "signing" | "kyc" | "ssm">("praktisi");
  const [page, setPage] = useState(1);
  const [selectedPractitioner, setSelectedPractitioner] = useState<BsrePractitionerRow | null>(null);

  const periodFactor = period === "30d" ? 0.42 : period === "all" ? 1.25 : 1;
  const faskesFactor = faskes === "org-11111111111" ? 1 : faskes === "org-100002314" ? 1.18 : 0.78;
  const mul = periodFactor * faskesFactor;

  const filteredRows = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return BSRE_PRACTITIONER_ROWS.filter((r) => {
      if (q && !r.nama.toLowerCase().includes(q) && !r.spesialisasi.toLowerCase().includes(q)) return false;
      if (filterCert !== "all" && r.sertifikatStatus !== filterCert) return false;
      if (filterIsdk !== "all" && r.pengajuanResult !== filterIsdk) return false;
      if (filterKyc !== "all" && r.kycStatus !== filterKyc) return false;
      return true;
    });
  }, [searchText, filterCert, filterIsdk, filterKyc]);

  const pageSize = 20;
  const pagedRows = filteredRows.slice(((page - 1) % 2) * pageSize, (((page - 1) % 2) + 1) * pageSize);

  const handleExportCsv = () => {
    const headers = [
      "Nama Lengkap",
      "NIK",
      "Nomor IHS",
      "Jenis & Spesialisasi",
      "KYC Dukcapil",
      "Sertifikat ISDK",
      "Hasil Pengajuan ISDK",
      "Signing Berhasil/Gagal",
      "Panggilan SSM",
    ];
    const csvRows = [
      headers.join(","),
      ...filteredRows.map((r) =>
        [
          `"${r.nama}"`,
          r.nik,
          r.ihs,
          `"${r.spesialisasi}"`,
          r.kycStatus,
          r.sertifikatStatus,
          r.pengajuanResult,
          `${r.signingOk}/${r.signingFail}`,
          r.ssmCalls,
        ].join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bsre-praktisi-${faskes}-${period}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Berhasil mengunduh ${filteredRows.length} baris log sertifikat elektronik (.csv)`);
  };

  return (
    <div
      id="bsre-top"
      className="-mx-4 sm:-mx-8 -my-6 sm:-my-8 min-h-full bg-[#f4f7f7] dark:bg-[#111017] text-slate-800 dark:text-slate-100"
    >
      {/* Top SATUSEHAT Mini App Bar */}
      <div className="bg-white dark:bg-[#16151e] border-b border-slate-200/80 dark:border-[#2e2d3b] px-6 sm:px-10 h-12 flex items-center gap-3 text-xs">
        <div className="flex items-center gap-2 font-bold text-[#0f172a] dark:text-white">
          <img src="/design-system/icons/logo-only.svg" alt="SATUSEHAT" className="w-5 h-5" />
          <span className="tracking-tight text-[13px]">SATUSEHAT</span>
        </div>
        <span className="h-4 w-px bg-slate-200 dark:bg-[#2e2d3b]" />
        <span className="font-normal text-slate-500">Monitoring Profil Sertifikat Elektronik</span>
      </div>

      {/* Full-bleed Mint Top Hero Header (01-bsre.webp exact match) */}
      <section className="bg-gradient-to-b from-[#d8efe9] via-[#e6f5f1] to-[#f4f7f7] dark:from-[#152522] dark:via-[#15201e] dark:to-[#111017] px-6 sm:px-10 pt-8 pb-6">
        <div className="max-w-[1140px] mx-auto space-y-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#00705a] dark:text-teal-400">
                SATUSEHAT · TANDA TANGAN ELEKTRONIK PRAKTISI
              </p>
              <h1 className="text-2xl sm:text-[32px] font-bold tracking-[-0.02em] text-[#0f172a] dark:text-white leading-tight">
                Monitoring Profil Sertifikat Elektronik
              </h1>
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Sertifikat elektronik praktisi per tempat praktik: terdaftar di FHIR, pengajuan ke BSrE dan{" "}
                <em>document signing</em> yang tercatat di ISDK. Satu NIK dihitung sekali.
              </p>
            </div>

            <SignatureIllustrationBadge />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div className="w-full sm:w-64">
              <Selectbox
                label="Tempat praktik (faskes)"
                size="sm"
                options={BSRE_FASKES_OPTIONS}
                value={faskes}
                onChange={(v) => setFaskes(String(v || "org-11111111111"))}
                block
              />
            </div>
            <div className="w-full sm:w-44">
              <Selectbox
                label="Periode"
                size="sm"
                options={BSRE_PERIOD_OPTIONS}
                value={period}
                onChange={(v) => setPeriod(String(v || "90d"))}
                block
              />
            </div>
            <div className="pb-0.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bce0d6] dark:border-emerald-800 bg-white dark:bg-[#1a1922] px-3 py-1.5 text-[11.5px] font-semibold text-[#15803d] dark:text-emerald-300 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                Data per 13 Nov 2026, 08:35 WIB
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1140px] mx-auto px-6 sm:px-10 pb-10 space-y-5">
        {/* Row 1: 4 Summary KPI Cards with exact 01-bsre.webp color coding (slate, green 72, slate 70, red 7) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="rounded-xl border border-slate-200/90 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <div className="flex items-start justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>Praktisi terdaftar di faskes</span>
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            </div>
            <p className="text-[28px] font-bold text-[#0f172a] dark:text-white mt-2.5 tabular-nums leading-none">
              {new Intl.NumberFormat("id-ID").format(Math.round(4002 * faskesFactor))}
            </p>
            <p className="text-[11px] text-slate-500 mt-2">
              NIK unik, {faskes === "org-11111111111" ? "Organization/11111111111" : `Organization/${faskes.slice(4)}`}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/90 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <div className="flex items-start justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>Praktisi punya sertifikat elektronik</span>
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            </div>
            <p className="text-[28px] font-bold text-[#15803d] dark:text-emerald-400 mt-2.5 tabular-nums leading-none">
              {Math.round(72 * mul)}
            </p>
            <p className="text-[11px] text-slate-500 mt-2">sertifikat BSrE valid di ISDK</p>
          </div>

          <div className="rounded-xl border border-slate-200/90 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <div className="flex items-start justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>Berhasil mendapatkan sertifikat</span>
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            </div>
            <p className="text-[28px] font-bold text-[#0f172a] dark:text-white mt-2.5 tabular-nums leading-none">
              {Math.round(70 * mul)}
            </p>
            <p className="text-[11px] text-slate-500 mt-2">
              NIK unik dalam {period === "30d" ? "30" : "90"} hari, sepanjang waktu 72
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/90 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <div className="flex items-start justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>Gagal mendapatkan sertifikat</span>
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            </div>
            <p className="text-[28px] font-bold text-[#b91c1c] dark:text-red-400 mt-2.5 tabular-nums leading-none">
              {Math.max(1, Math.round(7 * mul))}
            </p>
            <p className="text-[11px] text-slate-500 mt-2 leading-snug">
              NIK unik dalam 90 hari: kedaluwarsa 2, pendaftaran ditolak 5. Sepanjang waktu 7. Menunggu penerbitan 2
            </p>
          </div>
        </section>

        {/* Chart 1: KYC Dukcapil */}
        <DailyStackedBarChart
          title="KYC Dukcapil"
          subtitle="Verifikasi wajah ke Dukcapil dari SATUSEHAT Mobile, tanggal WIB, NIK unik per hari. Percobaan terakhir praktisi pada hari itu yang menentukan berhasil atau gagal; alasan gagal memakai kode Dukcapil. KYC terakhir 12 Nov 2026, 13:30 WIB."
          peakLabel="37"
          mintShell={true}
          series={KYC_DAILY_SERIES}
          metrics={[
            { label: "Praktisi KYC terverifikasi", value: String(Math.round(185 * faskesFactor)), sub: "NIK unik, sepanjang waktu", tone: "green" },
            { label: "Praktisi KYC gagal", value: "0", sub: "NIK unik dalam 90 hari: -. Sepanjang waktu 0" },
            { label: "Percobaan KYC", value: String(Math.round(227 * mul)), sub: "202 berhasil, 25 gagal, dari 185 praktisi dalam 90 hari" },
            { label: "Rata-rata percobaan per praktisi", value: "1,23", sub: "percobaan dibagi praktisi yang mencoba dalam 90 hari" },
          ]}
        />

        {/* Chart 2: Pengajuan sertifikat per hari (white card without 4 KPIs) */}
        <DailyStackedBarChart
          title="Pengajuan sertifikat per hari"
          subtitle="Waktu pengajuan dari SATUSEHAT Mobile ke BSrE yang tercatat di ISDK, tanggal WIB, NIK unik per hari. Berhasil = BSrE menjawab ISSUE. Gagal = BSrE menjawab EXPIRED, REVOKE atau RENEW, atau pendaftaran ke BSrE ditolak (pesan galat di log SSM). Status terakhir praktisi pada hari itu yang menentukan. 20 Agu 2026 sampai 18 Nov 2026. Pengajuan terakhir 12 Nov 2026, 18:47 WIB. Mode Tabel membuka rincian pengajuan per hari."
          peakLabel="19"
          mintShell={false}
          series={ISSUE_DAILY_SERIES}
        />

        {/* Chart 3: Document signing BSrE */}
        <DailyStackedBarChart
          title="Document signing BSrE"
          subtitle="Hasil tanda tangan dokumen ke BSrE yang tercatat di ISDK, tanggal WIB, dihitung per dokumen. Signing terakhir 10 Nov 2026, 15:35 WIB."
          peakLabel="14"
          mintShell={true}
          series={SIGNING_DAILY_SERIES}
          metrics={[
            { label: "Total signing berhasil", value: String(Math.round(36 * mul)), sub: "dalam 90 hari, sepanjang waktu 36" },
            { label: "Total signing gagal", value: "0", sub: "dalam 90 hari, sepanjang waktu 0" },
            { label: "Dokter menandatangani", value: String(Math.round(21 * mul)), sub: "NIK unik dengan signing berhasil dalam 90 hari" },
            { label: "Rata-rata dokumen per dokter", value: "1,71", sub: "signing berhasil dibagi dokter dalam 90 hari, sepanjang waktu 1,71" },
          ]}
        />

        {/* Detail Table Card */}
        <section className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-4">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h2 className="text-[15px] font-bold text-[#0f172a] dark:text-white">Detail per praktisi dan kejadian</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Klik baris praktisi untuk menyaring tab lain ke praktisi itu. NIK, nomor IHS, akun dan nomor seri disamarkan.
              </p>
            </div>
            <div className="w-full md:w-72 space-y-1">
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 block">Cari praktisi</span>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Nama atau 3 digit awal NIK"
                  value={searchText}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-lg border border-slate-200 dark:border-[#373547] bg-white dark:bg-[#1a1922] pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#00A896]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            <div className="lg:col-span-3">
              <Selectbox
                label="Status sertifikat"
                size="sm"
                value={filterCert}
                onChange={(v) => {
                  setFilterCert(String(v || "all"));
                  setPage(1);
                }}
                options={[
                  { label: "Semua status", value: "all" },
                  { label: "Tersedia", value: "Tersedia" },
                  { label: "Belum ada", value: "Belum ada" },
                ]}
                block
              />
            </div>
            <div className="lg:col-span-3">
              <Selectbox
                label="Hasil pengajuan ISDK"
                size="sm"
                value={filterIsdk}
                onChange={(v) => {
                  setFilterIsdk(String(v || "all"));
                  setPage(1);
                }}
                options={[
                  { label: "Semua hasil", value: "all" },
                  { label: "ISSUE", value: "ISSUE" },
                  { label: "Ditolak", value: "Ditolak" },
                  { label: "Belum pernah", value: "Belum pernah" },
                ]}
                block
              />
            </div>
            <div className="lg:col-span-3">
              <Selectbox
                label="Hasil KYC Dukcapil"
                size="sm"
                value={filterKyc}
                onChange={(v) => {
                  setFilterKyc(String(v || "all"));
                  setPage(1);
                }}
                options={[
                  { label: "Semua hasil KYC", value: "all" },
                  { label: "Terverifikasi", value: "Terverifikasi" },
                  { label: "Belum pernah", value: "Belum pernah" },
                ]}
                block
              />
            </div>
            <div className="lg:col-span-3 flex items-center gap-2 justify-end">
              <button
                type="button"
                onClick={() => toast.info(`Filter diterapkan (${filteredRows.length} praktisi cocok)`)}
                className="rounded-lg bg-[#26b59f] hover:bg-[#1e9e8a] text-white px-4 py-1.5 text-xs font-bold transition cursor-pointer"
              >
                Terapkan
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#a7e0d5] bg-[#f2fbf9] hover:bg-[#e4f7f3] text-[#00705a] px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh Excel
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 border-b border-slate-200 dark:border-[#2e2d3b] pt-1 text-xs">
            {(
              [
                { id: "praktisi", label: "Per praktisi", count: "1.127" },
                { id: "pengajuan", label: "Pengajuan sertifikat", count: "349" },
                { id: "signing", label: "Document signing", count: "36" },
                { id: "kyc", label: "KYC Dukcapil", count: "227" },
                { id: "ssm", label: "Log panggilan SSM", count: "6.463" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 pb-2.5 border-b-2 font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? "border-[#00A896] text-[#00705a] dark:text-teal-300"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <span>{tab.label}</span>
                <span className="rounded bg-slate-100 dark:bg-[#222130] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-slate-600 dark:text-slate-300">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead className="border-b border-slate-200 dark:border-[#2e2d3b] text-[10px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="py-2.5 px-2.5 font-bold">Nama Lengkap</th>
                  <th className="py-2.5 px-2.5 font-bold">NIK</th>
                  <th className="py-2.5 px-2.5 font-bold">Nomor IHS</th>
                  <th className="py-2.5 px-2.5 font-bold">Jenis dan Spesialisasi</th>
                  <th className="py-2.5 px-2.5 font-bold">KYC Dukcapil</th>
                  <th className="py-2.5 px-2.5 font-bold">Sertifikat (ISDK)</th>
                  <th className="py-2.5 px-2.5 font-bold">Hasil Pengajuan ISDK</th>
                  <th className="py-2.5 px-2.5 font-bold text-center">Signing Berhasil / Gagal</th>
                  <th className="py-2.5 px-2.5 font-bold text-right">Panggilan SSM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                {pagedRows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedPractitioner(row)}
                    className="hover:bg-teal-50/40 dark:hover:bg-[#1e1d28] cursor-pointer align-top"
                  >
                    <td className="py-2.5 px-2.5 max-w-[110px]">
                      <p className="font-bold text-[#0f172a] dark:text-white text-[11px] leading-snug">{row.nama}</p>
                      <p className="text-[10.5px] text-slate-400">Peran aktif</p>
                    </td>
                    <td className="py-2.5 px-2.5 font-mono text-slate-500 text-[11px]">{row.nik}</td>
                    <td className="py-2.5 px-2.5 font-mono text-slate-500 text-[11px]">{row.ihs}</td>
                    <td className="py-2.5 px-2.5 max-w-[165px]">
                      <p className="font-semibold text-[#0f172a] dark:text-slate-200 text-[11px]">{row.spesialisasi}</p>
                      <p className="text-[10.5px] text-slate-400">{row.subSpesialisasi}</p>
                    </td>
                    <td className="py-2.5 px-2.5 space-y-1 max-w-[180px]">
                      <StatusPill
                        label={row.kycStatus}
                        tone={row.kycStatus === "Terverifikasi" ? "green" : "amber"}
                      />
                      {row.kycDetail && (
                        <p className="text-[10px] text-slate-500 leading-snug">{row.kycDetail}</p>
                      )}
                    </td>
                    <td className="py-2.5 px-2.5">
                      <StatusPill
                        label={row.sertifikatStatus}
                        tone={row.sertifikatStatus === "Tersedia" ? "green" : "amber"}
                      />
                    </td>
                    <td className="py-2.5 px-2.5">
                      <StatusPill
                        label={row.pengajuanResult}
                        tone={
                          row.pengajuanResult === "ISSUE"
                            ? "green"
                            : row.pengajuanResult === "Ditolak"
                            ? "red"
                            : "amber"
                        }
                      />
                    </td>
                    <td className="py-2.5 px-2.5 text-center font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                      {row.signingOk} / {row.signingFail}
                    </td>
                    <td className="py-2.5 px-2.5 text-right">
                      <p className="font-bold tabular-nums text-[#0f172a] dark:text-white text-[11.5px]">{row.ssmCalls}</p>
                      <p className="text-[10px] text-slate-400 max-w-[165px] ml-auto leading-snug">
                        {row.ssmLast}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 space-y-3 text-xs text-slate-500">
            <p>Menampilkan {(page - 1) * 20 + 1} sampai {Math.min(page * 20, 1127)} dari 1.127 praktisi (NIK unik)</p>
            <div className="flex items-center justify-center gap-1.5">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 rounded text-xs font-medium text-slate-400 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                ‹ Sebelumnya
              </button>
              {[1, 2, 57].map((pNum, idx) => (
                <React.Fragment key={pNum}>
                  {idx === 2 && <span className="px-1 text-slate-400">...</span>}
                  <button
                    type="button"
                    onClick={() => setPage(pNum)}
                    className={`h-7 min-w-7 px-2 rounded-md text-xs font-bold cursor-pointer ${
                      page === pNum ? "bg-[#00A896] text-white" : "hover:bg-slate-100 text-slate-600"
                    }`}
                  >
                    {pNum}
                  </button>
                </React.Fragment>
              ))}
              <button
                type="button"
                disabled={page >= 57}
                onClick={() => setPage((p) => (p === 2 ? 57 : Math.min(57, p + 1)))}
                className="px-2.5 py-1 rounded text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                Berikutnya ›
              </button>
            </div>
          </div>
        </section>

        {/* Bottom Footer Card + Outer Fine-print Disclaimer matching 01-bsre-full.webp */}
        <footer className="space-y-3 pt-1">
          <div className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500">
            <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-white">
              <img src="/design-system/icons/logo-only.svg" alt="SATUSEHAT" className="w-4 h-4" />
              <span>SATUSEHAT</span>
            </div>
            <span>Monitoring Profil Sertifikat Elektronik · DTO Kemenkes · Data per faskes dari FHIR, SSM dan ISDK</span>
            <button
              type="button"
              onClick={() => document.getElementById("bsre-top")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-[#373547] px-3 py-1 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowUp className="w-3 h-3" />
              Kembali ke Atas
            </button>
          </div>

          <p className="text-[10.5px] text-slate-400 px-1 leading-relaxed flex items-start gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
            <span>
              Faskes RS Contoh Satu (Organization/11111111111) · Snapshot praktisi FHIR 13 Nov 2026, 08:35 WIB · Periode sejak 20 Agu 2026, 14:47 WIB · Dihitung 18 Nov 2026, 14:47 WIB · Data diperbarui 13 Nov 2026, 08:35 WIB · NIK, nomor IHS, akun dan nomor seri disamarkan.
            </span>
          </p>
        </footer>
      </div>

      <Modal
        open={Boolean(selectedPractitioner)}
        onClose={() => setSelectedPractitioner(null)}
        title={selectedPractitioner ? `Profil Praktisi: ${selectedPractitioner.nama}` : ""}
      >
        {selectedPractitioner && (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-50 dark:bg-[#1a1922] p-3">
              <div>
                <span className="text-slate-500">NIK (Masking UU PDP)</span>
                <p className="font-mono font-bold text-slate-900 dark:text-white">{selectedPractitioner.nik}</p>
              </div>
              <div>
                <span className="text-slate-500">Nomor IHS</span>
                <p className="font-mono font-bold text-slate-900 dark:text-white">{selectedPractitioner.ihs}</p>
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              Log SSM terakhir: <strong>{selectedPractitioner.ssmLast}</strong>.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
