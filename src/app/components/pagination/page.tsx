"use client";

import React, { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationFirst,
  PaginationLast,
  PaginationEllipsis,
} from "@ttdk-design-system/library-react/web/pagination";
import "@ttdk-design-system/library-react/web/pagination/pagination.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_PROPS = `// 1. Mode Direct / Props-Driven + Selectbox Limit Options
import React, { useState } from "react";
import { Pagination } from "@ttdk-design-system/library-react/web/pagination";
import "@ttdk-design-system/library-react/web/pagination/pagination.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";

export default function PropsDrivenDemo() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  return (
    <Pagination
      page={page}
      maxPages={10}
      limit={limit}
      limitOptions={[10, 20, 50, 100]}
      onLimitChange={(newLimit) => setLimit(newLimit)}
      canPrevPage={page > 1}
      canNextPage={page < 10}
      showEdges
      onPageChange={(p) => setPage(p)}
      onPrevPage={() => setPage((p) => Math.max(1, p - 1))}
      onNextPage={() => setPage((p) => Math.min(10, p + 1))}
      onFirstPage={() => setPage(1)}
      onLastPage={() => setPage(10)}
    />
  );
}`;

const CODE_COMPOUND = `// 3. Mode Compound Component (Gaya Bebas ala Shadcn UI)
import React, { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationFirst,
  PaginationLast,
  PaginationEllipsis,
} from "@ttdk-design-system/library-react/web/pagination";
import "@ttdk-design-system/library-react/web/pagination/pagination.css";

export default function CompoundDemo() {
  const [page, setPage] = useState(2);

  return (
    <Pagination>
      <PaginationContent ui={{ gap: "6px" }}>
        <PaginationItem>
          <PaginationFirst onClick={() => setPage(1)} disabled={page <= 1} />
        </PaginationItem>
        <PaginationItem>
          <PaginationPrevious onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive={page === 1} onClick={() => setPage(1)}>1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive={page === 2} onClick={() => setPage(2)}>2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive={page === 3} onClick={() => setPage(3)}>3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis ui={{ color: "#0284c7" }} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive={page === 10} onClick={() => setPage(10)}>10</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext onClick={() => setPage((p) => Math.min(10, p + 1))} disabled={page >= 10} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLast onClick={() => setPage(10)} disabled={page >= 10} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}`;

const CODE_SIZES = `// 4. Skala Ukuran (Small, Medium, Large)
import { Pagination } from "@ttdk-design-system/library-react/web/pagination";

export default function SizesDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
      <Pagination size="sm" page={2} maxPages={5} limit={10} onLimitChange={() => {}} />
      <Pagination size="md" page={2} maxPages={5} limit={10} onLimitChange={() => {}} />
      <Pagination size="lg" page={2} maxPages={5} limit={10} onLimitChange={() => {}} />
    </div>
  );
}`;

const CODE_CUSTOM = `// 5. Baris per Halaman & Kustomisasi Ikon via Props
import React, { useState } from "react";
import { Pagination } from "@ttdk-design-system/library-react/web/pagination";
import "@ttdk-design-system/library-react/web/pagination/pagination.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";

