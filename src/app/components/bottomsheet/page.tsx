"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, PanelBottomOpen, SlidersHorizontal, Smartphone, Sparkles } from "lucide-react";
import BottomSheet, { BottomSheetHeight, BottomSheetMode } from "@ttdk-design-system/library-react/webview/bottomsheet";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";
import Avatar from "@ttdk-design-system/library-react/web/avatar";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/webview/bottomsheet/bottomsheet.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const HEIGHT_OPTS = [
  { label: "auto (Menyesuaikan konten)", value: "auto" },
  { label: "sm (~35% layar)", value: "sm" },
  { label: "md (~55% layar)", value: "md" },
  { label: "lg (~85% layar)", value: "lg" },
  { label: "full (100% layar)", value: "full" },
];

const MODE_OPTS = [
  { label: "auto (Standar TTDK)", value: "auto" },
  { label: "ios (Blur overlay + radius 22px)", value: "ios" },
  { label: "material (Shadow tinggi + radius 28px)", value: "material" },
];

const CODE_HEIGHTS = `import { useState } from "react";
import BottomSheet, { BottomSheetHeight } from "@ttdk-design-system/library-react/webview/bottomsheet";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/webview/bottomsheet/bottomsheet.css";

export default function BottomSheetHeightsDemo() {
  const [activeHeight, setActiveHeight] = useState<BottomSheetHeight | null>(null);

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {(["auto", "sm", "md", "lg", "full"] as BottomSheetHeight[]).map((h) => (
          <Button key={h} variant="neutral" appearance="outline" size="sm" onClick={() => setActiveHeight(h)}>
            height="{h}"
          </Button>
        ))}
      </div>

      {activeHeight && (
        <BottomSheet
          open={Boolean(activeHeight)}
          onOpenChange={(isOpen) => !isOpen && setActiveHeight(null)}
          height={activeHeight}
          close={true}
          title={\`BottomSheet Tinggi: \${activeHeight}\`}
          description="Menyesuaikan tinggi lembar terhadap viewport webview perangkat mobile."
          footer={
            <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
              <Button variant="primary" size="sm" onClick={() => setActiveHeight(null)}>
                Tutup Sheet
              </Button>
            </div>
          }
        >
          <p style={{ margin: 0, fontSize: "14px" }}>
            Properti aktif saat ini: <strong>height="{activeHeight}"</strong>
          </p>
        </BottomSheet>
      )}
    </>
  );
}`;

const CODE_MODES = `import { useState } from "react";
import BottomSheet, { BottomSheetMode } from "@ttdk-design-system/library-react/webview/bottomsheet";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/webview/bottomsheet/bottomsheet.css";

export default function BottomSheetModesDemo() {
  const [modeSheet, setModeSheet] = useState<BottomSheetMode | null>(null);

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {(["auto", "ios", "material"] as BottomSheetMode[]).map((m) => (
          <Button key={m} variant="neutral" appearance="outline" size="sm" onClick={() => setModeSheet(m)}>
            Mode: {m}
          </Button>
        ))}
      </div>

      {modeSheet && (
        <BottomSheet
          open={Boolean(modeSheet)}
          onOpenChange={(isOpen) => !isOpen && setModeSheet(null)}
          mode={modeSheet}
          close={true}
          title={\`Mode Tampilan: \${modeSheet}\`}
          description="Menyesuaikan kurva sudut atas, ukuran handle, dan efek backdrop sesuai pedoman platform."
          footer={
            <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
              <Button variant="primary" size="sm" onClick={() => setModeSheet(null)}>
                Selesai
              </Button>
            </div>
          }
        >
          <p style={{ margin: 0, fontSize: "14px" }}>
            Anda sedang melihat BottomSheet dengan <code>mode="{modeSheet}"</code>.
          </p>
        </BottomSheet>
      )}
    </>
  );
}`;

