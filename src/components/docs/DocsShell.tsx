"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CodeXml,
  Database,
  Download,
  Droplets,
  FileText,
  Flame,
  Footprints,
  LayoutGrid,
  MapPin,
  Menu,
  PieChart,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Trophy,
  Type,
  X,
} from "lucide-react";
import { I18nextProvider, useTranslation } from "react-i18next";
import { Toaster } from "@ttdk-design-system/library-react/web/sonner";
import "@ttdk-design-system/library-react/web/sonner/sonner.css";
import i18n from "@/lib/i18n";
import { ALL_NAV_ITEMS, NAV_SECTIONS, type NavIconType, type NavItem } from "@/lib/navigation";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

function SidebarLogo() {
  return (
    <div className="flex items-center w-full select-none">
      <Image
        src="/design-system/icons/logo.svg"
        alt="SatuSehat Design System Logo"
        width={690}
        height={169}
        className="h-8 sm:h-10 w-auto object-contain dark:hidden"
        priority
      />
      <Image
        src="/design-system/icons/logo-light.svg"
        alt="SatuSehat Design System Logo"
        width={690}
        height={169}
        className="h-8 sm:h-10 w-auto object-contain hidden dark:block"
        priority
      />
    </div>
  );
}

function NavIcon({
  iconType,
  isActive,
}: {
  iconType: NavIconType;
  isActive: boolean;
}) {
  const colorCls = isActive
    ? "text-[#00A896]"
    : "text-slate-400 group-hover:text-slate-600";
  const cls = cn("shrink-0", colorCls);
  if (iconType === "chart") return <TrendingUp size={16} className={cls} strokeWidth={2} />;
  if (iconType === "filter") return <SlidersHorizontal size={16} className={cls} strokeWidth={2} />;
  if (iconType === "map") return <MapPin size={16} className={cls} strokeWidth={2} />;
  if (iconType === "heatmap") return <Flame size={16} className={cls} strokeWidth={2} />;
  if (iconType === "pie") return <PieChart size={16} className={cls} strokeWidth={2} />;
  if (iconType === "export") return <Download size={16} className={cls} strokeWidth={2} />;
  if (iconType === "shield") return <ShieldCheck size={16} className={cls} strokeWidth={2} />;
  if (iconType === "droplet") return <Droplets size={16} className={cls} strokeWidth={2} />;
  if (iconType === "database") return <Database size={16} className={cls} strokeWidth={2} />;
  if (iconType === "analytics") return <BarChart3 size={16} className={cls} strokeWidth={2} />;
  if (iconType === "trophy") return <Trophy size={16} className={cls} strokeWidth={2} />;
  if (iconType === "footprints") return <Footprints size={16} className={cls} strokeWidth={2} />;
  if (iconType === "text") return <Type size={16} className={cls} strokeWidth={2} />;
  if (iconType === "grid") return <LayoutGrid size={16} className={cls} strokeWidth={2} />;
  if (iconType === "code") return <CodeXml size={16} className={cls} strokeWidth={2} />;
  return <FileText size={16} className={cls} strokeWidth={2} />;
}

