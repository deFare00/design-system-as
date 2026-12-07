"use client";

import React from "react";
import Breadcrumb from "@ttdk-design-system/library-react/web/breadcrumb";
import "@ttdk-design-system/library-react/web/breadcrumb/breadcrumb.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const ITEMS_BASIC = [
  { label: "Beranda", href: "#" },
  { label: "Layanan Kesehatan", href: "#" },
  { label: "Rumah Sakit Rujukan", href: "#" },
  { label: "Detail Poliklinik" },
];

const ITEMS_ICONS = [
  { label: "Beranda", href: "#", icon: "🏠" },
  { label: "Data Nasional", href: "#", icon: "📊" },
  { label: "Ketersediaan Tempat Tidur", icon: "🛏️" },
];

const CODE_SEPARATOR = `import Breadcrumb from "@ttdk-design-system/library-react/web/breadcrumb";
import "@ttdk-design-system/library-react/web/breadcrumb/breadcrumb.css";

const sampleItemsBasic = [
  { label: "Beranda", href: "#" },
  { label: "Layanan Kesehatan", href: "#" },
  { label: "Rumah Sakit Rujukan", href: "#" },
  { label: "Detail Poliklinik" },
];

export default function SeparatorsDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Breadcrumb
        items={sampleItemsBasic}
        separator="chevron"
      />
    </div>
  );
}`;

const CODE_SIZES = `import Breadcrumb from "@ttdk-design-system/library-react/web/breadcrumb";
import "@ttdk-design-system/library-react/web/breadcrumb/breadcrumb.css";

const sampleItemsWithIcons = [
  { label: "Beranda", href: "#", icon: "🏠" },
  { label: "Data Nasional", href: "#", icon: "📊" },
  { label: "Ketersediaan Tempat Tidur", icon: "🛏️" },
];

export default function SizesDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Breadcrumb items={sampleItemsWithIcons} size="sm" />
      <Breadcrumb items={sampleItemsWithIcons} size="md" />
      <Breadcrumb items={sampleItemsWithIcons} size="lg" />
    </div>
  );
}`;

export default function BreadcrumbDocPage() {
  return (
    <ComponentDocPage
      title="Breadcrumb"
      desc="Penunjuk jejak hierarki halaman untuk navigasi bersarang dengan pemisah kustom dan penanganan truncate ellipsis."
      pkg="@ttdk-design-system/library-react/web/breadcrumb"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Varian Separator (Pemisah Antar Level)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <Breadcrumb items={ITEMS_BASIC} separator="chevron" />
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_SEPARATOR} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">2. Skala Ukuran &amp; Item Berikon</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "12px", color: "#666", marginBottom: "6px" }}>
                  Kecil (sm - 12px):
                </div>
                <Breadcrumb items={ITEMS_ICONS} size="sm" />
              </div>
              <div>
                <div style={{ fontSize: "12px", color: "#666", marginBottom: "6px" }}>
                  Sedang (md - 14px):
                </div>
                <Breadcrumb items={ITEMS_ICONS} size="md" />
              </div>
              <div>
                <div style={{ fontSize: "12px", color: "#666", marginBottom: "6px" }}>
                  Besar (lg - 16px):
                </div>
                <Breadcrumb items={ITEMS_ICONS} size="lg" />
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} />
        </div>
      </div>
    </ComponentDocPage>
  );
}
