"use client";

import React, { useState } from "react";
import Modal, { type ModalSize } from "@ttdk-design-system/library-react/web/modal";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/modal/modal.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const SIZE_OPTIONS = [
  { label: "xs (320px)", value: "xs" },
  { label: "sm (384px)", value: "sm" },
  { label: "md (448px - default)", value: "md" },
  { label: "lg (512px)", value: "lg" },
  { label: "xl (576px)", value: "xl" },
  { label: "2xl (672px)", value: "2xl" },
  { label: "3xl (768px)", value: "3xl" },
  { label: "4xl (896px)", value: "4xl" },
  { label: "5xl (1024px)", value: "5xl" },
  { label: "full", value: "full" },
];

const CODE_SIZES = `// 2. Skala Ukuran Modal (size: xs, sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl, full)
import { useState } from "react";
import Modal, { ModalSize } from "@ttdk-design-system/library-react/web/modal";
import Button from "@ttdk-design-system/library-react/web/button";

export default function ModalSizesDemo() {
  const [sizeModal, setSizeModal] = useState<ModalSize | null>(null);

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {(["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "full"] as ModalSize[]).map((sz) => (
          <Button key={sz} variant="neutral" appearance="outline" size="sm" onClick={() => setSizeModal(sz)}>
            Size: {sz}
          </Button>
        ))}
      </div>

      {sizeModal && (
        <Modal
          open={Boolean(sizeModal)}
          onOpenChange={(open) => !open && setSizeModal(null)}
          size={sizeModal}
          title={\`Modal Ukuran: \${sizeModal}\`}
          description={\`Contoh representasi visual modal dengan properti size="\${sizeModal}".\`}
          footer={
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Button variant="primary" size="sm" onClick={() => setSizeModal(null)}>
                Tutup ({sizeModal})
              </Button>
            </div>
          }
        >
          <div style={{ fontSize: "14px", lineHeight: "1.6" }}>
            <p style={{ margin: "0 0 8px 0" }}>
              Modal ini dirender menggunakan token ukuran spesifikasi Nuxt UI.
            </p>
            <div style={{ padding: "8px 12px", background: "var(--muted, #f3f4f6)", borderRadius: "6px", fontFamily: "monospace", fontSize: "12px" }}>
              Prop: size="{sizeModal}"
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}`;

const CODE_FULLSCREEN = `// 3. Mode Layar Penuh (fullscreen={true})
import { useState } from "react";
import Modal from "@ttdk-design-system/library-react/web/modal";
import Button from "@ttdk-design-system/library-react/web/button";

export default function FullscreenModalDemo() {
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  return (
    <>
      <Button variant="neutral" onClick={() => setFullscreenOpen(true)}>
        🖥️ Buka Modal Fullscreen (Layar Penuh)
      </Button>

      <Modal
        open={fullscreenOpen}
        onOpenChange={setFullscreenOpen}
        fullscreen={true}
        title="Pratinjau Hasil Radiologi & Dokumen RME Pasien"
        description="Fasilitas Pelayanan Kesehatan: RSUP Nasional Dr. Cipto Mangunkusumo Jakarta"
        footer={
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "13px", color: "var(--text-secondary, #6b7280)" }}>
              Terakhir disinkronkan ke SATUSEHAT: 15 Okt 2026, 09:30 WIB
            </span>
            <div style={{ display: "flex", gap: "8px" }}>
              <Button variant="neutral" onClick={() => setFullscreenOpen(false)}>Kembali</Button>
              <Button variant="primary" onClick={() => setFullscreenOpen(false)}>Cetak Hasil RME</Button>
            </div>
          </div>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px", height: "100%" }}>
          <div style={{ padding: "16px", background: "var(--muted, #f9fafb)", borderRadius: "8px", fontSize: "13px" }}>
            <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600 }}>Identitas Pasien</h4>
            <div><strong>Nama:</strong> Budi Santoso</div>
            <div><strong>NIK:</strong> 3171012345670001</div>
          </div>
          <div style={{ padding: "16px", border: "1px dashed var(--border, #d1d5db)", borderRadius: "8px", textAlign: "center" }}>
            DICOM / X-Ray Thorax Viewer
          </div>
        </div>
      </Modal>
    </>
  );
}`;

