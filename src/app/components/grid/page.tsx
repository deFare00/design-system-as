"use client";

import React from "react";
import { Grid, GridItem } from "@ttdk-design-system/library-react/web/grid";
import { Flex, FlexItem } from "@ttdk-design-system/library-react/web/flex";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/grid/grid.css";
import "@ttdk-design-system/library-react/web/flex/flex.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_GRID_COLS = `// 1. Grid Standar 12 Kolom (Equal & Mixed Columns)
import { Grid, GridItem } from "@ttdk-design-system/library-react/web/grid";

export default function GridColumnsExample() {
  return (
    <Grid templateColumns={12} gap={16}>
      <GridItem col={12} sm={{ col: 6 }} md={{ col: 4 }} lg={{ col: 3 }}><div style={boxStyle}>Kolom 4 (Item 1)</div></GridItem>
      <GridItem col={12} sm={{ col: 6 }} md={{ col: 4 }} lg={{ col: 3 }}><div style={boxStyle}>Kolom 4 (Item 2)</div></GridItem>
      <GridItem col={12} sm={{ col: 6 }} md={{ col: 4 }} lg={{ col: 3 }}><div style={boxStyle}>Kolom 4 (Item 3)</div></GridItem>
      <GridItem col={12} sm={{ col: 6 }} md={{ col: 6 }} lg={{ col: 3 }}><div style={{ ...boxStyle, background: "#0f766e" }}>Kolom 6 (Item 4)</div></GridItem>
      <GridItem col={12} sm={{ col: 6 }} md={{ col: 6 }} lg={{ col: 3 }}><div style={{ ...boxStyle, background: "#0f766e" }}>Kolom 6 (Item 5)</div></GridItem>
    </Grid>
  );
}`;

const CODE_DASHBOARD = `// 2. Tata Letak Dashboard Utama & Panel Samping (Col 8 + 4)
import { Grid, GridItem } from "@ttdk-design-system/library-react/web/grid";

export default function HeroSidebarExample() {
  return (
    <Grid templateColumns={12} gap={20}>
      <GridItem col={8}>
        <div className="hero-box">
          <div style={{ fontSize: "16px", marginBottom: "4px" }}>Panel Ringkasan Metrik Faskes Nasional</div>
          <div style={{ fontSize: "12px", opacity: 0.9 }}>Col: 8 Kolom (Area Konten Utama)</div>
        </div>
      </GridItem>
      <GridItem col={4}>
        <div className="side-box">
          <div style={{ fontSize: "15px", marginBottom: "4px" }}>Sidebar Filter</div>
          <div style={{ fontSize: "12px", opacity: 0.9 }}>Col: 4 Kolom</div>
        </div>
      </GridItem>
    </Grid>
  );
}`;

const CODE_FLEX = `// 3. Flex & FlexItem (direction, justifyContent, alignItems, grow)
import { Flex, FlexItem } from "@ttdk-design-system/library-react/web/flex";
import Button from "@ttdk-design-system/library-react/web/button";

export default function FlexExample() {
  return (
    <Flex
      direction="column"
      gap={16}
      md={{ direction: "row", justifyContent: "between", alignItems: "center" }}
    >
      <FlexItem grow>
        <h4 style={{ margin: 0, fontSize: "16px", color: "#111827" }}>Registrasi Fasilitas Pelayanan Kesehatan</h4>
        <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: "13px" }}>Terverifikasi 14.280 Puskesmas dan Klinik</p>
      </FlexItem>
      <Flex direction="row" gap={8} alignItems="center">
        <Button variant="outline">Ekspor CSV</Button>
        <Button variant="primary">Tambah Faskes</Button>
      </Flex>
    </Flex>
  );
}`;

const CODE_RESPONSIVE = `// 4. Breakpoint Responsif (1 kolom mobile, 2 kolom sm, 4 kolom lg)
import { Grid, GridItem } from "@ttdk-design-system/library-react/web/grid";