const CODE_SLOTS = `import { useState } from "react";
import BottomSheet from "@ttdk-design-system/library-react/webview/bottomsheet";
import Avatar from "@ttdk-design-system/library-react/web/avatar";
import Badge from "@ttdk-design-system/library-react/web/badge";
import Button from "@ttdk-design-system/library-react/web/button";

export default function BottomSheetSlotsDemo() {
  const [openSlots, setOpenSlots] = useState(false);

  return (
    <>
      <Button variant="primary" onClick={() => setOpenSlots(true)}>
        Buka Custom Header, Body & Footer
      </Button>

      <BottomSheet
        open={openSlots}
        onOpenChange={setOpenSlots}
        header={({ close }: { close: () => void }) => (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Avatar initials="NP" variant="primary" size="md" status="online" />
              <div>
                <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 600 }}>dr. Nadia Putri, Sp.PD</h3>
                <p style={{ margin: 0, fontSize: "12px", opacity: 0.75 }}>Poli Penyakit Dalam • RSCM</p>
              </div>
            </div>
            <Button size="sm" variant="neutral" appearance="ghost" onClick={close}>
              Tutup
            </Button>
          </div>
        )}
        body={
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span>Jadwal Praktik:</span>
              <Badge variant="success" size="sm">Tersedia Hari Ini</Badge>
            </div>
            <p style={{ margin: 0 }}>
              Sesi telemedisin tersedia pukul 13:00 sampai 16:00 WIB dengan dukungan ringkasan RME SATUSEHAT.
            </p>
          </div>
        }
        footer={({ close }: { close: () => void }) => (
          <div style={{ display: "flex", gap: "8px", width: "100%" }}>
            <Button variant="neutral" block onClick={close}>Batal</Button>
            <Button variant="primary" block onClick={close}>Pilih Jadwal</Button>
          </div>
        )}
      />
    </>
  );
}`;

const CODE_CONTROLLED = `import { useState } from "react";
import BottomSheet from "@ttdk-design-system/library-react/webview/bottomsheet";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";

export default function ControlledBottomSheetDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Buka Terkontrol
        </Button>
        <Button variant="neutral" onClick={() => setOpen((v) => !v)}>
          Toggle State ({open ? "Tutup" : "Buka"})
        </Button>
        <Badge variant={open ? "primary" : "neutral"} size="md">
          open: {String(open)}
        </Badge>
      </div>

      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        title="Status Antrean Klinik"
        description="Sinkronisasi reaktif dengan state komponen induk."
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
            <Button variant="primary" size="sm" onClick={() => setOpen(false)}>
              Tutup dari Kontrol Internal
            </Button>
          </div>
        }
      >
        <p style={{ margin: 0, fontSize: "14px" }}>
          Nomor antrean A-14 siap dipanggil ke ruang konsultasi dokter umum.
        </p>
      </BottomSheet>
    </>
  );
}`;

const CODE_PREVENT = `import { useState } from "react";
import BottomSheet from "@ttdk-design-system/library-react/webview/bottomsheet";
import Button from "@ttdk-design-system/library-react/web/button";

export default function PreventCloseBottomSheetDemo() {
  const [open, setOpen] = useState(false);
  const [preventCount, setPreventCount] = useState(0);

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Buka Sheet Terproteksi
      </Button>

      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        preventClose={true}
        swipeable={false}
        onClosePrevent={() => setPreventCount((c) => c + 1)}
        title="Konfirmasi Persetujuan Wajib"
        description="Sheet ini hanya dapat ditutup setelah Anda menekan tombol konfirmasi di bawah."
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", width: "100%" }}>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Saya Mengerti & Tutup
            </Button>
          </div>
        }
      >
        <p style={{ margin: 0, fontSize: "14px" }}>
          Klik pada area backdrop gelap atau tekan tombol Escape untuk melihat animasi bounce.
          Percobaan tutup dicegah: {preventCount}x.
        </p>
      </BottomSheet>
    </>
  );
}`;

const CODE_CUSTOM = `import { useState } from "react";
import BottomSheet from "@ttdk-design-system/library-react/webview/bottomsheet";
import Button from "@ttdk-design-system/library-react/web/button";

export default function CustomVisualBottomSheetDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="neutral" appearance="outline" onClick={() => setOpen(true)}>
        Buka Daftar Riwayat Vaksin (Custom Style & Scroll)
      </Button>

      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        maxHeight="72vh"
        close={true}
        title="Riwayat Imunisasi Terdaftar"
        description="Data imunisasi nasional terhubung ke SATUSEHAT."
        contentStyle={{ borderTop: "3px solid #0d9488" }}
        handleStyle={{ backgroundColor: "#0d9488" }}
        footer={({ close }: { close: () => void }) => (
          <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
            <Button variant="primary" size="sm" onClick={close}>Tutup Daftar</Button>
          </div>
        )}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "13px" }}>
          <p style={{ margin: 0 }}>1. Vaksin Influenza Quadrivalent (14 Agu 2026) - Puskesmas Tebet</p>
          <p style={{ margin: 0 }}>2. Booster COVID-19 (02 Feb 2025) - RSUPN Dr. Cipto Mangunkusumo</p>
          <p style={{ margin: 0 }}>3. Vaksin Hepatitis B Dewasa Dosis 3 (11 Nov 2024) - Klinik Kimia Farma</p>
        </div>
      </BottomSheet>
    </>
  );
}`;