export default function CustomDemo() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  return (
    <Pagination
      page={page}
      maxPages={8}
      limit={limit}
      limitOptions={[5, 10, 25, 50]}
      showLimit={true}
      showLimitLabel={true}
      limitLabel="Tampilkan baris:"
      showEdges
      canPrevPage={page > 1}
      canNextPage={page < 8}
      prevText="Sebelumnya"
      nextText="Berikutnya"
      firstIcon={<span style={{ fontSize: "13px" }}>⏮</span>}
      prevIcon={<span style={{ fontSize: "13px" }}>◀</span>}
      nextIcon={<span style={{ fontSize: "13px" }}>▶</span>}
      lastIcon={<span style={{ fontSize: "13px" }}>⏭</span>}
      ellipsisIcon={<span style={{ fontWeight: "900", letterSpacing: "1px", color: "#0284c7" }}>•••</span>}
      onPageChange={(p) => setPage(p)}
      onLimitChange={(l) => setLimit(l)}
    />
  );
}`;

export default function PaginationDocPage() {
  const [page1, setPage1] = useState(3);
  const [limit1, setLimit1] = useState(10);
  const [compPage, setCompPage] = useState(2);

  const [custPage, setCustPage] = useState(1);
  const [custLimit, setCustLimit] = useState(10);
  const [showLimit, setShowLimit] = useState(true);
  const [showLimitLabel, setShowLimitLabel] = useState(true);
  const [customIcons, setCustomIcons] = useState(true);
  const [iconOnly, setIconOnly] = useState(false);

  return (
    <ComponentDocPage
      title="Pagination"
      desc="Navigasi halaman dataset berbasis desain Shadcn UI dengan kontrol limit dinamis, lompat ke halaman awal/akhir, dan tombol prev/next responsif."
      pkg="@ttdk-design-system/library-react/web/pagination"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Mode Direct / Props-Driven + Selectbox Limit Options
            </div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
              <Pagination
                page={page1}
                maxPages={10}
                limit={limit1}
                limitOptions={[10, 20, 50, 100]}
                onLimitChange={setLimit1}
                showEdges
                canPrevPage={page1 > 1}
                canNextPage={page1 < 10}
                onPageChange={setPage1}
                onPrevPage={() => setPage1((p) => Math.max(1, p - 1))}
                onNextPage={() => setPage1((p) => Math.min(10, p + 1))}
                onFirstPage={() => setPage1(1)}
                onLastPage={() => setPage1(10)}
              />
              <div style={{ fontSize: "13px", color: "var(--ttdk-text-secondary, #666)" }}>
                Halaman Aktif: <strong>{page1}</strong> dari <strong>10</strong> | Limit Data:{" "}
                <strong>{limit1}</strong> baris
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_PROPS} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              2. Mode Compound Component (Gaya Bebas ala Shadcn UI)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
              <Pagination>
                <PaginationContent ui={{ gap: "6px" }}>
                  <PaginationItem>
                    <PaginationFirst onClick={() => setCompPage(1)} disabled={compPage <= 1} />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => setCompPage((p) => Math.max(1, p - 1))}
                      disabled={compPage <= 1}
                    />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink isActive={compPage === 1} onClick={() => setCompPage(1)}>
                      1
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink isActive={compPage === 2} onClick={() => setCompPage(2)}>
                      2
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink isActive={compPage === 3} onClick={() => setCompPage(3)}>
                      3
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationEllipsis ui={{ color: "#0284c7" }} />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink isActive={compPage === 10} onClick={() => setCompPage(10)}>
                      10
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext
                      onClick={() => setCompPage((p) => Math.min(10, p + 1))}
                      disabled={compPage >= 10}
                    />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLast onClick={() => setCompPage(10)} disabled={compPage >= 10} />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
              <div style={{ fontSize: "13px", color: "var(--ttdk-text-secondary, #666)" }}>
                Halaman Terpilih: <strong>{compPage}</strong> (Dengan PaginationFirst &amp; PaginationLast)
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_COMPOUND} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">3. Skala Ukuran (Small, Medium, Large)</div>
          </div>
          <div className="ttdk-card-body" style={{ display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary, #666)", marginBottom: "8px", textAlign: "center" }}>
                Small (size=&quot;sm&quot;)
              </div>
              <Pagination size="sm" page={2} maxPages={5} limit={10} onLimitChange={() => {}} />
            </div>
            <div>
              <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary, #666)", marginBottom: "8px", textAlign: "center" }}>
                Medium (size=&quot;md&quot; - Standar)
              </div>
              <Pagination size="md" page={2} maxPages={5} limit={10} onLimitChange={() => {}} />
            </div>
            <div>
              <div style={{ fontSize: "12px", color: "var(--ttdk-text-secondary, #666)", marginBottom: "8px", textAlign: "center" }}>
                Large (size=&quot;lg&quot;)
              </div>
              <Pagination size="lg" page={2} maxPages={5} limit={10} onLimitChange={() => {}} />
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              4. Pengaturan Baris per Halaman &amp; Kustomisasi Ikon via Props
            </div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "16px",
                  padding: "12px 18px",
                  backgroundColor: "var(--ttdk-surface-subtle, #f1f5f9)",
                  borderRadius: "12px",
                  fontSize: "13px",
                  color: "var(--ttdk-text-primary, #334155)",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid var(--ttdk-border-subtle, #e2e8f0)",
                }}
              >
                <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", userSelect: "none" }}>
                  <input type="checkbox" checked={showLimit} onChange={(e) => setShowLimit(e.target.checked)} />
                  <span>showLimit ({showLimit ? "Tampil" : "Sembunyi"})</span>
                </label>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    cursor: "pointer",
                    userSelect: "none",
                    opacity: showLimit ? 1 : 0.5,
                  }}
                >
                  <input
                    type="checkbox"
                    disabled={!showLimit}
                    checked={showLimitLabel}
                    onChange={(e) => setShowLimitLabel(e.target.checked)}
                  />
                  <span>showLimitLabel</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", userSelect: "none" }}>
                  <input type="checkbox" checked={customIcons} onChange={(e) => setCustomIcons(e.target.checked)} />
                  <span>Kustom Ikon via Props</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", userSelect: "none" }}>
                  <input type="checkbox" checked={iconOnly} onChange={(e) => setIconOnly(e.target.checked)} />
                  <span>iconOnly (Tanpa Teks)</span>
                </label>
              </div>

              <Pagination
                page={custPage}
                maxPages={8}
                limit={custLimit}
                limitOptions={[5, 10, 25, 50]}
                onLimitChange={setCustLimit}
                showLimit={showLimit}
                showLimitLabel={showLimitLabel}
                limitLabel="Tampilkan baris:"
                showEdges
                canPrevPage={custPage > 1}
                canNextPage={custPage < 8}
                iconOnly={iconOnly}
                prevText="Sebelumnya"
                nextText="Berikutnya"
                firstIcon={customIcons ? <span style={{ fontSize: "13px", lineHeight: 1 }} title="Awal">⏮</span> : undefined}
                prevIcon={customIcons ? <span style={{ fontSize: "13px", lineHeight: 1 }} title="Sebelumnya">◀</span> : undefined}
                nextIcon={customIcons ? <span style={{ fontSize: "13px", lineHeight: 1 }} title="Berikutnya">▶</span> : undefined}
                lastIcon={customIcons ? <span style={{ fontSize: "13px", lineHeight: 1 }} title="Akhir">⏭</span> : undefined}
                ellipsisIcon={
                  customIcons ? (
                    <span style={{ fontWeight: "900", letterSpacing: "1px", color: "#0284c7" }}>•••</span>
                  ) : undefined
                }
                onPageChange={setCustPage}
                onPrevPage={() => setCustPage((p) => Math.max(1, p - 1))}
                onNextPage={() => setCustPage((p) => Math.min(8, p + 1))}
                onFirstPage={() => setCustPage(1)}
                onLastPage={() => setCustPage(8)}
              />

              <div style={{ fontSize: "13px", color: "var(--ttdk-text-secondary, #666)" }}>
                Halaman Aktif: <strong>{custPage}</strong> dari <strong>8</strong> | Limit Data:{" "}
                <strong>{custLimit}</strong> baris | Status Limit Bar:{" "}
                <strong>{showLimit ? "Aktif" : "Disembunyikan"}</strong>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_CUSTOM} />
        </div>
      </div>
    </ComponentDocPage>
  );
}