export default function ResponsiveGridExample() {
  return (
    <Grid
      templateColumns={1}
      gap={16}
      sm={{ templateColumns: 2 }}
      lg={{ templateColumns: 4, gap: 24 }}
    >
      <GridItem col={1}><div className="card">Kartu 1 (sm: 2, lg: 4)</div></GridItem>
      <GridItem col={1}><div className="card">Kartu 2 (sm: 2, lg: 4)</div></GridItem>
      <GridItem col={1}><div className="card">Kartu 3 (sm: 2, lg: 4)</div></GridItem>
      <GridItem col={1}><div className="card">Kartu 4 (sm: 2, lg: 4)</div></GridItem>
    </Grid>
  );
}`;

const boxStyle: React.CSSProperties = {
  padding: "16px",
  background: "#0d9488",
  color: "#ffffff",
  borderRadius: "6px",
  textAlign: "center",
  fontWeight: 600,
  fontSize: "13px",
};

export default function GridDocPage() {
  return (
    <ComponentDocPage
      title="Grid & Flex Layout"
      desc="Sistem tata letak CSS Grid 12 kolom dan Flexbox terpadu dengan preset perangkat (desktop, tablet, mobile) dan breakpoint responsif."
      pkg="@ttdk-design-system/library-react/web/grid"
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "20px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">1. Grid Kolom Simetris (templateColumns=12)</div>
          </div>
          <div className="ttdk-card-body">
            <Grid templateColumns={12} gap={16}>
              <GridItem col={12} sm={{ col: 6 }} md={{ col: 4 }} lg={{ col: 3 }}>
                <div style={boxStyle}>Kolom 4 (Item 1)</div>
              </GridItem>
              <GridItem col={12} sm={{ col: 6 }} md={{ col: 4 }} lg={{ col: 3 }}>
                <div style={boxStyle}>Kolom 4 (Item 2)</div>
              </GridItem>
              <GridItem col={12} sm={{ col: 6 }} md={{ col: 4 }} lg={{ col: 3 }}>
                <div style={boxStyle}>Kolom 4 (Item 3)</div>
              </GridItem>
              <GridItem col={12} sm={{ col: 6 }} md={{ col: 6 }} lg={{ col: 3 }}>
                <div style={{ ...boxStyle, background: "#0f766e" }}>Kolom 6 (Item 4)</div>
              </GridItem>
              <GridItem col={12} sm={{ col: 6 }} md={{ col: 6 }} lg={{ col: 3 }}>
                <div style={{ ...boxStyle, background: "#0f766e" }}>Kolom 6 (Item 5)</div>
              </GridItem>
            </Grid>
          </div>
          <CodeSnippet code={CODE_GRID_COLS} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "20px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              2. Tata Letak Dashboard Utama &amp; Panel Samping (Col 8 + 4)
            </div>
          </div>
          <div className="ttdk-card-body">
            <Grid templateColumns={12} gap={20}>
              <GridItem col={12} md={{ col: 8 }}>
                <div
                  style={{
                    ...boxStyle,
                    background: "#0f766e",
                    minHeight: "120px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ fontSize: "16px", marginBottom: "4px" }}>
                    Panel Ringkasan Metrik Faskes Nasional
                  </div>
                  <div style={{ fontSize: "12px", opacity: 0.9 }}>
                    Col: 8 Kolom (Area Konten Utama)
                  </div>
                </div>
              </GridItem>
              <GridItem col={12} md={{ col: 4 }}>
                <div
                  style={{
                    padding: "16px",
                    background: "#0284c7",
                    color: "#ffffff",
                    borderRadius: "6px",
                    textAlign: "center",
                    fontWeight: 600,
                    fontSize: "13px",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "15px", marginBottom: "4px" }}>Sidebar Filter</div>
                    <div style={{ fontSize: "12px", opacity: 0.9 }}>Col: 4 Kolom</div>
                  </div>
                </div>
              </GridItem>
            </Grid>
          </div>
          <CodeSnippet code={CODE_DASHBOARD} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "20px" }}>
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              3. Flex &amp; FlexItem (direction, justifyContent, alignItems, grow)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div
              style={{
                padding: "16px",
                background: "var(--ttdk-surface-subtle, #f9fafb)",
                borderRadius: "8px",
                border: "1px solid var(--ttdk-border-subtle, #e5e7eb)",
              }}
            >
              <Flex
                direction="column"
                gap={16}
                md={{ direction: "row", justifyContent: "between", alignItems: "center" }}
              >
                <FlexItem grow>
                  <h4 style={{ margin: 0, fontSize: "16px", color: "var(--ttdk-text-primary, #111827)" }}>
                    Registrasi Fasilitas Pelayanan Kesehatan
                  </h4>
                  <p style={{ margin: "4px 0 0", color: "var(--ttdk-text-secondary, #6b7280)", fontSize: "13px" }}>
                    Terverifikasi 14.280 Puskesmas dan Klinik
                  </p>
                </FlexItem>
                <Flex direction="row" gap={8} alignItems="center">
                  <Button variant="primary" appearance="outline">
                    Ekspor CSV
                  </Button>
                  <Button variant="primary">Tambah Faskes</Button>
                </Flex>
              </Flex>
            </div>
          </div>
          <CodeSnippet code={CODE_FLEX} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              4. Responsive Breakpoints (1 col di mobile, 2 di sm, 4 di lg)
            </div>
          </div>
          <div className="ttdk-card-body">
            <Grid
              templateColumns={1}
              gap={16}
              sm={{ templateColumns: 2 }}
              lg={{ templateColumns: 4, gap: 24 }}
            >
              {[1, 2, 3, 4].map((num) => (
                <GridItem key={num} col={1}>
                  <div style={{ ...boxStyle, background: "#0284c7" }}>
                    Kartu {num} (sm: 2, lg: 4)
                  </div>
                </GridItem>
              ))}
            </Grid>
          </div>
          <CodeSnippet code={CODE_RESPONSIVE} />
        </div>
      </div>
    </ComponentDocPage>
  );
}
