"use client";

import { useState } from "react";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import Tooltip, { type TooltipPlacement } from "@ttdk-design-system/library-react/web/tooltip";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Input from "@ttdk-design-system/library-react/web/input";
import "@ttdk-design-system/library-react/web/input/input.css";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";

const PLACEMENT_OPTIONS: { label: string; value: TooltipPlacement }[] = [
  { label: "top (Atas Tengah)", value: "top" },
  { label: "top-start (Atas Kiri)", value: "top-start" },
  { label: "top-end (Atas Kanan)", value: "top-end" },
  { label: "bottom (Bawah Tengah)", value: "bottom" },
  { label: "bottom-start (Bawah Kiri)", value: "bottom-start" },
  { label: "bottom-end (Bawah Kanan)", value: "bottom-end" },
  { label: "left (Kiri Tengah)", value: "left" },
  { label: "left-start (Kiri Atas)", value: "left-start" },
  { label: "left-end (Kiri Bawah)", value: "left-end" },
  { label: "right (Kanan Tengah)", value: "right" },
  { label: "right-start (Kanan Atas)", value: "right-start" },
  { label: "right-end (Kanan Bawah)", value: "right-end" },
];

const CODE_PLACEMENTS = `// 2. Variasi 12 Penempatan Arah (Placement & Alignment)
import Tooltip from "@ttdk-design-system/library-react/web/tooltip";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";
import "@ttdk-design-system/library-react/web/button/button.css";

export default function TooltipPlacementDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
      {/* Sisi Atas */}
      <Tooltip text="Penempatan: top-start" placement="top-start">
        <Button variant="neutral" size="sm" block>top-start</Button>
      </Tooltip>
      <Tooltip text="Penempatan: top" placement="top">
        <Button variant="neutral" size="sm" block>top</Button>
      </Tooltip>
      <Tooltip text="Penempatan: top-end" placement="top-end">
        <Button variant="neutral" size="sm" block>top-end</Button>
      </Tooltip>

      {/* Sisi Bawah */}
      <Tooltip text="Penempatan: bottom-start" placement="bottom-start">
        <Button variant="neutral" size="sm" block>bottom-start</Button>
      </Tooltip>
      <Tooltip text="Penempatan: bottom" placement="bottom">
        <Button variant="neutral" size="sm" block>bottom</Button>
      </Tooltip>
      <Tooltip text="Penempatan: bottom-end" placement="bottom-end">
        <Button variant="neutral" size="sm" block>bottom-end</Button>
      </Tooltip>
    </div>
  );
}`;

const CODE_KBD = `// 3. Pintasan Keyboard (Keyboard Shortcut kbd)
import Tooltip from "@ttdk-design-system/library-react/web/tooltip";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";
import "@ttdk-design-system/library-react/web/button/button.css";

export default function TooltipKbdDemo() {
  return (
    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
      {/* Single key shortcut */}
      <Tooltip text="Cari Riwayat Pasien" kbd="⌘K" placement="top">
        <Button variant="neutral" size="sm">Cari Pasien (⌘K)</Button>
      </Tooltip>

      {/* Array of keys */}
      <Tooltip text="Simpan Rekam Medis" kbd={["Ctrl", "S"]} placement="top">
        <Button variant="primary" size="sm">Simpan Rekam Medis</Button>
      </Tooltip>

      <Tooltip text="Cetak Resep Elektronik" kbd={["Ctrl", "P"]} placement="bottom">
        <Button variant="neutral" size="sm">Cetak Resep</Button>
      </Tooltip>

      <Tooltip text="Batal Formulir" kbd="Esc" placement="bottom">
        <Button variant="danger" size="sm">Batal</Button>
      </Tooltip>
    </div>
  );
}`;

const CODE_RICH = `// 4. Konten Kustom (Rich Content & JSX via prop content)
import Tooltip from "@ttdk-design-system/library-react/web/tooltip";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import "@ttdk-design-system/library-react/web/badge/badge.css";

export default function TooltipCustomContentDemo() {
  return (
    <Tooltip
      placement="top"
      content={
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "2px 4px", textAlign: "left" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontWeight: 600, fontSize: "12px" }}>SATUSEHAT Terhubung</span>
            <Badge variant="success" size="sm">Aktif</Badge>
          </div>
          <span style={{ fontSize: "11px", opacity: 0.85 }}>
            Sinkronisasi FHIR faskes sukses diperbarui 2 menit lalu
          </span>
        </div>
      }
    >
      <Button variant="primary" size="sm">Status Sinkronisasi</Button>
    </Tooltip>
  );
}`;

