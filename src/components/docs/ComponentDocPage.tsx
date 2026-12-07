"use client";

import React, { useEffect, useState } from "react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import { CodeBlock } from "./CodeBlock";

export interface PropRow {
  prop: string;
  type: string;
  defaultVal?: string;
  description: string;
}

export function PropsTable({
  title = "API Reference / Props",
  rows,
}: {
  title?: string;
  rows: PropRow[];
}) {
  return (
    <div className="ttdk-card">
      <div className="ttdk-card-head">
        <div className="ttdk-card-title">{title}</div>
      </div>
      <div className="ttdk-card-body" style={{ padding: 0 }}>
        <div className="ttdk-table-wrapper" style={{ border: "none", borderRadius: 0 }}>
          <table className="ttdk-table">
            <thead>
              <tr>
                <th>Prop</th>
                <th>Tipe</th>
                <th>Default</th>
                <th>Deskripsi</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.prop}>
                  <td className="ttdk-prop-name">{r.prop}</td>
                  <td className="ttdk-prop-type">{r.type}</td>
                  <td className="ttdk-prop-default">{r.defaultVal ?? "-"}</td>
                  <td>{r.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface ComponentDocPageProps {
  title: string;
  desc: string;
  pkg: string;
  category?: string;
  children: React.ReactNode;
  apiContent?: React.ReactNode;
  guidelinesContent?: React.ReactNode;
  hideApi?: boolean;
  propsRows?: PropRow[];
}

export function ComponentDocPage({
  title,
  desc,
  pkg,
  category,
  children,
  apiContent,
  guidelinesContent,
  hideApi,
  propsRows,
}: ComponentDocPageProps) {
  const [tab, setTab] = useState("overview");
  const [copiedPkg, setCopiedPkg] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  const baseName = title.split(" ")[0];
  const isFormWithoutApi =
    hideApi ||
    baseName.toLowerCase() === "form" ||
    title.toLowerCase().startsWith("form");

  const effectiveApiContent =
    apiContent ||
    (propsRows && propsRows.length > 0 ? (
      <div className="space-y-6">
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">Referensi API & Tipe: {title}</div>
          </div>
          <div className="ttdk-card-body flex flex-col gap-5">
            <div>
              <h4 className="mb-2 text-sm font-semibold">Instalasi & Impor</h4>
              <CodeBlock
                code={`import ${baseName} from "${pkg}";\nimport "${pkg}/${baseName.toLowerCase()}.css";`}
                lang="tsx"
                style={{ borderRadius: "6px" }}
              />
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold">Definisi TypeScript</h4>
              <p className="text-[13.5px] leading-relaxed text-(--muted-foreground) mb-2.5">
                Komponen ini memiliki tipe data kuat (strongly typed) dengan TypeScript. Anda dapat mengimpor interface props komponen secara langsung:
              </p>
              <CodeBlock
                code={`import type { ${baseName}Props } from "${pkg}";`}
                lang="tsx"
                style={{ borderRadius: "6px" }}
              />
            </div>
          </div>
        </div>
        <PropsTable title={`Daftar Props: ${baseName}`} rows={propsRows} />
      </div>
    ) : null);

  const showApiTab = !isFormWithoutApi || Boolean(effectiveApiContent);

  const tabItems = [
    {
      value: "overview",
      label: "Contoh",
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      ),
    },
    ...(showApiTab
      ? [
          {
            value: "api",
            label: "Referensi API",
            icon: (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            ),
          },
        ]
      : []),
    {
      value: "guidelines",
      label: "Panduan Desain",
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="ttdk-component-page">
      <div className="ttdk-page-head">
        <h1 className="ttdk-page-title">{title}</h1>
        <p className="ttdk-page-desc">{desc}</p>
        <div className="ttdk-meta-row">
          {category && <span className="ttdk-category-badge">{category}</span>}
          <div className="ttdk-pkg-badge">
            <span>{pkg}</span>
            <button
              className="ttdk-pkg-copy-btn"
              onClick={() => {
                navigator.clipboard.writeText(pkg);
                setCopiedPkg(true);
                setTimeout(() => setCopiedPkg(false), 2000);
              }}
              type="button"
              title="Salin nama paket"
              aria-label="Salin nama paket"
            >
              {copiedPkg ? (
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ color: "var(--success, #16b3ac)" }}
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <Tabs value={tab} onChange={(v) => setTab(v)} items={tabItems} />
      </div>

      {tab === "overview" && (
        <div className="ttdk-tab-content-overview">{children}</div>
      )}

      {tab === "api" && showApiTab && (
        <div className="ttdk-tab-content-api">
          {effectiveApiContent || (
            <div className="ttdk-card">
              <div className="ttdk-card-head">
                <div className="ttdk-card-title">Referensi API & Tipe: {title}</div>
              </div>
              <div className="ttdk-card-body flex flex-col gap-5">
                <div>
                  <h4 className="mb-2 text-sm font-semibold">Instalasi & Impor</h4>
                  <CodeBlock
                    code={`import ${baseName} from "${pkg}";\nimport "${pkg}/${baseName.toLowerCase()}.css";`}
                    lang="tsx"
                    style={{ borderRadius: "6px" }}
                  />
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-semibold">Definisi TypeScript</h4>
                  <p className="text-[13.5px] leading-relaxed text-(--muted-foreground) mb-2.5">
                    Komponen ini memiliki tipe data kuat (strongly typed) dengan TypeScript. Anda dapat mengimpor interface props komponen secara langsung:
                  </p>
                  <CodeBlock
                    code={`import type { ${baseName}Props } from "${pkg}";`}
                    lang="tsx"
                    style={{ borderRadius: "6px" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "guidelines" && (
        <div className="ttdk-tab-content-guidelines">
          {guidelinesContent || (
            <div className="ttdk-card">
              <div className="ttdk-card-head">
                <div className="ttdk-card-title">Panduan Penggunaan: {title}</div>
              </div>
              <div className="ttdk-card-body flex flex-col gap-5">
                <div>
                  <h4 className="mb-2 text-sm font-semibold">Kapan Digunakan</h4>
                  <p className="text-sm leading-relaxed text-(--muted-foreground) m-0">
                    {desc}
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-semibold">
                    Aksesibilitas (WCAG 2.1 AA)
                  </h4>
                  <ul className="list-disc pl-5 text-sm leading-relaxed text-(--muted-foreground) space-y-1.5 m-0">
                    <li>
                      Memenuhi standar kontras warna WCAG 2.1 AA (minimal 4.5:1 untuk teks biasa).
                    </li>
                    <li>
                      Mendukung navigasi keyboard penuh (Tab, Enter, Spasi, Escape, tombol panah).
                    </li>
                    <li>
                      Atribut ARIA semantik dan indikator cincin fokus (focus ring) sudah terpasang secara bawaan.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ComponentDocPage;
