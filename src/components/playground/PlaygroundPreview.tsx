"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, ShieldAlert } from "lucide-react";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Banner,
  Breadcrumb,
  Button,
  Calendar,
  Card,
  Checkbox,
  Chip,
  Dropdown,
  Flex,
  FlexItem,
  Grid,
  GridItem,
  Input,
  InputNumber,
  Modal,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationFirst,
  PaginationLast,
  PaginationEllipsis,
  Popover,
  Radio,
  Selectbox,
  Sonner,
  Toaster,
  toast,
  Table,
  DataTable,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  TableEmpty,
  Tabs,
  Text,
  Textarea,
  Tooltip,
} from "@ttdk-design-system/library-react";
import BottomSheet from "@ttdk-design-system/library-react/webview/bottomsheet";

import "@ttdk-design-system/library-react/web/accordion/accordion.css";
import "@ttdk-design-system/library-react/web/alert/alert.css";
import "@ttdk-design-system/library-react/web/avatar/avatar.css";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import "@ttdk-design-system/library-react/web/banner/banner.css";
import "@ttdk-design-system/library-react/webview/bottomsheet/bottomsheet.css";
import "@ttdk-design-system/library-react/web/breadcrumb/breadcrumb.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import "@ttdk-design-system/library-react/web/calendar/calendar.css";
import "@ttdk-design-system/library-react/web/card/card.css";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import "@ttdk-design-system/library-react/web/chip/chip.css";
import "@ttdk-design-system/library-react/web/dropdown/dropdown.css";
import "@ttdk-design-system/library-react/web/flex/flex.css";
import "@ttdk-design-system/library-react/web/grid/grid.css";
import "@ttdk-design-system/library-react/web/input/input.css";
import "@ttdk-design-system/library-react/web/input-number/input-number.css";
import "@ttdk-design-system/library-react/web/modal/modal.css";
import "@ttdk-design-system/library-react/web/pagination/pagination.css";
import "@ttdk-design-system/library-react/web/popover/popover.css";
import "@ttdk-design-system/library-react/web/radio/radio.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import "@ttdk-design-system/library-react/web/sonner/sonner.css";
import "@ttdk-design-system/library-react/web/table/table.css";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import "@ttdk-design-system/library-react/web/text/text.css";
import "@ttdk-design-system/library-react/web/textarea/textarea.css";
import "@ttdk-design-system/library-react/web/tooltip/tooltip.css";

import { compilePlaygroundCode, PlaygroundSecurityError } from "@/lib/playground/sandbox";

const TTDK_SCOPE: Record<string, unknown> = {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Banner,
  BottomSheet,
  Breadcrumb,
  Button,
  Calendar,
  Card,
  Checkbox,
  Chip,
  Dropdown,
  DropdownMenu: Dropdown,
  Flex,
  FlexItem,
  Grid,
  GridItem,
  Input,
  InputNumber,
  Modal,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationFirst,
  PaginationLast,
  PaginationEllipsis,
  Popover,
  Radio,
  Selectbox,
  Sonner,
  Toaster,
  toast,
  Table,
  DataTable,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  TableEmpty,
  Tabs,
  Text,
  Textarea,
  Tooltip,
};

const SANDBOX_HTML = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none';" />
  <style data-sandbox-base="true">
    html, body {
      margin: 0;
      padding: 0;
      background: transparent !important;
      min-height: 100%;
    }
    #playground-root {
      padding: 24px;
      box-sizing: border-box;
      width: 100%;
      min-height: 100%;
    }
  </style>
</head>
<body>
  <div id="playground-root"></div>
