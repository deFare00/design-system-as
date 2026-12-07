"use client";

import React, { useState } from "react";
import { Building2, RotateCcw, ShieldCheck, Stethoscope, UserPlus } from "lucide-react";
import Avatar from "@ttdk-design-system/library-react/web/avatar";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

function makeAvatarSvg(c1: string, c2: string, shirt: string, skin: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="96" height="96" fill="url(#g)"/><circle cx="48" cy="36" r="16" fill="${skin}"/><path d="M22 92c2-20 14-30 26-30s24 10 26 30z" fill="${shirt}"/><path d="M40 62l8 14 8-14z" fill="#0f766e" opacity="0.25"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const PHOTO_NADIA = makeAvatarSvg("#ccf5f1", "#99ece5", "#ffffff", "#f1c29b");
const PHOTO_HENDRA = makeAvatarSvg("#dbeafe", "#bfdbfe", "#f8fafc", "#e4b087");
const PHOTO_RINA = makeAvatarSvg("#dcfce7", "#bbf7d0", "#ffffff", "#ecc098");

const VARIANT_OPTS = [
  { label: "info (default)", value: "info" },
  { label: "primary", value: "primary" },
  { label: "success", value: "success" },
  { label: "warning", value: "warning" },
  { label: "danger", value: "danger" },
  { label: "neutral", value: "neutral" },
];

const SIZE_OPTS = [
  { label: "xs (24px)", value: "xs" },
  { label: "sm (32px)", value: "sm" },
  { label: "md (40px - default)", value: "md" },
  { label: "lg (48px)", value: "lg" },
  { label: "xl (56px)", value: "xl" },
];

const ROUNDED_OPTS = [
  { label: "full (9999px - default)", value: "full" },
  { label: "lg (12px)", value: "lg" },
  { label: "md (8px)", value: "md" },
  { label: "sm (6px)", value: "sm" },
  { label: "none (0px)", value: "none" },
];

const STATUS_OPTS = [
  { label: "Tanpa status", value: "none" },
  { label: "online (Hijau aktif)", value: "online" },
  { label: "offline (Abu-abu luring)", value: "offline" },
  { label: "verified (Perisai biru)", value: "verified" },
];

const MODE_OPTS = [
  { label: "Inisial (DR)", value: "initials" },
  { label: "Foto Profil (src)", value: "image" },
  { label: "Ikon Bawaan", value: "icon" },
];

const CODE_FALLBACK = `import { useState } from "react";
import { Stethoscope } from "lucide-react";
import Avatar from "@ttdk-design-system/library-react/web/avatar";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";

export default function AvatarFallbackDemo() {
  const [imgSrc, setImgSrc] = useState("/avatars/dr-nadia.jpg");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
      {/* 1. Foto profil */}
      <Avatar src="/avatars/dr-nadia.jpg" alt="dr. Nadia Putri" size="lg" />

      {/* 2. Teks inisial */}
      <Avatar initials="HW" variant="primary" size="lg" />

      {/* 3. Ikon pengguna bawaan */}
      <Avatar variant="neutral" size="lg" />

      {/* 4. Ikon kustom via prop icon & iconColor */}
      <Avatar
        variant="success"
        size="lg"
        icon={<Stethoscope size={22} />}
        iconColor="#15803d"
      />

      {/* 5. Otomatis fallback ke initials saat gambar gagal dimuat */}
      <Avatar
        key={imgSrc}
        src={imgSrc}
        initials="NP"
        variant="warning"
        size="lg"
        onImageError={() => console.log("Gagal memuat gambar, beralih ke inisial")}
      />
    </div>
  );
}`;

const CODE_SIZES = `import Avatar from "@ttdk-design-system/library-react/web/avatar";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";

export default function AvatarSizesDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
      <Avatar size="xs" initials="XS" variant="primary" />
      <Avatar size="sm" initials="SM" variant="primary" />
      <Avatar size="md" initials="MD" variant="primary" />
      <Avatar size="lg" initials="LG" variant="primary" />
      <Avatar size="xl" initials="XL" variant="primary" />
    </div>
  );
}`;

const CODE_VARIANTS = `import Avatar from "@ttdk-design-system/library-react/web/avatar";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";

export default function AvatarVariantsDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
      <Avatar variant="info" initials="IN" size="lg" />
      <Avatar variant="primary" initials="PR" size="lg" />
      <Avatar variant="success" initials="OK" size="lg" />
      <Avatar variant="warning" initials="WR" size="lg" />
      <Avatar variant="danger" initials="IG" size="lg" />
      <Avatar variant="neutral" initials="NT" size="lg" />
    </div>
  );
}`;

const CODE_ROUNDED = `import Avatar from "@ttdk-design-system/library-react/web/avatar";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";

export default function AvatarRoundedDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
      <Avatar rounded="full" initials="FL" variant="primary" size="lg" />
      <Avatar rounded="lg" initials="LG" variant="primary" size="lg" />
      <Avatar rounded="md" initials="MD" variant="primary" size="lg" />
      <Avatar rounded="sm" initials="SM" variant="primary" size="lg" />
      <Avatar rounded="none" initials="NN" variant="primary" size="lg" />
    </div>
  );
}`;

const CODE_STATUS = `import Avatar from "@ttdk-design-system/library-react/web/avatar";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";

export default function AvatarStatusDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
      <Avatar initials="NP" variant="primary" size="lg" status="online" />
      <Avatar initials="HW" variant="neutral" size="lg" status="offline" />
      <Avatar src="/avatars/dr-nadia.jpg" alt="dr. Nadia Putri" size="xl" status="verified" />
    </div>
  );
}`;

const CODE_INTERACTIVE = `import { useState } from "react";
import Avatar from "@ttdk-design-system/library-react/web/avatar";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";

export default function AvatarInteractiveDemo() {
  const [selectedDoctor, setSelectedDoctor] = useState("dr. Nadia Putri, Sp.PD");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
      <Avatar
        initials="NP"
        variant="primary"
        size="lg"
        status="online"
        interactive
        onClick={() => setSelectedDoctor("dr. Nadia Putri, Sp.PD")}
        aria-label="Pilih profil dr. Nadia Putri"
      />
      <Avatar
        initials="HW"
        variant="info"
        size="lg"
        status="verified"
        onClick={() => setSelectedDoctor("dr. Hendra Wijaya, Sp.Rad")}
        aria-label="Pilih profil dr. Hendra Wijaya"
      />
      <Avatar
        initials="OFF"
        variant="neutral"
        size="lg"
        disabled
        aria-label="Akun nonaktif"
      />
    </div>
  );
}`;

const API_IMPORT = `// Impor komponen dan stylesheet Avatar
import Avatar from "@ttdk-design-system/library-react/web/avatar";
import type { AvatarProps, AvatarUiProps } from "@ttdk-design-system/library-react/web/avatar";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";`;

const AVATAR_PROPS = [
  { name: "src", type: "string", def: "undefined", desc: "URL foto profil avatar. Jika kosong atau gagal dimuat, tampilan otomatis beralih ke initials atau ikon fallback." },
  { name: "alt", type: "string", def: "undefined", desc: "Teks alternatif (alt) untuk elemen gambar profil demi aksesibilitas pembaca layar." },
  { name: "initials", type: "string", def: "undefined", desc: "Inisial nama pengguna di dalam avatar (misalnya 'DR', 'NS') ketika src tidak tersedia atau gagal dimuat." },
  { name: "size", type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", def: "'md'", desc: "Skala ukuran avatar: xs (24px), sm (32px), md (40px), lg (48px), dan xl (56px)." },
  { name: "variant", type: "'info' | 'primary' | 'success' | 'warning' | 'danger' | 'neutral'", def: "'info'", desc: "Varian warna semantik untuk latar belakang dan warna teks/ikon fallback avatar." },
  { name: "rounded", type: "'none' | 'sm' | 'md' | 'lg' | 'full'", def: "'full'", desc: "Radius sudut avatar: full (9999px), lg (12px), md (8px), sm (6px), atau none (0px)." },
  { name: "status", type: "'online' | 'offline' | 'verified'", def: "undefined", desc: "Indikator status kehadiran atau lencana verifikasi di sudut kanan bawah avatar." },
  { name: "icon", type: "ReactNode", def: "undefined", desc: "Ikon kustom untuk menggantikan ikon pengguna bawaan saat src dan initials tidak diisi." },
  { name: "iconColor", type: "string", def: "undefined", desc: "Warna kustom untuk ikon di dalam avatar melalui variabel --ttdk-ui-icon-color." },
  { name: "interactive", type: "boolean", def: "false", desc: "Mengaktifkan perilaku interaktif (role='button', tabIndex=0, efek hover, dan fokus keyboard)." },
  { name: "disabled", type: "boolean", def: "false", desc: "Menonaktifkan interaksi klik serta fokus keyboard pada avatar dengan opacity redup." },
  { name: "onClick", type: "(event?: any) => void", def: "undefined", desc: "Callback saat avatar diklik atau diaktivasi melalui tombol Enter / Spasi." },
  { name: "onImageError", type: "(event?: any) => void", def: "undefined", desc: "Callback saat elemen gambar <img> gagal dimuat sebelum beralih ke tampilan fallback." },
  { name: "ui", type: "AvatarUiProps", def: "undefined", desc: "Kustomisasi visual granular pada elemen root menggunakan objek style Universal UI (+ pseudo hover/active)." },
  { name: "style", type: "CSSProperties", def: "undefined", desc: "Inline CSS style bawaan pada elemen pembungkus root avatar." },
  { name: "imageStyle", type: "AvatarUiProps", def: "undefined", desc: "Kustomisasi style granular khusus pada elemen <img> internal." },
  { name: "imageClass", type: "string", def: "undefined", desc: "Class CSS tambahan khusus untuk elemen gambar <img>." },
  { name: "className", type: "string", def: "undefined", desc: "Class CSS tambahan pada elemen root avatar." },
  { name: "children", type: "ReactNode", def: "undefined", desc: "Slot konten pengganti di dalam area ikon ketika src, initials, dan icon tidak diisi." },
];

export default function AvatarDocPage() {
  const [variant, setVariant] = useState<"info" | "primary" | "success" | "warning" | "danger" | "neutral">("primary");
  const [size, setSize] = useState<"xs" | "sm" | "md" | "lg" | "xl">("lg");
  const [rounded, setRounded] = useState<"none" | "sm" | "md" | "lg" | "full">("full");
  const [statusRaw, setStatusRaw] = useState("online");
  const [mode, setMode] = useState("initials");
  const [interactive, setInteractive] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [brokenImg, setBrokenImg] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const [selectedDoctor, setSelectedDoctor] = useState("dr. Nadia Putri, Sp.PD");

  const activeStatus = statusRaw === "none" ? undefined : (statusRaw as "online" | "offline" | "verified");
  const activeSrc = mode === "image" ? PHOTO_NADIA : undefined;
  const activeInitials = mode === "initials" ? "DR" : undefined;

  const playgroundCode = `import Avatar from "@ttdk-design-system/library-react/web/avatar";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";

export default function AvatarPlayground() {
  return (
    <Avatar
      variant="${variant}"
      size="${size}"
      rounded="${rounded}"${activeStatus ? `\n      status="${activeStatus}"` : ""}${mode === "image" ? `\n      src="/avatars/dr-nadia.jpg"\n      alt="dr. Nadia Putri"` : ""}${mode === "initials" ? `\n      initials="DR"` : ""}${interactive ? "\n      interactive" : ""}${disabled ? "\n      disabled" : ""}
    />
  );
}`;

  const team = [
    { name: "dr. Nadia Putri, Sp.PD", role: "Poli Penyakit Dalam", initials: "NP", photo: PHOTO_NADIA, status: "online" as const, variant: "primary" as const },
    { name: "dr. Hendra Wijaya, Sp.Rad", role: "Instalasi Radiologi", initials: "HW", photo: PHOTO_HENDRA, status: "verified" as const, variant: "info" as const },
    { name: "Ns. Rina Kusuma, S.Kep", role: "Koordinator Rawat Inap", initials: "RK", photo: PHOTO_RINA, status: "offline" as const, variant: "success" as const },
  ];

  const apiContent = (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Instalasi &amp; Impor Modul</span>
        </div>
        <CodeSnippet code={API_IMPORT} lang="tsx" />
      </div>
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Daftar Properti API (Props Reference)</span>
        </div>
        <div className="ttdk-card-body" style={{ padding: "20px" }}>
          <div className="ttdk-table-wrapper">
            <table className="ttdk-table">
              <thead>
                <tr>
                  <th>Properti</th>
                  <th>Tipe Data</th>
                  <th>Default</th>
                  <th>Deskripsi</th>
                </tr>
              </thead>
              <tbody>
                {AVATAR_PROPS.map((p) => (
                  <tr key={p.name}>
                    <td className="ttdk-prop-name">{p.name}</td>
                    <td className="ttdk-prop-type">{p.type}</td>
                    <td className="ttdk-prop-default">{p.def}</td>
                    <td style={{ lineHeight: 1.55 }}>{p.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const guidelinesContent = (
    <div className="ttdk-card">
      <div className="ttdk-card-head">
        <span className="ttdk-card-title">Pedoman Desain Avatar (Design Guidelines)</span>
      </div>
      <div className="ttdk-card-body" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Hierarki Fallback Otomatis</h4>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            Komponen Avatar menerapkan urutan fallback berjenjang secara otomatis: foto profil dari <code>src</code> diprioritaskan pertama; jika URL kosong atau gagal dimuat, komponen beralih ke teks <code>initials</code> (maksimal 2 karakter huruf kapital untuk keterbacaan); dan bila keduanya tidak tersedia, avatar menampilkan <code>icon</code>, <code>children</code>, atau ikon pengguna standar bawaan.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Pemilihan Ukuran &amp; Indikator Status</h4>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            Gunakan ukuran <code>xs</code> (24px) atau <code>sm</code> (32px) pada baris tabel padat, chip penugasan, atau komentar singkat. Ukuran <code>md</code> (40px) cocok untuk kartu pasien, navbar pengguna, dan daftar antrean. Gunakan <code>lg</code> (48px) hingga <code>xl</code> (56px) pada header profil tenaga medis dan ringkasan akun, lalu pasangkan status <code>verified</code> hanya untuk akun faskes atau tenaga kesehatan yang telah tervalidasi.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Aksesibilitas (WCAG 2.1 AA)</h4>
          <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            <li>
              Selalu sertakan prop <code>alt</code> yang deskriptif saat menggunakan <code>src</code> (contoh: &quot;Foto profil dr. Nadia Putri&quot;).
            </li>
            <li>
              Saat avatar bersifat klik atau pemicu menu profil (<code>interactive</code> atau <code>onClick</code>), komponen otomatis menambahkan <code>role=&quot;button&quot;</code>, <code>tabIndex=&quot;0&quot;</code>, dan dukungan tombol <strong>Enter</strong> / <strong>Spasi</strong>.
            </li>
            <li>
              Pastikan warna teks inisial pada varian kustom tetap menjaga rasio kontras minimal 4.5:1 terhadap warna latar.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <ComponentDocPage
      title="Avatar"
      desc="Komponen representasi visual identitas pengguna, tenaga kesehatan, atau pasien berupa foto profil, teks inisial nama, maupun ikon dengan indikator status dan mekanisme fallback otomatis."
      pkg="@ttdk-design-system/library-react/web/avatar"
      category="Komponen"
      apiContent={apiContent}
      guidelinesContent={guidelinesContent}
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Interactive Playground (variant, size, rounded, status, mode)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "12px",
                padding: "16px",
                background: "var(--muted)",
                borderRadius: "8px",
                marginBottom: "20px",
                fontSize: "13px",
              }}
            >
              <Selectbox label="Mode Konten:" options={MODE_OPTS} value={mode} onChange={(v) => setMode(String(v))} size="sm" block />
              <Selectbox label="Variant:" options={VARIANT_OPTS} value={variant} onChange={(v) => setVariant(v as typeof variant)} size="sm" block />
              <Selectbox label="Size:" options={SIZE_OPTS} value={size} onChange={(v) => setSize(v as typeof size)} size="sm" block />
              <Selectbox label="Rounded:" options={ROUNDED_OPTS} value={rounded} onChange={(v) => setRounded(v as typeof rounded)} size="sm" block />
              <Selectbox label="Status:" options={STATUS_OPTS} value={statusRaw} onChange={(v) => setStatusRaw(String(v))} size="sm" block />
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", justifyContent: "center" }}>
                <Checkbox label={`interactive (${interactive ? "true" : "false"})`} checked={interactive} onChange={setInteractive} size="sm" />
                <Checkbox label={`disabled (${disabled ? "true" : "false"})`} checked={disabled} onChange={setDisabled} size="sm" />
              </div>
            </div>

            <div
              style={{
                minHeight: "128px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                padding: "24px",
                background: "var(--background)",
                border: "1px dashed var(--border)",
                borderRadius: "8px",
              }}
            >
              <Avatar
                key={`${mode}-${activeSrc || "no-img"}`}
                src={activeSrc}
                alt="dr. Nadia Putri"
                initials={activeInitials}
                size={size}
                variant={variant}
                rounded={rounded}
                status={activeStatus}
                interactive={interactive}
                disabled={disabled}
                onClick={interactive ? () => setClicks((c) => c + 1) : undefined}
              />
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  fontSize: "12px",
                  color: "var(--ttdk-text-secondary)",
                }}
              >
                <span>
                  Mode: <strong>{mode}</strong>
                </span>
                <span>
                  | Size: <strong>{size}</strong>
                </span>
                <span>
                  | Rounded: <strong>{rounded}</strong>
                </span>
                {interactive && (
                  <Badge variant="neutral" size="sm">
                    Klik: {clicks}x
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <CodeSnippet code={playgroundCode} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              2. Mode Konten &amp; Fallback Otomatis (Image, Initials, Icon, Error Fallback)
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
              Avatar menampilkan foto dari <code>src</code> terlebih dahulu, lalu otomatis mundur ke{" "}
              <code>initials</code>, prop <code>icon</code> / <code>children</code>, atau ikon pengguna bawaan saat sumber foto kosong atau gagal dimuat.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                <Avatar src={PHOTO_NADIA} alt="dr. Nadia Putri" size="lg" />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>Foto Profil</div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>src valid</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                <Avatar initials="HW" variant="primary" size="lg" />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>Inisial</div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>initials=&quot;HW&quot;</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                <Avatar variant="neutral" size="lg" />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>Ikon Bawaan</div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>Tanpa src/initials</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                <Avatar variant="success" size="lg" icon={<Stethoscope size={22} />} iconColor="#15803d" />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>Ikon Kustom</div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>prop icon</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                <Avatar variant="info" size="lg">
                  <Building2 size={20} />
                </Avatar>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>Children Slot</div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>Instansi faskes</div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "14px 16px", background: "var(--muted)", borderRadius: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
                <Avatar
                  key={brokenImg ? "broken-src" : "valid-src"}
                  src={brokenImg ? "/design-system/invalid-avatar-path-404.png" : PHOTO_RINA}
                  alt="Ns. Rina Kusuma"
                  initials="RK"
                  variant="warning"
                  size="lg"
                  onImageError={() => setErrorCount((c) => c + 1)}
                />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>
                    Uji Fallback Error Gambar: {brokenImg ? "Menampilkan inisial RK" : "Menampilkan foto valid"}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>
                    Callback onImageError terpanggil: <strong>{errorCount}x</strong>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <Button size="sm" variant={brokenImg ? "neutral" : "warning"} onClick={() => setBrokenImg(true)}>
                  Simulasikan Gambar Rusak
                </Button>
                <Button size="sm" variant="primary" appearance="outline" onClick={() => setBrokenImg(false)}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <RotateCcw size={13} />
                    Pulihkan Gambar
                  </span>
                </Button>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_FALLBACK} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">3. Skala Ukuran (xs, sm, md, lg, xl)</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "24px" }}>
              {[
                { size: "xs" as const, px: "24px", label: "XS" },
                { size: "sm" as const, px: "32px", label: "SM" },
                { size: "md" as const, px: "40px", label: "MD" },
                { size: "lg" as const, px: "48px", label: "LG" },
                { size: "xl" as const, px: "56px", label: "XL" },
              ].map((s) => (
                <div key={s.size} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                  <Avatar size={s.size} initials={s.label} variant="primary" />
                  <span style={{ fontSize: "12px", fontFamily: "monospace", color: "var(--ttdk-text-secondary)" }}>
                    {s.size} ({s.px})
                  </span>
                </div>
              ))}
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">4. Varian Warna Semantik</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center" }}>
              {[
                { variant: "info" as const, initials: "IN", title: "info" },
                { variant: "primary" as const, initials: "PR", title: "primary" },
                { variant: "success" as const, initials: "OK", title: "success" },
                { variant: "warning" as const, initials: "WR", title: "warning" },
                { variant: "danger" as const, initials: "IG", title: "danger" },
                { variant: "neutral" as const, initials: "NT", title: "neutral" },
              ].map((v) => (
                <div key={v.variant} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Avatar variant={v.variant} initials={v.initials} size="lg" />
                  <span style={{ fontSize: "13px", fontFamily: "monospace" }}>{v.title}</span>
                </div>
              ))}
            </div>
          </div>
          <CodeSnippet code={CODE_VARIANTS} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">5. Sudut Kelengkungan (rounded: full, lg, md, sm, none)</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center" }}>
              {[
                { rounded: "full" as const, initials: "FL", desc: "full (9999px)" },
                { rounded: "lg" as const, initials: "LG", desc: "lg (12px)" },
                { rounded: "md" as const, initials: "MD", desc: "md (8px)" },
                { rounded: "sm" as const, initials: "SM", desc: "sm (6px)" },
                { rounded: "none" as const, initials: "NN", desc: "none (0px)" },
              ].map((r) => (
                <div key={r.rounded} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                  <Avatar rounded={r.rounded} initials={r.initials} variant="primary" size="lg" />
                  <span style={{ fontSize: "12px", fontFamily: "monospace", color: "var(--ttdk-text-secondary)" }}>
                    {r.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <CodeSnippet code={CODE_ROUNDED} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">6. Indikator Status Kehadiran &amp; Verifikasi</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Avatar src={PHOTO_NADIA} alt="dr. Nadia Putri" size="lg" status="online" />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>status=&quot;online&quot;</div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>Praktik telemedisin aktif</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Avatar initials="RK" variant="neutral" size="lg" status="offline" />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>status=&quot;offline&quot;</div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>Sedang tidak bertugas</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Avatar src={PHOTO_HENDRA} alt="dr. Hendra Wijaya" size="xl" status="verified" />
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    status=&quot;verified&quot;
                    <ShieldCheck size={14} className="text-sky-600" />
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>STR &amp; SIP SATUSEHAT tervalidasi</div>
                </div>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_STATUS} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">7. Interaktif, Disabled &amp; Daftar Tim Tenaga Medis</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
                {team.map((m) => {
                  const isSel = selectedDoctor === m.name;
                  return (
                    <div
                      key={m.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "10px 14px",
                        borderRadius: "10px",
                        border: isSel ? "1px solid #00A896" : "1px solid var(--border)",
                        background: isSel ? "rgba(0, 168, 150, 0.08)" : "var(--card)",
                        minWidth: "220px",
                        flex: "1 1 220px",
                      }}
                    >
                      <Avatar
                        src={m.photo}
                        alt={m.name}
                        initials={m.initials}
                        variant={m.variant}
                        size="md"
                        status={m.status}
                        interactive
                        onClick={() => setSelectedDoctor(m.name)}
                        aria-label={`Pilih ${m.name}`}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "13px", fontWeight: 600 }}>{m.name}</div>
                        <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>{m.role}</div>
                      </div>
                    </div>
                  );
                })}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    border: "1px solid var(--border)",
                    opacity: 0.75,
                    minWidth: "200px",
                    flex: "1 1 200px",
                  }}
                >
                  <Avatar initials="NA" variant="neutral" size="md" disabled aria-label="Dokter sedang cuti" />
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600 }}>Cuti / Disabled</div>
                    <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>disabled=true</div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  padding: "12px 16px",
                  background: "var(--muted)",
                  borderRadius: "8px",
                }}
              >
                <span style={{ fontSize: "13px", color: "var(--ttdk-text-secondary)" }}>
                  Dokter / Nakes dipilih: <strong style={{ color: "var(--foreground)" }}>{selectedDoctor}</strong>
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>Tim Konsultasi:</span>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <Avatar src={PHOTO_NADIA} alt="dr. Nadia" size="sm" style={{ border: "2px solid var(--background)" }} />
                    <Avatar src={PHOTO_HENDRA} alt="dr. Hendra" size="sm" style={{ marginLeft: "-10px", border: "2px solid var(--background)" }} />
                    <Avatar src={PHOTO_RINA} alt="Ns. Rina" size="sm" style={{ marginLeft: "-10px", border: "2px solid var(--background)" }} />
                    <Avatar
                      variant="primary"
                      size="sm"
                      icon={<UserPlus size={14} />}
                      style={{ marginLeft: "-10px", border: "2px solid var(--background)" }}
                      interactive
                      onClick={() => setSelectedDoctor("Tim Medis Terpadu (+3 Dokter)")}
                      aria-label="Lihat semua anggota tim medis"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_INTERACTIVE} lang="tsx" />
        </div>
      </div>
    </ComponentDocPage>
  );
}