const API_IMPORT = `// Impor komponen BottomSheet dari subpath webview
import BottomSheet from "@ttdk-design-system/library-react/webview/bottomsheet";
import type {
  BottomSheetProps,
  BottomSheetHeight,
  BottomSheetMode,
} from "@ttdk-design-system/library-react/webview/bottomsheet";
import "@ttdk-design-system/library-react/webview/bottomsheet/bottomsheet.css";`;

const VACCINES = [
  { name: "Vaksin Influenza Quadrivalent", date: "14 Agu 2026", facility: "Puskesmas Kecamatan Tebet", batch: "FLU-2026-881" },
  { name: "Booster COVID-19 Inavac", date: "02 Feb 2025", facility: "RSUPN Dr. Cipto Mangunkusumo", batch: "COV-2025-114" },
  { name: "Vaksin Hepatitis B Dewasa (Dosis 3)", date: "11 Nov 2024", facility: "Klinik Pratama Kimia Farma", batch: "HEP-2024-530" },
  { name: "Vaksin Td (Tetanus Difteri)", date: "19 Mei 2024", facility: "Puskesmas Setiabudi", batch: "TD-2024-219" },
  { name: "Vaksin Hepatitis B Dewasa (Dosis 2)", date: "10 Nov 2023", facility: "Klinik Pratama Kimia Farma", batch: "HEP-2023-402" },
  { name: "Vaksin Hepatitis B Dewasa (Dosis 1)", date: "08 Okt 2023", facility: "Klinik Pratama Kimia Farma", batch: "HEP-2023-198" },
];

const BS_PROPS = [
  { name: "open", type: "boolean", def: "undefined", desc: "Status visibilitas bottom sheet pada mode controlled." },
  { name: "defaultOpen", type: "boolean", def: "false", desc: "Status visibilitas awal saat pertama kali dimuat pada mode uncontrolled." },
  { name: "title", type: "string", def: "undefined", desc: "Teks judul utama di bagian header lembar." },
  { name: "description", type: "string", def: "undefined", desc: "Teks deskripsi penjelasan di bawah judul header." },
  { name: "height", type: "'auto' | 'sm' | 'md' | 'lg' | 'full'", def: "'auto'", desc: "Preset skala tinggi lembar: auto (maks 90vh), sm (35vh), md (55vh), lg (85vh), dan full (100vh)." },
  { name: "maxHeight", type: "string", def: "undefined", desc: "Batas tinggi maksimum kustom lembar (contoh: '75vh', '540px')." },
  { name: "mode", type: "'auto' | 'ios' | 'material'", def: "'auto'", desc: "Gaya visual platform mobile: auto (standar TTDK), ios (blur backdrop overlay & sudut 22px), material (sudut 28px & shadow lebih tegas)." },
  { name: "handle", type: "boolean", def: "true", desc: "Menampilkan bilah pegangan geser (drag handle) di bagian paling atas lembar." },
  { name: "swipeable", type: "boolean", def: "true", desc: "Mengaktifkan gestur geser ke bawah (swipe-down) pada handle atau header untuk menutup lembar." },
  { name: "close", type: "boolean", def: "false", desc: "Menampilkan tombol tutup X di pojok kanan atas header." },
  { name: "closeIcon", type: "ReactNode", def: "undefined", desc: "Ikon pengganti kustom untuk tombol tutup header." },
  { name: "dismissible", type: "boolean", def: "true", desc: "Mengizinkan lembar ditutup dengan klik area overlay atau menekan tombol Escape." },
  { name: "preventClose", type: "boolean", def: "false", desc: "Mencegah penutupan melalui klik overlay maupun tombol Escape serta memicu animasi bounce saat percobaan tutup." },
  { name: "overlay", type: "boolean", def: "true", desc: "Menampilkan backdrop overlay redup di belakang lembar." },
  { name: "preventScroll", type: "boolean", def: "true", desc: "Mengunci scroll halaman latar belakang saat lembar terbuka." },
  { name: "header / body / footer", type: "ReactNode | (({ close }) => ReactNode)", def: "undefined", desc: "Slot konten terpisah untuk bagian header, isi utama, dan footer aksi (mendukung render function dengan helper close)." },
  { name: "content", type: "ReactNode | (({ close }) => ReactNode)", def: "undefined", desc: "Mengganti seluruh struktur layout header, body, dan footer bawaan lembar." },
  { name: "children", type: "ReactNode", def: "undefined", desc: "Konten utama di dalam area body apabila prop body dan content tidak diisi." },
  { name: "onOpenChange", type: "(open: boolean) => void", def: "undefined", desc: "Callback standar React ketika status visibilitas lembar berubah." },
  { name: "onOpen / onClose / onClosePrevent", type: "() => void", def: "undefined", desc: "Callback lifecycle saat lembar dibuka, ditutup, atau saat penutupan dicegah karena preventClose/dismissible." },
  { name: "ui / *Class / *Style", type: "BottomSheetUiProps / string / UiProps", def: "undefined", desc: "Kustomisasi visual per sub-elemen melalui ui, overlayClass/Style, contentClass/Style, headerClass/Style, bodyClass/Style, footerClass/Style, dan handleClass/Style." },
];

