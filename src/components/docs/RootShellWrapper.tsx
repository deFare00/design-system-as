"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import React from "react";

const DocsShell = dynamic(() => import("./DocsShell"), { ssr: false });

export function RootShellWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (
    !pathname ||
    pathname === "/" ||
    pathname === "/design-system" ||
    pathname === ""
  ) {
    return <>{children}</>;
  }
  return <DocsShell>{children}</DocsShell>;
}

export default RootShellWrapper;