const CODE_SLOTS = `// 4. Kustomisasi Komposisi (Header, Footer, Custom Close)
import { useState } from "react";
import Modal from "@ttdk-design-system/library-react/web/modal";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";

export default function CustomSlotsModalDemo() {
  const [customSlotOpen, setCustomSlotOpen] = useState(false);

  return (
    <>
      <Button variant="neutral" appearance="outline" onClick={() => setCustomSlotOpen(true)}>
        🎨 Buka Modal dengan Custom Header & Footer
      </Button>

      <Modal
        open={customSlotOpen}
        onOpenChange={setCustomSlotOpen}
        size="lg"
        header={
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <div>
              <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 600 }}>Konsultasi Telemedisin</h3>
              <p style={{ margin: 0, fontSize: "12px" }}>Sesi aktif bersama Dokter Spesialis Anak</p>
            </div>
            <Badge variant="success" size="sm">Online</Badge>
          </div>
        }
        footer={
          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
            <Button size="sm" variant="neutral" appearance="ghost" onClick={() => setCustomSlotOpen(false)}>Tinggalkan Sesi</Button>
            <Button size="sm" variant="primary" onClick={() => setCustomSlotOpen(false)}>Selesai Konsultasi</Button>
          </div>
        }
      >
        <p style={{ margin: 0 }}>Pasien mengeluhkan demam sejak 2 hari lalu disertai batuk kering ringan.</p>
      </Modal>
    </>
  );
}`;

const CODE_CONTROLLED = `// 5. Mode Terkontrol (open & onOpenChange)
import { useState } from "react";
import Modal from "@ttdk-design-system/library-react/web/modal";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";

export default function ControlledModalDemo() {
  const [controlledOpen, setControlledOpen] = useState(false);

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <Button variant="primary" onClick={() => setControlledOpen(true)}>
          Trigger Buka Modal ({controlledOpen ? "Terbuka" : "Tertutup"})
        </Button>
        <Button variant="neutral" onClick={() => setControlledOpen(!controlledOpen)}>
          Toggle State Luar ({controlledOpen ? "Tutup" : "Buka"})
        </Button>
        <Badge variant={controlledOpen ? "primary" : "neutral"} size="md">
          open: {String(controlledOpen)}
        </Badge>
      </div>

      <Modal
        open={controlledOpen}
        onOpenChange={setControlledOpen}
        title="Modal Terkontrol Penuh"
        description="State 'open' dan event 'onOpenChange' dikendalikan sepenuhnya oleh komponen induk."
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
            <Button variant="danger" size="sm" onClick={() => setControlledOpen(false)}>
              Tutup dari Tombol Internal
            </Button>
          </div>
        }
      >
        <p style={{ margin: 0, fontSize: "14px" }}>
          Perubahan status di luar maupun di dalam selalu sinkron secara reaktif.
        </p>
      </Modal>
    </>
  );
}`;

