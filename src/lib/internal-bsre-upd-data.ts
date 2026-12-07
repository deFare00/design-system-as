// Data faithful ke tangkapan layar 01-bsre-full.webp & 02-upd-full.webp

export interface DailySeriesPoint {
  dateLabel: string;
  ok: number;
  fail: number;
}

export interface BsrePractitionerRow {
  id: string;
  nama: string;
  nik: string;
  ihs: string;
  spesialisasi: string;
  subSpesialisasi: string;
  kycStatus: "Terverifikasi" | "Belum pernah";
  kycDetail?: string;
  sertifikatStatus: "Tersedia" | "Belum ada";
  pengajuanResult: "ISSUE" | "Ditolak" | "Kedaluwarsa" | "Belum pernah";
  signingOk: number;
  signingFail: number;
  ssmCalls: number;
  ssmLast: string;
}

export const BSRE_FASKES_OPTIONS = [
  { label: "RS Contoh Satu", value: "org-11111111111" },
  { label: "RSUPN Dr. Cipto Mangunkusumo", value: "org-100002314" },
  { label: "RSUD Kota Bandung", value: "org-100004819" },
];

export const BSRE_PERIOD_OPTIONS = [
  { label: "90 hari terakhir", value: "90d" },
  { label: "30 hari terakhir", value: "30d" },
  { label: "Sepanjang waktu", value: "all" },
];

export const KYC_DAILY_SERIES: DailySeriesPoint[] = [
  { dateLabel: "20 Agu", ok: 0, fail: 0 },
  { dateLabel: "24 Agu", ok: 1, fail: 0 },
  { dateLabel: "29 Agu", ok: 3, fail: 0 },
  { dateLabel: "3 Sep", ok: 1, fail: 0 },
  { dateLabel: "7 Sep", ok: 0, fail: 0 },
  { dateLabel: "11 Sep", ok: 0, fail: 0 },
  { dateLabel: "16 Sep", ok: 1, fail: 0 },
  { dateLabel: "20 Sep", ok: 0, fail: 0 },
  { dateLabel: "25 Sep", ok: 1, fail: 0 },
  { dateLabel: "4 Okt", ok: 1, fail: 0 },
  { dateLabel: "9 Okt", ok: 2, fail: 0 },
  { dateLabel: "13 Okt", ok: 7, fail: 0 },
  { dateLabel: "16 Okt", ok: 3, fail: 0 },
  { dateLabel: "20 Okt", ok: 1, fail: 0 },
  { dateLabel: "25 Okt", ok: 0, fail: 0 },
  { dateLabel: "31 Okt", ok: 2, fail: 0 },
  { dateLabel: "2 Nov", ok: 9, fail: 0 },
  { dateLabel: "4 Nov", ok: 21, fail: 0 },
  { dateLabel: "6 Nov", ok: 37, fail: 0 },
  { dateLabel: "8 Nov", ok: 29, fail: 0 },
  { dateLabel: "9 Nov", ok: 18, fail: 0 },
  { dateLabel: "11 Nov", ok: 11, fail: 0 },
  { dateLabel: "14 Nov", ok: 8, fail: 0 },
  { dateLabel: "18 Nov", ok: 2, fail: 0 },
];

export const ISSUE_DAILY_SERIES: DailySeriesPoint[] = [
  { dateLabel: "20 Agu", ok: 0, fail: 0 },
  { dateLabel: "24 Agu", ok: 1, fail: 0 },
  { dateLabel: "29 Agu", ok: 2, fail: 0 },
  { dateLabel: "3 Sep", ok: 1, fail: 0 },
  { dateLabel: "7 Sep", ok: 0, fail: 0 },
  { dateLabel: "16 Sep", ok: 1, fail: 0 },
  { dateLabel: "25 Sep", ok: 1, fail: 0 },
  { dateLabel: "4 Okt", ok: 0, fail: 0 },
  { dateLabel: "9 Okt", ok: 5, fail: 1 },
  { dateLabel: "13 Okt", ok: 14, fail: 1 },
  { dateLabel: "16 Okt", ok: 5, fail: 0 },
  { dateLabel: "20 Okt", ok: 2, fail: 0 },
  { dateLabel: "31 Okt", ok: 3, fail: 0 },
  { dateLabel: "2 Nov", ok: 10, fail: 1 },
  { dateLabel: "4 Nov", ok: 12, fail: 2 },
  { dateLabel: "6 Nov", ok: 17, fail: 2 },
  { dateLabel: "8 Nov", ok: 15, fail: 1 },
  { dateLabel: "9 Nov", ok: 12, fail: 1 },
  { dateLabel: "11 Nov", ok: 8, fail: 0 },
  { dateLabel: "14 Nov", ok: 5, fail: 0 },
  { dateLabel: "18 Nov", ok: 4, fail: 0 },
];

