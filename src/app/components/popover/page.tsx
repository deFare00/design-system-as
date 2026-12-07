"use client";

import React, { useState } from "react";
import Popover from "@ttdk-design-system/library-react/web/popover";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";
import Input from "@ttdk-design-system/library-react/web/input";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/popover/popover.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import "@ttdk-design-system/library-react/web/input/input.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const SIDE_OPTS = [
  { label: "top", value: "top" },
  { label: "bottom", value: "bottom" },
  { label: "left", value: "left" },
  { label: "right", value: "right" },
];

const ALIGN_OPTS = [
  { label: "start", value: "start" },
  { label: "center", value: "center" },
  { label: "end", value: "end" },
];

const ROLE_OPTS = [
  { label: "Semua Kategori", value: "Semua" },
  { label: "Dokter Spesialis", value: "Dokter Spesialis" },
  { label: "Dokter Umum", value: "Dokter Umum" },
  { label: "Perawat", value: "Perawat" },
  { label: "Bidan", value: "Bidan" },
];

const CODE_SCROLL_LOCK = `// 2. Penguncian Scroll Halaman Web (preventScroll / lockScroll)
import Popover from "@ttdk-design-system/library-react/web/popover";
import Button from "@ttdk-design-system/library-react/web/button";

export default function ScrollLockExample() {
  return (
    <Popover
      preventScroll={true} // Atau alias lockScroll={true}
      arrow={true}
      placement="bottom-start"
      panel={({ close }) => (
        <div style={{ maxWidth: 400, padding: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 18 }}>🔒</span>
            <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "var(--ttdk-color-teal-700, #0f766e)" }}>
              Body Scroll Locked!
            </h4>
          </div>
          <p style={{ margin: "0 0 12px 0", fontSize: 13, color: "#6b7280", lineHeight: 1.5 }}>
            Scrolling halaman web dinonaktifkan saat popover ini terbuka. Silakan coba scroll halaman web menggunakan mouse atau touchpad Anda.
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Button size="sm" variant="primary" onClick={close}>
              Tutup & Buka Scroll Web
            </Button>
          </div>
        </div>
      )}
    >
      <Button variant="primary">🔒 Buka Popover (Kunci Scroll Web)</Button>
    </Popover>
  );
}`;

const CODE_PLACEMENT = `// 3. Penempatan Arah (Top, Bottom, Left, Right) & Arrow Penunjuk
import Popover from "@ttdk-design-system/library-react/web/popover";
import Button from "@ttdk-design-system/library-react/web/button";

export default function PlacementExample() {
  return (
    <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
      <Popover arrow={true} placement="top" panel={<div style={{ padding: "6px 10px", fontSize: 13 }}>Popover di sisi <strong>Atas (Top)</strong></div>}>
        <Button variant="neutral" size="sm">Top</Button>
      </Popover>
      <Popover arrow={true} placement="bottom" panel={<div style={{ padding: "6px 10px", fontSize: 13 }}>Popover di sisi <strong>Bawah (Bottom)</strong></div>}>
        <Button variant="neutral" size="sm">Bottom</Button>
      </Popover>
      <Popover arrow={true} placement="left" panel={<div style={{ padding: "6px 10px", fontSize: 13 }}>Popover di sisi <strong>Kiri (Left)</strong></div>}>
        <Button variant="neutral" size="sm">Left</Button>
      </Popover>
      <Popover arrow={true} placement="right" panel={<div style={{ padding: "6px 10px", fontSize: 13 }}>Popover di sisi <strong>Kanan (Right)</strong></div>}>
        <Button variant="neutral" size="sm">Right</Button>
      </Popover>
    </div>
  );
}`;