const CODE_PREVENT = `// 6. Non-Dismissible Mode & Shake Animation (preventClose={true})
import { useState } from "react";
import Modal from "@ttdk-design-system/library-react/web/modal";
import Button from "@ttdk-design-system/library-react/web/button";

export default function PreventCloseModalDemo() {
  const [preventCloseOpen, setPreventCloseOpen] = useState(false);
  const [preventAlertCount, setPreventAlertCount] = useState(0);

  return (
    <>
      <Button
        variant="danger"
        onClick={() => {
          setPreventAlertCount(0);
          setPreventCloseOpen(true);
        }}
      >
        🔒 Buka Modal Terproteksi (preventClose)
      </Button>

      <Modal
        open={preventCloseOpen}
        onOpenChange={setPreventCloseOpen}
        preventClose={true}
        onClosePrevent={() => setPreventAlertCount((c) => c + 1)}
        title="⚠️ Sinkronisasi Rekam Medis Berjalan"
        description="Jangan keluar dari jendela ini sampai seluruh berkas klinis terenkripsi."
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Button variant="primary" onClick={() => setPreventCloseOpen(false)}>
              Saya Sudah Membaca & Tutup
            </Button>
          </div>
        }
      >
        <p>Modal ini akan bergoyang/getar (shake) dan tidak dapat ditutup secara tidak sengaja!</p>
      </Modal>
    </>
  );
}`;

const CODE_SCROLLABLE = `// 7. Scrollable Content Body (scrollable={true})
import { useState } from "react";
import Modal from "@ttdk-design-system/library-react/web/modal";
import Button from "@ttdk-design-system/library-react/web/button";

export default function ScrollableModalDemo() {
  const [scrollableOpen, setScrollableOpen] = useState(false);

  return (
    <>
      <Button variant="neutral" onClick={() => setScrollableOpen(true)}>
        📜 Buka Dokumen Panjang (Scrollable)
      </Button>

      <Modal
        open={scrollableOpen}
        onOpenChange={setScrollableOpen}
        scrollable={true}
        size="lg"
        title="Persetujuan Tindakan Medis (Informed Consent)"
        description="Kementerian Kesehatan Republik Indonesia - Formulir Standar No. FK-082"
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
            <Button variant="neutral" onClick={() => setScrollableOpen(false)}>Tolak</Button>
            <Button variant="primary" onClick={() => setScrollableOpen(false)}>Setujui Tindakan</Button>
          </div>
        }
      >
        <div style={{ fontSize: "13px", lineHeight: "1.7" }}>
          <h4>Pasal 1: Ketentuan Umum</h4>
          <p>Pihak pasien menyatakan telah mendapatkan penjelasan menyeluruh mengenai tindakan medis.</p>
        </div>
      </Modal>
    </>
  );
}`;