export default function BottomSheetDocPage() {
  const [pgOpen, setPgOpen] = useState(false);
  const [pgHeight, setPgHeight] = useState<BottomSheetHeight>("auto");
  const [pgMode, setPgMode] = useState<BottomSheetMode>("auto");
  const [handle, setHandle] = useState(true);
  const [swipeable, setSwipeable] = useState(true);
  const [closeBtn, setCloseBtn] = useState(true);
  const [dismissible, setDismissible] = useState(true);
  const [preventClose, setPreventClose] = useState(false);
  const [overlay, setOverlay] = useState(true);
  const [preventScroll, setPreventScroll] = useState(true);

  const [demoHeight, setDemoHeight] = useState<BottomSheetHeight | null>(null);
  const [demoMode, setDemoMode] = useState<BottomSheetMode | null>(null);
  const [selectedPoli, setSelectedPoli] = useState("Poli Penyakit Dalam");
  const [slotsOpen, setSlotsOpen] = useState(false);
  const [contentOpen, setContentOpen] = useState(false);
  const [ctrlOpen, setCtrlOpen] = useState(false);
  const [openCount, setOpenCount] = useState(0);
  const [closeCount, setCloseCount] = useState(0);
  const [protectOpen, setProtectOpen] = useState(false);
  const [preventCount, setPreventCount] = useState(0);
  const [customOpen, setCustomOpen] = useState(false);

  const pgCode = `import { useState } from "react";
import BottomSheet from "@ttdk-design-system/library-react/webview/bottomsheet";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/webview/bottomsheet/bottomsheet.css";

export default function BottomSheetPlayground() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Buka BottomSheet Playground (${pgHeight} / ${pgMode})
      </Button>

      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        height="${pgHeight}"
        mode="${pgMode}"${!handle ? "\n        handle={false}" : ""}${!swipeable ? "\n        swipeable={false}" : ""}${closeBtn ? "\n        close={true}" : ""}${!dismissible ? "\n        dismissible={false}" : ""}${preventClose ? "\n        preventClose={true}" : ""}${!overlay ? "\n        overlay={false}" : ""}${!preventScroll ? "\n        preventScroll={false}" : ""}
        title="Pilih Fasilitas Kesehatan Rujukan"
        description="Menampilkan faskes terdekat yang terintegrasi antrean online SATUSEHAT."
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", width: "100%" }}>
            <Button variant="neutral" onClick={() => setOpen(false)}>Batal</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Konfirmasi Faskes</Button>
          </div>
        }
      >
        <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6 }}>
          Puskesmas Kecamatan Tebet (Jarak 1.8 km) memiliki 6 slot konsultasi tersedia hari ini pukul 10:00 sampai 14:00 WIB.
        </p>
      </BottomSheet>
    </>
  );
}`;

  const apiContent = (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Instalasi &amp; Impor Modul (Webview)</span>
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
                {BS_PROPS.map((p) => (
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
        <span className="ttdk-card-title">Pedoman Desain BottomSheet (Design Guidelines)</span>
      </div>
      <div className="ttdk-card-body" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Kapan Menggunakan BottomSheet vs Modal</h4>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            Gunakan <strong>BottomSheet</strong> pada aplikasi mobile atau webview dalam aplikasi (in-app webview SATUSEHAT Mobile) untuk tugas kontekstual seperti filter jadwal praktik, pemilih faskes terdekat, ringkasan resep, atau menu aksi satu tangan. Untuk dialog desktop berukuran lebar atau alur konfirmasi terpusat di layar lebar, pertimbangkan komponen <strong>Modal</strong>.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Ergonomi Sentuh, Safe Area &amp; Mode Platform</h4>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            Lembar otomatis menambahkan padding bawah berbasis <code>env(safe-area-inset-bottom)</code> agar tombol footer aman dari home bar perangkat iOS/Android. Bila menggunakan <code>height=&quot;full&quot;</code>, sudut atas menjadi rata (radius 0); selalu aktifkan <code>close=true</code> atau sediakan tombol aksi tutup di header/footer agar pengguna memiliki jalur keluar yang jelas. Pada konfirmasi krusial, pasangkan <code>preventClose=true</code> bersama <code>swipeable=false</code> agar lembar tidak tertutup oleh gestur usap tidak sengaja.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Aksesibilitas (WCAG 2.1 AA)</h4>
          <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            <li>
              Elemen portal menerapkan <code>role=&quot;dialog&quot;</code> dan <code>aria-modal=&quot;true&quot;</code>.
            </li>
            <li>
              Tombol tutup X membawa label <code>aria-label=&quot;Tutup lembar&quot;</code>, sedangkan tombol penutup eksternal tetap mendukung fokus keyboard penuh.
            </li>
            <li>
              Penekanan tombol <strong>Escape</strong> menutup lembar secara default kecuali <code>preventClose</code> atau <code>dismissible=false</code> diaktifkan.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <ComponentDocPage
      title="BottomSheet"
      desc="Komponen lembar geser bawah ramah sentuhan (touch-friendly) untuk mobile dan in-app webview. Mendukung drag handle dengan gestur swipe-down, safe-area-inset perangkat, mode tampilan iOS/Material, slot render prop, dan proteksi penutupan."
      pkg="@ttdk-design-system/library-react/webview/bottomsheet"
      category="Komponen"
      apiContent={apiContent}
      guidelinesContent={guidelinesContent}
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Interactive Playground (height, mode, handle, swipeable, close, preventClose)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "12px",
                padding: "16px",
                background: "var(--muted)",
                borderRadius: "8px",
                marginBottom: "20px",
                fontSize: "13px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <Selectbox label="Height:" options={HEIGHT_OPTS} value={pgHeight} onChange={(v) => setPgHeight(v as BottomSheetHeight)} size="sm" block />
                <Selectbox label="Mode:" options={MODE_OPTS} value={pgMode} onChange={(v) => setPgMode(v as BottomSheetMode)} size="sm" block />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", justifyContent: "center" }}>
                <Checkbox label={`handle (${handle ? "true" : "false"})`} checked={handle} onChange={setHandle} size="sm" />
                <Checkbox label={`swipeable (${swipeable ? "true" : "false"})`} checked={swipeable} onChange={setSwipeable} size="sm" />
                <Checkbox label={`close (${closeBtn ? "true" : "false"})`} checked={closeBtn} onChange={setCloseBtn} size="sm" />
                <Checkbox label={`overlay (${overlay ? "true" : "false"})`} checked={overlay} onChange={setOverlay} size="sm" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", justifyContent: "center" }}>
                <Checkbox label={`dismissible (${dismissible ? "true" : "false"})`} checked={dismissible} onChange={setDismissible} size="sm" />
                <Checkbox label={`preventClose (${preventClose ? "true" : "false"})`} checked={preventClose} onChange={setPreventClose} variant={preventClose ? "danger" : "primary"} size="sm" />
                <Checkbox label={`preventScroll (${preventScroll ? "true" : "false"})`} checked={preventScroll} onChange={setPreventScroll} size="sm" />
              </div>
            </div>

            <div
              style={{
                minHeight: "96px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: "12px",
                padding: "24px",
                background: "var(--background)",
                border: "1px dashed var(--border)",
                borderRadius: "8px",
              }}
            >
              <Button variant="primary" size="md" onClick={() => setPgOpen(true)}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  <PanelBottomOpen size={16} />
                  Buka BottomSheet Playground ({pgHeight} / {pgMode})
                </span>
              </Button>
              <span style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)", textAlign: "center" }}>
                Status: <strong>{pgOpen ? "TERBUKA" : "TERTUTUP"}</strong> | Height: <strong>{pgHeight}</strong> | Mode: <strong>{pgMode}</strong>
              </span>
            </div>

            <BottomSheet
              open={pgOpen}
              onOpenChange={setPgOpen}
              height={pgHeight}
              mode={pgMode}
              handle={handle}
              swipeable={swipeable}
              close={closeBtn}
              dismissible={dismissible}
              preventClose={preventClose}
              overlay={overlay}
              preventScroll={preventScroll}
              title="Pilih Fasilitas Kesehatan Rujukan"
              description="Menampilkan faskes terdekat yang terintegrasi antrean online SATUSEHAT."
              footer={
                <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", width: "100%" }}>
                  <Button variant="neutral" onClick={() => setPgOpen(false)}>Batal</Button>
                  <Button variant="primary" onClick={() => setPgOpen(false)}>Konfirmasi Faskes</Button>
                </div>
              }
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px", lineHeight: 1.6 }}>
                <p style={{ margin: 0 }}>
                  <strong>Puskesmas Kecamatan Tebet</strong> (Jarak 1.8 km) memiliki 6 slot konsultasi tersedia hari ini pukul 10:00 sampai 14:00 WIB.
                </p>
                <div style={{ padding: "12px", background: "var(--muted)", borderRadius: "8px", fontSize: "13px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                    <span>Kode Faskes:</span>
                    <strong>FKTP-31740102</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                    <span>Status Integrasi:</span>
                    <Badge variant="success" size="sm">Terhubung RME</Badge>
                  </div>
                </div>
                {swipeable && (
                  <p style={{ margin: 0, fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>
                    Tip: Coba seret area handle atau header ke bawah untuk menutup lembar dengan gestur swipe-down.
                  </p>
                )}
              </div>
            </BottomSheet>
          </div>
          <CodeSnippet code={pgCode} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">2. Skala Tinggi Lembar (height: auto, sm, md, lg, full)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
              Sesuaikan tinggi lembar dari ringkas hingga layar penuh menggunakan prop <code>height</code>: <code>auto</code> (maks 90vh), <code>sm</code> (35vh), <code>md</code> (55vh), <code>lg</code> (85vh), dan <code>full</code> (100vh).
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {(["auto", "sm", "md", "lg", "full"] as BottomSheetHeight[]).map((h) => (
                <Button key={h} variant="neutral" appearance="outline" size="sm" onClick={() => setDemoHeight(h)}>
                  height=&quot;{h}&quot;
                </Button>
              ))}
            </div>
            {demoHeight && (
              <BottomSheet
                open={Boolean(demoHeight)}
                onOpenChange={(v) => !v && setDemoHeight(null)}
                height={demoHeight}
                close={true}
                title={`BottomSheet Tinggi: ${demoHeight}`}
                description={`Representasi visual ukuran prop height="${demoHeight}".`}
                footer={
                  <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
                    <Button variant="primary" size="sm" onClick={() => setDemoHeight(null)}>
                      Tutup ({demoHeight})
                    </Button>
                  </div>
                }
              >
                <div style={{ fontSize: "14px", lineHeight: 1.6 }}>
                  <p style={{ margin: "0 0 10px 0" }}>
                    Lembar ini dirender dengan ukuran tinggi <strong>{demoHeight}</strong>. Anda dapat menggeser handle ke bawah, menekan Escape, klik area gelap, atau menekan tombol Tutup.
                  </p>
                  <div style={{ padding: "10px 12px", background: "var(--muted)", borderRadius: "6px", fontFamily: "monospace", fontSize: "12px" }}>
                    Prop: height=&quot;{demoHeight}&quot; | close=true
                  </div>
                </div>
              </BottomSheet>
            )}
          </div>
          <CodeSnippet code={CODE_HEIGHTS} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">3. Mode Platform Mobile (mode: auto, ios, material)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
              Pilih tampilan <code>auto</code> (bawaan TTDK), <code>ios</code> (backdrop blur &amp; radius 22px), atau <code>material</code> (radius 28px &amp; elevated shadow) agar menyatu dengan gaya antarmuka perangkat pengguna.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
              {(["auto", "ios", "material"] as BottomSheetMode[]).map((m) => (
                <Button key={m} variant="neutral" appearance="outline" size="sm" onClick={() => setDemoMode(m)}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <Smartphone size={14} />
                    mode=&quot;{m}&quot;
                  </span>
                </Button>
              ))}
              <Badge variant="neutral" size="md">
                Poli dipilih: {selectedPoli}
              </Badge>
            </div>
            {demoMode && (
              <BottomSheet
                open={Boolean(demoMode)}
                onOpenChange={(v) => !v && setDemoMode(null)}
                mode={demoMode}
                close={true}
                title={`Pilih Layanan Poli (${demoMode})`}
                description="Sesuaikan tujuan poliklinik pendaftaran rawat jalan Anda."
                footer={
                  <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
                    <Button variant="primary" size="sm" onClick={() => setDemoMode(null)}>
                      Selesai
                    </Button>
                  </div>
                }
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {["Poli Penyakit Dalam", "Poli Kesehatan Anak", "Poli Gigi & Mulut"].map((poli) => (
                    <button
                      key={poli}
                      type="button"
                      onClick={() => {
                        setSelectedPoli(poli);
                        setDemoMode(null);
                      }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        padding: "12px 14px",
                        borderRadius: "8px",
                        border: selectedPoli === poli ? "1px solid #0d9488" : "1px solid var(--border)",
                        background: selectedPoli === poli ? "rgba(13, 148, 136, 0.08)" : "var(--background)",
                        color: "var(--foreground)",
                        fontSize: "14px",
                        fontWeight: selectedPoli === poli ? 600 : 500,
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <span>{poli}</span>
                      {selectedPoli === poli && <CheckCircle2 size={16} className="text-teal-600" />}
                    </button>
                  ))}
                </div>
              </BottomSheet>
            )}
          </div>
          <CodeSnippet code={CODE_MODES} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">4. Kustomisasi Slot &amp; Render Prop (header, body, footer, content)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
              Slot <code>header</code>, <code>body</code>, <code>footer</code>, maupun <code>content</code> menerima JSX langsung atau fungsi render <code>({"{ close }"}) =&gt; ReactNode</code> untuk menutup lembar dari dalam slot.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Button variant="neutral" appearance="outline" onClick={() => setSlotsOpen(true)}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <SlidersHorizontal size={15} />
                  Buka Custom Header, Body &amp; Footer
                </span>
              </Button>
              <Button variant="neutral" onClick={() => setContentOpen(true)}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Sparkles size={15} />
                  Buka Pengganti Total (prop content)
                </span>
              </Button>
            </div>

            <BottomSheet
              open={slotsOpen}
              onOpenChange={setSlotsOpen}
              header={({ close }: { close: () => void }) => (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                    <Avatar initials="NP" variant="primary" size="md" status="online" />
                    <div style={{ minWidth: 0 }}>
                      <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 600 }}>dr. Nadia Putri, Sp.PD</h3>
                      <p style={{ margin: 0, fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>
                        Poli Penyakit Dalam | RSUPN Cipto Mangunkusumo
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="neutral" appearance="ghost" onClick={close}>
                    Tutup
                  </Button>
                </div>
              )}
              body={
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                    <span>Status Praktik Hari Ini:</span>
                    <Badge variant="success" size="sm">Tersedia (13:00 - 16:00 WIB)</Badge>
                  </div>
                  <p style={{ margin: 0, color: "var(--ttdk-text-secondary)", lineHeight: 1.55 }}>
                    Ringkasan rekam medis pasien akan otomatis disinkronkan setelah sesi telemedisin berakhir.
                  </p>
                </div>
              }
              footer={({ close }: { close: () => void }) => (
                <div style={{ display: "flex", gap: "8px", width: "100%" }}>
                  <Button variant="neutral" block onClick={close}>Batal</Button>
                  <Button variant="primary" block onClick={close}>Jadwalkan Konsultasi</Button>
                </div>
              )}
            />

            <BottomSheet
              open={contentOpen}
              onOpenChange={setContentOpen}
              content={({ close }: { close: () => void }) => (
                <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                    <div>
                      <Badge variant="primary" size="sm">Tiket Antrean #A-14</Badge>
                      <h3 style={{ margin: "8px 0 4px 0", fontSize: "17px", fontWeight: 700 }}>
                        Pendaftaran Check-In Mobile Berhasil
                      </h3>
                    </div>
                    <Button size="sm" variant="neutral" appearance="outline" onClick={close}>
                      Tutup
                    </Button>
                  </div>
                  <div style={{ padding: "12px 14px", borderRadius: "8px", background: "var(--muted)", fontSize: "13px" }}>
                    <div>
                      <strong>Loket Pendaftaran:</strong> Konter 2 (Lantai Dasar)
                    </div>
                    <div>
                      <strong>Estimasi Panggilan:</strong> 09:45 WIB
                    </div>
                  </div>
                  <Button variant="primary" block onClick={close}>
                    Selesai
                  </Button>
                </div>
              )}
            />
          </div>
          <CodeSnippet code={CODE_SLOTS} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">5. Mode Terkontrol &amp; Siklus Event (open, onOpenChange, onOpen, onClose)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
              Kendalikan status pembukaan sheet dari komponen induk melalui prop <code>open</code> dan <code>onOpenChange</code>, serta pantau callback <code>onOpen</code> dan <code>onClose</code>.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
              <Button variant="primary" onClick={() => setCtrlOpen(true)}>
                Buka Terkontrol ({ctrlOpen ? "Terbuka" : "Tertutup"})
              </Button>
              <Button variant="neutral" onClick={() => setCtrlOpen((v) => !v)}>
                Toggle State Luar
              </Button>
              <Badge variant={ctrlOpen ? "primary" : "neutral"} size="md">
                open: {String(ctrlOpen)}
              </Badge>
              <span style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>
                onOpen: <strong>{openCount}x</strong> | onClose: <strong>{closeCount}x</strong>
              </span>
            </div>
            <BottomSheet
              open={ctrlOpen}
              onOpenChange={(v) => {
                setCtrlOpen(v);
                if (v) setOpenCount((c) => c + 1);
                else setCloseCount((c) => c + 1);
              }}
              close={true}
              title="BottomSheet Terkontrol Penuh"
              description="Status buka dan tutup selalu sinkron dengan tombol kendali eksternal."
              footer={
                <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      setCtrlOpen(false);
                      setCloseCount((c) => c + 1);
                    }}
                  >
                    Tutup dari Kontrol Internal
                  </Button>
                </div>
              }
            >
              <p style={{ margin: 0, fontSize: "14px" }}>
                Perubahan status dari tombol internal maupun gestur penutupan selalu memperbarui state <code>open</code> pada komponen induk.
              </p>
            </BottomSheet>
          </div>
          <CodeSnippet code={CODE_CONTROLLED} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">6. Proteksi Penutupan &amp; Animasi Bounce (preventClose, swipeable=false)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
              Dengan <code>preventClose=true</code> (atau <code>dismissible=false</code>), klik pada overlay gelap atau penekanan tombol <strong>Escape</strong> tidak akan menutup lembar, melainkan memicu animasi pantul dan callback <code>onClosePrevent</code>. Pasangkan dengan <code>swipeable=false</code> untuk mencegah penutupan lewat usapan.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
              <Button
                variant="danger"
                onClick={() => {
                  setPreventCount(0);
                  setProtectOpen(true);
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Lock size={15} />
                  Buka Sheet Terproteksi
                </span>
              </Button>
              {preventCount > 0 && (
                <Badge variant="warning" size="md">
                  Upaya tutup dicegah: {preventCount}x
                </Badge>
              )}
            </div>
            <BottomSheet
              open={protectOpen}
              onOpenChange={setProtectOpen}
              preventClose={true}
              swipeable={false}
              onClosePrevent={() => setPreventCount((c) => c + 1)}
              title="Konfirmasi Persetujuan Tindakan"
              description="Selesaikan konfirmasi persetujuan sebelum keluar dari lembar ini."
              footer={
                <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
                  <Button variant="primary" onClick={() => setProtectOpen(false)}>
                    Saya Menyetujui &amp; Tutup
                  </Button>
                </div>
              }
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px", lineHeight: 1.6 }}>
                <p style={{ margin: 0 }}>
                  Coba klik area backdrop gelap di luar sheet atau tekan tombol <strong>Escape</strong> pada keyboard.
                </p>
                <div style={{ padding: "10px 12px", background: "rgba(239, 68, 68, 0.08)", border: "1px solid rgba(239, 68, 68, 0.25)", borderRadius: "8px", color: "#dc2626", fontSize: "13px" }}>
                  Upaya tutup dicegah oleh <code>preventClose=true</code>: <strong>{preventCount}x</strong>
                </div>
              </div>
            </BottomSheet>
          </div>
          <CodeSnippet code={CODE_PREVENT} lang="tsx" />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">7. Konten Scrollable Panjang &amp; Kustomisasi Visual (maxHeight, contentStyle, handleStyle)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
              Area body BottomSheet dapat menggulir secara independen dengan tetap mengunci posisi <code>header</code> dan <code>footer</code>, serta mendukung kustomisasi warna melalui <code>contentStyle</code>, <code>handleStyle</code>, <code>headerStyle</code>, <code>footerStyle</code>, dan <code>ui</code>.
            </p>
            <Button variant="neutral" appearance="outline" onClick={() => setCustomOpen(true)}>
              Buka Daftar Riwayat Imunisasi (maxHeight 72vh)
            </Button>
            <BottomSheet
              open={customOpen}
              onOpenChange={setCustomOpen}
              maxHeight="72vh"
              close={true}
              title="Riwayat Imunisasi Nasional"
              description="Catatan vaksinasi resmi tersinkronisasi ke SATUSEHAT."
              contentStyle={{ borderTop: "3px solid #0d9488" }}
              handleStyle={{ backgroundColor: "#0d9488" }}
              footer={({ close }: { close: () => void }) => (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", gap: "12px" }}>
                  <span style={{ fontSize: "12px", color: "var(--ttdk-text-secondary)" }}>
                    Total tercatat: {VACCINES.length} dosis
                  </span>
                  <Button variant="primary" size="sm" onClick={close}>Tutup Daftar</Button>
                </div>
              )}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {VACCINES.map((v) => (
                  <div
                    key={v.batch}
                    style={{
                      padding: "12px",
                      borderRadius: "8px",
                      border: "1px solid var(--border)",
                      background: "var(--muted)",
                      fontSize: "13px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                      <strong>{v.name}</strong>
                      <Badge variant="info" size="sm">{v.batch}</Badge>
                    </div>
                    <div style={{ color: "var(--ttdk-text-secondary)" }}>
                      {v.date} | {v.facility}
                    </div>
                  </div>
                ))}
              </div>
            </BottomSheet>
          </div>
          <CodeSnippet code={CODE_CUSTOM} lang="tsx" />
        </div>
      </div>
    </ComponentDocPage>
  );
}