function SidebarSkeleton() {
  return (
    <div className="overflow-y-auto space-y-6 pr-1 custom-scrollbar select-none" aria-hidden="true">
      <div>
        <div className="h-2.5 w-16 bg-slate-200/90 rounded px-3 mb-2.5 ml-3 animate-pulse" />
        <div className="space-y-1">
          {[1, 2].map((i) => (
            <div key={i} className="h-10 rounded-xl flex items-center px-3.5 gap-3 animate-pulse">
              <div className="w-4 h-4 rounded bg-slate-200/70 shrink-0" />
              <div className="h-3.5 w-28 bg-slate-200/60 rounded" />
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="h-2.5 w-14 bg-slate-200/90 rounded px-3 mb-2.5 ml-3 animate-pulse" />
        <div className="space-y-1">
          {["w-16", "w-20", "w-28", "w-22"].map((w, i) => (
            <div key={i} className="h-10 rounded-xl flex items-center px-3.5 gap-3 animate-pulse">
              <div className="w-4 h-4 rounded bg-slate-200/70 shrink-0" />
              <div className={cn("h-3.5 bg-slate-200/60 rounded", w)} />
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="h-2.5 w-20 bg-slate-200/90 rounded px-3 mb-2.5 ml-3 animate-pulse" />
        <div className="space-y-1">
          {["w-16", "w-24", "w-14", "w-26"].map((w, i) => (
            <div key={i} className="h-10 rounded-xl flex items-center px-3.5 gap-3 animate-pulse">
              <div className="w-4 h-4 rounded bg-slate-200/70 shrink-0" />
              <div className={cn("h-3.5 bg-slate-200/60 rounded", w)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DocsSidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const mounted = useMounted();
  const [query, setQuery] = useState("");
  const tr = (key: string, fallback: string) => (mounted ? t(key, fallback) : fallback);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results: { item: NavItem; sectionLabel: string }[] = [];
    for (const sec of NAV_SECTIONS) {
      for (const item of sec.items) {
        const localized = tr(`ds.nav.${item.id}`, item.label);
        if (
          localized.toLowerCase().includes(q) ||
          item.label.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q)
        ) {
          results.push({ item, sectionLabel: sec.label });
        }
      }
    }
    return results;
  }, [query, mounted, t]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-50 w-67.5 bg-[#F4F5F7] dark:bg-[#0e0d12] flex flex-col px-5 py-6 duration-300 lg:static lg:translate-x-0 lg:z-auto shrink-0 overflow-y-auto select-none",
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        )}
        aria-label="Sidebar Navigation"
      >
        <div className="flex items-center justify-between mb-6 px-1">
          <Link href="/" onClick={onClose}>
            <SidebarLogo />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700 dark:text-[#9ea0b0] dark:hover:text-[#ececf1] rounded-lg hover:bg-slate-200/50 dark:hover:bg-[#201f28]"
            aria-label="Tutup menu navigasi"
          >
            <X size={18} />
          </button>
        </div>

        <div className="lg:hidden flex items-center justify-between mb-4 pb-3 border-b border-slate-200/70 dark:border-[#2e2d3b] px-0.5">
          <div className="flex items-center gap-2">
            <ThemeToggle size="sm" />
          </div>
          <div className="flex items-center gap-2" />
        </div>

        <div className="relative mb-5">
          {mounted ? (
            <div className="bg-white dark:bg-[#1a1922] border border-slate-200/90 dark:border-[#2e2d3b] rounded-full px-4 py-2.5 flex items-center gap-2.5 shadow-2xs">
              <Search size={15} className="text-slate-400 dark:text-[#9ea0b0] shrink-0" />
              <input
                type="search"
                placeholder={t("ds.search_placeholder", "Cari halaman atau komponen...")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="text-sm text-slate-800 dark:text-[#ececf1] placeholder-slate-400 dark:placeholder-[#6f6e80] outline-none w-full bg-transparent"
                aria-label="Cari halaman"
              />
            </div>
          ) : (
            <div
              className="bg-white dark:bg-[#1a1922] border border-slate-200/90 dark:border-[#2e2d3b] rounded-full px-4 py-2.5 flex items-center gap-2.5 animate-pulse select-none"
              aria-hidden="true"
            >
              <div className="w-3.5 h-3.5 rounded bg-slate-200/80 dark:bg-[#272633] shrink-0" />
              <div className="h-4 w-28 bg-slate-200/60 dark:bg-[#272633] rounded" />
            </div>
          )}
        </div>

        {query.trim() ? (
          <div className="flex-1 overflow-y-auto space-y-1">
            {searchResults.length === 0 ? (
              <p className="text-xs text-slate-400 dark:text-[#9ea0b0] text-center py-6">
                {tr("ds.search_no_results", "Tidak ada hasil ditemukan")}
              </p>
            ) : (
              searchResults.map(({ item, sectionLabel }) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setQuery("");
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-[#ececf1] hover:bg-white dark:hover:bg-[#201f28] hover:text-slate-900 dark:hover:text-white text-left transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0 truncate">
                    <NavIcon iconType={item.iconType} isActive={false} />
                    <span className="truncate">
                      <span className="text-[10px] text-slate-400 dark:text-[#9ea0b0] uppercase mr-1">
                        {tr(`ds.sections.${sectionLabel.toLowerCase()}`, sectionLabel)} ·
                      </span>
                      {tr(`ds.nav.${item.id}`, item.label)}
                    </span>
                  </div>
                  {item.pill && (
                    <span className="px-1.5 py-0.5 text-[9px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 rounded shrink-0">
                      {item.pill}
                    </span>
                  )}
                </Link>
              ))
            )}
          </div>
        ) : mounted ? (
          <nav className="flex-1 overflow-y-auto space-y-6 pr-1 custom-scrollbar" aria-label="Menu Dokumentasi">
            {NAV_SECTIONS.map((sec) => (
              <div key={sec.label}>
                <p className="text-[11px] font-bold text-slate-400 dark:text-[#888799] tracking-wider uppercase px-3 mb-2">
                  {tr(`ds.sections.${sec.label.toLowerCase()}`, sec.label)}
                </p>
                <div className="space-y-1">
                  {sec.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm text-left group transition-all",
                          isActive
                            ? "font-semibold text-[#00A896] dark:text-[#14b8a6] bg-white dark:bg-[#201f28] shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
                            : "font-medium text-slate-600 dark:text-[#9ea0b0] hover:text-slate-900 dark:hover:text-[#ececf1] hover:bg-white/60 dark:hover:bg-[#1a1922]"
                        )}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <NavIcon iconType={item.iconType} isActive={isActive} />
                          <span className="truncate">{tr(`ds.nav.${item.id}`, item.label)}</span>
                        </div>
                        {item.pill && (
                          <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 rounded-md shrink-0">
                            {item.pill}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="pt-5 mt-auto border-t border-slate-200/60 dark:border-[#2e2d3b]/60 select-none">
              <p className="text-[11px] text-slate-400 dark:text-[#888799] font-medium tracking-tight">
                v1.0.1 · TTDK Kementerian Kesehatan RI
              </p>
            </div>
          </nav>
        ) : (
          <SidebarSkeleton />
        )}
      </aside>
    </>
  );
}

function DocsHeader({
  onOpenSidebar,
  activeItem,
}: {
  onOpenSidebar: () => void;
  activeItem: NavItem | null;
}) {
  const { t } = useTranslation();
  const mounted = useMounted();
  const tr = (key: string, fallback: string) => (mounted ? t(key, fallback) : fallback);

  return (
    <header className="h-16 border-b border-slate-100 dark:border-[#2e2d3b] px-4 sm:px-8 flex items-center justify-between shrink-0 bg-white dark:bg-[#18171e] sticky top-0 z-20">
      <div className="flex items-center min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="lg:hidden border border-slate-200 dark:border-[#2e2d3b] rounded-xl p-2 text-slate-800 dark:text-[#ececf1] bg-white dark:bg-[#201f28] hover:bg-slate-50 dark:hover:bg-[#272633] flex items-center justify-center mr-3 shrink-0"
          aria-label="Buka menu navigasi"
        >
          <Menu size={18} />
        </button>
        {mounted ? (
          <nav className="flex items-center text-sm truncate" aria-label="Breadcrumb">
            <span className="text-slate-500 dark:text-[#888799] font-normal">
              {activeItem
                ? tr(`ds.categories.${activeItem.category}`, activeItem.category)
                : tr("ds.categories.Fondasi", "Fondasi")}
            </span>
            <span className="text-slate-300 dark:text-[#555466] mx-2.5">/</span>
            <span className="text-slate-900 dark:text-[#ececf1] font-semibold truncate">
              {activeItem
                ? tr(`ds.nav.${activeItem.id}`, activeItem.label)
                : tr("ds.landing.nav_docs", "Dokumentasi")}
            </span>
          </nav>
        ) : (
          <div className="flex items-center text-sm animate-pulse" aria-hidden="true">
            <div className="h-4 w-16 bg-slate-200/80 dark:bg-[#272633] rounded" />
            <span className="text-slate-300 dark:text-[#555466] mx-2.5">/</span>
            <div className="h-4 w-28 bg-slate-200/80 dark:bg-[#272633] rounded" />
          </div>
        )}
      </div>
      <div className="hidden lg:flex items-center gap-2.5 shrink-0 ml-4">
        <ThemeToggle />
      </div>
    </header>
  );
}

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const mounted = useMounted();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const activeItem = ALL_NAV_ITEMS.find((item) => item.href === pathname) || null;

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [pathname]);

  const footerCredits = "Design System - TTDK Kementerian Kesehatan RI";

  return (
    <I18nextProvider i18n={i18n}>
      <div className="fixed inset-0 z-100 flex bg-[#F4F5F7] dark:bg-[#0e0d12] font-sans antialiased text-slate-800 dark:text-[#ececf1] overflow-hidden">
        <DocsSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-white dark:bg-[#18171e] lg:rounded-[18px] lg:shadow-sm lg:m-4 lg:border lg:border-slate-200/40 lg:dark:border-[#2e2d3b]">
          <DocsHeader onOpenSidebar={() => setSidebarOpen(true)} activeItem={activeItem} />
          <main
            ref={mainRef}
            className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8 custom-scrollbar"
            id="main-docs-content"
            tabIndex={-1}
          >
            <div className="w-full">
              {children}
              <div className="mt-4 pt-8 border-t border-slate-200 dark:border-[#2e2d3b] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#888799]">
                <span>
                  {mounted ? t("ds.footer.credits", footerCredits) : footerCredits}
                </span>
              </div>
            </div>
          </main>
        </div>
        <Toaster position="bottom-right" richColors closeButton={false} duration={3500} visibleToasts={4} />
      </div>
    </I18nextProvider>
  );
}

export default DocsShell;