export const SIGNING_DAILY_SERIES: DailySeriesPoint[] = [
  { dateLabel: "20 Agu", ok: 0, fail: 0 },
  { dateLabel: "29 Agu", ok: 0, fail: 0 },
  { dateLabel: "7 Sep", ok: 0, fail: 0 },
  { dateLabel: "16 Sep", ok: 0, fail: 0 },
  { dateLabel: "25 Sep", ok: 0, fail: 0 },
  { dateLabel: "4 Okt", ok: 0, fail: 0 },
  { dateLabel: "9 Okt", ok: 1, fail: 0 },
  { dateLabel: "11 Okt", ok: 1, fail: 0 },
  { dateLabel: "13 Okt", ok: 14, fail: 0 },
  { dateLabel: "15 Okt", ok: 14, fail: 0 },
  { dateLabel: "17 Okt", ok: 1, fail: 0 },
  { dateLabel: "22 Okt", ok: 0, fail: 0 },
  { dateLabel: "31 Okt", ok: 2, fail: 0 },
  { dateLabel: "4 Nov", ok: 1, fail: 0 },
  { dateLabel: "9 Nov", ok: 2, fail: 0 },
  { dateLabel: "18 Nov", ok: 0, fail: 0 },
];

const SPECIALTIES: [string, string][] = [
  ["Professional nurse", "Professional nurse"],
  ["Professional nurse", "General nurse"],
  ["Pharmacist", "Pharmacist"],
  ["Medical laboratory technician", "Medical laboratory technician"],
  ["Anesthesia technician", "Anesthesia technician"],
  ["Professional midwife", "Registered midwife"],
  ["Elektromedis", "Elektromedis"],
  ["General practitioner", "Dokter Umum"],
];

export const BSRE_PRACTITIONER_ROWS: BsrePractitionerRow[] = Array.from({ length: 40 }, (_, idx) => {
  const num = idx + 1;
  const padded = String(num).padStart(2, "0");
  const isVerified = [4, 9, 17, 19, 20, 23, 27, 31, 35, 38].includes(num);
  const hasCert = [4, 9, 23, 35].includes(num);
  const spec = SPECIALTIES[(idx * 3 + (idx > 5 ? 1 : 0)) % SPECIALTIES.length];
  const calls = ((idx * 7 + 5) % 29) + 1;
  const hour = String(8 - Math.min(7, Math.floor(idx / 5))).padStart(2, "0");
  const min = String(59 - ((idx * 13) % 58)).padStart(2, "0");

  return {
    id: `prak-${padded}`,
    nama: `PRAKTISI CONTOH ${padded}`,
    nik: `111****`,
    ihs: `111****`,
    spesialisasi: spec[0],
    subSpesialisasi: spec[1],
    kycStatus: isVerified ? "Terverifikasi" : "Belum pernah",
    kycDetail: isVerified
      ? `Berhasil ${String(4 + (num % 7)).padStart(2, "0")} Nov 2026, ${hour}:${min} WIB, 1 percobaan, skor ${(9.85 - (num % 5) * 0.3).toFixed(2).replace(".", ",")}`
      : undefined,
    sertifikatStatus: hasCert ? "Tersedia" : "Belum ada",
    pengajuanResult: hasCert ? "ISSUE" : isVerified && num === 17 ? "Ditolak" : "Belum pernah",
    signingOk: hasCert ? 2 : 0,
    signingFail: 0,
    ssmCalls: calls,
    ssmLast: `Cek status sertifikat, ${idx > 14 ? "12" : "13"} Nov 2026, ${hour}:${min} WIB`,
  };
});

// ================= UPD DATA (02-upd-full.webp) =================
export interface UpdFacilitySummary {
  id: string;
  name: string;
  utdCode: string;
  status: "Lengkap" | "Perlu Perhatian" | "Tidak Lengkap";
  ihsIdentified: boolean;
  kunjungan: number;
  pctKunjungan: number;
  kantong: number;
  pctKantong: number;
  errorTags: string[];
  alergi: number;
}