const CODE_CONTROLLED = `// 4. Mode Terkontrol (Controlled State: open & onOpenChange)
import { useState } from "react";
import Popover from "@ttdk-design-system/library-react/web/popover";
import Button from "@ttdk-design-system/library-react/web/button";

export default function ControlledExample() {
  const [controlledOpen, setControlledOpen] = useState(false);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      <Popover
        open={controlledOpen}
        onOpenChange={setControlledOpen}
        arrow={true}
        content={{ side: "bottom", align: "start" }}
        panel={({ close }) => (
          <div style={{ maxWidth: 240, padding: 4 }}>
            <p style={{ margin: "0 0 8px 0", fontWeight: 600 }}>Status: Terkontrol</p>
            <p style={{ margin: "0 0 12px 0", fontSize: 13, color: "#6b7280" }}>
              Status <code>open</code> saat ini: <strong>{controlledOpen ? "true" : "false"}</strong>
            </p>
            <Button size="sm" variant="danger" onClick={close}>Tutup dari Dalam</Button>
          </div>
        )}
      >
        <Button variant="primary">Trigger Popover ({controlledOpen ? "Terbuka" : "Tertutup"})</Button>
      </Popover>
      <Button variant="neutral" onClick={() => setControlledOpen(!controlledOpen)}>
        {controlledOpen ? "Paksa Tutup dari Luar" : "Buka dari Luar"}
      </Button>
    </div>
  );
}`;

const CODE_MODAL_MODE = `// 5. Mode Modal (Backdrop Blur Overlay & Auto Scroll Lock)
import Popover from "@ttdk-design-system/library-react/web/popover";
import Button from "@ttdk-design-system/library-react/web/button";

export default function ModalPopoverExample() {
  return (
    <Popover
      modal={true}
      arrow={true}
      content={{ side: "bottom", align: "center" }}
      panel={({ close }) => (
        <div style={{ maxWidth: 300, padding: 8 }}>
          <h4 style={{ margin: "0 0 8px 0", fontSize: 15, fontWeight: 600 }}>Konfirmasi Pengiriman Vaksin</h4>
          <p style={{ margin: "0 0 14px 0", fontSize: 13, color: "var(--muted-foreground, #6b7280)", lineHeight: 1.5 }}>
            Anda akan menandai batch vaksin BCG #994821 sebagai terdistribusi ke Dinas Kesehatan Kota Bandung.
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Button size="sm" variant="neutral" onClick={close}>Batal</Button>
            <Button size="sm" variant="primary" onClick={close}>Konfirmasi Kirim</Button>
          </div>
        </div>
      )}
    >
      <Button variant="primary">Buka Popover Modal</Button>
    </Popover>
  );
}`;

const CODE_NON_DISMISSIBLE = `// 6. Non-Dismissible Mode (dismissible={false} & onClosePrevent)
import { useState } from "react";
import Popover from "@ttdk-design-system/library-react/web/popover";
import Button from "@ttdk-design-system/library-react/web/button";

export default function NonDismissibleExample() {
  const [preventAlert, setPreventAlert] = useState(false);

  return (
    <Popover
      dismissible={false}
      arrow={true}
      onClosePrevent={() => {
        setPreventAlert(true);
        setTimeout(() => setPreventAlert(false), 3000);
      }}
      panel={({ close }) => (
        <div style={{ maxWidth: 280, padding: 6 }}>
          <h4 style={{ margin: "0 0 6px 0", fontSize: 14, fontWeight: 600, color: "#b45309" }}>Form Wajib Simpan</h4>
          <p style={{ margin: "0 0 12px 0", fontSize: 13 }}>
            Klik di luar atau tombol Escape tidak akan menutup popover ini sampai Anda memilih tindakan.
          </p>
          <Button size="sm" variant="primary" onClick={close}>Selesaikan & Tutup</Button>
        </div>
      )}
    >
      <Button variant="neutral">Coba Non-dismissible Popover</Button>
    </Popover>
  );
}`;

