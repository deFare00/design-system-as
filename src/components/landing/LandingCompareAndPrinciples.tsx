"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { LandingLang } from "@/lib/i18n/landing-dict";

export function LandingThemeCompare({
  dict,
  compareWrapRef,
  compareStageRef,
  comparePos,
  isDraggingCompare,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onKeyDown,
  clipInsetRight,
  stageWidth,
}: {
  dict: Record<string, string>;
  compareWrapRef: React.RefObject<HTMLDivElement | null>;
  compareStageRef: React.RefObject<HTMLDivElement | null>;
  comparePos: number;
  isDraggingCompare: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerUp: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  clipInsetRight: number;
  stageWidth: number;
}) {
  return (
    <section className="mode" id="tema">
      <div
        className="dots"
        style={
          {
            "--cx": "90%",
            "--cy": "20%",
            "--sx": "130%",
            "--sy": "140%",
            "--a": 0.25,
          } as React.CSSProperties
        }
        aria-hidden="true"
      />
      <div className="wrap mode__inner">
        <div className="head">
          <h2 className="h2" data-reveal="true">
            {dict["mode.title"]}
          </h2>
          <p className="head__body" data-reveal="true" style={{ "--d": "80ms" } as React.CSSProperties}>
            {dict["mode.body"]}
          </p>
        </div>

        <div className="compare-wrap" ref={compareWrapRef} data-reveal="rise">
          <div
            className={`compare ${isDraggingCompare ? "is-dragging" : ""}`}
            ref={compareStageRef}
            data-compare="true"
            data-stage="true"
            data-w="1312"
            data-h="629"
            data-w-m="350"
            data-h-m="600"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div className="stage__inner">
              <div className="compare__layer compare__layer--dark">
                <img
                  className="cmp-web"
                  draggable={false}
                  src="/design-system/images/ssds/mock-web-dark.webp"
                  alt=""
                  width={1000}
                  height={629}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  className="cmp-phone"
                  draggable={false}
                  src="/design-system/images/ssds/mock-mobile-dark.webp"
                  alt=""
                  width={300}
                  height={709}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div
                className="compare__layer compare__layer--light"
                style={{ clipPath: `inset(0 ${clipInsetRight}px 0 0)` }}
                suppressHydrationWarning
              >
                <img
                  className="cmp-web"
                  draggable={false}
                  src="/design-system/images/ssds/mock-web-light.webp"
                  alt=""
                  width={1000}
                  height={629}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  className="cmp-phone"
                  draggable={false}
                  src="/design-system/images/ssds/mock-mobile-light.webp"
                  alt=""
                  width={300}
                  height={709}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div
                className="compare__divider"
                style={{ transform: `translateX(${comparePos.toFixed(1)}px)` }}
                aria-hidden="true"
                suppressHydrationWarning
              />

              <div
                className="compare__handle"
                role="slider"
                tabIndex={0}
                aria-label={dict["aria.compare"]}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round((comparePos / stageWidth) * 100)}
                style={{ transform: `translateX(${comparePos.toFixed(1)}px)` }}
                onKeyDown={onKeyDown}
                suppressHydrationWarning
              >
                <span className="compare__knob">
                  <svg className="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 8l-4 4l4 4" />
                    <path d="M17 8l4 4l-4 4" />
                    <path d="M3 12l18 0" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const GLYPHS: Array<{
  delay?: string;
  titleKey: string;
  descKey: string;
  off: [number, number, number][];
  on: [number, number, number][];
}> = [
  {
    titleKey: "pr.1t",
    descKey: "pr.1d",
    off: [
      [5, 5, 40], [15, 5, 80], [55, 5, 240], [65, 5, 280],
      [5, 15, 80], [15, 15, 120], [55, 15, 280], [65, 15, 320],
      [5, 25, 120], [15, 25, 160], [25, 25, 200], [45, 25, 280], [55, 25, 320], [65, 25, 360],
      [5, 35, 160], [65, 35, 400],
      [5, 45, 200], [15, 45, 240], [25, 45, 280], [45, 45, 360], [55, 45, 400], [65, 45, 440],
      [5, 55, 240], [15, 55, 280], [35, 55, 360], [55, 55, 440], [65, 55, 480],
      [5, 65, 280], [25, 65, 360], [35, 65, 400], [45, 65, 440], [65, 65, 520],
    ],
    on: [
      [25, 5, 120], [35, 5, 160], [45, 5, 200],
      [25, 15, 160], [35, 15, 200], [45, 15, 240],
      [35, 25, 240],
      [15, 35, 200], [25, 35, 240], [35, 35, 280], [45, 35, 320], [55, 35, 360],
      [35, 45, 320],
      [25, 55, 320], [45, 55, 400],
      [15, 65, 320], [55, 65, 480],
    ],
  },
  {
    delay: "120ms",
    titleKey: "pr.2t",
    descKey: "pr.2d",
    off: [
      [25, 5, 120], [45, 5, 200],
      [25, 15, 160], [45, 15, 240],
      [5, 25, 120], [15, 25, 160], [25, 25, 200], [35, 25, 240], [45, 25, 280], [55, 25, 320], [65, 25, 360],
      [25, 35, 240], [45, 35, 320],
      [25, 45, 280], [45, 45, 360],
      [5, 55, 240], [15, 55, 280], [25, 55, 320], [35, 55, 360], [45, 55, 400], [55, 55, 440], [65, 55, 480],
      [25, 65, 360], [45, 65, 440],
    ],
    on: [
      [5, 5, 40], [15, 5, 80], [35, 5, 160], [55, 5, 240], [65, 5, 280],
      [5, 15, 80], [15, 15, 120], [35, 15, 200], [55, 15, 280], [65, 15, 320],
      [5, 35, 160], [15, 35, 200], [35, 35, 280], [55, 35, 360], [65, 35, 400],
      [5, 45, 200], [15, 45, 240], [35, 45, 320], [55, 45, 400], [65, 45, 440],
      [5, 65, 280], [15, 65, 320], [35, 65, 400], [55, 65, 480], [65, 65, 520],
    ],
  },
  {
    delay: "240ms",
    titleKey: "pr.3t",
    descKey: "pr.3d",
    off: [
      [5, 5, 40], [35, 5, 160], [65, 5, 280],
      [5, 45, 200], [65, 45, 440],
      [5, 55, 240], [15, 55, 280], [55, 55, 440], [65, 55, 480],
      [5, 65, 280], [15, 65, 320], [25, 65, 360], [45, 65, 440], [55, 65, 480], [65, 65, 520],
    ],
    on: [
      [15, 5, 80], [25, 5, 120], [45, 5, 200], [55, 5, 240],
      [5, 15, 80], [15, 15, 120], [25, 15, 160], [35, 15, 200], [45, 15, 240], [55, 15, 280], [65, 15, 320],
      [5, 25, 120], [15, 25, 160], [25, 25, 200], [35, 25, 240], [45, 25, 280], [55, 25, 320], [65, 25, 360],
      [5, 35, 160], [15, 35, 200], [25, 35, 240], [35, 35, 280], [45, 35, 320], [55, 35, 360], [65, 35, 400],
      [15, 45, 240], [25, 45, 280], [35, 45, 320], [45, 45, 360], [55, 45, 400],
      [25, 55, 320], [35, 55, 360], [45, 55, 400],
      [35, 65, 400],
    ],
  },
];

export function LandingPrinciples({ dict }: { dict: Record<string, string> }) {
  return (
    <section className="principles" id="prinsip">
      <div
        className="dots dots--20"
        style={
          {
            "--cx": "90%",
            "--cy": "90%",
            "--sx": "120%",
            "--sy": "180%",
            "--a": 0.28,
          } as React.CSSProperties
        }
        aria-hidden="true"
      />
      <div className="wrap principles__inner">
        <div className="head">
          <h2 className="h2" data-reveal="true">
            {dict["pr.title"]}
          </h2>
          <p
            className="head__body head__body--380"
            data-reveal="true"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            {dict["pr.body"]}
          </p>
        </div>

        <div className="plist">
          {GLYPHS.map((g, idx) => (
            <article
              key={idx}
              className="pitem"
              data-reveal-group="true"
              style={g.delay ? ({ "--d": g.delay } as React.CSSProperties) : undefined}
            >
              <svg className="glyph" viewBox="0 0 70 70" width="70" height="70" aria-hidden="true">
                <g className="glyph__off">
                  {g.off.map(([cx, cy, dd], i) => (
                    <circle
                      key={i}
                      cx={cx.toFixed(1)}
                      cy={cy.toFixed(1)}
                      r="1.3"
                      style={{ "--dd": `${dd}ms` } as React.CSSProperties}
                    />
                  ))}
                </g>
                <g className="glyph__on">
                  {g.on.map(([cx, cy, dd], i) => (
                    <circle
                      key={i}
                      cx={cx.toFixed(1)}
                      cy={cy.toFixed(1)}
                      r="3.4"
                      style={{ "--dd": `${dd}ms` } as React.CSSProperties}
                    />
                  ))}
                </g>
              </svg>
              <span className="dot-rule" aria-hidden="true" />
              <h3 className="pitem__title">{dict[g.titleKey]}</h3>
              <p className="pitem__desc">{dict[g.descKey]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Framework = "react" | "vue" | "svelte";

export function LandingInstall({
  dict,
  lang,
}: {
  dict: Record<string, string>;
  lang: LandingLang;
}) {
  const [fw, setFw] = useState<Framework>("react");
  const [copied, setCopied] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLSpanElement>(null);

  const moveInk = useCallback((el: HTMLElement | null) => {
    if (!el || !inkRef.current) return;
    const parentRect = el.parentElement?.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    if (parentRect) {
      inkRef.current.style.transform = `translateX(${rect.left - parentRect.left}px) scaleX(${
        rect.width / 10
      })`;
    }
  }, []);

  useEffect(() => {
    moveInk(tabsRef.current?.querySelector<HTMLElement>(`[data-fw="${fw}"]`) || null);
  }, [fw, moveInk]);

  const getPkg = (f: Framework) =>
    f === "vue"
      ? "@ttdk-design-system/library-vue"
      : f === "svelte"
      ? "@ttdk-design-system/library-svelte"
      : "@ttdk-design-system/library-react";

  const getImportPath = (f: Framework) =>
    f === "vue"
      ? "@ttdk-design-system/library-vue/web/button"
      : f === "svelte"
      ? "@ttdk-design-system/library-svelte/web/button"
      : "@ttdk-design-system/library-react/web/button";

  const labelText = lang === "en" ? "Sign up" : "Daftar";
  const pkgName = getPkg(fw);
  const impPath = getImportPath(fw);

  const cmdLine = [
    { cls: "c-mute", text: "$ " },
    { cls: "", text: "npm i " },
    { cls: "c-str", text: pkgName },
  ];
  const commentLine = [{ cls: "c-mute", text: "// fill: var(--action-primary) → #0D6B67" }];

  const lines =
    fw === "vue"
      ? [
          cmdLine,
          [],
          [{ cls: "", text: "<script setup>" }],
          [
            { cls: "c-kw", text: "import " },
            { cls: "", text: "Button " },
            { cls: "c-kw", text: "from " },
            { cls: "c-str", text: `'${impPath}'` },
            { cls: "", text: ";" },
          ],
          [{ cls: "", text: "</script>" }],
          [],
          [
            { cls: "", text: "<Button " },
            { cls: "c-kw", text: "variant" },
            { cls: "", text: "=" },
            { cls: "c-str", text: '"primary"' },
            { cls: "", text: ">" },
            { cls: "c-txt", text: labelText },
            { cls: "", text: "</Button>" },
          ],
          commentLine,
        ]
      : fw === "svelte"
      ? [
          cmdLine,
          [],
          [{ cls: "", text: "<script>" }],
          [
            { cls: "c-kw", text: "  import " },
            { cls: "", text: "Button " },
            { cls: "c-kw", text: "from " },
            { cls: "c-str", text: `'${impPath}'` },
            { cls: "", text: ";" },
          ],
          [{ cls: "", text: "</script>" }],
          [],
          [
            { cls: "", text: "<Button " },
            { cls: "c-kw", text: "variant" },
            { cls: "", text: "=" },
            { cls: "c-str", text: '"primary"' },
            { cls: "", text: ">" },
            { cls: "c-txt", text: labelText },
            { cls: "", text: "</Button>" },
          ],
          commentLine,
        ]
      : [
          cmdLine,
          [],
          [
            { cls: "c-kw", text: "import " },
            { cls: "", text: "Button " },
            { cls: "c-kw", text: "from " },
            { cls: "c-str", text: `'${impPath}'` },
            { cls: "", text: ";" },
          ],
          [],
          [
            { cls: "c-kw", text: "export default function " },
            { cls: "", text: "App() {" },
          ],
          [
            { cls: "c-kw", text: "  return " },
            { cls: "", text: "<Button " },
            { cls: "c-kw", text: "variant" },
            { cls: "", text: "=" },
            { cls: "c-str", text: '"primary"' },
            { cls: "", text: ">" },
            { cls: "c-txt", text: labelText },
            { cls: "", text: "</Button>;" },
          ],
          [{ cls: "", text: "}" }],
          commentLine,
        ];

  return (
    <section className="install" id="pasang">
      <div
        className="dots"
        style={
          {
            "--cx": "20%",
            "--cy": "80%",
            "--sx": "120%",
            "--sy": "180%",
            "--a": 0.3,
          } as React.CSSProperties
        }
        aria-hidden="true"
      />
      <div className="wrap install__inner">
        <div className="install__text">
          <h2 className="h2" data-reveal="true">
            {dict["in.title"]}
          </h2>
          <p
            className="install__body"
            data-reveal="true"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            {dict["in.body"]}
          </p>
        </div>

        <div className="code" data-reveal="rise">
          <div className="code__tabs" role="tablist" aria-label="Framework" ref={tabsRef}>
            <button
              type="button"
              role="tab"
              className="code__tab"
              id="tab-react"
              aria-selected={fw === "react"}
              aria-controls="code-panel"
              data-fw="react"
              onClick={(e) => {
                setFw("react");
                moveInk(e.currentTarget);
              }}
            >
              <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6.306 8.711c-2.602 .723 -4.306 1.926 -4.306 3.289c0 2.21 4.477 4 10 4c.773 0 1.526 -.035 2.248 -.102" />
                <path d="M17.692 15.289c2.603 -.722 4.308 -1.926 4.308 -3.289c0 -2.21 -4.477 -4 -10 -4c-.773 0 -1.526 .035 -2.25 .102" />
                <path d="M6.305 15.287c-.676 2.615 -.485 4.693 .695 5.373c1.913 1.105 5.703 -1.877 8.464 -6.66c.387 -.67 .733 -1.339 1.036 -2" />
                <path d="M17.694 8.716c.677 -2.616 .487 -4.696 -.694 -5.376c-1.913 -1.105 -5.703 1.877 -8.464 6.66c-.387 .67 -.733 1.34 -1.037 2" />
                <path d="M12 5.424c-1.925 -1.892 -3.82 -2.766 -5 -2.084c-1.913 1.104 -1.226 5.877 1.536 10.66c.386 .67 .793 1.304 1.212 1.896" />
                <path d="M12 18.574c1.926 1.893 3.821 2.768 5 2.086c1.913 -1.104 1.226 -5.877 -1.536 -10.66c-.375 -.65 -.78 -1.283 -1.212 -1.897" />
                <path d="M11.5 12.866a1 1 0 1 0 1 -1.732a1 1 0 0 0 -1 1.732" />
              </svg>
              React
            </button>
            <button
              type="button"
              role="tab"
              className="code__tab"
              id="tab-vue"
              aria-selected={fw === "vue"}
              aria-controls="code-panel"
              data-fw="vue"
              tabIndex={fw === "vue" ? 0 : -1}
              onClick={(e) => {
                setFw("vue");
                moveInk(e.currentTarget);
              }}
            >
              <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16.5 4l-4.5 8l-4.5 -8" />
                <path d="M3 4l9 16l9 -16" />
              </svg>
              Vue
            </button>
            <button
              type="button"
              role="tab"
              className="code__tab"
              id="tab-svelte"
              aria-selected={fw === "svelte"}
              aria-controls="code-panel"
              data-fw="svelte"
              tabIndex={fw === "svelte" ? 0 : -1}
              onClick={(e) => {
                setFw("svelte");
                moveInk(e.currentTarget);
              }}
            >
              <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 8l-5 3l.821 -.495c1.86 -1.15 4.412 -.49 5.574 1.352a3.91 3.91 0 0 1 -1.264 5.42l-5.053 3.126c-1.86 1.151 -4.312 .591 -5.474 -1.251a3.91 3.91 0 0 1 1.263 -5.42l.26 -.16" />
                <path d="M8 17l5 -3l-.822 .496c-1.86 1.151 -4.411 .491 -5.574 -1.351a3.91 3.91 0 0 1 1.264 -5.42l5.054 -3.127c1.86 -1.15 4.311 -.59 5.474 1.252a3.91 3.91 0 0 1 -1.264 5.42l-.26 .16" />
              </svg>
              Svelte
            </button>
            <span className="code__ink" ref={inkRef} aria-hidden="true" />
          </div>

          <div className="code__panel" id="code-panel" role="tabpanel" tabIndex={0}>
            <pre className="code__pre">
              <code id="codeBody">
                {lines.map((line, i) => (
                  <span key={i} className="ln" style={{ "--i": i } as React.CSSProperties}>
                    {line.length === 0
                      ? " "
                      : line.map((seg, j) => (
                          <span key={j} className={seg.cls}>
                            {seg.text}
                          </span>
                        ))}
                  </span>
                ))}
              </code>
            </pre>

            <button
              type="button"
              className={`code__copy ${copied ? "is-done" : ""}`}
              id="copyBtn"
              onClick={() => {
                const cmd = `npm i ${getPkg(fw)}`;
                navigator.clipboard?.writeText(cmd).then(() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1400);
                });
              }}
              aria-label={dict["aria.copy"]}
            >
              <svg className="ic ic-copy" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
              <svg className="ic ic-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
