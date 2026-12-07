export type NavIconType =
  | "doc"
  | "grid"
  | "text"
  | "code"
  | "chart"
  | "filter"
  | "map"
  | "heatmap"
  | "pie"
  | "export"
  | "shield"
  | "droplet"
  | "database"
  | "analytics"
  | "trophy"
  | "footprints";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  iconType: NavIconType;
  category: string;
  pill?: string;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "PANDUAN MULAI",
    items: [
      { id: "overview", label: "Pengenalan", href: "/overview", iconType: "doc", category: "Panduan Mulai" },
      { id: "installation", label: "Instalasi", href: "/installation", iconType: "doc", category: "Panduan Mulai" },
      { id: "playground", label: "Playground", href: "/playground", iconType: "code", category: "Panduan Mulai" },
      { id: "dynamic-style", label: "Styling Dinamis", href: "/dynamic-style", iconType: "doc", category: "Panduan Mulai" },
    ],
  },
  {
    label: "FONDASI",
    items: [
      { id: "colors", label: "Palet Warna", href: "/tokens/colors", iconType: "doc", category: "Fondasi" },
      { id: "spacing", label: "Spasi & Tata Letak", href: "/tokens/spacing", iconType: "grid", category: "Fondasi" },
      { id: "typography", label: "Tipografi", href: "/tokens/typography", iconType: "text", category: "Fondasi" },
      { id: "panduan-penulisan", label: "Panduan Penulisan", href: "/panduan-penulisan", iconType: "doc", category: "Fondasi" },
    ],
  },
  {
    label: "DASHBOARD",
    items: [
      { id: "dashboard-trend-chart", label: "Trend Chart", href: "/dashboard/trend-chart", iconType: "chart", category: "Dashboard" },
      { id: "dashboard-filter", label: "Filter", href: "/dashboard/filter", iconType: "filter", category: "Dashboard" },
      { id: "dashboard-spasial", label: "Spasial / Peta", href: "/dashboard/spasial", iconType: "map", category: "Dashboard" },
      { id: "dashboard-heatmap", label: "Heatmap", href: "/dashboard/heatmap", iconType: "heatmap", category: "Dashboard" },
      { id: "dashboard-pie-chart", label: "Pie Chart", href: "/dashboard/pie-chart", iconType: "pie", category: "Dashboard" },
      { id: "dashboard-export", label: "Export", href: "/dashboard/export", iconType: "export", category: "Dashboard" },
    ],
  },
  {
    label: "DASHBOARD INTERNAL",
    items: [
      {
        id: "internal-bsre",
        label: "Monitoring Profil Sertifikat Elektronik",
        href: "/dashboard-internal/sertifikat-elektronik",
        iconType: "shield",
        category: "Dashboard Internal",
      },
      {
        id: "internal-upd",
        label: "Monitoring Unit Pengelola Darah",
        href: "/dashboard-internal/unit-pengelola-darah",
        iconType: "droplet",
        category: "Dashboard Internal",
      },
      {
        id: "internal-metadata",
        label: "Detail Metadata Dataset",
        href: "/dashboard-internal/metadata-dataset",
        iconType: "database",
        category: "Dashboard Internal",
      },
      {
        id: "internal-workspace",
        label: "Ruang Kerja Analitik",
        href: "/dashboard-internal/ruang-kerja-analitik",
        iconType: "analytics",
        category: "Dashboard Internal",
      },
      {
        id: "internal-hkn-papan",
        label: "Papan Peringkat Kebugaran HKN",
        href: "/dashboard-internal/papan-peringkat-hkn",
        iconType: "trophy",
        category: "Dashboard Internal",
      },
      {
        id: "internal-hkn-langkah",
        label: "Satu Juta Langkah",
        href: "/dashboard-internal/satu-juta-langkah",
        iconType: "footprints",
        category: "Dashboard Internal",
      },
    ],
  },
  {
    label: "KOMPONEN",
    items: [
      { id: "accordion", label: "Accordion", href: "/components/accordion", iconType: "doc", category: "Komponen" },
      { id: "alert", label: "Alert", href: "/components/alert", iconType: "doc", category: "Komponen" },
      { id: "avatar", label: "Avatar", href: "/components/avatar", iconType: "doc", category: "Komponen" },
      { id: "badge", label: "Badge", href: "/components/badge", iconType: "doc", category: "Komponen" },
      { id: "banner", label: "Banner", href: "/components/banner", iconType: "doc", category: "Komponen" },
      { id: "bottomsheet", label: "BottomSheet", href: "/components/bottomsheet", iconType: "doc", category: "Komponen" },
      { id: "breadcrumb", label: "Breadcrumb", href: "/components/breadcrumb", iconType: "doc", category: "Komponen" },
      { id: "button", label: "Button", href: "/components/button", iconType: "doc", category: "Komponen" },
      { id: "calendar", label: "Calendar", href: "/components/calendar", iconType: "grid", category: "Komponen" },
      { id: "card", label: "Card", href: "/components/card", iconType: "grid", category: "Komponen" },
      { id: "checkbox", label: "Checkbox", href: "/components/checkbox", iconType: "doc", category: "Komponen" },
      { id: "chip", label: "Chip", href: "/components/chip", iconType: "doc", category: "Komponen" },
      { id: "dropdown", label: "Dropdown", href: "/components/dropdown", iconType: "doc", category: "Komponen" },
      { id: "form", label: "Form (TanStack)", href: "/components/form", iconType: "doc", category: "Komponen", pill: "Sample" },
      { id: "grid", label: "Grid & Flex", href: "/components/grid", iconType: "grid", category: "Komponen" },
      { id: "input", label: "Input", href: "/components/input", iconType: "doc", category: "Komponen" },
      { id: "input-number", label: "Input Number", href: "/components/input-number", iconType: "doc", category: "Komponen" },
      { id: "modal", label: "Modal", href: "/components/modal", iconType: "doc", category: "Komponen" },
      { id: "pagination", label: "Pagination", href: "/components/pagination", iconType: "doc", category: "Komponen" },
      { id: "popover", label: "Popover", href: "/components/popover", iconType: "doc", category: "Komponen" },
      { id: "radio", label: "Radio", href: "/components/radio", iconType: "doc", category: "Komponen" },
      { id: "selectbox", label: "Selectbox", href: "/components/selectbox", iconType: "doc", category: "Komponen" },
      { id: "sonner", label: "Toast (Sonner)", href: "/components/sonner", iconType: "doc", category: "Komponen" },
      { id: "table", label: "Table", href: "/components/table", iconType: "grid", category: "Komponen" },
      { id: "tabs", label: "Tabs", href: "/components/tabs", iconType: "grid", category: "Komponen" },
      { id: "textarea", label: "Textarea", href: "/components/textarea", iconType: "doc", category: "Komponen" },
      { id: "tooltip", label: "Tooltip", href: "/components/tooltip", iconType: "doc", category: "Komponen" },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = NAV_SECTIONS.flatMap((section) => section.items);
