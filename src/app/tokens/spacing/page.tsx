"use client";

import { toast } from "@ttdk-design-system/library-react/web/sonner";

const SPACING_SCALES = [
  { tShirt: "none", num: "0", px: 0 },
  { tShirt: "xxxs", num: "2", px: 2 },
  { tShirt: "xxs", num: "4", px: 4 },
  { tShirt: "xs", num: "8", px: 8 },
  { tShirt: "sm", num: "12", px: 12 },
  { tShirt: "md", num: "16", px: 16 },
  { tShirt: "lg", num: "24", px: 24 },
  { tShirt: "xl", num: "32", px: 32 },
  { tShirt: "xxl", num: "48", px: 48 },
  { tShirt: "3xl", num: "64", px: 64 },
  { tShirt: "4xl", num: "80", px: 80 },
  { tShirt: "5xl", num: "128", px: 128 },
];

const RADIUS_SCALES = [
  { name: "none", px: "0px", token: "--ttdk-radius-none", desc: "Sudut lancip (0px)" },
  { name: "xs", px: "6px", token: "--ttdk-radius-xs", desc: "Tag kecil, badge rapat (6px)" },
  { name: "sm", px: "8px", token: "--ttdk-radius-sm", desc: "Input, button, selectbox standar (8px)" },
  { name: "md", px: "12px", token: "--ttdk-radius-md", desc: "Card konten, dialog, popover (12px)" },
  { name: "lg", px: "16px", token: "--ttdk-radius-lg", desc: "Modal besar, surface card (16px)" },
  { name: "xl", px: "24px", token: "--ttdk-radius-xl", desc: "Hero banner, panel ekstra besar (24px)" },
  { name: "full", px: "9999px", token: "--ttdk-radius-full", desc: "Lingkaran penuh / avatar / pill (9999px)" },
];

export default function SpacingTokensPage() {
  const copyToken = (token: string) => {
    navigator.clipboard.writeText(token);
    toast.success(`Token ${token} disalin!`);
  };

  return (
    <div className="ttdk-spacing-token-page">
      <div className="ttdk-page-head">
        <h1 className="ttdk-page-title">Token Desain: Spasi &amp; Tata Letak</h1>
        <p className="ttdk-page-desc">
          Sistem ritme vertikal, padding, margin, dan kelengkungan radius terstandarisasi
          untuk konsistensi layout seluruh aplikasi.
        </p>
      </div>

      <div
        className="ttdk-card"
        style={{ marginTop: "20px", marginBottom: "28px", padding: "24px" }}
      >
        <h3
          style={{
            fontSize: "18px",
            fontWeight: 700,
            margin: "0 0 16px 0",
            color: "var(--ttdk-content-heading, #111827)",
          }}
        >
          1. Skala Spasi (Spacing Scale)
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {SPACING_SCALES.map((item) => (
            <div
              key={item.num}
              onClick={() => copyToken(`var(--ttdk-spacing-${item.num}, ${item.px}px)`)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid var(--ttdk-stroke-default, #e5e7eb)",
                cursor: "pointer",
              }}
              title="Klik untuk menyalin token CSS"
            >
              <div style={{ width: "80px", fontWeight: 600, fontSize: "13px" }}>
                {item.tShirt} ({item.px}px)
              </div>
              <div style={{ fontFamily: "monospace", fontSize: "12px", color: "#6b7280" }}>
                --ttdk-spacing-{item.num}
              </div>
              <div className="hidden md:flex items-center">
                <div
                  style={{
                    height: "16px",
                    width: `${Math.max(3 * item.px, 2)}px`,
                    background: "var(--ttdk-surface-action, #14a39d)",
                    borderRadius: "2px",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ttdk-card" style={{ padding: "24px" }}>
        <h3
          style={{
            fontSize: "18px",
            fontWeight: 700,
            margin: "0 0 16px 0",
            color: "var(--ttdk-content-heading, #111827)",
          }}
        >
          2. Radius Kelengkungan Sudut (Corner Radius)
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
          }}
        >
          {RADIUS_SCALES.map((item) => (
            <div
              key={item.name}
              onClick={() => copyToken(`var(${item.token}, ${item.px})`)}
              style={{
                padding: "16px",
                borderRadius: item.px,
                border: "2px solid var(--ttdk-surface-action, #14a39d)",
                background: "var(--ttdk-surface-base, #ffffff)",
                cursor: "pointer",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              }}
              title="Klik untuk menyalin token CSS"
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "var(--ttdk-content-heading, #111827)",
                }}
              >
                {item.name} ({item.px})
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontFamily: "monospace",
                  color: "#6b7280",
                  marginTop: "4px",
                }}
              >
                {item.token}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--ttdk-content-body, #111827)",
                  marginTop: "8px",
                }}
              >
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
