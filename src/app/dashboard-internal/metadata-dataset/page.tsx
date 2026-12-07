"use client";

import React, { useState } from "react";
import Link from "next/link";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import {
  ArrowLeft,
  BarChart3,
  Bookmark,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Download,
  Eye,
  Link2,
  Share2,
} from "lucide-react";

const METADATA_SECTIONS = [
  {
    id: "sec-01",
    num: "01",
    title: "Informasi Dataset",
    rows: [
      { key: "ID Dataset", val: "urn:kemenkes:dataset:84e6736c-6ad1-4265-bb94-8d41ea26e4db", mono: true },
      { key: "DOI", val: "https://doi.org/10.5555/ds.2026.84e6736c", link: true },
      { key: "Versi", val: "v1.1.0" },
      { key: "Bahasa", val: "Bahasa Indonesia" },
      { key: "Tema dan Kata Kunci", val: "rekam medis elektronik, interoperabilitas, fasyankes" },
    ],
  },
  {
    id: "sec-02",
    num: "02",
    title: "Sumber dan Pengelola Data",
    rows: [
      { key: "Penerbit", val: "Pusat Data dan Teknologi Informasi" },
      { key: "Unit Penanggung Jawab", val: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx", mono: true },
      { key: "Pemilik Data", val: "Kementerian Kesehatan" },
      { key: "Data Steward", val: "Tim Sistem Informasi Kesehatan Nasional" },
      { key: "Sumber Data", val: "https://pusdatin.kemkes.go.id", link: true },
      { key: "Cara Data Dikumpulkan", val: "pusdatin.kemkes.go.id" },
      { key: "Dasar Hukum", val: "pusdatin.kemkes.go.id" },
      { key: "Alur Data", val: "pusdatin.kemkes.go.id" },
    ],
  },
  {
    id: "sec-03",
    num: "03",
    title: "Cakupan Data",
    rows: [
      { key: "Periode Data", val: "2026-10-20 - 2026-10-31" },
      { key: "Wilayah yang Dicakup", val: "1 provinsi" },
      { key: "Tingkat Detail Wilayah", val: "Fasilitas Kesehatan" },
      { key: "Yang Dicatat dalam Setiap Baris", val: "kota" },
      { key: "Cakupan Populasi", val: "-" },
      { key: "Pengecualian", val: "kota" },
      { key: "Denominator", val: "Jumlah fasyankes aktif" },
    ],
  },
  {
    id: "sec-04",
    num: "04",
    title: "Pembaruan Data",
    rows: [
      { key: "Frekuensi Pembaruan", val: "Bulanan" },
      { key: "Terakhir Diperbarui", val: "2026-10-31T07:00:11.804Z", mono: true },
      { key: "Data Per", val: "-" },
      { key: "Rilis Berikutnya", val: "2026-12-01T07:00:10.322Z", mono: true },
      { key: "Kalender Rilis", val: "-" },
      { key: "Riwayat Perubahan", val: "Bulanan" },
    ],
  },
  {
    id: "sec-05",
    num: "05",
    title: "Definisi dan Kode Data",
    rows: [
      { key: "Sistem Kode", val: "V1" },
      { key: "Indikator Terkait", val: "IND-P2P-001 Insidens minggu kondisi wajib lapor; IND-P2P-004 Kelengkapan pelaporan mingguan" },
      { key: "Pemetaan Internasional", val: "2.3" },
    ],
  },
  {
    id: "sec-06",
    num: "06",
    title: "Kualitas Data",
    rows: [
      { key: "Kelengkapan Pelaporan", val: "0%" },
      { key: "Ketepatan Waktu", val: "0%" },
      { key: "Konsistensi Internal", val: "-" },
      { key: "Perbandingan Eksternal", val: "-" },
      { key: "Keterbatasan yang Diketahui", val: "90,4" },
      { key: "Riwayat Revisi", val: "-" },
      { key: "Perubahan yang Memengaruhi Perbandingan", val: "90,4" },
    ],
  },
  {
    id: "sec-07",
    num: "07",
    title: "Lisensi dan Akses",
    rows: [
      { key: "Lisensi", val: "https://creativecommons.org/licenses/by/4.0/", link: true },
      { key: "Akses Data", val: "T0 Terbuka (Publik)" },
      { key: "Perlindungan Data", val: "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi" },
      { key: "Klasifikasi Sensitivitas", val: "-" },
      { key: "Kutipan", val: "-" },
      { key: "Batas Penggunaan API", val: "100 req/minute" },
      { key: "Laporkan Masalah", val: "-" },
    ],
  },
];

const CURL_SNIPPET = `# 1. Akses Format CSV (Versi Terbaru)
curl -X GET "https://api-dev.dto.kemkes.go.id/satusehat-data/api/v2/dataset/public/84e6736c-6ad1-4265-bb94-8d41ea26e4db/share/csv" \\
  --header 'x-satudata-key: **********************************'

# 2. Akses Format JSON (Versi Terbaru)
curl -X GET "https://api-dev.dto.kemkes.go.id/satusehat-data/api/v2/dataset/public/84e6736c-6ad1-4265-bb94-8d41ea26e4db/share/json" \\
  --header 'x-satudata-key: **********************************'

# 3. Akses Format Parquet dengan Versi Spesifik (v1.1.0)
curl -X GET "https://api-dev.dto.kemkes.go.id/satusehat-data/api/v2/dataset/public/84e6736c-6ad1-4265-bb94-8d41ea26e4db/share/parquet?version=v1.1.0" -o data.parquet \\
  --header 'x-satudata-key: **********************************'`;

const PYTHON_SNIPPET = `import io
import requests
import pandas as pd

headers = {
    'x-satudata-key': '**********************************',
}

# 1. Membaca data format CSV ke pandas DataFrame (Versi Terbaru)
url_csv = "https://api-dev.dto.kemkes.go.id/satusehat-data/api/v2/dataset/public/84e6736c-6ad1-4265-bb94-8d41ea26e4db/share/csv"
response_csv = requests.get(url_csv, headers=headers)
response_csv.raise_for_status()
df_csv = pd.read_csv(io.StringIO(response_csv.text))
print(df_csv.head())

# 2. Mengambil data format JSON (Versi Terbaru)
url_json = "https://api-dev.dto.kemkes.go.id/satusehat-data/api/v2/dataset/public/84e6736c-6ad1-4265-bb94-8d41ea26e4db/share/json"
response_json = requests.get(url_json, headers=headers)
response_json.raise_for_status()
data_json = response_json.json()
print(data_json)`;

const SAMPLE_PREVIEW_ROWS = [
  { periode: "2026-10", provinsi: "DKI Jakarta", jenis: "Rumah Sakit", aktif: 198, rme: 189, adopsi: "95,5%" },
  { periode: "2026-10", provinsi: "Jawa Barat", jenis: "Rumah Sakit", aktif: 412, rme: 374, adopsi: "90,8%" },
  { periode: "2026-10", provinsi: "Jawa Tengah", jenis: "Puskesmas", aktif: 880, rme: 794, adopsi: "90,2%" },
  { periode: "2026-10", provinsi: "Jawa Timur", jenis: "Klinik Utama", aktif: 645, rme: 518, adopsi: "80,3%" },
  { periode: "2026-10", provinsi: "Bali", jenis: "Puskesmas", aktif: 120, rme: 114, adopsi: "95,0%" },
];

const VARIABLE_DICTIONARY = [
  { kolom: "periode_bulan", tipe: "STRING (YYYY-MM)", deskripsi: "Bulan agregasi pelaporan transaksi RME fasyankes.", contoh: "2026-10" },
  { kolom: "kode_provinsi", tipe: "STRING (Kemendagri)", deskripsi: "Kode dua digit provinsi lokasi sarana pelayanan kesehatan.", contoh: "31" },
  { kolom: "jumlah_faskes_aktif", tipe: "INTEGER", deskripsi: "Total fasyankes terdaftar aktif sebagai denominator rasio.", contoh: "198" },
  { kolom: "jumlah_faskes_rme", tipe: "INTEGER", deskripsi: "Jumlah fasyankes mengirim minimal 1 Encounter RME valid.", contoh: "189" },
  { kolom: "persentase_adopsi", tipe: "FLOAT (0–100)", deskripsi: "Rasio (jumlah_faskes_rme / jumlah_faskes_aktif) × 100.", contoh: "95.5" },
];

export default function DetailMetadataDatasetPage() {
  const [activeTab, setActiveTab] = useState<"tabel" | "metadata" | "kamus" | "riwayat">("metadata");
  const [activeToc, setActiveToc] = useState("sec-01");
  const [shares, setShares] = useState(0);
  const [views] = useState(19);
  const [bookmarks, setBookmarks] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    toast.success(`${label} disalin ke papan klip`);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  return (
    <div className="-mx-4 sm:-mx-8 -my-6 sm:-my-8 min-h-full bg-white dark:bg-[#14131a] text-slate-800 dark:text-slate-100 flex flex-col">
      {/* Top SATUSEHAT Portal Header Bar (Matches 03-meta-full.webp) */}
      <header className="border-b border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] px-6 sm:px-10 h-14 flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white">
            <img src="/design-system/icons/logo-only.svg" alt="SATUSEHAT" className="w-5 h-5" />
            <span className="text-[13px] tracking-tight">SATUSEHAT</span>
          </div>
          <nav className="hidden sm:flex items-center gap-5 font-medium text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1 cursor-pointer hover:text-slate-900">
              Dashboard <ChevronDown className="w-3.5 h-3.5" />
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-900 dark:text-white cursor-pointer">
              Dataset <ChevronDown className="w-3.5 h-3.5" />
            </span>
            <span className="inline-flex items-center gap-1 cursor-pointer hover:text-slate-900">
              Bantuan <ChevronDown className="w-3.5 h-3.5" />
            </span>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="neutral" appearance="outline" onClick={() => toast.info("Portal login SATUSEHAT Data")}>
            Masuk
          </Button>
          <Button size="sm" variant="primary" appearance="solid" onClick={() => toast.info("Pendaftaran akun organisasi SATUSEHAT Data")}>
            Daftar
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-[1140px] w-full mx-auto px-6 sm:px-10 py-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 border-b border-slate-200 dark:border-[#2e2d3b] pb-5">
          <div className="space-y-2.5">
            <nav className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
              <span>Beranda</span>
              <span>›</span>
              <span className="text-[#00705a] font-medium">Teknologi Kesehatan</span>
              <span>›</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Adopsi Rekam Medis Elektronik
              </span>
            </nav>

            <h1 className="text-2xl sm:text-[30px] font-extrabold tracking-tight text-slate-900 dark:text-white">
              Adopsi Rekam Medis Elektronik
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="rounded bg-[#e6f5f1] dark:bg-teal-950/60 border border-[#bfe3d8] dark:border-teal-800 px-2 py-0.5 text-[11px] font-bold text-[#00705a] dark:text-teal-300">
                Publik
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Diperbarui terakhir 18 Nov 2026
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Persentase fasyankes yang sudah mengirim data rekam medis elektronik ke SATUSEHAT, dihitung per bulan.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="primary"
                appearance="solid"
                onClick={() => toast.success("Mengunduh Adopsi_RME_v1.1.0.csv")}
              >
                <Download className="w-3.5 h-3.5 mr-1.5" />
                Unduh
              </Button>
              <Button
                size="sm"
                variant="neutral"
                appearance="outline"
                onClick={() =>
                  handleCopy(
                    "api-link",
                    "https://api-dev.dto.kemkes.go.id/satusehat-data/api/v2/dataset/public/84e6736c-6ad1-4265-bb94-8d41ea26e4db/share/json",
                    "Endpoint API Dataset"
                  )
                }
              >
                <Link2 className="w-3.5 h-3.5 mr-1.5" />
                Salin Link API
              </Button>
              <Link
                href="/dashboard-internal/ruang-kerja-analitik"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#a3dfd2] dark:border-teal-800 bg-[#e9f8f5] dark:bg-teal-950/40 px-3 py-1.5 text-xs font-semibold text-[#00705a] dark:text-teal-300 hover:bg-[#daf3ee] transition"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Eksplor dan Visualisasi
              </Link>
            </div>
          </div>

          <div className="flex lg:flex-col items-center justify-end gap-4 shrink-0 text-center">
            <button
              type="button"
              onClick={() => {
                setShares((s) => s + 1);
                toast.info("Tautan metadata dibagikan");
              }}
              className="flex flex-col items-center gap-0.5 text-slate-600 dark:text-slate-300 hover:text-[#00705a] cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span className="text-sm font-bold tabular-nums">{shares}</span>
              <span className="text-[10.5px] text-slate-400">Dibagikan</span>
            </button>
            <div className="flex flex-col items-center gap-0.5 text-slate-600 dark:text-slate-300">
              <Eye className="w-4 h-4" />
              <span className="text-sm font-bold tabular-nums">{views}</span>
              <span className="text-[10.5px] text-slate-400">Dilihat</span>
            </div>
            <button
              type="button"
              onClick={() => setBookmarks((b) => (b === 0 ? 1 : 0))}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                bookmarks > 0 ? "text-[#00705a]" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span className="text-sm font-bold tabular-nums">{bookmarks}</span>
              <span className="text-[10.5px] text-slate-400">Difavoritkan</span>
            </button>
          </div>
        </div>

        {/* Main Horizontal Tabs */}
        <div className="flex items-center gap-6 border-b border-slate-200 dark:border-[#2e2d3b] text-xs font-semibold">
          {(
            [
              { id: "tabel", label: "Tabel Data" },
              { id: "metadata", label: "Metadata" },
              { id: "kamus", label: "Kamus Variabel" },
              { id: "riwayat", label: "Riwayat" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2.5 border-b-2 transition cursor-pointer ${
                activeTab === tab.id
                  ? "border-[#00A896] text-[#00705a] dark:text-teal-300 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "metadata" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-3 lg:sticky lg:top-4 space-y-2 text-xs">
              <p className="font-bold text-slate-800 dark:text-white px-2">Isi metadata</p>
              <nav className="space-y-0.5">
                {[...METADATA_SECTIONS, { id: "sec-08", num: "08", title: "Contoh Penggunaan" }].map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      setActiveToc(sec.id);
                      document.getElementById(sec.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center gap-2 transition cursor-pointer ${
                      activeToc === sec.id
                        ? "bg-teal-50 dark:bg-teal-950/40 text-[#00705a] dark:text-teal-300 font-bold"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1e1d28]"
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-75">{sec.num}</span>
                    <span>{sec.title}</span>
                  </button>
                ))}
              </nav>
            </aside>

            <div className="lg:col-span-9 space-y-5">
              {METADATA_SECTIONS.map((sec) => (
                <section id={sec.id} key={sec.id} className="space-y-2.5">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    {sec.num} {sec.title}
                  </h2>
                  <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] divide-y divide-slate-100 dark:divide-[#2e2d3b] bg-[#f8fafb] dark:bg-[#1a1922]/70">
                    {sec.rows.map((r) => (
                      <div
                        key={r.key}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-4 py-2.5 text-xs items-baseline"
                      >
                        <span className="sm:col-span-4 text-slate-500 font-medium">{r.key}</span>
                        <span
                          className={`sm:col-span-8 break-all ${
                            r.link
                              ? "text-[#00705a] dark:text-teal-400 underline underline-offset-2"
                              : r.mono
                              ? "font-mono text-[11.5px] text-slate-800 dark:text-slate-200"
                              : "font-medium text-slate-800 dark:text-slate-200"
                          }`}
                        >
                          {r.val}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              <section id="sec-08" className="space-y-4">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">08 Contoh Penggunaan</h2>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">cURL (Bash)</p>
                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0d1117] text-slate-100">
                    <div className="flex items-center justify-between px-4 py-2 bg-[#161b22] border-b border-slate-800 text-[10.5px] font-bold text-slate-400 uppercase">
                      <span>BASH</span>
                      <button
                        type="button"
                        onClick={() => handleCopy("curl", CURL_SNIPPET, "Skrip cURL")}
                        className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                      >
                        {copiedId === "curl" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        Salin
                      </button>
                    </div>
                    <pre className="p-4 text-[11px] font-mono overflow-x-auto leading-relaxed text-emerald-300">
                      <code>{CURL_SNIPPET}</code>
                    </pre>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Python (Pandas)</p>
                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0d1117] text-slate-100">
                    <div className="flex items-center justify-between px-4 py-2 bg-[#161b22] border-b border-slate-800 text-[10.5px] font-bold text-slate-400 uppercase">
                      <span>PYTHON</span>
                      <button
                        type="button"
                        onClick={() => handleCopy("python", PYTHON_SNIPPET, "Skrip Python")}
                        className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                      >
                        {copiedId === "python" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        Salin
                      </button>
                    </div>
                    <pre className="p-4 text-[11px] font-mono overflow-x-auto leading-relaxed text-sky-200">
                      <code>{PYTHON_SNIPPET}</code>
                    </pre>
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {activeTab === "tabel" && (
          <section className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Pratinjau Tabel Data (v1.1.0)</h2>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-slate-500 uppercase text-[10.5px]">
                  <tr>
                    <th className="py-2.5 px-3 font-bold">Periode</th>
                    <th className="py-2.5 px-3 font-bold">Provinsi</th>
                    <th className="py-2.5 px-3 font-bold">Jenis Sarana</th>
                    <th className="py-2.5 px-3 font-bold text-right">Faskes Aktif</th>
                    <th className="py-2.5 px-3 font-bold text-right">Faskes RME</th>
                    <th className="py-2.5 px-3 font-bold text-right">Adopsi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                  {SAMPLE_PREVIEW_ROWS.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-2 px-3 font-mono">{row.periode}</td>
                      <td className="py-2 px-3 font-semibold">{row.provinsi}</td>
                      <td className="py-2 px-3">{row.jenis}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{row.aktif}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{row.rme}</td>
                      <td className="py-2 px-3 text-right font-bold tabular-nums text-[#00705a]">{row.adopsi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === "kamus" && (
          <section className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Kamus Variabel Schema (5 Kolom)</h2>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10.5px] uppercase text-slate-500">
                  <tr>
                    <th className="py-2.5 px-3 font-bold">Nama Kolom</th>
                    <th className="py-2.5 px-3 font-bold">Tipe Data</th>
                    <th className="py-2.5 px-3 font-bold">Definisi Operasional</th>
                    <th className="py-2.5 px-3 font-bold">Contoh Nilai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                  {VARIABLE_DICTIONARY.map((v) => (
                    <tr key={v.kolom}>
                      <td className="py-2 px-3 font-mono font-bold text-slate-900 dark:text-white">{v.kolom}</td>
                      <td className="py-2 px-3 font-mono text-teal-700">{v.tipe}</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-300">{v.deskripsi}</td>
                      <td className="py-2 px-3 font-mono">{v.contoh}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === "riwayat" && (
          <section className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 text-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Riwayat Rilis Dataset</h2>
            <div className="space-y-2">
              {[
                { ver: "v1.1.0", date: "18 Nov 2026", note: "Penambahan pemetaan denominator fasyankes aktif bulanan." },
                { ver: "v1.0.0", date: "20 Okt 2026", note: "Publikasi awal dataset publik adopsi RME nasional." },
              ].map((item) => (
                <div key={item.ver} className="rounded-lg border border-slate-200 dark:border-[#2e2d3b] p-3 flex items-start justify-between gap-3">
                  <div>
                    <Badge size="sm" rounded="full" variant="info" label={item.ver} />
                    <p className="mt-1.5 font-medium text-slate-800 dark:text-slate-200">{item.note}</p>
                  </div>
                  <span className="text-slate-500 shrink-0">{item.date}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="pt-2">
          <Link
            href="/dashboard-internal/ruang-kerja-analitik"
            className="inline-flex items-center gap-3 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-[#f8fafb] dark:bg-[#1a1922] px-4 py-3 text-xs hover:border-teal-400 transition"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-[10.5px] text-slate-400">Dataset sebelumnya</p>
              <p className="font-bold text-slate-900 dark:text-white">dataset imunisasi</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Official Kemkes RI Deep-Teal Footer (Matches bottom of 03-meta-full.webp!) */}
      <footer className="bg-[#00695c] text-white mt-8">
        <div className="max-w-[1140px] mx-auto px-6 sm:px-10 py-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-white/15 border border-white/25 flex items-center justify-center font-black text-xs">
              RI
            </div>
            <div className="leading-tight">
              <p className="font-extrabold text-sm tracking-wide">KEMENTERIAN KESEHATAN</p>
              <p className="text-xs text-teal-100">REPUBLIK INDONESIA</p>
            </div>
          </div>

          <div className="text-xs text-teal-50/90 space-y-1 max-w-md leading-relaxed">
            <p className="font-bold text-white text-sm mb-1">Kontak</p>
            <p>Jalan H.R. Rasuna Said Blok X.5 Kav. 4-9 Jakarta Selatan 12950 DKI Jakarta, Indonesia</p>
            <p>helpdesk@kemkes.go.id</p>
            <p>www.kemkes.go.id</p>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="max-w-[1140px] mx-auto px-6 sm:px-10 py-3 flex flex-wrap items-center justify-between gap-4 text-[11px] text-teal-100/90">
            <span>© Kementerian Kesehatan RI</span>
            <div className="flex flex-wrap items-center gap-4">
              <span>Dashboard</span>
              <span>Dataset</span>
              <span>Ketentuan umum &amp; Kebijakan Privasi</span>
              <span>FAQ</span>
              <span>Request Data</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