const CODE_DELAY = `// 5. Penundaan Durasi Waktu (openDelay & closeDelay)
import Tooltip from "@ttdk-design-system/library-react/web/tooltip";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";
import "@ttdk-design-system/library-react/web/button/button.css";

export default function TooltipDelayDemo() {
  return (
    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
      {/* Tanpa Penundaan */}
      <Tooltip text="Muncul seketika tanpa jeda" openDelay={0} placement="top">
        <Button variant="neutral" size="sm">Instan (0ms)</Button>
      </Tooltip>

      {/* Standar Default */}
      <Tooltip text="Penundaan standar 150 milidetik" openDelay={150} placement="top">
        <Button variant="neutral" size="sm">Standar (150ms)</Button>
      </Tooltip>

      {/* Penundaan Santai */}
      <Tooltip text="Penundaan lambat agar tidak mengganggu" openDelay={600} placement="top">
        <Button variant="neutral" size="sm">Santai (600ms)</Button>
      </Tooltip>
    </div>
  );
}`;

const CODE_CONTROLLED = `// 6. Mode Terkontrol (Controlled State: open & onOpenChange)
import { useState } from "react";
import Tooltip from "@ttdk-design-system/library-react/web/tooltip";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";
import "@ttdk-design-system/library-react/web/button/button.css";

export default function TooltipControlledDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      <Tooltip
        text="Status tooltip ini dikendalikan dari tombol di luar"
        open={isOpen}
        onOpenChange={setIsOpen}
        placement="top"
      >
        <Button variant="primary" size="sm">Elemen Target</Button>
      </Tooltip>

      <Button variant="neutral" size="sm" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Tutup Tooltip dari Luar" : "Buka Tooltip dari Luar"}
      </Button>
    </div>
  );
}`;

const CODE_DISABLED_ARROW = `// 7. Status Nonaktif (disabled) & Tanpa Panah (arrow={false})
import Tooltip from "@ttdk-design-system/library-react/web/tooltip";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";
import "@ttdk-design-system/library-react/web/button/button.css";

export default function TooltipDisabledAndArrowDemo() {
  return (
    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
      {/* Tanpa Panah */}
      <Tooltip text="Tooltip minimalis tanpa panah penunjuk" arrow={false} placement="top">
        <Button variant="neutral" size="sm">Tanpa Arrow</Button>
      </Tooltip>

      {/* Dinonaktifkan */}
      <Tooltip text="Teks ini tidak akan pernah tampil" disabled={true} placement="top">
        <Button variant="neutral" size="sm">Tooltip Disabled</Button>
      </Tooltip>
    </div>
  );
}`;