export const UPD_FACILITY_SUMMARIES: UpdFacilitySummary[] = [
  { id: "upd-01", name: "Faskes Contoh 01", utdCode: "UTD-3171001", status: "Lengkap", ihsIdentified: true, kunjungan: 9, pctKunjungan: 98.1, kantong: 6, pctKantong: 100, errorTags: ["Obs-Hb", "Obs-BB"], alergi: 2 },
  { id: "upd-02", name: "Faskes Contoh 02", utdCode: "UTD-3273002", status: "Perlu Perhatian", ihsIdentified: true, kunjungan: 11, pctKunjungan: 89.4, kantong: 7, pctKantong: 96.8, errorTags: ["Obs-Hb", "Obs-TD"], alergi: 1 },
  { id: "upd-03", name: "Faskes Contoh 03", utdCode: "UTD-3374003", status: "Perlu Perhatian", ihsIdentified: true, kunjungan: 8, pctKunjungan: 91.2, kantong: 5, pctKantong: 94.0, errorTags: ["Obs-Hb", "Proc-Aftap"], alergi: 3 },
  { id: "upd-04", name: "Faskes Contoh 04", utdCode: "UTD-3578004", status: "Lengkap", ihsIdentified: true, kunjungan: 10, pctKunjungan: 96.5, kantong: 6, pctKantong: 98.2, errorTags: [], alergi: 4 },
  { id: "upd-05", name: "Faskes Contoh 05", utdCode: "UTD-1271005", status: "Tidak Lengkap", ihsIdentified: false, kunjungan: 5, pctKunjungan: 72.4, kantong: 3, pctKantong: 83.5, errorTags: ["Obs-Hb", "Obs-BB", "Proc-Aftap"], alergi: 0 },
  { id: "upd-06", name: "Faskes Contoh 06", utdCode: "UTD-7371006", status: "Lengkap", ihsIdentified: true, kunjungan: 7, pctKunjungan: 100, kantong: 4, pctKantong: 100, errorTags: [], alergi: 2 },
  { id: "upd-07", name: "Faskes Contoh 07", utdCode: "UTD-5171007", status: "Perlu Perhatian", ihsIdentified: true, kunjungan: 8, pctKunjungan: 91.4, kantong: 4, pctKantong: 95.0, errorTags: ["Obs-TD", "Proc-Aftap"], alergi: 1 },
  { id: "upd-08", name: "Faskes Contoh 08", utdCode: "UTD-6471008", status: "Tidak Lengkap", ihsIdentified: false, kunjungan: 6, pctKunjungan: 77.6, kantong: 3, pctKantong: 88.2, errorTags: ["Obs-Hb", "Obs-BB", "Obs-TD"], alergi: 1 },
  { id: "upd-09", name: "Faskes Contoh 09", utdCode: "UTD-1671009", status: "Perlu Perhatian", ihsIdentified: true, kunjungan: 7, pctKunjungan: 90.2, kantong: 4, pctKantong: 94.6, errorTags: ["Proc-Aftap"], alergi: 2 },
  { id: "upd-10", name: "Faskes Contoh 10", utdCode: "UTD-3471010", status: "Lengkap", ihsIdentified: true, kunjungan: 6, pctKunjungan: 97.4, kantong: 3, pctKantong: 100, errorTags: [], alergi: 3 },
  { id: "upd-11", name: "Faskes Contoh 11", utdCode: "UTD-3671011", status: "Perlu Perhatian", ihsIdentified: true, kunjungan: 6, pctKunjungan: 85.1, kantong: 3, pctKantong: 91.5, errorTags: ["Obs-Hb"], alergi: 1 },
  { id: "upd-12", name: "Faskes Contoh 12", utdCode: "UTD-1471012", status: "Tidak Lengkap", ihsIdentified: false, kunjungan: 4, pctKunjungan: 69.8, kantong: 2, pctKantong: 80.4, errorTags: ["Obs-Hb", "Obs-TD", "Proc-Aftap"], alergi: 0 },
  { id: "upd-13", name: "Faskes Contoh 13", utdCode: "UTD-1871013", status: "Perlu Perhatian", ihsIdentified: true, kunjungan: 4, pctKunjungan: 86.7, kantong: 1, pctKantong: 93.1, errorTags: ["Obs-BB"], alergi: 1 },
  { id: "upd-14", name: "Faskes Contoh 14", utdCode: "UTD-6171014", status: "Perlu Perhatian", ihsIdentified: true, kunjungan: 4, pctKunjungan: 84.9, kantong: 1, pctKantong: 92.8, errorTags: ["Obs-Hb", "Proc-Aftap"], alergi: 1 },
  { id: "upd-15", name: "Faskes Contoh 15", utdCode: "UTD-2171015", status: "Lengkap", ihsIdentified: true, kunjungan: 3, pctKunjungan: 93.8, kantong: 1, pctKantong: 96.0, errorTags: [], alergi: 2 },
];

