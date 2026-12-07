"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import i18n from "@/lib/i18n";
import { LANDING_DICT, type LandingLang } from "@/lib/i18n/landing-dict";
import { LandingNav } from "@/components/landing/LandingNav";
import {
  LandingColorBand,
  LandingFoundations,
  LandingHero,
  LandingShowcase,
} from "@/components/landing/LandingShowcase";
import {
  LandingInstall,
  LandingPrinciples,
  LandingThemeCompare,
} from "@/components/landing/LandingCompareAndPrinciples";
import { LandingProductCarousel } from "@/components/landing/LandingProductCarousel";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function LandingPage() {
  const [lang, setLang] = useState<LandingLang>("id");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTucked, setIsTucked] = useState(false);
  const [showMobileCta, setShowMobileCta] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [comparePos, setComparePos] = useState<number | null>(null);
  const [isDraggingCompare, setIsDraggingCompare] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const navTogglesRef = useRef<HTMLDivElement>(null);
  const navCtaRef = useRef<HTMLDivElement>(null);
  const heroCtasRef = useRef<HTMLDivElement>(null);
  const showcaseStageRef = useRef<HTMLDivElement>(null);
  const compareStageRef = useRef<HTMLDivElement>(null);
  const compareWrapRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const hasInteractedCompare = useRef(false);
  const compareAnimRef = useRef(0);
  const hasCurtainRef = useRef(false);

  const dict = lang === "en" ? LANDING_DICT.en : LANDING_DICT.id;

  useEffect(() => {
    setLoaded(true);
    try {
      const savedTheme = localStorage.getItem("ssds-theme") || localStorage.getItem("theme");
      let nextTheme: "light" | "dark" = "light";
      if (savedTheme === "light" || savedTheme === "dark") {
        nextTheme = savedTheme;
      } else if (
        document.documentElement.classList.contains("dark") ||
        document.documentElement.getAttribute("data-theme") === "dark" ||
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        nextTheme = "dark";
      }
      setTheme(nextTheme);
      document.documentElement.setAttribute("data-theme", nextTheme);
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
      document.documentElement.style.colorScheme = nextTheme;

      const savedLang =
        new URLSearchParams(location.search).get("lang") ||
        localStorage.getItem("ssds-lang");
      if (savedLang === "en" || savedLang === "id") {
        setLang(savedLang);
        document.documentElement.setAttribute("lang", savedLang);
        i18n.changeLanguage(savedLang);
      }
    } catch {
      // ignore storage errors
    }

    const onThemeEvent = (e: Event) => {
      const next = (e as CustomEvent<string>).detail === "dark" ? "dark" : "light";
      setTheme(next);
      document.documentElement.setAttribute("data-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.style.colorScheme = next;
    };

    window.addEventListener("ttdk-theme-change", onThemeEvent);
    document.documentElement.classList.add("js");
    return () => {
      window.removeEventListener("ttdk-theme-change", onThemeEvent);
    };
  }, []);

  const replayReveal = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("is-resetting");
    document.body.classList.remove("is-loaded");
    setLoaded(false);
    document
      .querySelectorAll("[data-reveal], [data-reveal-group], .index, .pitem")
      .forEach((el) => el.classList.remove("is-in"));
    pulseRef.current?.classList.remove("is-in");
    footerRef.current?.classList.remove("is-in");
    void document.body.offsetHeight;
    document.documentElement.classList.remove("is-resetting");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.add("is-loaded");
        setLoaded(true);
      });
    });
  }, []);

  const layoutStages = useCallback(() => {
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setIsMobile(mobile);
    if (showcaseStageRef.current) {
      const st = showcaseStageRef.current;
      const scale = Math.min(1, st.clientWidth / 1440);
      st.style.setProperty("--w", "1440");
      st.style.setProperty("--h", "878");
      st.style.setProperty("--s", scale.toFixed(4));
    }
    if (compareStageRef.current) {
      const st = compareStageRef.current;
      const w = mobile ? 350 : 1312;
      const h = mobile ? 600 : 629;
      const scale = (st.clientWidth / w).toFixed(4);
      st.style.setProperty("--w", String(w));
      st.style.setProperty("--h", String(h));
      st.style.setProperty("--s", scale);
      if (!hasInteractedCompare.current) {
        setComparePos(mobile ? 175 : 655);
      }
    }
  }, []);

  const updateNavTogglesOffset = useCallback(() => {
    if (navCtaRef.current && navTogglesRef.current) {
      const w = navCtaRef.current.offsetWidth;
      navTogglesRef.current.style.setProperty(
        "--tx",
        `${w ? w + 16 : lang === "en" ? 211 : 171}px`
      );
    }
  }, [lang]);

  const measureFooterCurtain = useCallback(() => {
    if (!footerRef.current) return;
    const inner = footerRef.current.querySelector<HTMLElement>(".footer__inner");
    if (inner) inner.style.transform = "";
    let height = 480;
    if (inner) {
      const top = inner.querySelector<HTMLElement>(".footer__top");
      const pulse = inner.querySelector<HTMLElement>(".pulse");
      const bottom = inner.querySelector<HTMLElement>(".footer__bottom");
      height =
        top && bottom
          ? (top.offsetHeight || 0) +
            (pulse ? pulse.offsetHeight : 0) +
            (bottom.offsetHeight || 0) +
            120
          : inner.scrollHeight || 480;
    }
    const finalH = Math.max(window.innerHeight, height);
    hasCurtainRef.current = true;
    document.documentElement.classList.add("has-curtain");
    document.documentElement.style.setProperty("--footer-height", `${finalH}px`);
    if (curtainRef.current) {
      curtainRef.current.style.height = `${finalH}px`;
      curtainRef.current.style.display = "block";
    }
    if (footerRef.current) {
      footerRef.current.style.height = `${finalH}px`;
      footerRef.current.style.visibility = "visible";
    }
  }, []);

  useEffect(() => {
    layoutStages();
    updateNavTogglesOffset();
    measureFooterCurtain();
    const onResize = () => {
      layoutStages();
      updateNavTogglesOffset();
      measureFooterCurtain();
    };
    window.addEventListener("resize", onResize);
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        measureFooterCurtain();
      });
    }
    return () => window.removeEventListener("resize", onResize);
  }, [layoutStages, updateNavTogglesOffset, measureFooterCurtain]);

  useEffect(() => {
    if (!heroCtasRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setShowMobileCta(!entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: "-48px 0px 0px 0px" }
    );
    obs.observe(heroCtasRef.current);
    return () => obs.disconnect();
  }, [loaded]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled((window.scrollY || window.pageYOffset) > 24);
        if (footerRef.current) {
          const hasCurtain = hasCurtainRef.current;
          let progress = 0;
          if (hasCurtain && curtainRef.current) {
            const rect = curtainRef.current.getBoundingClientRect();
            const h = rect.height || 480;
            const vh = window.innerHeight;
            progress = Math.max(0, Math.min(1, (vh - rect.top) / h));
            footerRef.current.style.visibility = "visible";
            const inner = footerRef.current.querySelector<HTMLElement>(".footer__inner");
            if (inner) {
              const offset = -Math.max(0, h - vh) * progress;
              const lift = -((1 - progress) * 35);
              inner.style.transform = `translate3d(0, ${(offset + lift).toFixed(1)}px, 0)`;
              inner.style.opacity = `${(0.7 + 0.3 * progress).toFixed(2)}`;
            }
            if (pulseRef.current) {
              const py = (1 - progress) * 20;
              pulseRef.current.style.transform = `translate3d(0, ${py.toFixed(1)}px, 0)`;
              pulseRef.current.classList.toggle("is-visible", progress > 0);
            }
          } else {
            progress = Number(footerRef.current.getBoundingClientRect().top < window.innerHeight);
            footerRef.current.style.visibility = "visible";
            pulseRef.current?.classList.toggle("is-visible", progress > 0);
          }
          setIsTucked(hasCurtain && progress > 0.45 && !isMobileMenuOpen);
          if (progress > 0.2 || !hasCurtain) {
            footerRef.current.classList.add("is-in");
            pulseRef.current?.classList.add("is-in");
          }
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("has-curtain");
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll(
      "[data-reveal], [data-reveal-group], .index, .pitem"
    );
    if (reduced) {
      targets.forEach((el) => el.classList.add("is-in"));
      footerRef.current?.classList.add("is-in");
      pulseRef.current?.classList.add("is-in");
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            if (entry.target === footerRef.current) {
              pulseRef.current?.classList.add("is-in");
            }
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    targets.forEach((el) => obs.observe(el));
    if (footerRef.current) obs.observe(footerRef.current);
    return () => obs.disconnect();
  }, [loaded]);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduced.matches) return;

    const cleanups: Array<() => void> = [];

    Array.from(document.querySelectorAll<HTMLElement>(".ssds-root .dots")).forEach((dotLayer) => {
      let spot = dotLayer.parentElement?.querySelector<HTMLElement>(":scope > .dots-spot");
      if (!spot) {
        spot = document.createElement("div");
        spot.className =
          "dots-spot" + (dotLayer.classList.contains("dots--20") ? " dots-spot--20" : "");
        spot.setAttribute("aria-hidden", "true");
        dotLayer.after(spot);
      }
      const section = dotLayer.closest("section");
      if (!section) return;

      let tx = 0;
      let ty = 0;
      let cx = 0;
      let cy = 0;
      let rafId = 0;
      let inside = false;

      const toLocal = (ev: PointerEvent) => {
        const rect = spot!.getBoundingClientRect();
        const scale = spot!.offsetWidth / (rect.width || 1);
        return [(ev.clientX - rect.left) * scale, (ev.clientY - rect.top) * scale];
      };

      const step = () => {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        spot!.style.setProperty("--mx", `${cx.toFixed(1)}px`);
        spot!.style.setProperty("--my", `${cy.toFixed(1)}px`);
        rafId =
          inside || Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5
            ? requestAnimationFrame(step)
            : 0;
      };

      const onEnter = (ev: PointerEvent) => {
        const [x, y] = toLocal(ev);
        tx = cx = x;
        ty = cy = y;
        inside = true;
        spot!.classList.add("is-on");
        if (!rafId) rafId = requestAnimationFrame(step);
      };

      const onMove = (ev: PointerEvent) => {
        const [x, y] = toLocal(ev);
        tx = x;
        ty = y;
        if (!rafId) rafId = requestAnimationFrame(step);
      };

      const onLeave = () => {
        inside = false;
        spot!.classList.remove("is-on");
      };

      section.addEventListener("pointerenter", onEnter);
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        section.removeEventListener("pointerenter", onEnter);
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
        if (rafId) cancelAnimationFrame(rafId);
      });
    });

    const pulseEl = pulseRef.current || document.querySelector(".ssds-root .pulse");
    const svg = pulseEl?.querySelector("svg");
    if (svg) {
      const circles = Array.from(svg.querySelectorAll<SVGCircleElement>(".pulse__base circle"));
      const coords = circles.map((el) => [
        Number(el.getAttribute("cx")),
        Number(el.getAttribute("cy")),
      ]);
      let hotIndices: number[] = [];
      let pendingEv: PointerEvent | null = null;

      const updatePulse = () => {
        const ev = pendingEv;
        pendingEv = null;
        if (!ev) return;
        const ctm = svg.getScreenCTM();
        if (!ctm) return;
        const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(ctm.inverse());
        const nextHot: number[] = [];
        for (let i = 0; i < coords.length; i++) {
          const dx = coords[i][0] - pt.x;
          const dy = coords[i][1] - pt.y;
          if (dx * dx + dy * dy < 2116) nextHot.push(i);
        }
        hotIndices.forEach((idx) => {
          if (!nextHot.includes(idx)) circles[idx]?.classList.remove("hot");
        });
        nextHot.forEach((idx) => circles[idx]?.classList.add("hot"));
        hotIndices = nextHot;
      };

      const onSvgMove = (ev: PointerEvent) => {
        if (!pendingEv) requestAnimationFrame(updatePulse);
        pendingEv = ev;
      };

      const onSvgLeave = () => {
        hotIndices.forEach((idx) => circles[idx]?.classList.remove("hot"));
        hotIndices = [];
      };

      svg.addEventListener("pointermove", onSvgMove);
      svg.addEventListener("pointerleave", onSvgLeave);
      cleanups.push(() => {
        svg.removeEventListener("pointermove", onSvgMove);
        svg.removeEventListener("pointerleave", onSvgLeave);
      });
    }

    if (compareWrapRef.current) {
      let played = false;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !played && !hasInteractedCompare.current) {
              played = true;
              obs.disconnect();
              const mobileNow = window.matchMedia("(max-width: 767px)").matches;
              const startX = mobileNow ? 175 : 655;
              const peakX = mobileNow ? 100 : 380;
              const startTime = performance.now();
              const tick = (now: number) => {
                if (hasInteractedCompare.current) return;
                const t = Math.min(1, (now - startTime) / 1400);
                const eased =
                  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                setComparePos(startX + (peakX - startX) * Math.sin(eased * Math.PI));
                if (t < 1) {
                  compareAnimRef.current = requestAnimationFrame(tick);
                } else {
                  setComparePos(startX);
                }
              };
              compareAnimRef.current = requestAnimationFrame(tick);
            }
          });
        },
        { threshold: 0.3 }
      );
      obs.observe(compareWrapRef.current);
      cleanups.push(() => obs.disconnect());
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [loaded]);

  const setCompareFromClientX = (clientX: number) => {
    if (!compareStageRef.current) return;
    const mobileNow = window.matchMedia("(max-width: 767px)").matches;
    const rect = compareStageRef.current.getBoundingClientRect();
    const scale =
      parseFloat(getComputedStyle(compareStageRef.current).getPropertyValue("--s")) || 1;
    const maxW = mobileNow ? 350 : 1312;
    setComparePos(Math.max(0, Math.min(maxW, (clientX - rect.left) / scale)));
  };

  const stageWidth = isMobile ? 350 : 1312;
  const resolvedComparePos = comparePos ?? stageWidth / 2;
  const clipInsetRight = Math.max(0, stageWidth - resolvedComparePos);

  return (
    <div className={`ssds-root ${loaded ? "is-loaded" : ""}`} ref={rootRef}>
      <a className="skip-link" href="#main">
        {dict.skip}
      </a>

      <LandingNav
        dict={dict}
        lang={lang}
        onLangChange={(nextLang) => {
          setLang(nextLang);
          document.documentElement.setAttribute("lang", nextLang);
          i18n.changeLanguage(nextLang);
          try {
            localStorage.setItem("ssds-lang", nextLang);
          } catch {}
          replayReveal();
        }}
        theme={theme}
        onThemeChange={(nextTheme) => {
          setTheme(nextTheme);
          document.documentElement.setAttribute("data-theme", nextTheme);
          document.documentElement.classList.toggle("dark", nextTheme === "dark");
          document.documentElement.style.colorScheme = nextTheme;
          try {
            localStorage.setItem("ssds-theme", nextTheme);
            localStorage.setItem("theme", nextTheme);
            window.dispatchEvent(new CustomEvent("ttdk-theme-change", { detail: nextTheme }));
          } catch {}
        }}
        isScrolled={isScrolled}
        isTucked={isTucked}
        showMobileCta={showMobileCta}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        navRef={navRef}
        navTogglesRef={navTogglesRef}
        navCtaRef={navCtaRef}
      />

      <main id="main">
        <span id="top" />
        <LandingHero dict={dict} lang={lang} heroCtasRef={heroCtasRef} />
        <LandingShowcase dict={dict} showcaseStageRef={showcaseStageRef} />
        <LandingColorBand />
        <LandingFoundations dict={dict} />
        <LandingThemeCompare
          dict={dict}
          compareWrapRef={compareWrapRef}
          compareStageRef={compareStageRef}
          comparePos={resolvedComparePos}
          isDraggingCompare={isDraggingCompare}
          onPointerDown={(e) => {
            e.preventDefault();
            hasInteractedCompare.current = true;
            cancelAnimationFrame(compareAnimRef.current);
            setIsDraggingCompare(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            setCompareFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (isDraggingCompare) setCompareFromClientX(e.clientX);
          }}
          onPointerUp={() => setIsDraggingCompare(false)}
          onKeyDown={(e) => {
            const mobileNow = window.matchMedia("(max-width: 767px)").matches;
            const maxW = mobileNow ? 350 : 1312;
            const delta = maxW * (e.shiftKey ? 0.1 : 0.03);
            let next = comparePos ?? maxW / 2;
            if (e.key === "ArrowLeft" || e.key === "ArrowDown") next -= delta;
            else if (e.key === "ArrowRight" || e.key === "ArrowUp") next += delta;
            else if (e.key === "Home") next = 0;
            else if (e.key === "End") next = maxW;
            else return;
            e.preventDefault();
            hasInteractedCompare.current = true;
            cancelAnimationFrame(compareAnimRef.current);
            setComparePos(Math.max(0, Math.min(maxW, next)));
          }}
          clipInsetRight={clipInsetRight}
          stageWidth={stageWidth}
        />
        <LandingPrinciples dict={dict} />
        <LandingInstall dict={dict} lang={lang} />
        <LandingProductCarousel dict={dict} />
      </main>

      <div className="curtain-spacer" ref={curtainRef} aria-hidden="true" />
      <LandingFooter dict={dict} footerRef={footerRef} pulseRef={pulseRef} />
    </div>
  );
}
