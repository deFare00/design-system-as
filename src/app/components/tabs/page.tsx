"use client";

import React, { useState } from "react";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";

const CODE_LINE = `// 1. Desain Standar TTDK (Line Underline Style)
import React, { useState } from "react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";

const datasetTabs = [
  { label: "Tabel Data", value: "table" },
  { label: "Metadata", value: "metadata" },
  { label: "Kamus Variabel", value: "dictionary" },
  { label: "Riwayat", value: "history" },
];

export default function Example() {
  const [activeTab, setActiveTab] = useState("table");

  return (
    <div>
      <Tabs value={activeTab} onChange={setActiveTab} items={datasetTabs} />
      <div style={{ padding: "16px 0", color: "#6b7280" }}>
        {activeTab === "table" && <p>Pratinjau 6 baris pertama dari 3.204.480 baris data registrasi fasyankes nasional.</p>}
        {activeTab === "metadata" && <p>Metadata dataset statistik nasional, standar UTF-8, frekuensi pembaruan bulanan.</p>}
        {activeTab === "dictionary" && <p>Kamus data dan metadata definisi operasional indikator kesehatan SATUSEHAT.</p>}
        {activeTab === "history" && <p>Riwayat sinkronisasi terakhir: 08 September 2026 pukul 10:45 WIB oleh Tim DTO.</p>}
      </div>
    </div>
  );
}`;

const CODE_VERTICAL = `// 2. Tata Letak Vertikal (Vertical Layout)
import React, { useState } from "react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";

const verticalTabs = [
  { label: "Pengaturan Akun", value: "account" },
  { label: "Keamanan & Sandi", value: "security" },
  { label: "Notifikasi", value: "notifications", badge: "3" },
  { label: "Integrasi API", value: "api" },
];

export default function VerticalExample() {
  const [active, setActive] = useState("account");

  return (
    <div style={{ display: "flex", gap: "24px", minHeight: "160px", alignItems: "flex-start" }}>
      <Tabs
        orientation="vertical"
        value={active}
        onChange={setActive}
        items={verticalTabs}
      />
      <div style={{ flex: 1, padding: "16px 20px", background: "#f9fafb", borderRadius: "8px", border: "1px solid #e5e7eb" }}>
        <h4 style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: 600 }}>Panel {active}</h4>
        <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
          Kelola konfigurasi terpusat untuk bagian {active} pada portal administrasi.
        </p>
      </div>
    </div>
  );
}`;

const CODE_PILLS = `// 3. Varian Kapsul (Pills Style)
import React, { useState } from "react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";

const filterTabs = [
  { label: "Semua", value: "all" },
  { label: "Aktif", value: "active", badge: "24" },
  { label: "Tertunda", value: "pending", badge: "5" },
  { label: "Selesai", value: "completed" },
];

export default function PillsExample() {
  const [active, setActive] = useState("all");

  return (
    <div>
      <Tabs
        variant="pills"
        rounded="full"
        value={active}
        onChange={setActive}
        items={filterTabs}
      />
      <div style={{ marginTop: "16px", padding: "12px 16px", background: "#f8fafc", borderRadius: "8px" }}>
        <span style={{ fontSize: "14px", color: "#64748b" }}>Filter aktif saat ini: <strong>{active}</strong></span>
      </div>
    </div>
  );
}`;

const CODE_CUSTOM_UI = `// 4. Kustomisasi UI Granular & Warna Brand
import React, { useState } from "react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";

const customTabs = [
  { label: "Laporan Pelayanan", value: "service" },
  { label: "Tren Kunjungan", value: "analytics" },
  { label: "Konversi Skrining", value: "screening" },
];

export default function CustomUiExample() {
  const [active, setActive] = useState("service");

  return (
    <div>
      <Tabs
        value={active}
        onChange={setActive}
        items={customTabs}
        ui={{
          activeColor: "#059669",
          indicatorColor: "#059669",
          borderColor: "#a7f3d0",
          fontSize: "15px",
        }}
      />
      <div style={{ marginTop: "16px", color: "#059669", fontWeight: 500, fontSize: "14px" }}>
        Tab dipilih: {active}
      </div>
    </div>
  );
}`;