const CODE_FILTER = `// 7. Form Komprehensif: Filter & Pencarian Nakes di dalam Popover
import { useState } from "react";
import Popover from "@ttdk-design-system/library-react/web/popover";
import Button from "@ttdk-design-system/library-react/web/button";
import Input from "@ttdk-design-system/library-react/web/input";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";

const roleOptions = [
  { label: "Semua Kategori", value: "Semua" },
  { label: "Dokter Spesialis", value: "Dokter Spesialis" },
  { label: "Dokter Umum", value: "Dokter Umum" },
  { label: "Perawat", value: "Perawat" },
  { label: "Bidan", value: "Bidan" },
];

export default function FilterPopoverExample() {
  const [filterQuery, setFilterQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("Semua");

  return (
    <Popover
      arrow={true}
      content={{ side: "bottom", align: "start", sideOffset: 8 }}
      panel={({ close }) => (
        <div style={{ width: 280, display: "flex", flexDirection: "column", gap: 12 }}>
          <Input label="Kata Kunci Nakes" value={filterQuery} onChange={(e) => setFilterQuery(e.target.value)} placeholder="Nama atau NIK..." size="sm" block />
          <Selectbox label="Kategori Tenaga Kesehatan" options={roleOptions} value={selectedRole} onChange={(val) => setSelectedRole(String(val))} size="sm" block />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
            <Button size="sm" variant="neutral" onClick={() => { setFilterQuery(""); setSelectedRole("Semua"); }}>Reset</Button>
            <div style={{ display: "flex", gap: 6 }}>
              <Button size="sm" variant="neutral" onClick={close}>Batal</Button>
              <Button size="sm" variant="primary" onClick={close}>Terapkan</Button>
            </div>
          </div>
        </div>
      )}
    >
      <Button variant="neutral">Filter Data Nakes {filterQuery || selectedRole !== "Semua" ? "•" : ""}</Button>
    </Popover>
  );
}`;

