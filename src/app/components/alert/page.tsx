"use client";

import React, { useState } from "react";
import Alert from "@ttdk-design-system/library-react/web/alert";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/alert/alert.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_VARIANTS = `import Alert from "@ttdk-design-system/library-react/web/alert";
import "@ttdk-design-system/library-react/web/alert/alert.css";

export default function VariantsDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Alert variant="info" title="Informasi Sistem" description="Pembaruan modul interoperabilitas FHIR R4 tersedia untuk diunduh." />
      <Alert variant="success" title="Sinkronisasi Berhasil" description="Data rekam medis pasien berhasil disimpan ke cloud." />
      <Alert variant="warning" title="Peringatan Masa Berlaku" description="Masa berlaku sertifikat digital faskes tersisa 3 hari lagi." />
      <Alert variant="danger" title="Koneksi Terputus" description="Gagal menghubungkan ke server BPJS Kesehatan. Coba sesaat lagi." />
      <Alert variant="neutral" title="Catatan Sistem" description="Sistem sedang berjalan dalam mode offline lokal." />
    </div>
  );
}`;

const CODE_APPEARANCE = `import Alert from "@ttdk-design-system/library-react/web/alert";
import "@ttdk-design-system/library-react/web/alert/alert.css";

export default function AppearanceDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Alert appearance="soft" variant="info" title="Tampilan Soft (Default)" description="Latar belakang bertint lembut yang tidak melelahkan mata." />
      <Alert appearance="solid" variant="info" title="Tampilan Solid (Penuh)" description="Warna penuh kontras tinggi untuk pengumuman yang wajib dibaca." />
      <Alert appearance="outline" variant="danger" title="Tampilan Outline (Garis Luar)" description="Latar transparan dengan border tegas warna semantik." />
      <Alert appearance="subtle" variant="info" title="Tampilan Subtle" description="Tampilan paling lembut dan tidak mencolok." />
    </div>
  );
}`;

const CODE_ACTIONS = `import * as React from "react";
import Alert from "@ttdk-design-system/library-react/web/alert";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/alert/alert.css";
import "@ttdk-design-system/library-react/web/button/button.css";

export default function ActionsDemo() {
  const [show, setShow] = React.useState(true);

  if (!show) {
    return (
      <div style={{ textAlign: "center", padding: "16px" }}>
        <Button size="sm" variant="primary" onClick={() => setShow(true)}>
          Tampilkan Alert Lagi
        </Button>
      </div>
    );
  }

  return (
    <Alert
      variant="warning"
      title="Verifikasi Email Rumah Sakit"
      description="Email konfirmasi telah dikirim ke admin@rsud-contoh.go.id. Mohon konfirmasi sebelum 24 jam."
      closable={true}
      onClose={() => setShow(false)}
    >
      <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
        <Button size="sm" variant="primary">Tinjau Sekarang</Button>
        <Button size="sm" variant="primary">Nanti Saja</Button>
      </div>
    </Alert>
  );
}`;

export default function AlertDocPage() {
  const [show, setShow] = useState(true);

  return (
    <ComponentDocPage
      title="Alert"
      desc="Pemberitahuan peringatan inline untuk umpan balik konteks informasi penting, sukses, peringatan, atau error sistem."
      pkg="@ttdk-design-system/library-react/web/alert"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              1. Varian Warna Semantik (Soft / Standar)
            </span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Alert
                variant="info"
                title="Informasi Sistem"
                description="Pembaruan modul interoperabilitas FHIR R4 tersedia untuk diunduh."
              />
              <Alert
                variant="success"
                title="Sinkronisasi Berhasil"
                description="Data rekam medis pasien berhasil disimpan ke cloud."
              />
              <Alert
                variant="warning"
                title="Peringatan Masa Berlaku"
                description="Masa berlaku sertifikat digital faskes tersisa 3 hari lagi."
              />
              <Alert
                variant="danger"
                title="Koneksi Terputus"
                description="Gagal menghubungkan ke server BPJS Kesehatan. Coba sesaat lagi."
              />
              <Alert
                variant="neutral"
                title="Catatan Sistem"
                description="Sistem sedang berjalan dalam mode offline lokal."
              />
            </div>
          </div>
          <CodeSnippet code={CODE_VARIANTS} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              2. Gaya Tampilan (Appearance: Soft, Solid, Outline)
            </span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Alert
                appearance="soft"
                variant="info"
                title="Tampilan Soft (Default)"
                description="Latar belakang bertint lembut yang tidak melelahkan mata."
              />
              <Alert
                appearance="solid"
                variant="info"
                title="Tampilan Solid (Penuh)"
                description="Warna penuh kontras tinggi untuk pengumuman yang wajib dibaca."
              />
              <Alert
                appearance="outline"
                variant="danger"
                title="Tampilan Outline (Garis Luar)"
                description="Latar transparan dengan border tegas warna semantik."
              />
              <Alert
                appearance="subtle"
                variant="info"
                title="Tampilan Subtle"
                description="Tampilan paling lembut dan tidak mencolok."
              />
            </div>
          </div>
          <CodeSnippet code={CODE_APPEARANCE} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              3. Interaksi Closable &amp; Tombol Aksi Kustom
            </span>
          </div>
          <div className="ttdk-card-body">
            <div>
              {show ? (
                <Alert
                  variant="warning"
                  title="Verifikasi Email Rumah Sakit"
                  description="Email konfirmasi telah dikirim ke admin@rsud-contoh.go.id. Mohon konfirmasi sebelum 24 jam."
                  closable={true}
                  onClose={() => setShow(false)}
                >
                  <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                    <Button size="sm" variant="primary">
                      Tinjau Sekarang
                    </Button>
                    <Button size="sm" variant="primary">
                      Nanti Saja
                    </Button>
                  </div>
                </Alert>
              ) : (
                <div style={{ textAlign: "center", padding: "16px" }}>
                  <Button size="sm" variant="primary" onClick={() => setShow(true)}>
                    Tampilkan Alert Lagi
                  </Button>
                </div>
              )}
            </div>
          </div>
          <CodeSnippet code={CODE_ACTIONS} />
        </div>
      </div>
    </ComponentDocPage>
  );
}