function TabsShowcase() {
  const [activeTab, setActiveTab] = useState("table");
  const [verticalActive, setVerticalActive] = useState("account");
  const [pillsActive, setPillsActive] = useState("all");
  const [customActive, setCustomActive] = useState("service");

  return (
    <div className="ttdk-showcase-section">
      <div className="ttdk-card" style={{ marginBottom: "20px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">1. Desain Standar (Line Underline Style)</div>
        </div>
        <div className="ttdk-card-body">
          <Tabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { label: "Tabel Data", value: "table" },
              { label: "Metadata", value: "metadata" },
              { label: "Kamus Variabel", value: "dictionary" },
              { label: "Riwayat", value: "history" },
            ]}
          />
          <div style={{ padding: "16px 0", color: "var(--ttdk-text-secondary, #6b7280)" }}>
            {activeTab === "table" && (
              <p>Pratinjau 6 baris pertama dari 3.204.480 baris data registrasi fasyankes nasional.</p>
            )}
            {activeTab === "metadata" && (
              <p>Metadata dataset statistik nasional, standar UTF-8, frekuensi pembaruan bulanan.</p>
            )}
            {activeTab === "dictionary" && (
              <p>Kamus data dan metadata definisi operasional indikator kesehatan SATUSEHAT.</p>
            )}
            {activeTab === "history" && (
              <p>Riwayat sinkronisasi terakhir: 08 September 2026 pukul 10:45 WIB oleh Tim DTO.</p>
            )}
          </div>
        </div>
        <CodeSnippet code={CODE_LINE} />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "20px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">2. Tata Letak Vertikal (Vertical Orientation)</div>
        </div>
        <div className="ttdk-card-body">
          <div style={{ display: "flex", gap: "24px", minHeight: "160px", alignItems: "flex-start" }}>
            <Tabs
              orientation="vertical"
              value={verticalActive}
              onChange={setVerticalActive}
              items={[
                { label: "Pengaturan Akun", value: "account" },
                { label: "Keamanan & Sandi", value: "security" },
                { label: "Notifikasi", value: "notifications", badge: "3" },
                { label: "Integrasi API", value: "api" },
              ]}
            />
            <div
              style={{
                flex: 1,
                padding: "16px 20px",
                background: "var(--ttdk-surface-subtle, #f9fafb)",
                borderRadius: "8px",
                border: "1px solid var(--ttdk-border-subtle, #e5e7eb)",
              }}
            >
              <h4 style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: 600 }}>
                Panel {verticalActive}
              </h4>
              <p style={{ margin: 0, color: "var(--ttdk-text-secondary, #6b7280)", fontSize: "14px" }}>
                Kelola konfigurasi terpusat untuk bagian {verticalActive} pada portal administrasi.
              </p>
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_VERTICAL} />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "20px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">3. Varian Kapsul (Pills Style)</div>
        </div>
        <div className="ttdk-card-body">
          <Tabs
            variant="pills"
            rounded="full"
            value={pillsActive}
            onChange={setPillsActive}
            items={[
              { label: "Semua", value: "all" },
              { label: "Aktif", value: "active", badge: "24" },
              { label: "Tertunda", value: "pending", badge: "5" },
              { label: "Selesai", value: "completed" },
            ]}
          />
          <div
            style={{
              marginTop: "16px",
              padding: "12px 16px",
              background: "var(--ttdk-surface-subtle, #f8fafc)",
              borderRadius: "8px",
            }}
          >
            <span style={{ fontSize: "14px", color: "var(--ttdk-text-secondary, #64748b)" }}>
              Filter aktif saat ini: <strong>{pillsActive}</strong>
            </span>
          </div>
        </div>
        <CodeSnippet code={CODE_PILLS} />
      </div>

      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">4. Kustomisasi UI Warna &amp; Aksen Brand</div>
        </div>
        <div className="ttdk-card-body">
          <Tabs
            value={customActive}
            onChange={setCustomActive}
            items={[
              { label: "Laporan Pelayanan", value: "service" },
              { label: "Tren Kunjungan", value: "analytics" },
              { label: "Konversi Skrining", value: "screening" },
            ]}
            ui={{
              activeColor: "#059669",
              indicatorColor: "#059669",
              borderColor: "#a7f3d0",
              fontSize: "15px",
            } as any}
          />
          <div style={{ marginTop: "16px", color: "#059669", fontWeight: 500, fontSize: "14px" }}>
            Tab dipilih: {customActive}
          </div>
        </div>
        <CodeSnippet code={CODE_CUSTOM_UI} />
      </div>
    </div>
  );
}

export default function TabsPage() {
  return (
    <ComponentDocPage
      title="Tabs"
      desc="Komponen navigasi tab dengan orientasi horizontal & vertikal, gaya underline (Line) dan kapsul (Pills), serta badge counter terintegrasi."
      pkg="@ttdk-design-system/library-react/web/tabs"
    >
      <TabsShowcase />
    </ComponentDocPage>
  );
}