export default function PopoverDocPage() {
  const [arrow, setArrow] = useState(true);
  const [side, setSide] = useState<"top" | "bottom" | "left" | "right">("bottom");
  const [align, setAlign] = useState<"start" | "center" | "end">("center");
  const [dismissible, setDismissible] = useState(true);
  const [modalMode, setModalMode] = useState(false);
  const [preventScroll, setPreventScroll] = useState(false);

  const [ctrlOpen, setCtrlOpen] = useState(false);
  const [preventAlert, setPreventAlert] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("Semua");

  const pgCode = `import { useState } from "react";
import Popover from "@ttdk-design-system/library-react/web/popover";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/popover/popover.css";

export default function PopoverPlaygroundDemo() {
  return (
    <Popover${arrow ? "\n      arrow={true}" : ""}${!dismissible ? "\n      dismissible={false}" : ""}${modalMode ? "\n      modal={true}" : ""}${preventScroll ? "\n      preventScroll={true}" : ""}
      content={{
        side: "${side}",
        align: "${align}",
        sideOffset: 8,
      }}
      panel={({ close }) => (
        <div style={{ maxWidth: 280 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Ringkasan Pasien</h4>
            <Badge variant="primary" size="sm">SATUSEHAT</Badge>
          </div>
          <p style={{ margin: "0 0 12px 0", fontSize: 13, lineHeight: 1.5 }}>
            Pasien <strong>Tn. Budi Santoso (NIK: 317101xxxxxx)</strong> memiliki riwayat kunjungan aktif di Poli Penyakit Dalam.
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Button size="sm" variant="neutral" onClick={close}>Tutup</Button>
            <Button size="sm" variant="primary">Rekam Medis</Button>
          </div>
        </div>
      )}
    >
      <Button variant="primary">Buka Popover</Button>
    </Popover>
  );
}`;

  return (
    <ComponentDocPage
      title="Popover"
      desc="Komponen floating dialog non-modal serbaguna yang selaras dengan spesifikasi Nuxt UI Popover (UPopover). Mendukung arrow penunjuk arah dinamis, modal backdrop overlay, penguncian scroll halaman web (preventScroll), penanganan dismissible (Esc & click outside), serta penempatan responsif Floating UI."
      pkg="@ttdk-design-system/library-react/web/popover"
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Interactive Playground (placement, arrow, modal, preventScroll, dismissible)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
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
                  label="content.side:"
                  options={SIDE_OPTS}
                  value={side}
                  onChange={(v) => setSide(v as typeof side)}
                  size="sm"
                  block
                />
              </div>
              <div>
                <Selectbox
                  label="content.align:"
                  options={ALIGN_OPTS}
                  value={align}
                  onChange={(v) => setAlign(v as typeof align)}
                  size="sm"
                  block
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", justifyContent: "center" }}>
                <Checkbox label={`arrow (${arrow ? "true" : "false"})`} checked={arrow} onChange={setArrow} size="sm" />
                <Checkbox label={`dismissible (${dismissible ? "true" : "false"})`} checked={dismissible} onChange={setDismissible} size="sm" />
                <Checkbox label={`modal (${modalMode ? "true" : "false"})`} checked={modalMode} onChange={setModalMode} size="sm" />
                <Checkbox label={`preventScroll (${preventScroll ? "true" : "false"})`} checked={preventScroll} onChange={setPreventScroll} size="sm" />
              </div>
            </div>

            <div
              style={{
                minHeight: "180px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "36px",
                border: "1px dashed var(--border, #e5e7eb)",
                borderRadius: "8px",
                marginBottom: "16px",
              }}
            >
              <Popover
                arrow={arrow}
                dismissible={dismissible}
                modal={modalMode}
                preventScroll={preventScroll}
                content={{ side, align, sideOffset: 8 }}
                onClosePrevent={() => {
                  window.alert(
                    "Aksi dicegah! Popover ini memiliki dismissible={false}. Gunakan tombol Tutup di dalam popover."
                  );
                }}
                panel={({ close }: { close: () => void }) => (
                  <div style={{ maxWidth: 280 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Ringkasan Pasien</h4>
                      <Badge variant="primary" size="sm">SATUSEHAT</Badge>
                    </div>
                    <p style={{ margin: "0 0 12px 0", fontSize: 13, color: "var(--muted-foreground, #6b7280)", lineHeight: 1.5 }}>
                      Pasien <strong>Tn. Budi Santoso (NIK: 317101xxxxxx)</strong> memiliki riwayat kunjungan aktif di Poli Penyakit Dalam.
                    </p>
                    <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                      <Button size="sm" variant="neutral" onClick={close}>Tutup</Button>
                      <Button size="sm" variant="primary">Rekam Medis</Button>
                    </div>
                  </div>
                )}
              >
                <Button variant="primary">Buka Popover</Button>
              </Popover>
            </div>
          </div>
          <CodeSnippet code={pgCode} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              2. Penguncian Scroll Halaman Web (preventScroll / lockScroll)
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "13.5px", color: "var(--muted-foreground, #6b7280)", lineHeight: 1.6 }}>
              Saat prop <code>preventScroll=true</code> (atau <code>lockScroll=true</code>) diaktifkan, scrolling pada latar belakang web dikunci secara otomatis (<code>overflow: hidden</code>) tanpa menyebabkan lonjakan lebar scrollbar (<em>scrollbar jump compensation</em>). Scrolling kembali aktif normal ketika popover ditutup.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
              <Popover
                preventScroll={true}
                arrow={true}
                placement="bottom-start"
                panel={({ close }: { close: () => void }) => (
                  <div style={{ maxWidth: 400, padding: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <span style={{ fontSize: 18 }}>🔒</span>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "var(--ttdk-color-teal-700, #0f766e)" }}>
                        Body Scroll Locked!
                      </h4>
                    </div>
                    <p style={{ margin: "0 0 12px 0", fontSize: 13, color: "#6b7280", lineHeight: 1.5 }}>
                      Scrolling halaman web dinonaktifkan saat popover ini terbuka. Silakan coba scroll halaman web menggunakan mouse atau touchpad Anda.
                    </p>
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <Button size="sm" variant="primary" onClick={close}>
                        Tutup &amp; Buka Scroll Web
                      </Button>
                    </div>
                  </div>
                )}
              >
                <Button variant="primary">🔒 Buka Popover (Kunci Scroll Web)</Button>
              </Popover>
              <span style={{ fontSize: "13px", color: "var(--muted-foreground, #6b7280)" }}>
                ← Klik tombol untuk mengunci scroll halaman, lalu coba scroll ke atas/bawah
              </span>
            </div>
          </div>
          <CodeSnippet code={CODE_SCROLL_LOCK} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              3. Penempatan Arah (Top, Bottom, Left, Right) &amp; Arrow Penunjuk
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "13.5px", color: "var(--muted-foreground, #6b7280)" }}>
              Popover secara cerdas menyesuaikan posisinya dengan panah penunjuk (arrow) yang akurat dan middleware pendeteksi benturan layar (flip &amp; shift Floating UI).
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "center", padding: "24px 16px" }}>
              {[
                { p: "top" as const, btn: "Top", label: "Atas (Top)" },
                { p: "bottom" as const, btn: "Bottom", label: "Bawah (Bottom)" },
                { p: "left" as const, btn: "Left", label: "Kiri (Left)" },
                { p: "right" as const, btn: "Right", label: "Kanan (Right)" },
              ].map((item) => (
                <Popover
                  key={item.p}
                  arrow={true}
                  placement={item.p}
                  panel={
                    <div style={{ padding: "6px 10px", fontSize: 13 }}>
                      Popover di sisi <strong>{item.label}</strong>
                    </div>
                  }
                >
                  <Button variant="neutral" size="sm">{item.btn}</Button>
                </Popover>
              ))}
            </div>
          </div>
          <CodeSnippet code={CODE_PLACEMENT} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              4. Mode Terkontrol (Controlled State: open &amp; onOpenChange)
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "13.5px", color: "var(--muted-foreground, #6b7280)" }}>
              Kendalikan status popover dari komponen induk dengan prop <code>open</code> dan callback <code>onOpenChange</code> (atau <code>v-model:open</code> di Vue 3).
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
              <Popover
                open={ctrlOpen}
                onOpenChange={setCtrlOpen}
                arrow={true}
                content={{ side: "bottom", align: "start" }}
                panel={({ close }: { close: () => void }) => (
                  <div style={{ maxWidth: 240, padding: 4 }}>
                    <p style={{ margin: "0 0 8px 0", fontWeight: 600 }}>Status: Terkontrol</p>
                    <p style={{ margin: "0 0 12px 0", fontSize: 13, color: "#6b7280" }}>
                      Status <code>open</code> saat ini: <strong>{ctrlOpen ? "true" : "false"}</strong>
                    </p>
                    <Button size="sm" variant="danger" onClick={close}>Tutup dari Dalam</Button>
                  </div>
                )}
              >
                <Button variant="primary">Trigger Popover ({ctrlOpen ? "Terbuka" : "Tertutup"})</Button>
              </Popover>
              <Button variant="neutral" onClick={() => setCtrlOpen(!ctrlOpen)}>
                {ctrlOpen ? "Paksa Tutup dari Luar" : "Buka dari Luar"}
              </Button>
            </div>
          </div>
          <CodeSnippet code={CODE_CONTROLLED} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              5. Mode Modal (Backdrop Blur Overlay &amp; Auto Scroll Lock)
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "13.5px", color: "var(--muted-foreground, #6b7280)" }}>
              Dengan prop <code>modal=true</code>, Popover merender lapisan latar belakang redup (backdrop overlay) yang memusatkan fokus interaksi pengguna dan otomatis mengunci scroll web.
            </p>
            <Popover
              modal={true}
              arrow={true}
              content={{ side: "bottom", align: "center" }}
              panel={({ close }: { close: () => void }) => (
                <div style={{ maxWidth: 300, padding: 8 }}>
                  <h4 style={{ margin: "0 0 8px 0", fontSize: 15, fontWeight: 600 }}>Konfirmasi Pengiriman Vaksin</h4>
                  <p style={{ margin: "0 0 14px 0", fontSize: 13, color: "var(--muted-foreground, #6b7280)", lineHeight: 1.5 }}>
                    Anda akan menandai batch vaksin BCG #994821 sebagai terdistribusi ke Dinas Kesehatan Kota Bandung.
                  </p>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                    <Button size="sm" variant="neutral" onClick={close}>Batal</Button>
                    <Button size="sm" variant="primary" onClick={close}>Konfirmasi Kirim</Button>
                  </div>
                </div>
              )}
            >
              <Button variant="primary">Buka Popover Modal</Button>
            </Popover>
          </div>
          <CodeSnippet code={CODE_MODAL_MODE} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              6. Non-Dismissible Mode (dismissible=false &amp; onClosePrevent)
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "13.5px", color: "var(--muted-foreground, #6b7280)" }}>
              Saat <code>dismissible=false</code>, mengeklik area luar atau menekan tombol <code>Escape</code> tidak akan menutup popover, melainkan memicu event <code>onClosePrevent</code>.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {preventAlert && (
                <div style={{ padding: "8px 12px", borderRadius: "6px", background: "#fef3c7", border: "1px solid #f59e0b", color: "#92400e", fontSize: "13px", maxWidth: "460px" }}>
                  ⚠️ Event <code>onClosePrevent</code> terpanggil! Popover ini hanya bisa ditutup lewat tombol di dalam.
                </div>
              )}
              <div>
                <Popover
                  dismissible={false}
                  arrow={true}
                  onClosePrevent={() => {
                    setPreventAlert(true);
                    setTimeout(() => setPreventAlert(false), 3000);
                  }}
                  panel={({ close }: { close: () => void }) => (
                    <div style={{ maxWidth: 280, padding: 6 }}>
                      <h4 style={{ margin: "0 0 6px 0", fontSize: 14, fontWeight: 600, color: "#b45309" }}>
                        Form Wajib Simpan
                      </h4>
                      <p style={{ margin: "0 0 12px 0", fontSize: 13, color: "var(--muted-foreground, #6b7280)" }}>
                        Klik di luar atau tombol Escape tidak akan menutup popover ini sampai Anda memilih tindakan.
                      </p>
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                        <Button size="sm" variant="primary" onClick={close}>Selesaikan &amp; Tutup</Button>
                      </div>
                    </div>
                  )}
                >
                  <Button variant="neutral">Coba Non-dismissible Popover</Button>
                </Popover>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_NON_DISMISSIBLE} lang="tsx" />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "24px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              7. Form Komprehensif: Filter &amp; Pencarian Nakes di dalam Popover
            </div>
          </div>
          <div className="ttdk-card-body">
            <p style={{ margin: "0 0 16px 0", fontSize: "13.5px", color: "var(--muted-foreground, #6b7280)" }}>
              Popover sangat cocok digunakan untuk panel filter data tabel faskes, pengaturan kustom, dan formulir ringkas tanpa perlu modal layar penuh.
            </p>
            <Popover
              arrow={true}
              content={{ side: "bottom", align: "start", sideOffset: 8 }}
              panel={({ close }: { close: () => void }) => (
                <div style={{ width: 280, display: "flex", flexDirection: "column", gap: 12 }}>
                  <Input
                    label="Kata Kunci Nakes"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder="Nama atau NIK..."
                    size="sm"
                    block
                  />
                  <Selectbox
                    label="Kategori Tenaga Kesehatan"
                    options={ROLE_OPTS}
                    value={selectedRole}
                    onChange={(val) => setSelectedRole(String(val))}
                    size="sm"
                    block
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                    <Button
                      size="sm"
                      variant="neutral"
                      onClick={() => {
                        setFilterQuery("");
                        setSelectedRole("Semua");
                      }}
                    >
                      Reset
                    </Button>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Button size="sm" variant="neutral" onClick={close}>Batal</Button>
                      <Button size="sm" variant="primary" onClick={close}>Terapkan</Button>
                    </div>
                  </div>
                </div>
              )}
            >
              <Button variant="neutral">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                Filter Data Nakes {filterQuery || selectedRole !== "Semua" ? "•" : ""}
              </Button>
            </Popover>
          </div>
          <CodeSnippet code={CODE_FILTER} lang="tsx" />
        </div>
      </div>
    </ComponentDocPage>
  );
}