</body>
</html>`;

function IframeSandbox({
  isDark,
  children,
}: {
  isDark: boolean;
  children: React.ReactNode;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [mountNode, setMountNode] = useState<HTMLElement | null>(null);
  const [height, setHeight] = useState(540);

  const syncStyles = useCallback((doc: Document) => {
    doc.head.querySelectorAll("[data-cloned-style='true']").forEach((el) => el.remove());
    document.head.querySelectorAll('link[rel="stylesheet"], style').forEach((node) => {
      if (node.tagName === "LINK") {
        const link = node as HTMLLinkElement;
        if (!link.href) return;
        const cloned = doc.createElement("link");
        cloned.rel = "stylesheet";
        cloned.href = link.href;
        cloned.setAttribute("data-cloned-style", "true");
        doc.head.appendChild(cloned);
      } else if (node.tagName === "STYLE") {
        const cloned = doc.createElement("style");
        cloned.textContent = node.textContent;
        cloned.setAttribute("data-cloned-style", "true");
        doc.head.appendChild(cloned);
      }
    });
  }, []);

  const syncTheme = useCallback(
    (doc: Document) => {
      const parentHtml = document.documentElement;
      doc.documentElement.className = parentHtml.className;
      doc.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
      doc.documentElement.style.colorScheme = isDark ? "dark" : "light";
      doc.body.className = isDark
        ? "antialiased text-[#ececf1]"
        : "antialiased text-slate-900";
    },
    [isDark]
  );

  const handleLoad = useCallback(() => {
    const doc = iframeRef.current?.contentDocument;
    if (!doc) return;
    const root = doc.getElementById("playground-root");
    if (root) {
      syncStyles(doc);
      syncTheme(doc);
      setMountNode((prev) => (prev === root ? prev : root));
    }
  }, [syncStyles, syncTheme]);

  useEffect(() => {
    const doc = iframeRef.current?.contentDocument;
    if (doc?.readyState === "complete" && doc.getElementById("playground-root")) {
      handleLoad();
    }
  }, [handleLoad]);

  useEffect(() => {
    const doc = iframeRef.current?.contentDocument;
    if (doc && mountNode) {
      syncTheme(doc);
    }
  }, [isDark, mountNode, syncTheme]);

  useEffect(() => {
    const doc = iframeRef.current?.contentDocument;
    if (!doc || !mountNode) return;
    const obs = new MutationObserver((mutations) => {
      const hasNewStyle = mutations.some((m) =>
        Array.from(m.addedNodes).some(
          (n) =>
            n.nodeType === 1 &&
            ((n as Element).tagName === "STYLE" ||
              ((n as Element).tagName === "LINK" &&
                (n as HTMLLinkElement).rel === "stylesheet"))
        )
      );
      if (hasNewStyle) syncStyles(doc);
    });
    obs.observe(document.head, { childList: true });
    return () => obs.disconnect();
  }, [mountNode, syncStyles]);

  useEffect(() => {
    if (!mountNode) return;
    const updateHeight = () => {
      setHeight(Math.max(540, Math.ceil(mountNode.scrollHeight + 16)));
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(mountNode);
    return () => ro.disconnect();
  }, [mountNode]);

  return (
    <div className="relative w-full">
      <iframe
        ref={iframeRef}
        title="Playground Preview Sandbox"
        sandbox="allow-same-origin"
        srcDoc={SANDBOX_HTML}
        onLoad={handleLoad}
        className="w-full border-0 block bg-transparent"
        style={{ height: `${height}px`, minHeight: "540px" }}
      />
      {mountNode ? createPortal(children, mountNode) : null}
    </div>
  );
}

interface ErrorBoundaryProps {
  resetKey: string;
  fallback: (error: Error) => React.ReactNode;
  children: React.ReactNode;
}

class PlaygroundErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  { hasError: boolean; error: Error | null }
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.warn("Playground Render Error:", error.message, info);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return this.props.fallback(this.state.error);
    }
    return this.props.children;
  }
}

function ErrorBanner({
  error,
  defaultTitle,
  tone,
}: {
  error: Error;
  defaultTitle: string;
  tone: "compile" | "runtime";
}) {
  if (error instanceof PlaygroundSecurityError || error.name === "PlaygroundSecurityError") {
    return (
      <div
        role="alert"
        className="p-4 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300 font-mono text-xs mb-4"
      >
        <div className="flex items-center gap-2 font-bold mb-1.5 text-sm">
          <ShieldAlert size={16} aria-hidden="true" />
          <span>Diblokir oleh Kebijakan Keamanan Playground</span>
        </div>
        <pre className="whitespace-pre-wrap overflow-auto max-h-40 font-mono">
          {error.message}
        </pre>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className={`p-4 rounded-xl border font-mono text-xs mb-4 ${
        tone === "compile"
          ? "border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-400"
          : "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400"
      }`}
    >
      <div className="flex items-center gap-2 font-bold mb-1.5 text-sm">
        <AlertTriangle size={16} aria-hidden="true" />
        <span>{defaultTitle}</span>
      </div>
      <pre className="whitespace-pre-wrap overflow-auto max-h-40 font-mono">
        {error.message}
      </pre>
    </div>
  );
}

export default function PlaygroundPreview({
  code,
  isDark,
}: {
  code: string;
  isDark: boolean;
}) {
  const [debouncedCode, setDebouncedCode] = useState(code);
  const [runtimeErrState, setRuntimeErrState] = useState<{
    code: string;
    error: Error;
  } | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedCode(code), 150);
    return () => clearTimeout(t);
  }, [code]);

  const activeRuntimeError =
    runtimeErrState?.code === debouncedCode ? runtimeErrState.error : null;

  const { Component, compileError } = useMemo(() => {
    try {
      const comp = compilePlaygroundCode(debouncedCode, TTDK_SCOPE, {
        onRuntimeError: (error) =>
          setRuntimeErrState({ code: debouncedCode, error }),
        renderRuntimeError: (error) => (
          <ErrorBanner error={error} defaultTitle="Runtime Error" tone="runtime" />
        ),
      });
      return { Component: comp, compileError: null as Error | null };
    } catch (err) {
      return {
        Component: null,
        compileError: err instanceof Error ? err : new Error(String(err)),
      };
    }
  }, [debouncedCode]);

  if (compileError) {
    return (
      <div className="relative w-full h-full min-h-145 p-6 flex flex-col justify-start">
        <ErrorBanner error={compileError} defaultTitle="Kompilasi Error" tone="compile" />
      </div>
    );
  }

  if (Component) {
    return (
      <IframeSandbox isDark={isDark}>
        <PlaygroundErrorBoundary
          resetKey={debouncedCode}
          fallback={(error) => (
            <ErrorBanner error={error} defaultTitle="Runtime Error" tone="runtime" />
          )}
        >
          <div className="w-full">
            {activeRuntimeError && (
              <ErrorBanner
                error={activeRuntimeError}
                defaultTitle="Runtime Error"
                tone="runtime"
              />
            )}
            <Component key={debouncedCode} />
          </div>
        </PlaygroundErrorBoundary>
      </IframeSandbox>
    );
  }

  return (
    <div className="relative w-full h-full min-h-145 p-6 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
      <span>Komponen tidak mengembalikan elemen JSX.</span>
    </div>
  );
}