function TooltipShowcase() {
  const [placement, setPlacement] = useState<TooltipPlacement>("top");
  const [arrow, setArrow] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [text, setText] = useState("Tersimpan di Cloud SATUSEHAT");
  const [kbd, setKbd] = useState("⌘S");
  const [openDelay, setOpenDelay] = useState(150);
  const [offsetDistance, setOffsetDistance] = useState(8);
  const [controlledOpen, setControlledOpen] = useState(false);

  const playgroundCode = `import Tooltip from "@ttdk-design-system/library-react/web/tooltip";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";
import "@ttdk-design-system/library-react/web/button/button.css";

export default function TooltipPlaygroundDemo() {
  return (
    <Tooltip
      text="${text}"
      placement="${placement}"${arrow ? "" : "\n      arrow={false}"}${
        disabled ? "\n      disabled={true}" : ""
      }${kbd ? `\n      kbd="${kbd}"` : ""}${
        openDelay !== 150 ? `\n      openDelay={${openDelay}}` : ""
      }${offsetDistance !== 8 ? `\n      offsetDistance={${offsetDistance}}` : ""}
    >
      <Button variant="primary">
        Arahkan Kursor ke Sini
      </Button>
    </Tooltip>
  );
}`;

  return (
    <div className="ttdk-showcase-section">
      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">
            1. Interactive Playground (placement, arrow, kbd, delays, disabled)
          </div>
        </div>
        <div className="ttdk-card-body">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "14px",
              padding: "16px",
              background: "var(--muted, rgba(0,0,0,0.03))",
              borderRadius: "8px",
              marginBottom: "20px",
              fontSize: "13px",
            }}
          >
            <div>
              <Selectbox
                label="placement:"
                options={PLACEMENT_OPTIONS}
                value={placement}
                onChange={(val) => setPlacement(val)}
                size="sm"
                block
              />
            </div>
            <div>
              <Input
                label="text (Konten):"
                value={text}
                onChange={(e: any) => setText(e?.target?.value ?? e)}
                placeholder="Masukkan teks tooltip..."
                size="sm"
                block
              />
            </div>
            <div>
              <Input
                label="kbd (Pintasan Tombol):"
                value={kbd}
                onChange={(e: any) => setKbd(e?.target?.value ?? e)}
                placeholder="Contoh: ⌘S atau Ctrl+K..."
                size="sm"
                block
              />
            </div>
            <div>
              <Input
                label="openDelay (ms):"
                type="number"
                value={String(openDelay)}
                onChange={(e: any) => setOpenDelay(Number(e?.target?.value ?? e))}
                placeholder="150"
                size="sm"
                block
              />
            </div>
            <div>
              <Input
                label="offsetDistance (px):"
                type="number"
                value={String(offsetDistance)}
                onChange={(e: any) => setOffsetDistance(Number(e?.target?.value ?? e))}
                placeholder="8"
                size="sm"
                block
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                justifyContent: "center",
              }}
            >
              <Checkbox
                label={`arrow (${arrow ? "true" : "false"})`}
                checked={arrow}
                onChange={(val: any) =>
                  setArrow(typeof val === "boolean" ? val : Boolean(val?.target?.checked))
                }
                size="sm"
              />
              <Checkbox
                label={`disabled (${disabled ? "true" : "false"})`}
                checked={disabled}
                onChange={(val: any) =>
                  setDisabled(typeof val === "boolean" ? val : Boolean(val?.target?.checked))
                }
                size="sm"
              />
            </div>
          </div>

          <div
            style={{
              minHeight: "180px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px",
              border: "1px dashed var(--border, #e5e7eb)",
              borderRadius: "8px",
              marginBottom: "16px",
            }}
          >
            <Tooltip
              text={text}
              placement={placement}
              arrow={arrow}
              disabled={disabled}
              kbd={kbd || undefined}
              openDelay={openDelay}
              offsetDistance={offsetDistance}
            >
              <Button variant="primary">Arahkan Kursor ke Sini</Button>
            </Tooltip>
          </div>
        </div>
        <CodeSnippet code={playgroundCode} lang="tsx" />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">
            2. Penempatan Arah (12 Placement Positions) &amp; Arrow Otomatis
          </div>
        </div>
        <div className="ttdk-card-body">
          <p
            style={{
              margin: "0 0 16px 0",
              fontSize: "13.5px",
              color: "var(--muted-foreground, #6b7280)",
              lineHeight: 1.6,
            }}
          >
            Tooltip mendukung 12 arah penempatan dinamis berbasis Floating UI. Posisi panah penunjuk
            (arrow) menyesuaikan secara presisi terhadap batas tombol pemicu.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              padding: "24px 16px",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
              <Tooltip text="Penempatan: top-start" placement="top-start">
                <Button variant="neutral" size="sm">top-start</Button>
              </Tooltip>
              <Tooltip text="Penempatan: top" placement="top">
                <Button variant="neutral" size="sm">top</Button>
              </Tooltip>
              <Tooltip text="Penempatan: top-end" placement="top-end">
                <Button variant="neutral" size="sm">top-end</Button>
              </Tooltip>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                maxWidth: "480px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <Tooltip text="Penempatan: left-start" placement="left-start">
                  <Button variant="neutral" size="sm">left-start</Button>
                </Tooltip>
                <Tooltip text="Penempatan: left" placement="left">
                  <Button variant="neutral" size="sm">left</Button>
                </Tooltip>
                <Tooltip text="Penempatan: left-end" placement="left-end">
                  <Button variant="neutral" size="sm">left-end</Button>
                </Tooltip>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <Tooltip text="Penempatan: right-start" placement="right-start">
                  <Button variant="neutral" size="sm">right-start</Button>
                </Tooltip>
                <Tooltip text="Penempatan: right" placement="right">
                  <Button variant="neutral" size="sm">right</Button>
                </Tooltip>
                <Tooltip text="Penempatan: right-end" placement="right-end">
                  <Button variant="neutral" size="sm">right-end</Button>
                </Tooltip>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
              <Tooltip text="Penempatan: bottom-start" placement="bottom-start">
                <Button variant="neutral" size="sm">bottom-start</Button>
              </Tooltip>
              <Tooltip text="Penempatan: bottom" placement="bottom">
                <Button variant="neutral" size="sm">bottom</Button>
              </Tooltip>
              <Tooltip text="Penempatan: bottom-end" placement="bottom-end">
                <Button variant="neutral" size="sm">bottom-end</Button>
              </Tooltip>
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_PLACEMENTS} lang="tsx" />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">3. Pintasan Keyboard (Keyboard Shortcut kbd)</div>
        </div>
        <div className="ttdk-card-body">
          <p
            style={{
              margin: "0 0 16px 0",
              fontSize: "13.5px",
              color: "var(--muted-foreground, #6b7280)",
              lineHeight: 1.6,
            }}
          >
            Prop <code>kbd</code> memungkinkan menampilkan tombol kombinasi shortcut keyboard secara
            rapi dan konsisten, baik dalam bentuk teks tunggal (misal <code>&quot;&#8984;K&quot;</code>) maupun
            array (misal <code>[&quot;Ctrl&quot;, &quot;S&quot;]</code>).
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
            <Tooltip text="Cari Riwayat Pasien" kbd="⌘K" placement="top">
              <Button variant="neutral" size="sm">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginRight: 6 }}
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                Cari Pasien (&#8984;K)
              </Button>
            </Tooltip>

            <Tooltip text="Simpan Rekam Medis" kbd={["Ctrl", "S"]} placement="top">
              <Button variant="primary" size="sm">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginRight: 6 }}
                >
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                  <polyline points="17 21 17 13 7 13 7 21" />
                  <polyline points="7 3 7 8 15 8" />
                </svg>
                Simpan Rekam Medis
              </Button>
            </Tooltip>

            <Tooltip text="Cetak Resep Elektronik" kbd={["Ctrl", "P"]} placement="bottom">
              <Button variant="neutral" size="sm">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginRight: 6 }}
                >
                  <polyline points="6 9 6 2 18 2 18 9" />
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                  <rect x="6" y="14" width="12" height="8" />
                </svg>
                Cetak Resep
              </Button>
            </Tooltip>

            <Tooltip text="Batal Formulir" kbd="Esc" placement="bottom">
              <Button variant="danger" size="sm">Batal</Button>
            </Tooltip>
          </div>
        </div>
        <CodeSnippet code={CODE_KBD} lang="tsx" />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">4. Konten Kustom (Rich Content &amp; JSX)</div>
        </div>
        <div className="ttdk-card-body">
          <p
            style={{
              margin: "0 0 16px 0",
              fontSize: "13.5px",
              color: "var(--muted-foreground, #6b7280)",
              lineHeight: 1.6,
            }}
          >
            Gunakan prop <code>content</code> untuk merender markup JSX kustom, seperti lencana status
            (Badge), indikator warna, atau baris penjelasan deskriptif.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center" }}>
            <Tooltip
              placement="top"
              content={
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    padding: "2px 4px",
                    textAlign: "left",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontWeight: 600, fontSize: "12px" }}>SATUSEHAT Terhubung</span>
                    <Badge variant="success" size="sm">
                      Aktif
                    </Badge>
                  </div>
                  <span style={{ fontSize: "11px", opacity: 0.85 }}>
                    Sinkronisasi data FHIR faskes sukses diperbarui 2 menit lalu
                  </span>
                </div>
              }
            >
              <Button variant="primary" size="sm">
                Status Integrasi API
              </Button>
            </Tooltip>

            <Tooltip
              placement="bottom"
              content={
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: "12px" }}>
                    Tekanan Darah: 120/80 mmHg
                  </span>
                  <span style={{ fontSize: "11px", opacity: 0.85 }}>
                    Kategori: Normal (Sistolik &lt; 120 dan Diastolik &lt; 80)
                  </span>
                </div>
              }
            >
              <Button variant="neutral" size="sm">
                Informasi Tekanan Darah
              </Button>
            </Tooltip>
          </div>
        </div>
        <CodeSnippet code={CODE_RICH} lang="tsx" />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">
            5. Penundaan Durasi Waktu (openDelay &amp; closeDelay)
          </div>
        </div>
        <div className="ttdk-card-body">
          <p
            style={{
              margin: "0 0 16px 0",
              fontSize: "13.5px",
              color: "var(--muted-foreground, #6b7280)",
              lineHeight: 1.6,
            }}
          >
            Atur <code>openDelay</code> untuk mengendalikan waktu jeda sebelum tooltip muncul saat
            kursor diarahkan, dan <code>closeDelay</code> untuk waktu jeda sebelum tooltip
            menghilang saat kursor bergeser pergi.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
            <Tooltip text="Muncul seketika tanpa jeda penundaan" openDelay={0} placement="top">
              <Button variant="neutral" size="sm">Instan (openDelay=0)</Button>
            </Tooltip>
            <Tooltip text="Penundaan standar 150 milidetik" openDelay={150} placement="top">
              <Button variant="neutral" size="sm">Standar (openDelay=150)</Button>
            </Tooltip>
            <Tooltip
              text="Penundaan lambat agar tidak mengganggu penjelajahan cepat"
              openDelay={600}
              placement="top"
            >
              <Button variant="neutral" size="sm">Santai (openDelay=600)</Button>
            </Tooltip>
          </div>
        </div>
        <CodeSnippet code={CODE_DELAY} lang="tsx" />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">
            6. Mode Terkontrol (Controlled State: open &amp; onOpenChange)
          </div>
        </div>
        <div className="ttdk-card-body">
          <p
            style={{
              margin: "0 0 16px 0",
              fontSize: "13.5px",
              color: "var(--muted-foreground, #6b7280)",
              lineHeight: 1.6,
            }}
          >
            Kendalikan visibilitas tooltip dari status React komponen induk melalui prop{" "}
            <code>open</code> dan callback <code>onOpenChange</code>.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
            <Tooltip
              text="Tooltip ini aktif dikendalikan dari state luar"
              open={controlledOpen}
              onOpenChange={setControlledOpen}
              placement="right-start"
            >
              <Button variant="primary" size="sm">
                Target Elemen ({controlledOpen ? "Terbuka" : "Tertutup"})
              </Button>
            </Tooltip>
            <Button
              variant="neutral"
              size="sm"
              onClick={() => setControlledOpen(!controlledOpen)}
            >
              {controlledOpen ? "Paksa Tutup dari Luar" : "Buka dari Luar"}
            </Button>
            <span style={{ fontSize: "13px", color: "var(--muted-foreground, #6b7280)" }}>
              Status <code>open</code> saat ini:{" "}
              <strong>{controlledOpen ? "true" : "false"}</strong>
            </span>
          </div>
        </div>
        <CodeSnippet code={CODE_CONTROLLED} lang="tsx" />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">
            7. Status Nonaktif (disabled) &amp; Tampilan Minimalis Tanpa Panah
          </div>
        </div>
        <div className="ttdk-card-body">
          <p
            style={{
              margin: "0 0 16px 0",
              fontSize: "13.5px",
              color: "var(--muted-foreground, #6b7280)",
              lineHeight: 1.6,
            }}
          >
            Gunakan <code>arrow=false</code> jika menginginkan tampilan tooltip tanpa panah
            segitiga penunjuk, atau <code>disabled=true</code> untuk menonaktifkan kemunculan
            tooltip sementara waktu.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
            <Tooltip
              text="Tooltip minimalis tanpa panah penunjuk arah"
              arrow={false}
              placement="top"
            >
              <Button variant="neutral" size="sm">
                Tanpa Arrow (arrow=false)
              </Button>
            </Tooltip>
            <Tooltip text="Petunjuk ini tidak akan muncul saat di-hover" disabled placement="top">
              <Button variant="neutral" size="sm">
                Tooltip Dinonaktifkan (disabled=true)
              </Button>
            </Tooltip>
          </div>
        </div>
        <CodeSnippet code={CODE_DISABLED_ARROW} lang="tsx" />
      </div>
    </div>
  );
}

export default function TooltipPage() {
  return (
    <ComponentDocPage
      title="Tooltip"
      desc="Komponen petunjuk kontekstual ringkas untuk menampilkan informasi bantuan, label tombol, atau pintasan keyboard saat elemen diarahkan kursor atau difokuskan. Mendukung 12 arah penempatan, tombol keyboard shortcut (kbd), arrow penunjuk arah dinamis, kustomisasi delay waktu, serta mode terkontrol."
      pkg="@ttdk-design-system/library-react/web/tooltip"
    >
      <TooltipShowcase />
    </ComponentDocPage>
  );
}