export default function ModalDocPage() {
  const [pgOpen, setPgOpen] = useState(false);
  const [pgSize, setPgSize] = useState<ModalSize>("md");
  const [fullscreen, setFullscreen] = useState(false);
  const [preventClose, setPreventClose] = useState(false);
  const [dismissible, setDismissible] = useState(true);
  const [scrollable, setScrollable] = useState(false);
  const [overlay, setOverlay] = useState(true);
  const [closeBtn, setCloseBtn] = useState(true);

  const [sizeModal, setSizeModal] = useState<ModalSize | null>(null);
  const [fullOpen, setFullOpen] = useState(false);
  const [slotOpen, setSlotOpen] = useState(false);
  const [ctrlOpen, setCtrlOpen] = useState(false);
  const [protOpen, setProtOpen] = useState(false);
  const [protCount, setProtCount] = useState(0);
  const [scrollOpen, setScrollOpen] = useState(false);

  const pgCode = `import { useState } from "react";
import Modal from "@ttdk-design-system/library-react/web/modal";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";

export default function ModalPlayground() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        🚀 Buka Modal Playground (${pgSize})
      </Button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        size="${pgSize}"${fullscreen ? "\n        fullscreen={true}" : ""}${preventClose ? "\n        preventClose={true}" : ""}${!dismissible ? "\n        dismissible={false}" : ""}${scrollable ? "\n        scrollable={true}" : ""}${!overlay ? "\n        overlay={false}" : ""}${!closeBtn ? "\n        close={false}" : ""}
        title="Ringkasan Pasien Rawat Inap"
        description="Nomor Rekam Medis: RM-2026-09881 • SATUSEHAT Connected"
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
            <Button variant="neutral" onClick={() => setOpen(false)}>Batal</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Simpan Perubahan</Button>
          </div>
        }
      >
        <p style={{ margin: "0 0 12px 0", fontSize: "14px", lineHeight: "1.6" }}>
          Pasien atas nama <strong>Ny. Siti Nurhaliza (45 th)</strong> terdaftar pada Poli Penyakit Dalam RSUP Nasional Cipto Mangunkusumo.
        </p>
      </Modal>
    </>
  );
}`;

  return (
    <ComponentDocPage
      title="Modal"
      desc="Komponen dialog modal tingkat lanjut yang dirancang mengikuti spesifikasi Nuxt UI Modal (UModal). Mendukung kontrol status deklaratif (open / onOpenChange / v-model:open), skala ukuran fleksibel (xs - 5xl & full), mode fullscreen, proteksi penutupan dengan animasi getar (preventClose), scrollable body independen, dan penguncian scroll latar belakang otomatis tanpa layout shift."
      pkg="@ttdk-design-system/library-react/web/modal"
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Interactive Playground (size, fullscreen, preventClose, scrollable, overlay, dismissible)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "12px",
                padding: "16px",
                background: "var(--muted, rgba(0,0,0,0.03))",
                borderRadius: "8px",
                marginBottom: "20px",
                fontSize: "13px",
              }}
            >
              <div>
                <Selectbox
                  label="Size:"
                  options={SIZE_OPTIONS}
                  value={pgSize}
                  onChange={(v) => setPgSize(v as ModalSize)}
                  size="sm"
                  block
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", justifyContent: "center" }}>
                <Checkbox label={`fullscreen (${fullscreen ? "true" : "false"})`} checked={fullscreen} onChange={setFullscreen} size="sm" />
                <Checkbox label={`scrollable (${scrollable ? "true" : "false"})`} checked={scrollable} onChange={setScrollable} size="sm" />
                <Checkbox label={`overlay (${overlay ? "true" : "false"})`} checked={overlay} onChange={setOverlay} size="sm" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", justifyContent: "center" }}>
                <Checkbox
                  label={`preventClose (${preventClose ? "true" : "false"})`}
                  checked={preventClose}
                  onChange={setPreventClose}
                  variant={preventClose ? "danger" : "primary"}
                  size="sm"
                />
                <Checkbox label={`dismissible (${dismissible ? "true" : "false"})`} checked={dismissible} onChange={setDismissible} size="sm" />
                <Checkbox label={`close (${closeBtn ? "true" : "false"})`} checked={closeBtn} onChange={setCloseBtn} size="sm" />
              </div>
            </div>

            <div
              style={{
                minHeight: "80px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: "12px",
                padding: "24px",
                background: "var(--background, #fff)",
                border: "1px dashed var(--border, #e5e7eb)",
                borderRadius: "8px",
              }}
            >
              <Button variant="primary" size="md" onClick={() => setPgOpen(true)}>
                🚀 Buka Modal Playground ({pgSize})
              </Button>
              <span style={{ fontSize: "12px", color: "var(--text-secondary, #6b7280)" }}>
                Status Modal: <strong>{pgOpen ? "TERBUKA" : "TERTUTUP"}</strong> | Size:{" "}
                <strong>{pgSize}</strong>
              </span>
            </div>

            <Modal
              open={pgOpen}
              onOpenChange={setPgOpen}
              size={pgSize}
              fullscreen={fullscreen}
              preventClose={preventClose}
              dismissible={dismissible}
              scrollable={scrollable}
              overlay={overlay}
              close={closeBtn}
              title="Ringkasan Pasien Rawat Inap"
              description="Nomor Rekam Medis: RM-2026-09881 • SATUSEHAT Connected"
              footer={
                <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                  <Button variant="neutral" onClick={() => setPgOpen(false)}>Batal</Button>
                  <Button variant="primary" onClick={() => setPgOpen(false)}>Simpan Perubahan</Button>
                </div>
              }
            >
              <div>
                <p style={{ margin: "0 0 12px 0", fontSize: "14px", lineHeight: "1.6" }}>
                  Pasien atas nama <strong>Ny. Siti Nurhaliza (45 th)</strong> terdaftar pada Poli Penyakit Dalam RSUP Nasional Cipto Mangunkusumo.
                </p>
                {scrollable ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "13px", color: "var(--text-secondary, #6b7280)" }}>
                    <p><strong>Riwayat Alergi:</strong> Penisilin, Aspirin.</p>
                    <p><strong>Diagnosa Primer:</strong> Hipertensi Esensial Stadium 2 (ICD-10: I10).</p>
                    <p><strong>Pemeriksaan Fisik:</strong> Tekanan Darah 145/95 mmHg, Nadi 84x/menit regular, Suhu 36.8°C.</p>
                    <p><strong>Catatan Dokter:</strong> Evaluasi terapi kombinasi Amlodipine 5mg dan Candesartan 8mg per 24 jam. Pasien diminta membatasi asupan natrium harian.</p>
                    <p><strong>Hasil Laboratorium:</strong> Kolesterol Total 210 mg/dL, Trigliserida 160 mg/dL, GDS 115 mg/dL, HbA1c 5.8%.</p>
                    <p><strong>Rekomendasi Nakes:</strong> Lakukan pemantauan mandiri tekanan darah di rumah via aplikasi SATUSEHAT Mobile setiap pagi dan sore.</p>
                  </div>
                ) : (
                  <div style={{ padding: "12px", background: "var(--muted, #f3f4f6)", borderRadius: "6px", fontSize: "13px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                      <span>Tekanan Darah:</span>
                      <strong>120/80 mmHg</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                      <span>Saturasi Oksigen:</span>
                      <strong>99% SpO2</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Status Verifikasi:</span>
                      <Badge variant="success" size="sm">Terverifikasi Nakes</Badge>
                    </div>
                  </div>
                )}
              </div>
            </Modal>
          </div>
          <CodeSnippet code={pgCode} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              2. Skala Ukuran Modal (size: xs, sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl, full)
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--text-secondary, #6b7280)" }}>
              Proporsi lebar modal dirancang mengikuti standar Tailwind &amp; Nuxt UI dari <code>xs</code> (320px) hingga <code>5xl</code> (1024px) dan <code>full</code>.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {(["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "full"] as ModalSize[]).map((sz) => (
                <Button key={sz} variant="neutral" appearance="outline" size="sm" onClick={() => setSizeModal(sz)}>
                  Size: {sz}
                </Button>
              ))}
            </div>
            {sizeModal && (
              <Modal
                open={Boolean(sizeModal)}
                onOpenChange={(v) => !v && setSizeModal(null)}
                size={sizeModal}
                title={`Modal Ukuran: ${sizeModal}`}
                description={`Contoh representasi visual modal dengan properti size="${sizeModal}".`}
                footer={
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <Button variant="primary" size="sm" onClick={() => setSizeModal(null)}>
                      Tutup ({sizeModal})
                    </Button>
                  </div>
                }
              >
                <div style={{ fontSize: "14px", lineHeight: "1.6" }}>
                  <p style={{ margin: "0 0 8px 0" }}>
                    Modal ini dirender menggunakan token ukuran spesifikasi Nuxt UI.
                  </p>
                  <div style={{ padding: "8px 12px", background: "var(--muted, #f3f4f6)", borderRadius: "6px", fontFamily: "monospace", fontSize: "12px" }}>
                    Prop: size=&quot;{sizeModal}&quot;
                  </div>
                </div>
              </Modal>
            )}
          </div>
          <CodeSnippet code={CODE_SIZES} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">3. Mode Layar Penuh (fullscreen: true)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--text-secondary, #6b7280)" }}>
              Mode <code>fullscreen</code> membentangkan jendela modal ke seluruh layar viewport dengan radius 0, ideal untuk tampilan editor dokumen, viewer radiologi/DICOM, atau formulir RME yang sangat padat.
            </p>
            <Button variant="neutral" onClick={() => setFullOpen(true)}>
              🖥️ Buka Modal Fullscreen (Layar Penuh)
            </Button>
            <Modal
              open={fullOpen}
              onOpenChange={setFullOpen}
              fullscreen={true}
              title="Pratinjau Hasil Radiologi & Dokumen RME Pasien"
              description="Fasilitas Pelayanan Kesehatan: RSUP Nasional Dr. Cipto Mangunkusumo Jakarta"
              footer={
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "13px", color: "var(--text-secondary, #6b7280)" }}>
                    Terakhir disinkronkan ke SATUSEHAT: 15 Okt 2026, 09:30 WIB
                  </span>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <Button variant="neutral" onClick={() => setFullOpen(false)}>Kembali</Button>
                    <Button variant="primary" onClick={() => setFullOpen(false)}>Cetak Hasil RME</Button>
                  </div>
                </div>
              }
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px", height: "100%" }}>
                <div style={{ padding: "16px", background: "var(--muted, #f9fafb)", borderRadius: "8px", fontSize: "13px" }}>
                  <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600 }}>Identitas Pasien</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div><strong>Nama:</strong> Budi Santoso</div>
                    <div><strong>NIK:</strong> 3171012345670001</div>
                    <div><strong>No. IHS:</strong> P01234567890</div>
                    <div><strong>Dokter PJ:</strong> dr. Hendra Wijaya, Sp.Rad</div>
                    <div><strong>Poli:</strong> Radiologi &amp; Pencitraan Medis</div>
                  </div>
                </div>
                <div style={{ padding: "16px", border: "1px dashed var(--border, #d1d5db)", borderRadius: "8px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "260px" }}>
                  <div style={{ fontSize: "36px", marginBottom: "8px" }}>🩻</div>
                  <h5 style={{ margin: "0 0 4px 0", fontWeight: 600 }}>DICOM / X-Ray Thorax Viewer</h5>
                  <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary, #6b7280)", textAlign: "center" }}>
                    Cor dan pulmo dalam batas normal. Tidak tampak infiltrat aktif maupun efusi pleura.
                  </p>
                </div>
              </div>
            </Modal>
          </div>
          <CodeSnippet code={CODE_FULLSCREEN} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">4. Kustomisasi Komposisi (Header, Footer, Custom Close)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--text-secondary, #6b7280)" }}>
              Slot <code>header</code> dan <code>footer</code> dapat digantikan sepenuhnya dengan komponen kustom, badge status, avatar, maupun action bar ganda.
            </p>
            <Button variant="neutral" appearance="outline" onClick={() => setSlotOpen(true)}>
              🎨 Buka Modal dengan Custom Header &amp; Footer
            </Button>
            <Modal
              open={slotOpen}
              onOpenChange={setSlotOpen}
              size="lg"
              header={
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(13, 148, 136, 0.12)", color: "#0d9488", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>
                      🩺
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 600 }}>Konsultasi Telemedisin</h3>
                      <p style={{ margin: 0, fontSize: "12px", color: "var(--text-secondary, #6b7280)" }}>
                        Sesi aktif bersama Dokter Spesialis Anak
                      </p>
                    </div>
                  </div>
                  <Badge variant="success" size="sm">Online</Badge>
                </div>
              }
              footer={
                <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                  <Button size="sm" variant="neutral" appearance="ghost" onClick={() => setSlotOpen(false)}>
                    Tinggalkan Sesi
                  </Button>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <Button size="sm" variant="neutral">Kirim Resep</Button>
                    <Button size="sm" variant="primary" onClick={() => setSlotOpen(false)}>
                      Selesai Konsultasi
                    </Button>
                  </div>
                </div>
              }
            >
              <div style={{ padding: "8px 0", fontSize: "14px" }}>
                <p style={{ margin: "0 0 12px 0" }}>
                  Pasien mengeluhkan demam sejak 2 hari lalu disertai batuk kering ringan. Rekomendasi obat antipiretik dan edukasi hidrasi adekuat telah disampaikan.
                </p>
                <div style={{ padding: "12px", background: "var(--muted, #f3f4f6)", borderRadius: "6px" }}>
                  <strong>Catatan Terapi:</strong> Paracetamol drops 100mg/mL, 3x sehari bila demam &gt; 38°C.
                </div>
              </div>
            </Modal>
          </div>
          <CodeSnippet code={CODE_SLOTS} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">5. Mode Terkontrol (open &amp; onOpenChange)</div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--text-secondary, #6b7280)" }}>
              Kontrol status pembukaan modal secara deklaratif dari state React luar (atau <code>v-model:open</code> pada Vue / Svelte).
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Button variant="primary" onClick={() => setCtrlOpen(true)}>
                Trigger Buka Modal ({ctrlOpen ? "Terbuka" : "Tertutup"})
              </Button>
              <Button variant="neutral" onClick={() => setCtrlOpen(!ctrlOpen)}>
                Toggle State Luar ({ctrlOpen ? "Tutup" : "Buka"})
              </Button>
              <Badge variant={ctrlOpen ? "primary" : "neutral"} size="md">
                open: {String(ctrlOpen)}
              </Badge>
            </div>
            <Modal
              open={ctrlOpen}
              onOpenChange={setCtrlOpen}
              title="Modal Terkontrol Penuh"
              description="State 'open' dan event 'onOpenChange' dikendalikan sepenuhnya oleh komponen induk."
              footer={
                <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                  <Button variant="danger" size="sm" onClick={() => setCtrlOpen(false)}>
                    Tutup dari Tombol Internal
                  </Button>
                </div>
              }
            >
              <p style={{ margin: 0, fontSize: "14px" }}>
                Perubahan status di luar maupun di dalam selalu sinkron secara reaktif.
              </p>
            </Modal>
          </div>
          <CodeSnippet code={CODE_CONTROLLED} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              6. Non-Dismissible Mode &amp; Shake Animation (preventClose=true)
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--text-secondary, #6b7280)" }}>
              Ketika <code>preventClose=true</code> atau <code>dismissible=false</code>, mengklik overlay backdrop atau menekan tombol <strong>Escape</strong> tidak akan menutup modal, melainkan memicu <strong>animasi getar (shake)</strong> sebagai visual feedback dan memanggil callback <code>onClosePrevent</code>.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Button
                variant="danger"
                onClick={() => {
                  setProtCount(0);
                  setProtOpen(true);
                }}
              >
                🔒 Buka Modal Terproteksi (preventClose)
              </Button>
              {protCount > 0 && (
                <Badge variant="warning" size="md">
                  Upaya tutup dicegah: {protCount}x
                </Badge>
              )}
            </div>
            <Modal
              open={protOpen}
              onOpenChange={setProtOpen}
              preventClose={true}
              onClosePrevent={() => setProtCount((c) => c + 1)}
              title="⚠️ Sinkronisasi Rekam Medis Berjalan"
              description="Jangan keluar dari jendela ini sampai seluruh berkas klinis terenkripsi."
              footer={
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <Button variant="primary" onClick={() => setProtOpen(false)}>
                    Saya Sudah Membaca &amp; Tutup
                  </Button>
                </div>
              }
            >
              <div style={{ fontSize: "14px", lineHeight: "1.6" }}>
                <p style={{ margin: "0 0 8px 0" }}>
                  Coba klik pada area gelap di luar modal (backdrop) atau tekan tombol <strong>Escape</strong> pada keyboard Anda.
                </p>
                <div style={{ padding: "10px", background: "rgba(239, 68, 68, 0.08)", border: "1px solid rgba(239, 68, 68, 0.2)", borderRadius: "6px", color: "#dc2626", fontSize: "13px" }}>
                  Modal ini akan bergoyang/getar (shake) dan tidak dapat ditutup secara tidak sengaja!
                </div>
              </div>
            </Modal>
          </div>
          <CodeSnippet code={CODE_PREVENT} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              7. Scrollable Content Body (scrollable=true)
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "var(--text-secondary, #6b7280)" }}>
              Dengan <code>scrollable=true</code>, area body memiliki scrollbar internal sendiri sehingga header dan footer tetap terkunci di posisinya (sticky).
            </p>
            <Button variant="neutral" onClick={() => setScrollOpen(true)}>
              📜 Buka Dokumen Panjang (Scrollable)
            </Button>
            <Modal
              open={scrollOpen}
              onOpenChange={setScrollOpen}
              scrollable={true}
              size="lg"
              title="Persetujuan Tindakan Medis (Informed Consent)"
              description="Kementerian Kesehatan Republik Indonesia - Formulir Standar No. FK-082"
              footer={
                <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                  <Button variant="neutral" onClick={() => setScrollOpen(false)}>Tolak</Button>
                  <Button variant="primary" onClick={() => setScrollOpen(false)}>Setujui Tindakan</Button>
                </div>
              }
            >
              <div style={{ fontSize: "13px", lineHeight: "1.7", color: "var(--text-secondary, #4b5563)" }}>
                <h4 style={{ color: "var(--text-primary, #111827)", margin: "0 0 6px 0" }}>Pasal 1: Ketentuan Umum</h4>
                <p style={{ margin: "0 0 12px 0" }}>
                  Pihak pasien atau keluarga yang berwenang menyatakan telah mendapatkan penjelasan menyeluruh mengenai tata cara, risiko, dan komplikasi dari tindakan medis yang akan diselenggarakan oleh tim medis rumah sakit.
                </p>
                <h4 style={{ color: "var(--text-primary, #111827)", margin: "0 0 6px 0" }}>Pasal 2: Kerahasiaan Data &amp; SATUSEHAT</h4>
                <p style={{ margin: "0 0 12px 0" }}>
                  Seluruh rekam medis elektronik akan disimpan dalam basis data nasional SATUSEHAT sesuai dengan Undang-Undang Kesehatan No. 17 Tahun 2023 tentang Pelindungan Data Pribadi Kesehatan.
                </p>
                <h4 style={{ color: "var(--text-primary, #111827)", margin: "0 0 6px 0" }}>Pasal 3: Hak Pasien</h4>
                <p style={{ margin: "0 0 12px 0" }}>
                  Pasien berhak mengajukan second opinion kepada dokter spesialis lain sebelum tindakan operasi atau anestesi dilaksanakan.
                </p>
                <h4 style={{ color: "var(--text-primary, #111827)", margin: "0 0 6px 0" }}>Pasal 4: Hak Tenaga Medis</h4>
                <p style={{ margin: "0 0 12px 0" }}>
                  Tenaga kesehatan berhak mengambil tindakan darurat penyelematan jiwa (life-saving) apabila terjadi penurunan kesadaran mendadak selama proses operasi berlangsung.
                </p>
                <h4 style={{ color: "var(--text-primary, #111827)", margin: "0 0 6px 0" }}>Pasal 5: Kompensasi dan Pembiayaan</h4>
                <p style={{ margin: 0 }}>
                  Pembiayaan tindakan dijamin sesuai dengan ketentuan BPJS Kesehatan / asuransi komersial yang terafiliasi dengan fasilitas kesehatan terkait.
                </p>
              </div>
            </Modal>
          </div>
          <CodeSnippet code={CODE_SCROLLABLE} lang="tsx" />
        </div>
      </div>
    </ComponentDocPage>
  );
}
