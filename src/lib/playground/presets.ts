export interface PlaygroundPreset {
  id: string;
  name: string;
  description: string;
  code: string;
}

export const PLAYGROUND_PRESETS: PlaygroundPreset[] = [
  {
    id: "button",
    name: "Tombol & Varian",
    description:
      "Eksplorasi ragam warna, tampilan solid/soft/outline, dan interaksi tombol TTDK.",
    code: `import React, { useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import { Badge } from "@ttdk-design-system/library-react";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import "./styles.css";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
        <h2 style={{ margin: 0, fontSize: "20px" }}>Eksplorasi Tombol</h2>
        <Badge variant="primary">SATUSEHAT</Badge>
      </div>

      {/* Solid Appearance */}
      <p style={{ fontSize: "13px", fontWeight: "600", color: "#64748b", marginBottom: "8px" }}>Solid (Default)</p>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
        <Button variant="primary">Primary</Button>
        <Button variant="info">Info</Button>
        <Button variant="warning">Warning</Button>
        <Button variant="danger">Danger</Button>
      </div>

      {/* Soft & Outline */}
      <p style={{ fontSize: "13px", fontWeight: "600", color: "#64748b", marginBottom: "8px" }}>Soft & Outline</p>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "24px" }}>
        <Button appearance="soft" variant="primary">Soft Teal</Button>
        <Button appearance="soft" variant="danger">Soft Red</Button>
        <Button appearance="outline" variant="primary">Outline Teal</Button>
      </div>

      {/* Interactive Counter */}
      <div style={{ background: "rgba(148, 163, 184, 0.12)", border: "1px solid rgba(148, 163, 184, 0.2)", padding: "16px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: "13px", fontWeight: 600 }}>Coba Interaksi Klik</div>
          <div style={{ fontSize: "12px", color: "#64748b" }}>Tombol diklik: {count} kali</div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <Button size="sm" variant="primary" onClick={() => setCount(c => c + 1)}>
            + Tambah
          </Button>
          <Button size="sm" appearance="outline" variant="primary" onClick={() => setCount(0)}>
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}
`,
  },
  {
    id: "theming",
    name: "Styling Dinamis (ui prop)",
    description:
      "Kustomisasi style tombol dan elemen secara dinamis menggunakan prop ui dengan efek hover.",
    code: `import React from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "./styles.css";

export default function App() {
  return (
    <div>
      <h2 style={{ fontSize: "20px", marginBottom: "8px" }}>{"Styling Dinamis dengan ui={{...}}"}</h2>
      <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "24px" }}>
        Prop <code>ui</code> memungkinkan kustomisasi CSS tokens, bayangan, dan transisi hover langsung.
      </p>

      {/* Custom Floating CTA */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Button
          variant="primary"
          ui={{
            background: "linear-gradient(135deg, #00A896 0%, #0284c7 100%)",
            color: "#ffffff",
            borderRadius: "12px",
            padding: "14px 28px",
            boxShadow: "0 4px 14px rgba(0, 168, 150, 0.3)",
            transition: "all 0.2s ease",
            hover: {
              transform: "translateY(-3px)",
              boxShadow: "0 6px 20px rgba(0, 168, 150, 0.45)",
            },
            active: {
              transform: "translateY(0)",
            },
          }}
        >
          ✨ Gradient Floating Button
        </Button>

        <Button
          appearance="outline"
          variant="primary"
          ui={{
            borderWidth: "2px",
            borderRadius: "9999px",
            padding: "12px 24px",
            fontWeight: "700",
            hover: {
              background: "#00A896",
              color: "#ffffff",
            },
          }}
        >
          Pill Outline with Inverted Hover
        </Button>
      </div>
    </div>
  );
}
`,
  },
  {
    id: "alert-badge",
    name: "Pemberitahuan & Status",
    description:
      "Komponen Alert dan Badge untuk menyampaikan status medis, notifikasi, dan peringatan.",
    code: `import React from "react";
import { Alert, Badge } from "@ttdk-design-system/library-react";
import "./styles.css";

export default function App() {
  return (
    <div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <Badge variant="primary">Aktif</Badge>
        <Badge variant="info">Sync FHIR</Badge>
        <Badge variant="warning">Perlu Tinjauan</Badge>
        <Badge variant="danger">Gawat Darurat</Badge>
      </div>

      <Alert
        variant="success"
        title="Rekam Medis Berhasil Disinkronkan"
        dismissable
      >
        Data pemeriksaan pasien telah berhasil terkirim ke server SATUSEHAT Kementerian Kesehatan.
      </Alert>

      <Alert
        variant="warning"
        title="Peringatan Validasi NIK"
        dismissable
      >
        Nomor Induk Kependudukan (NIK) pasien memerlukan konfirmasi verifikasi Dukcapil.
      </Alert>

      <Alert
        variant="info"
        title="Informasi Pemeliharaan Sistem"
      >
        Layanan interoperabilitas SATUSEHAT akan melakukan pembaruan berkala malam ini pukul 23:00 WIB.
      </Alert>
    </div>
  );
}
`,
  },
  {
    id: "card-form",
    name: "Kartu Pasien & Form",
    description:
      "Integrasi komponen Card, Input, Badge, dan Button dalam antarmuka formulir klinis.",
    code: `import React, { useState } from "react";
import { Card, Input, Button, Badge } from "@ttdk-design-system/library-react";
import "./styles.css";

export default function App() {
  const [nik, setNik] = useState("3171012304950001");
  const [nama, setNama] = useState("Budi Santoso");

  return (
    <div style={{ maxWidth: "480px", margin: "0 auto" }}>
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "700" }}>Pemeriksaan Rawat Jalan</h3>
            <span style={{ fontSize: "12px", color: "#64748b" }}>Poli Umum • Antrean #A-14</span>
          </div>
          <Badge variant="primary">Terdaftar</Badge>
        </div>

        <Input
          label="Nomor Induk Kependudukan (NIK)"
          value={nik}
          onChange={(e) => setNik(e.target.value)}
          helperText="16 digit sesuai KTP elektronik"
        />

        <Input
          label="Nama Lengkap Pasien"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
          <Button variant="primary" style={{ flex: 1 }}>
            Simpan Rekam
          </Button>
          <Button appearance="outline" variant="neutral">
            Batal
          </Button>
        </div>
      </Card>
    </div>
  );
}
`,
  },
  {
    id: "calendar",
    name: "Kalender & Tanggal",
    description:
      "Eksplorasi komponen Calendar SATUSEHAT dengan kontrol tanggal dan interaksi tombol.",
    code: `import React, { useState } from "react";
import { Calendar } from "@ttdk-design-system/library-react";
import "@ttdk-design-system/library-react/web/calendar/calendar.css";
import "./styles.css";

export default function App() {
  const [selectedDate, setSelectedDate] = useState("2026-09-28");

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
        <h2 style={{ margin: 0, fontSize: "20px" }}>Eksplorasi Kalender</h2>
      </div>

      <Calendar
        value={selectedDate}
        onValueChange={(val) => setSelectedDate(val)}
      />
      <p style={{ marginTop: "12px", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
        Tanggal Terpilih: <strong>{selectedDate || "Belum dipilih"}</strong>
      </p>
    </div>
  );
}
`,
  },
  {
    id: "modal",
    name: "Modal & Dialog",
    description:
      "Contoh implementasi Modal interaktif SATUSEHAT lengkap dengan trigger dan penanganan state.",
    code: `import React, { useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import Modal from "@ttdk-design-system/library-react/web/modal";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "./styles.css";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: "16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <h2 style={{ margin: 0, fontSize: "18px" }}>Modal Interaktif SATUSEHAT</h2>
        <Badge variant="primary">Dialog</Badge>
      </div>
      <p style={{ fontSize: "14px", color: "var(--ttdk-text-secondary, #64748b)", marginBottom: "20px" }}>
        Klik tombol di bawah untuk membuka dialog modal konfirmasi.
      </p>

      <Button variant="primary" onClick={() => setOpen(true)}>
        🚀 Buka Modal Demo
      </Button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        size="md"
        title="Ringkasan Pasien Rawat Inap"
        description="Nomor Rekam Medis: RM-2026-09881 • SATUSEHAT Connected"
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", width: "100%" }}>
            <Button variant="neutral" onClick={() => setOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Simpan & Verifikasi
            </Button>
          </div>
        }
      >
        <div style={{ fontSize: "14px", lineHeight: 1.6 }}>
          <p style={{ margin: "0 0 10px 0" }}>
            Pasien <strong>Tn. Budi Santoso</strong> telah terdaftar pada unit Rawat Inap Ruang Melati Bed 04.
          </p>
          <div style={{ background: "var(--muted, #f8fafc)", padding: "12px", borderRadius: "8px", border: "1px solid var(--border, #e2e8f0)" }}>
            <div><strong>IHS ID:</strong> P1029384756</div>
            <div><strong>Dokter Penanggung Jawab:</strong> dr. Hendra Wijaya, Sp.Rad</div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
`,
  },
  {
    id: "avatar",
    name: "Avatar & Profil",
    description:
      "Eksplorasi komponen Avatar dengan foto, inisial, varian warna, dan indikator status.",
    code: `import React, { useState } from "react";
import Avatar from "@ttdk-design-system/library-react/web/avatar";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "./styles.css";

export default function App() {
  const [selected, setSelected] = useState("dr. Nadia Putri, Sp.PD");

  return (
    <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <h2 style={{ margin: 0, fontSize: "18px" }}>Tim Tenaga Kesehatan</h2>
        <Badge variant="primary">SATUSEHAT</Badge>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
        <Avatar
          initials="NP"
          variant="primary"
          size="lg"
          status="online"
          interactive
          onClick={() => setSelected("dr. Nadia Putri, Sp.PD")}
        />
        <Avatar
          initials="HW"
          variant="info"
          size="lg"
          status="verified"
          interactive
          onClick={() => setSelected("dr. Hendra Wijaya, Sp.Rad")}
        />
        <Avatar
          initials="RK"
          variant="success"
          size="lg"
          status="offline"
          interactive
          onClick={() => setSelected("Ns. Rina Kusuma, S.Kep")}
        />
        <Avatar variant="neutral" size="lg" />
      </div>

      <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
        Tenaga medis terpilih: <strong>{selected}</strong>
      </p>
    </div>
  );
}
`,
  },
  {
    id: "bottomsheet",
    name: "BottomSheet Webview",
    description:
      "Contoh komponen BottomSheet webview mobile lengkap dengan mode platform iOS/Material dan footer aksi.",
    code: `import React, { useState } from "react";
import BottomSheet from "@ttdk-design-system/library-react/webview/bottomsheet";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "./styles.css";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: "16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
        <h2 style={{ margin: 0, fontSize: "18px" }}>BottomSheet Mobile Webview</h2>
        <Badge variant="info">Webview</Badge>
      </div>
      <p style={{ fontSize: "14px", color: "var(--ttdk-text-secondary, #64748b)", marginBottom: "16px" }}>
        Klik tombol di bawah untuk membuka lembar geser bawah mobile.
      </p>

      <Button variant="primary" onClick={() => setOpen(true)}>
        Buka BottomSheet
      </Button>

      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        mode="ios"
        close={true}
        title="Konfirmasi Rujukan Faskes"
        description="Puskesmas Tebet -> RSUPN Dr. Cipto Mangunkusumo"
        footer={({ close }: { close: () => void }) => (
          <div style={{ display: "flex", gap: "8px", width: "100%" }}>
            <Button variant="neutral" block onClick={close}>
              Batal
            </Button>
            <Button variant="primary" block onClick={close}>
              Kirim Rujukan
            </Button>
          </div>
        )}
      >
        <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6 }}>
          Pasien terdaftar pada Poli Penyakit Dalam dengan estimasi layanan pukul 10:30 WIB.
        </p>
      </BottomSheet>
    </div>
  );
}
`,
  },
  {
    id: "blank",
    name: "Kanvas Bebas",
    description:
      "Mulai dari nol untuk bereksperimen dengan komponen atau JSX buatan Anda sendiri.",
    code: `import React, { useState } from "react";
import { Button, Badge, Alert, Card, Input, Modal, Popover } from "@ttdk-design-system/library-react";
import "./styles.css";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: "16px" }}>
      <h1>SATUSEHAT TTDK Playground</h1>
      <p>Silakan edit kode ini langsung untuk bereksperimen!</p>
      <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
        <Button variant="primary" onClick={() => setOpen(true)}>
          🚀 Buka Modal Demo
        </Button>
      </div>

      <Modal
        open={open}
        onOpenChange={setOpen}
        size="md"
        title="Contoh Modal"
        description="Modal interaktif SATUSEHAT"
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
            <Button variant="neutral" onClick={() => setOpen(false)}>
              Tutup
            </Button>
          </div>
        }
      >
        <p>Konten modal dapat disesuaikan di sini.</p>
      </Modal>
    </div>
  );
}
`,
  },
];
