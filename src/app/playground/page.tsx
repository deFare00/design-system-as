"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { Check, Code2, Copy, Eye, Palette, RotateCcw, Sparkles } from "lucide-react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { PLAYGROUND_PRESETS } from "@/lib/playground/presets";
import { setupMonacoTtdk } from "@/lib/playground/monaco-setup";

const PlaygroundPreview = dynamic(
  () => import("@/components/playground/PlaygroundPreview"),
  { ssr: false }
);

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-155 bg-[#1e1e1e] text-slate-400 font-mono text-xs">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
        <span>Memuat Monaco Editor (VS Code Engine)...</span>
      </div>
    </div>
  ),
});

function subscribeMedia(cb: () => void) {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getMediaSnapshot() {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getServerMediaSnapshot() {
  return true;
}

export default function PlaygroundPage() {
  const [presetId, setPresetId] = useState(PLAYGROUND_PRESETS[0].id);
  const [code, setCode] = useState(PLAYGROUND_PRESETS[0].code);
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mobileTab, setMobileTab] = useState<"code" | "preview">("preview");
  const isDesktop = useSyncExternalStore(
    subscribeMedia,
    getMediaSnapshot,
    getServerMediaSnapshot
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const editorRef = useRef<any>(null);

  const switchMobileTab = (tab: "code" | "preview") => {
    setMobileTab(tab);
    if (tab === "code") {
      setTimeout(() => {
        editorRef.current?.layout();
      }, 50);
    }
  };

  useEffect(() => {
    const syncDark = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    syncDark();
    const obs = new MutationObserver(syncDark);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      setIsDark(detail === "dark");
    };
    window.addEventListener("ttdk-theme-change", onThemeChange);
    return () => {
      obs.disconnect();
      window.removeEventListener("ttdk-theme-change", onThemeChange);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard failures
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
    setupMonacoTtdk(monaco);
  };

  const editorOptions = {
    fontSize: 13,
    lineNumbers: "on" as const,
    minimap: {
      enabled: false,
      showMarkSectionHeaders: false,
      showRegionSectionHeaders: false,
    },
    scrollBeyondLastLine: false,
    wordWrap: "on" as const,
    automaticLayout: true,
    tabSize: 2,
    suggestOnTriggerCharacters: true,
    quickSuggestions: {
      other: true,
      comments: false,
      strings: true,
    },
    parameterHints: { enabled: true },
    formatOnType: true,
    folding: true,
    padding: { top: 12, bottom: 12 },
    fontFamily: "var(--font-mono, 'JetBrains Mono', 'Fira Code', 'Menlo', monospace)",
    unicodeHighlight: {
      ambiguousCharacters: false,
      invisibleCharacters: false,
      nonBasicASCII: false,
    },
    inlayHints: { enabled: "off" as const },
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="border-b border-slate-200 dark:border-[#2e2d3b] pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#ececf1]">
                Interactive Playground
              </h1>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#888799] leading-relaxed">
              Eksplorasi kode komponen TTDK Design System langsung di browser dengan Monaco Editor (VS Code)
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
            <button
              onClick={handleCopy}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#1a1924] text-slate-700 dark:text-[#ececf1] hover:bg-slate-50 dark:hover:bg-[#232230] transition-colors shadow-sm"
              title="Salin kode saat ini"
            >
              {copied ? <Check size={14} className="text-teal-600" /> : <Copy size={14} />}
              <span>{copied ? "Tersalin!" : "Salin Kode"}</span>
            </button>

            <button
              onClick={() => {
                const found = PLAYGROUND_PRESETS.find((p) => p.id === presetId);
                if (found) setCode(found.code);
              }}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#1a1924] text-slate-700 dark:text-[#ececf1] hover:bg-slate-50 dark:hover:bg-[#232230] transition-colors shadow-sm"
              title="Kembalikan kode ke preset awal"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 dark:text-[#666577] mr-1 uppercase tracking-wider flex items-center gap-1">
            <Sparkles size={13} />
            Preset:
          </span>
          {PLAYGROUND_PRESETS.map((preset) => {
            const active = preset.id === presetId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setPresetId(preset.id);
                  setCode(preset.code);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? "bg-[#00A896] text-white shadow-sm shadow-[#00A896]/30 font-semibold"
                    : "bg-[#f4f4f5] dark:bg-[#27272a] text-slate-600 dark:text-[#a09fae] hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {preset.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-[#2e2d3b] shadow-xl bg-white dark:bg-[#14131b]">
        {isDesktop ? (
          <Group orientation="horizontal" className="min-h-155 w-full">
            <Panel
              defaultSize="50%"
              minSize="20%"
              className="flex flex-col min-h-155 h-155 bg-white dark:bg-[#1e1e1e]"
            >
              <div className="h-10 px-4 border-b border-[#f4f4f5] dark:border-[#27272a] bg-white dark:bg-[#181818] flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1 dark:bg-[#1e1e1e] bg-[#f4f4f5] text-slate-700 dark:text-[#ececf1] text-xs font-mono rounded-t-sm">
                    <span className="text-blue-400 font-bold">TS</span>
                    <span>App.tsx</span>
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <MonacoEditor
                  height="100%"
                  defaultLanguage="typescript"
                  path="App.tsx"
                  value={code}
                  theme={isDark ? "vs-dark" : "vs"}
                  onChange={(val) => setCode(val || "")}
                  onMount={handleMount}
                  options={editorOptions}
                />
              </div>
            </Panel>

            <Separator className="group relative flex items-center justify-center transition-colors select-none bg-slate-100 hover:bg-[#00A896]/15 active:bg-[#00A896]/25 dark:bg-[#18181b] dark:hover:bg-[#00A896]/20 dark:active:bg-[#00A896]/30 border-slate-200 dark:border-[#27272a] w-2.5 cursor-col-resize border-x">
              <div className="z-10 flex items-center justify-center rounded-full bg-slate-300 dark:bg-zinc-600 group-hover:bg-[#00A896] dark:group-hover:bg-[#00A896] transition-colors h-8 w-1" />
            </Separator>

            <Panel
              defaultSize="50%"
              minSize="20%"
              className="flex flex-col min-h-155 h-155 bg-slate-50 dark:bg-[#0f172a]"
            >
              <div className="flex-1 overflow-auto p-4 flex justify-center items-start bg-slate-100/70 dark:bg-[#07060c]">
                <div className="transition-all duration-200 rounded-xl border shadow-lg overflow-hidden bg-white dark:bg-[#14131b] text-slate-900 dark:text-[#ececf1] border-slate-200 dark:border-[#282736] w-full min-h-125">
                  <PlaygroundPreview code={code} isDark={isDark} />
                </div>
              </div>
            </Panel>
          </Group>
        ) : (
          <div className="min-h-155 w-full">
            <div
              className={`flex flex-col min-h-155 h-155 bg-white dark:bg-[#1e1e1e] ${
                mobileTab === "code" ? "flex" : "hidden"
              }`}
            >
              <div className="h-10 px-4 border-b border-[#f4f4f5] dark:border-[#27272a] bg-white dark:bg-[#181818] flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1 dark:bg-[#1e1e1e] bg-[#f4f4f5] text-slate-700 dark:text-[#ececf1] text-xs font-mono rounded-t-sm">
                    <span className="text-blue-400 font-bold">TS</span>
                    <span>App.tsx</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => switchMobileTab("preview")}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#00A896]/10 text-[#00A896] hover:bg-[#00A896]/20 transition-colors"
                >
                  <Eye size={13} />
                  <span>Lihat Preview</span>
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <MonacoEditor
                  height="100%"
                  defaultLanguage="typescript"
                  path="App.tsx"
                  value={code}
                  theme={isDark ? "vs-dark" : "vs"}
                  onChange={(val) => setCode(val || "")}
                  onMount={handleMount}
                  options={editorOptions}
                />
              </div>
            </div>

            <div
              className={`flex flex-col min-h-155 bg-slate-50 dark:bg-[#0f172a] ${
                mobileTab === "preview" ? "flex" : "hidden"
              }`}
            >
              <div className="h-10 px-4 border-b border-slate-200 dark:border-[#282736] bg-slate-50 dark:bg-[#181818] flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#ececf1]">
                  <Eye size={14} className="text-[#00A896]" />
                  <span>Live Preview</span>
                </div>
                <button
                  type="button"
                  onClick={() => switchMobileTab("code")}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-white dark:bg-[#282738] text-slate-700 dark:text-[#ececf1] border border-slate-200 dark:border-[#383748] hover:bg-slate-50 dark:hover:bg-[#323145] transition-colors"
                >
                  <Code2 size={13} className="text-blue-400" />
                  <span>Lihat Kode</span>
                </button>
              </div>
              <div className="flex-1 overflow-auto p-4 flex justify-center items-start bg-slate-100/70 dark:bg-[#07060c]">
                <div className="transition-all duration-200 rounded-xl border shadow-lg overflow-hidden bg-white dark:bg-[#14131b] text-slate-900 dark:text-[#ececf1] border-slate-200 dark:border-[#282736] w-full min-h-125">
                  <PlaygroundPreview code={code} isDark={isDark} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-[#282736] bg-slate-50/70 dark:bg-[#161520]/60">
          <div className="flex items-center gap-2 mb-2 text-slate-900 dark:text-[#ececf1] font-bold text-sm">
            <span className="text-[#00A896]">💡</span>
            <span>Auto Suggestion Props (IntelliSense)</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-[#888799] leading-relaxed">
            Ketik komponen seperti <code>{"<Button "}</code> atau tekan{" "}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-[#2e2d3b] text-[10px]">
              Ctrl+Space
            </kbd>{" "}
            untuk melihat daftar props, varian warna, dan dokumentasinya.
          </p>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 dark:border-[#282736] bg-slate-50/70 dark:bg-[#161520]/60">
          <div className="flex items-center gap-2 mb-2 text-slate-900 dark:text-[#ececf1] font-bold text-sm">
            <span className="text-[#00A896]">⚡</span>
            <span>Instan Tanpa Delay Server</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-[#888799] leading-relaxed">
            Kompilasi TypeScript dan JSX dijalankan langsung di browser Anda dalam ~2ms, tanpa memanggil server eksternal sehingga bebas delay dan tidak pernah blank.
          </p>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 dark:border-[#282736] bg-slate-50/70 dark:bg-[#161520]/60">
          <div className="flex items-center gap-2 mb-2 text-slate-900 dark:text-[#ececf1] font-bold text-sm">
            <Palette size={15} className="text-[#00A896]" />
            <span>Kustomisasi Style Dinamis (ui prop)</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-[#888799] leading-relaxed">
            Eksperimen langsung dengan token, CSS inline, gradien, hover, dan transisi aktif menggunakan prop <code>ui</code> pada komponen SATUSEHAT.
          </p>
        </div>
      </div>
    </div>
  );
}