export interface UpdVariableGroup {
  groupTitle: string;
  items: {
    code: string;
    label: string;
    fhirType: string;
    level: "Wajib" | "Pendukung";
    pct: number;
    filled: number;
    missing: number;
    errors: number;
  }[];
}

export const UPD_DONOR_VARIABLE_GROUPS: UpdVariableGroup[] = [
  {
    groupTitle: "01 · Kunjungan dan Identitas Donor",
    items: [
      { code: "Enc-01", label: "Tanggal registrasi donor", fhirType: "Encounter.period.start", level: "Wajib", pct: 100, filled: 98, missing: 0, errors: 0 },
      { code: "Pat-02", label: "Nomor registrasi / IHS Pendonor", fhirType: "Patient.identifier", level: "Wajib", pct: 95.9, filled: 94, missing: 4, errors: 0 },
      { code: "Enc-03", label: "Jenis pelayanan donor (Mobile/Gedung)", fhirType: "Encounter.type", level: "Wajib", pct: 100, filled: 98, missing: 0, errors: 0 },
      { code: "Pat-04", label: "Golongan darah & Rhesus", fhirType: "Observation.valueCodeableConcept", level: "Pendukung", pct: 89.8, filled: 88, missing: 8, errors: 2 },
    ],
  },
  {
    groupTitle: "02 · Anamnesis & Fisik (TTV)",
    items: [
      { code: "Obs-05", label: "Tekanan darah sistolik & diastolik", fhirType: "Observation (Vital Signs)", level: "Wajib", pct: 86.7, filled: 85, missing: 10, errors: 3 },
      { code: "Obs-06", label: "Berat badan pendonor (kg)", fhirType: "Observation.valueQuantity", level: "Wajib", pct: 84.7, filled: 83, missing: 12, errors: 3 },
      { code: "Obs-07", label: "Denyut nadi per menit", fhirType: "Observation", level: "Pendukung", pct: 79.6, filled: 78, missing: 18, errors: 2 },
    ],
  },
  {
    groupTitle: "03 · Pemeriksaan Lab Hb & Pengambilan (Aftap)",
    items: [
      { code: "Obs-08", label: "Kadar Hemoglobin (g/dL)", fhirType: "Observation.lab.hb", level: "Wajib", pct: 81.6, filled: 80, missing: 14, errors: 4 },
      { code: "Proc-09", label: "Prosedur Aftap & volume darah (cc)", fhirType: "Procedure.aftap", level: "Wajib", pct: 91.8, filled: 90, missing: 6, errors: 2 },
      { code: "Proc-10", label: "Waktu mulai & selesai aftap", fhirType: "Procedure.performedPeriod", level: "Pendukung", pct: 88.8, filled: 87, missing: 11, errors: 0 },
    ],
  },
];

export const UPD_BAG_VARIABLE_GROUPS: UpdVariableGroup[] = [
  {
    groupTitle: "01 · Identitas & Asal Kantong Darah",
    items: [
      { code: "Dev-01", label: "Nomor serial barcode kantong", fhirType: "Device.distinctIdentifier", level: "Wajib", pct: 100, filled: 53, missing: 0, errors: 0 },
      { code: "Dev-02", label: "Jenis kantong (Single/Double/Triple)", fhirType: "Device.type", level: "Wajib", pct: 96.2, filled: 51, missing: 2, errors: 0 },
      { code: "Dev-03", label: "Tanggal & jam pengambilan", fhirType: "BiologicallyDerivedProduct.collection", level: "Wajib", pct: 94.3, filled: 50, missing: 2, errors: 1 },
    ],
  },
  {
    groupTitle: "02 · Uji Saring IMLTD (HIV, HepB, HepC, Sifilis)",
    items: [
      { code: "Lab-04", label: "Hasil skrining Anti-HIV (NAT/ELISA)", fhirType: "DiagnosticReport", level: "Wajib", pct: 94.3, filled: 50, missing: 3, errors: 0 },
      { code: "Lab-05", label: "Hasil skrining HBsAg & Anti-HCV", fhirType: "DiagnosticReport", level: "Wajib", pct: 92.5, filled: 49, missing: 3, errors: 1 },
      { code: "Lab-06", label: "Status kelulusan rilis komponen", fhirType: "BiologicallyDerivedProduct.status", level: "Pendukung", pct: 90.6, filled: 48, missing: 5, errors: 0 },
    ],
  },
];

export interface UpdDonorVisitRow {
  id: string;
  tanggal: string;
  faskes: string;
  pendonor: string;
  layak: "Layak" | "Ditunda sementara" | "Ditolak";
  alur: "Sukarela (DDS)" | "Pengganti";
  imltd: "Non-Reaktif" | "Menunggu" | "Reaktif";
  kantong: number;
  kelengkapan: number;
  missingFields: string[];
}

export const UPD_DONOR_VISITS: UpdDonorVisitRow[] = Array.from({ length: 18 }, (_, i) => {
  const num = i + 1;
  const layakOptions: UpdDonorVisitRow["layak"][] = ["Layak", "Layak", "Ditunda sementara", "Ditolak", "Layak"];
  const layak = layakOptions[i % layakOptions.length];
  const imltd: UpdDonorVisitRow["imltd"] = layak === "Layak" ? (i % 7 === 0 ? "Menunggu" : "Non-Reaktif") : "Menunggu";
  const pct = layak === "Layak" ? 100 - (i % 4) * 8 : 72 - (i % 3) * 6;
  return {
    id: `VIS-2026-${String(1040 + i)}`,
    tanggal: `${String(19 - Math.floor(i / 2)).padStart(2, "0")} Okt 2026`,
    faskes: `Faskes Contoh ${String((i % 10) + 1).padStart(2, "0")}`,
    pendonor: `Pendonor #${String(100 + i)} (IHS terverifikasi)`,
    layak,
    alur: i % 4 === 0 ? "Pengganti" : "Sukarela (DDS)",
    imltd,
    kantong: layak === "Layak" ? 1 : 0,
    kelengkapan: pct,
    missingFields: pct === 100 ? [] : pct >= 90 ? ["Obs-TD"] : ["Obs-Hb", "Obs-BB"],
  };
});

export interface UpdBloodBagRow {
  kode: string;
  faskes: string;
  komponen: string;
  golDarah: string;
  imltd: "Lolos IMLTD" | "Karantina" | "Reaktif";
  kadaluwarsa: string;
  kelengkapan: number;
}

export const UPD_BLOOD_BAGS: UpdBloodBagRow[] = Array.from({ length: 14 }, (_, i) => ({
  kode: `UTD-2610-${String(8400 + i)}`,
  faskes: `Faskes Contoh ${String((i % 8) + 1).padStart(2, "0")}`,
  komponen: ["PRC (Packed Red Cell)", "WB (Whole Blood)", "TC (Thrombocyte)", "FFP (Fresh Frozen Plasma)"][i % 4],
  golDarah: ["O+", "A+", "B+", "AB+", "O+"][i % 5],
  imltd: i === 5 ? "Reaktif" : i % 4 === 2 ? "Karantina" : "Lolos IMLTD",
  kadaluwarsa: `${String(20 + (i % 10)).padStart(2, "0")} Nov 2026`,
  kelengkapan: i === 5 || i === 11 ? 82 : 100,
}));

export interface UpdAnomalyRow {
  id: string;
  severity: "Tinggi" | "Sedang" | "Rendah";
  aturan: string;
  faskes: string;
  jumlah: number;
  deskripsi: string;
}

export const UPD_ANOMALIES: UpdAnomalyRow[] = [
  { id: "AN-01", severity: "Tinggi", aturan: "Donor ditolak tetap terbit kantong darah", faskes: "Faskes Contoh 05", jumlah: 4, deskripsi: "Encounter berstatus penolakan Hb rendah (<12,5 g/dL) tetapi mengirimkan resource BiologicallyDerivedProduct aktif." },
  { id: "AN-02", severity: "Tinggi", aturan: "Kantong berstatus Lulus tanpa hasil IMLTD lengkap", faskes: "Faskes Contoh 08", jumlah: 5, deskripsi: "Tidak ditemukan DiagnosticReport skrining HBsAg/Anti-HCV sebelum status komponen diubah menjadi tersedia." },
  { id: "AN-03", severity: "Sedang", aturan: "Duplikasi nomor kantong antar kunjungan", faskes: "Faskes Contoh 02", jumlah: 6, deskripsi: "Satu kode barcodeDevice tercatat pada lebih dari satu kunjungan pada minggu pelaporan yang sama." },
  { id: "AN-04", severity: "Sedang", aturan: "Nilai Observation Hb di luar rentang biologis", faskes: "Faskes Contoh 12", jumlah: 4, deskripsi: "Tercatat Hb = 0 atau > 24 g/dL yang menandakan salah satuan pengisian manual." },
  { id: "AN-05", severity: "Rendah", aturan: "ID IHS Pendonor belum dipetakan", faskes: "Faskes Contoh 14", jumlah: 3, deskripsi: "Registrasi Patient baru menggunakan NIK lokal tanpa korelasi IHS SATUSEHAT." },
];
