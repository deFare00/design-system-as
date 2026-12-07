"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import OlMap from "ol/Map";
import View from "ol/View";
import Overlay from "ol/Overlay";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import HeatmapLayer from "ol/layer/Heatmap";
import VectorSource from "ol/source/Vector";
import Cluster from "ol/source/Cluster";
import OSM from "ol/source/OSM";
import XYZ from "ol/source/XYZ";
import GeoJSON from "ol/format/GeoJSON";
import Feature, { type FeatureLike } from "ol/Feature";
import Point from "ol/geom/Point";
import { Circle as CircleStyle, Fill, Stroke, Style, Text } from "ol/style";
import { fromLonLat } from "ol/proj";
import { createEmpty, extend, isEmpty } from "ol/extent";
import "ol/ol.css";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  MapPin,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Search,
  Settings,
  Shapes,
  Sparkles,
  X,
} from "lucide-react";
import {
  buildChoroClasses,
  classOfValue,
  fmtPct,
  fmtRb,
  getProvinceMetricValue,
  nf,
  POINT_STATUS_META,
  PROVINCE_EPID_STATS,
  REPORTING_UNITS,
  SKDR_CHORO_PALETTE,
  SKDR_OVERVIEW_METRICS,
  SKDR_PLAYBACK_WEEKS,
  type BaseMapMode,
  type PointStatusKey,
  type ProvinceEpidStat,
  type ReportingUnitPoint,
  type SpasialMetricKey,
} from "@/lib/skdr-spatial-data";

type PointMode = "kluster" | "titik" | "off";

type PopupState =
  | { kind: "area"; stat: ProvinceEpidStat }
  | { kind: "unit"; unit: ReportingUnitPoint; val: number }
  | { kind: "cluster"; units: { unit: ReportingUnitPoint; val: number }[]; totalVal: number }
  | null;

function createBaseSource(base: BaseMapMode) {
  if (base === "satellite") {
    return new XYZ({
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      crossOrigin: "anonymous",
      attributions: "Esri",
    });
  }
  return new OSM({
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    crossOrigin: "anonymous",
  });
}

function SkdrSwitch({
  on,
  onChange,
  color = "#00705a",
  label,
}: {
  on: boolean;
  onChange: () => void;
  color?: string;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className="relative h-4 w-7 shrink-0 rounded-full transition cursor-pointer"
      style={{ background: on ? color : "#cbd5e1" }}
    >
      <span
        className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all ${
          on ? "left-3.5" : "left-0.5"
        }`}
      />
    </button>
  );
}

export function SkdrSpatialMapDemo() {
  // Default state aligns with SKDR Executive Overview: both side rails collapsed initially, OpenLayers OSM 'light' grayscale + clusters active
  const [metric, setMetric] = useState<SpasialMetricKey>("kasus");
  const [wi, setWi] = useState<number>(-1); // -1 = Semua minggu (M01/26 - M49/26)
  const [playing, setPlaying] = useState(false);

  const [leftDockOpen, setLeftDockOpen] = useState(false);
  const [rightDockOpen, setRightDockOpen] = useState(false);
  const [leftTab, setLeftTab] = useState<"hotspot" | "ringkasan" | "titik">("hotspot");
  const [searchRegion, setSearchRegion] = useState("");
  const [searchPoint, setSearchPoint] = useState("");

  // Map Layers state
  const [baseMap, setBaseMap] = useState<BaseMapMode>("light");
  const [showChoro, setShowChoro] = useState(false);
  const [opChoro, setOpChoro] = useState(0.76);
  const [pointMode, setPointMode] = useState<PointMode>("kluster");
  const [pointOpacity, setPointOpacity] = useState(0.92);
  const [showHeat, setShowHeat] = useState(false);
  const [opHeat, setOpHeat] = useState(0.75);

  const [focusedProvCode, setFocusedProvCode] = useState<string | null>(null);
  const [fs, setFs] = useState(false);
  const [geoErr, setGeoErr] = useState(false);
  const [hover, setHover] = useState<{ x: number; y: number; text: string } | null>(null);
  const [popup, setPopup] = useState<PopupState>(null);

  const wrapRef = useRef<HTMLDivElement>(null);
  const mapEl = useRef<HTMLDivElement>(null);
  const [popNode] = useState<HTMLDivElement | null>(() =>
    typeof document !== "undefined" ? document.createElement("div") : null
  );

  const mapObj = useRef<OlMap | null>(null);
  const tileLayer = useRef<TileLayer<OSM | XYZ> | null>(null);
  const choroLayer = useRef<VectorLayer<VectorSource> | null>(null);
  const heatLayer = useRef<HeatmapLayer | null>(null);
  const clusterLayer = useRef<VectorLayer<VectorSource> | null>(null);
  const markerLayer = useRef<VectorLayer<VectorSource> | null>(null);
  const overlayRef = useRef<Overlay | null>(null);

  const choroSrc = useRef(new VectorSource());
  const pointSrc = useRef(new VectorSource());
  const clusterSrc = useRef(new Cluster({ distance: 46, minDistance: 16, source: pointSrc.current }));

  const provinceValues = useMemo(() => {
    const map: Record<string, number | null> = {};
    for (const st of PROVINCE_EPID_STATS) {
      map[st.code] = getProvinceMetricValue(st, metric, wi);
    }
    return map;
  }, [metric, wi]);

  const choroBins = useMemo(
    () => buildChoroClasses(Object.values(provinceValues), metric),
    [provinceValues, metric]
  );

  const statsByCode = useMemo(() => {
    const map: Record<string, ProvinceEpidStat> = {};
    for (const st of PROVINCE_EPID_STATS) map[st.code] = st;
    return map;
  }, []);

  const unitValue = useCallback(
    (u: ReportingUnitPoint) => {
      const weekScale =
        wi < 0 ? 1 : (u.weeklyKasus[wi] / Math.max(1, u.weeklyKasus.reduce((s, n) => s + n, 0))) * 2.2;
      const base = Math.max(1, Math.round(u.signalWeight * weekScale));
      if (metric === "alert") return Math.max(1, Math.round(base * 0.24));
      if (metric === "klb") return u.status === "klb" ? Math.max(1, Math.round(base * 0.08)) : 0;
      if (metric === "kematian") return u.status === "klb" ? Math.max(1, Math.round(base * 0.02)) : 0;
      if (metric === "cfr") return u.status === "klb" ? 3.2 : 1.1;
      return base;
    },
    [metric, wi]
  );

  const styleCtx = useRef({
    values: provinceValues,
    bins: choroBins,
    metric,
    opChoro,
    pointOpacity,
    hoverCode: null as string | null,
    focusedCode: null as string | null,
    maxPointVal: 1500,
    statsByCode,
  });

  styleCtx.current = {
    values: provinceValues,
    bins: choroBins,
    metric,
    opChoro,
    pointOpacity,
    hoverCode: styleCtx.current.hoverCode,
    focusedCode: focusedProvCode,
    maxPointVal: Math.max(1, ...REPORTING_UNITS.map((u) => unitValue(u))),
    statsByCode,
  };

  // Playback timer
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setWi((prev) => (prev + 1 >= SKDR_PLAYBACK_WEEKS.length ? (setPlaying(false), -1) : prev + 1));
    }, 1250);
    return () => window.clearInterval(id);
  }, [playing]);

  // Initialize real OpenLayers Map + Layers
  useEffect(() => {
    if (!mapEl.current || mapObj.current) return;

    const tl = new TileLayer({
      source: createBaseSource("light"),
      zIndex: 0,
      className: "spasial-base",
    });

    const choroStyle = (f: FeatureLike) => {
      const c = styleCtx.current;
      const code = String(f.get("code") || "");
      const v = c.values[code] ?? null;
      const bin = classOfValue(v, c.bins, c.metric);
      const isFocused = c.focusedCode === code;
      const isDimmed = Boolean(c.focusedCode && !isFocused);
      const isHov = c.hoverCode === code;

      const hex = isDimmed ? "#cbd5e1" : bin.color;
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);

      return new Style({
        fill: new Fill({ color: `rgba(${r},${g},${b},${isDimmed ? 0.45 : c.opChoro})` }),
        stroke: new Stroke({
          color: isFocused ? "#0f172a" : isHov ? "#334155" : "rgba(255,255,255,0.95)",
          width: isFocused ? 2.4 : isHov ? 1.8 : 0.9,
        }),
        zIndex: isFocused ? 3 : isHov ? 2 : 1,
      });
    };

    const cl = new VectorLayer({
      source: choroSrc.current,
      style: choroStyle,
      zIndex: 1,
      visible: false,
    });

    const hl = new HeatmapLayer({
      source: pointSrc.current,
      blur: 24,
      radius: 16,
      opacity: 0.75,
      visible: false,
      zIndex: 2,
      weight: (f) => Number(f.get("hw") ?? 0.3),
    });

    const ptStyle = (f: FeatureLike) => {
      const c = styleCtx.current;
      const u = f.get("unit") as ReportingUnitPoint;
      const val = Number(f.get("val") ?? 1);
      const rad = Math.round(7 + Math.sqrt(Math.max(0, val) / Math.max(1, c.maxPointVal)) * 13);
      const stColor = POINT_STATUS_META[u.status]?.color || "#0f766e";
      const isApprox = u.lokasi === "c";
      const opHex = Math.round(Math.min(1, Math.max(0.2, c.pointOpacity)) * 255)
        .toString(16)
        .padStart(2, "0");

      return new Style({
        image: new CircleStyle({
          radius: rad,
          fill: new Fill({ color: isApprox ? "rgba(255,255,255,0.8)" : `${stColor}${opHex}` }),
          stroke: new Stroke({
            color: isApprox ? stColor : u.late24h ? "#111827" : "#ffffff",
            width: isApprox ? 2 : u.late24h ? 1.8 : 1.5,
            lineDash: isApprox ? [3, 2] : undefined,
          }),
        }),
        text:
          val > 1
            ? new Text({
                text: fmtRb(val),
                font: "bold 10px Inter, sans-serif",
                fill: new Fill({ color: isApprox ? "#0f172a" : "#ffffff" }),
              })
            : undefined,
        zIndex: u.status === "klb" ? 5 : 4,
      });
    };

    const ml = new VectorLayer({
      source: pointSrc.current,
      style: ptStyle,
      zIndex: 3,
      visible: false,
    });

    const clStyle = (f: FeatureLike) => {
      const fs2: Feature[] = f.get("features") || [];
      if (fs2.length === 1) {
        const single = fs2[0];
        const u = single.get("unit") as ReportingUnitPoint;
        const val = Number(single.get("val") ?? 1);
        const stColor = u.status === "klb" ? "#dc2626" : "#ea580c";
        const rad = Math.round(13 + Math.min(11, Math.log10(1 + val) * 3.8));
        return new Style({
          image: new CircleStyle({
            radius: rad,
            fill: new Fill({ color: `${stColor}dd` }),
            stroke: new Stroke({ color: "#ffffff", width: 2.5 }),
          }),
          text: new Text({
            text: fmtRb(val),
            font: "bold 11px Inter, sans-serif",
            fill: new Fill({ color: "#ffffff" }),
          }),
          zIndex: u.status === "klb" ? 5 : 4,
        });
      }

      let sumSignal = 0;
      let worstOrd = 99;
      let worstStatus: PointStatusKey = "verif";
      for (const x of fs2) {
        sumSignal += Number(x.get("val") ?? 0);
        const u = x.get("unit") as ReportingUnitPoint | undefined;
        if (u) {
          const ord = POINT_STATUS_META[u.status].severityOrder;
          if (ord < worstOrd) {
            worstOrd = ord;
            worstStatus = u.status;
          }
        }
      }

      const hex = worstStatus === "klb" ? "#dc2626" : "#ea580c";
      const rad = Math.round(14 + Math.min(14, Math.log10(1 + sumSignal) * 4.2));
      return new Style({
        image: new CircleStyle({
          radius: rad,
          fill: new Fill({ color: `${hex}dc` }),
          stroke: new Stroke({ color: "#ffffff", width: 2.5 }),
        }),
        text: new Text({
          text: fmtRb(sumSignal),
          font: "bold 11px Inter, sans-serif",
          fill: new Fill({ color: "#ffffff" }),
        }),
        zIndex: worstStatus === "klb" ? 6 : 5,
      });
    };

    const cluL = new VectorLayer({
      source: clusterSrc.current,
      style: clStyle,
      zIndex: 3,
      visible: true,
    });

    const ov = new Overlay({
      element: popNode!,
      positioning: "bottom-center",
      stopEvent: true,
      offset: [0, -14],
      autoPan: { animation: { duration: 220 }, margin: 50 },
    });

    const m = new OlMap({
      target: mapEl.current,
      layers: [tl, cl, hl, ml, cluL],
      overlays: [ov],
      view: new View({
        center: fromLonLat([104, 15]),
        zoom: 3.45,
        minZoom: 2.5,
        maxZoom: 17,
      }),
      controls: [],
    });

    mapObj.current = m;
    tileLayer.current = tl;
    choroLayer.current = cl;
    heatLayer.current = hl;
    markerLayer.current = ml;
    clusterLayer.current = cluL;
    overlayRef.current = ov;

    // Load 38 Provinces GeoJSON into OpenLayers choroLayer
    fetch("/design-system/data/indonesia-38-provinces.geojson")
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((fc) => {
        const feats = new GeoJSON().readFeatures(fc, { featureProjection: "EPSG:3857" }) as Feature[];
        feats.forEach((f) => {
          const props = f.getProperties();
          f.set("code", String(props.id_provinsi || ""));
          f.set("name", String(props.provinsi || ""));
        });
        choroSrc.current.clear();
        choroSrc.current.addFeatures(feats);
      })
      .catch(() => setGeoErr(true));

    m.on("pointermove", (ev) => {
      if (ev.dragging) return;
      const hit = m.forEachFeatureAtPixel(ev.pixel, (feat, layer) => ({ feat, layer }), {
        hitTolerance: 4,
      });
      let hovCode: string | null = null;
      let text: string | null = null;

      if (hit?.layer === cluL || hit?.layer === ml) {
        const fs2: Feature[] = hit.feat.get("features") || [hit.feat];
        if (fs2.length === 1) {
          const u = fs2[0].get("unit") as ReportingUnitPoint;
          const v = Number(fs2[0].get("val") ?? 0);
          text = `${u.unit} (${u.kabkota}) · ${nf(v)}`;
        } else {
          const sum = fs2.reduce((s, x) => s + Number(x.get("val") ?? 0), 0);
          text = `${fs2.length} titik lokasi (${fmtRb(sum)} sinyal) · klik untuk perbesar/detail`;
        }
      } else if (hit?.layer === cl) {
        hovCode = String(hit.feat.get("code") || "");
        const nm = String(hit.feat.get("name") || hovCode);
        const val = styleCtx.current.values[hovCode] ?? null;
        const mLabel = SKDR_OVERVIEW_METRICS.find((x) => x.key === styleCtx.current.metric)?.label || "";
        const valStr =
          val === null
            ? "Tidak ada data"
            : styleCtx.current.metric === "cfr"
            ? fmtPct(val)
            : nf(val);
        text = `${nm}: ${valStr} (${mLabel})`;
      }

      if (styleCtx.current.hoverCode !== hovCode) {
        styleCtx.current.hoverCode = hovCode;
        cl.changed();
      }
      const targetEl = m.getTargetElement();
      if (targetEl) targetEl.style.cursor = hit ? "pointer" : "";
      setHover(text ? { x: ev.pixel[0], y: ev.pixel[1], text } : null);
    });

    m.on("singleclick", (ev) => {
      const hit = m.forEachFeatureAtPixel(ev.pixel, (feat, layer) => ({ feat, layer }), {
        hitTolerance: 5,
        layerFilter: (l) => l !== hl,
      });
      if (!hit) {
        setPopup(null);
        ov.setPosition(undefined);
        return;
      }

      if (hit.layer === cluL || hit.layer === ml) {
        const fs2: Feature[] = hit.feat.get("features") || [hit.feat];
        if (fs2.length === 1) {
          const u = fs2[0].get("unit") as ReportingUnitPoint;
          const val = Number(fs2[0].get("val") ?? 0);
          setPopup({ kind: "unit", unit: u, val });
          ov.setPosition((hit.feat.getGeometry() as Point).getCoordinates());
          return;
        }
        const curZoom = m.getView().getZoom() || 3.5;
        if (curZoom < 6.5) {
          m.getView().animate({
            center: (hit.feat.getGeometry() as Point).getCoordinates(),
            zoom: curZoom + 1.8,
            duration: 380,
          });
          setPopup(null);
          ov.setPosition(undefined);
          return;
        }
        const items = fs2.map((x) => ({
          unit: x.get("unit") as ReportingUnitPoint,
          val: Number(x.get("val") ?? 0),
        }));
        const totalVal = items.reduce((s, it) => s + it.val, 0);
        setPopup({ kind: "cluster", units: items, totalVal });
        ov.setPosition((hit.feat.getGeometry() as Point).getCoordinates());
      } else if (hit.layer === cl) {
        const code = String(hit.feat.get("code") || "");
        const stat = styleCtx.current.statsByCode[code];
        if (stat) {
          setFocusedProvCode(code);
          setPopup({ kind: "area", stat });
          ov.setPosition(fromLonLat([stat.centerLon, stat.centerLat]));
        }
      }
    });

    return () => {
      m.setTarget(undefined);
      mapObj.current = null;
    };
  }, [popNode]);

  // Sync point features to OpenLayers VectorSource
  useEffect(() => {
    const vals = REPORTING_UNITS.map((u) => unitValue(u));
    const maxV = Math.max(1, ...vals);
    const feats: Feature[] = [];
    for (const u of REPORTING_UNITS) {
      const val = unitValue(u);
      const f = new Feature({
        geometry: new Point(fromLonLat([u.lon, u.lat])),
      });
      f.set("unit", u);
      f.set("val", val);
      f.set("hw", Math.min(1, Math.max(0.18, Math.sqrt(val / maxV))));
      feats.push(f);
    }
    pointSrc.current.clear();
    pointSrc.current.addFeatures(feats);
    clusterLayer.current?.changed();
    markerLayer.current?.changed();
  }, [unitValue]);

  // Sync Layer visibility & opacity + BaseMap source
  useEffect(() => {
    if (tileLayer.current) {
      if (baseMap === "none") {
        tileLayer.current.setVisible(false);
      } else {
        tileLayer.current.setVisible(true);
        tileLayer.current.setSource(createBaseSource(baseMap));
      }
    }
    choroLayer.current?.setVisible(showChoro);
    choroLayer.current?.changed();
    heatLayer.current?.setVisible(showHeat);
    heatLayer.current?.setOpacity(opHeat);
    clusterLayer.current?.setVisible(pointMode === "kluster");
    clusterLayer.current?.changed();
    markerLayer.current?.setVisible(pointMode === "titik");
    markerLayer.current?.changed();
  }, [baseMap, showChoro, opChoro, pointMode, pointOpacity, showHeat, opHeat, metric, wi, focusedProvCode]);

  const rankedProvinces = useMemo(() => {
    const q = searchRegion.trim().toLowerCase();
    return PROVINCE_EPID_STATS.filter((st) => (q ? st.name.toLowerCase().includes(q) : true))
      .map((st) => ({ stat: st, val: provinceValues[st.code] }))
      .sort((a, b) => (b.val ?? -9999) - (a.val ?? -9999));
  }, [provinceValues, searchRegion]);

  const maxProvPositive = useMemo(
    () => Math.max(1, ...rankedProvinces.map((r) => Math.abs(r.val ?? 0))),
    [rankedProvinces]
  );

  const rankedUnits = useMemo(() => {
    const q = searchPoint.trim().toLowerCase();
    return REPORTING_UNITS.map((u) => ({ unit: u, val: unitValue(u) }))
      .filter(({ unit }) =>
        q
          ? unit.unit.toLowerCase().includes(q) ||
            unit.kabkota.toLowerCase().includes(q) ||
            unit.provinsi.toLowerCase().includes(q)
          : true
      )
      .sort((a, b) => b.val - a.val);
  }, [searchPoint, unitValue]);

  const summaryStats = useMemo(() => {
    let totalKasus = 0;
    let totalAlert = 0;
    let totalKlb = 0;
    let totalDeaths = 0;
    let activeProv = 0;
    for (const st of PROVINCE_EPID_STATS) {
      if (st.hasMissingData) continue;
      activeProv++;
      totalKasus += getProvinceMetricValue(st, "kasus", wi) ?? 0;
      totalAlert += getProvinceMetricValue(st, "alert", wi) ?? 0;
      totalKlb += getProvinceMetricValue(st, "klb", wi) ?? 0;
      totalDeaths += getProvinceMetricValue(st, "kematian", wi) ?? 0;
    }
    return { totalKasus, totalAlert, totalKlb, totalDeaths, activeProv };
  }, [wi]);

  const fitIndonesia = () => {
    if (!mapObj.current) return;
    setFocusedProvCode(null);
    setPopup(null);
    overlayRef.current?.setPosition(undefined);
    const ext = createEmpty();
    if (choroSrc.current.getFeatures().length) {
      const ce = choroSrc.current.getExtent();
      if (ce) extend(ext, ce);
    }
    if (!isEmpty(ext)) {
      mapObj.current.getView().fit(ext, { padding: [45, 45, 70, 45], duration: 450, maxZoom: 6 });
    } else {
      mapObj.current.getView().animate({ center: fromLonLat([118, -2.5]), zoom: 4.6, duration: 450 });
    }
  };

  const resetExecutiveExtent = () => {
    setFocusedProvCode(null);
    setPopup(null);
    overlayRef.current?.setPosition(undefined);
    mapObj.current?.getView().animate({ center: fromLonLat([104, 15]), zoom: 3.45, duration: 450 });
  };

  const focusProvince = (st: ProvinceEpidStat) => {
    setFocusedProvCode(st.code);
    setShowChoro(true);
    setPopup({ kind: "area", stat: st });
    const c = fromLonLat([st.centerLon, st.centerLat]);
    mapObj.current?.getView().animate({ center: c, zoom: 6.2, duration: 450 });
    overlayRef.current?.setPosition(c);
  };

  const focusUnit = (unit: ReportingUnitPoint, val: number) => {
    setFocusedProvCode(unit.provCode);
    setPopup({ kind: "unit", unit, val });
    const c = fromLonLat([unit.lon, unit.lat]);
    mapObj.current?.getView().animate({ center: c, zoom: 8.2, duration: 450 });
    overlayRef.current?.setPosition(c);
  };

  const toggleFullscreen = () => {
    if (!wrapRef.current) return;
    if (!document.fullscreenElement) {
      wrapRef.current.requestFullscreen?.().then(() => setFs(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setFs(false)).catch(() => {});
    }
  };

  const activeMetricMeta = SKDR_OVERVIEW_METRICS.find((m) => m.key === metric) ?? SKDR_OVERVIEW_METRICS[0];
  const formatVal = (v: number | null) => {
    if (v === null) return "N/A";
    if (metric === "cfr") return fmtPct(v);
    return nf(v);
  };

  const countIbs = REPORTING_UNITS.filter((u) => u.src === "ibs").length;
  const countEbs = REPORTING_UNITS.filter((u) => u.src === "ebs").length;

  return (
    <div
      ref={wrapRef}
      data-base={baseMap}
      data-testid="peta-skdr-terpadu"
      className={`rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 w-full flex flex-col transition-all ${
        fs ? "fixed inset-0 z-50 rounded-none h-screen w-screen overflow-hidden" : ""
      }`}
    >
      {/* SKDR Satusehat desaturated light basemap filter */}
      <style>{`
        [data-base="light"] .spasial-base canvas {
          filter: grayscale(1) brightness(1.08) contrast(0.88);
        }
        [data-base="none"] .ol-viewport {
          background-color: #ffffff;
        }
      `}</style>

      {/* Card Header (Sesuai SkdrRingkasanView.tsx L528-583 & screenshot) */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3 border-b border-slate-100 dark:border-[#2e2d3b] pb-3">
        <div>
          <div className="text-[11px] font-black uppercase tracking-wider text-[#00705a] flex items-center gap-1.5">
            <MapPin className="h-4 w-4" /> Peta Spasial Klaster Surveilans Nasional
          </div>
          <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">
            Sebaran Sinyal Alert IBS &amp; EBS per Fasyankes
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Quick Metric Pills */}
          <div className="flex items-center rounded-xl bg-slate-100 dark:bg-[#222130] p-0.5 text-xs font-bold">
            {SKDR_OVERVIEW_METRICS.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setMetric(m.key)}
                className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                  metric === m.key
                    ? "bg-white dark:bg-[#16151e] text-[#00705a] dark:text-teal-300 shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <span className="rounded-full bg-slate-100 dark:bg-[#222130] px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-200 tabular-nums">
            Tahun 2026 · M1–M49
          </span>

          <div className="flex items-center gap-1.5 border-l border-slate-200 dark:border-[#2e2d3b] pl-2">
            <button
              type="button"
              onClick={() => setLeftDockOpen((v) => !v)}
              title="Buka / Ciutkan Analisa & Detail Wilayah"
              className={`rounded-lg px-2.5 py-1 text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                leftDockOpen
                  ? "border-teal-700 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300"
                  : "border-slate-200 dark:border-[#373547] bg-white dark:bg-[#1a1922] text-slate-600 dark:text-slate-200 hover:bg-slate-50"
              }`}
            >
              <MapPin className="h-3.5 w-3.5 text-[#00705a]" />
              <span className="hidden sm:inline">Analisa Wilayah</span>
            </button>

            <button
              type="button"
              onClick={() => setRightDockOpen((v) => !v)}
              title="Buka / Ciutkan Pengaturan Peta & Lapisan"
              className={`rounded-lg px-2.5 py-1 text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                rightDockOpen
                  ? "border-teal-700 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300"
                  : "border-slate-200 dark:border-[#373547] bg-white dark:bg-[#1a1922] text-slate-600 dark:text-slate-200 hover:bg-slate-50"
              }`}
            >
              <Settings className="h-3.5 w-3.5 text-[#00705a]" />
              <span className="hidden sm:inline">Pengaturan Lapisan</span>
            </button>
          </div>
        </div>
      </div>

      {/* 640px 2-Dock Auto-Layout Container */}
      <div
        className={`mt-4 flex ${
          fs ? "flex-1 h-[calc(100vh-110px)]" : "h-[640px]"
        } w-full overflow-hidden rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50 dark:bg-[#1a1922] relative`}
      >
        {/* LEFT DOCK: Analisa Wilayah (Default collapsed 40px rail -> 340px panel) */}
        {leftDockOpen ? (
          <aside className="w-[340px] max-w-[85%] shrink-0 h-full border-r border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] z-20 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2e2d3b] bg-slate-50/70 dark:bg-[#1a1922] px-3 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-slate-800 dark:text-white">
                  {focusedProvCode ? statsByCode[focusedProvCode]?.name : "Indonesia"}
                </p>
                <p className="text-[11px] text-slate-500">
                  38 provinsi · {REPORTING_UNITS.length} fasyankes sentinels
                </p>
              </div>
              <div className="flex items-center gap-1">
                {focusedProvCode && (
                  <button
                    type="button"
                    onClick={resetExecutiveExtent}
                    className="rounded-lg px-2 py-1 text-[11px] font-bold text-[#00705a] bg-teal-50 hover:bg-teal-100 flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="h-3 w-3" /> Nasional
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setLeftDockOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
                  aria-label="Ciutkan analisa wilayah"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div role="tablist" className="flex border-b border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] px-2 py-1.5 gap-1">
              {(
                [
                  ["hotspot", "Hotspot Wilayah"],
                  ["ringkasan", "Ringkasan"],
                  ["titik", "Daftar Titik"],
                ] as const
              ).map(([k, l]) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={leftTab === k}
                  onClick={() => setLeftTab(k)}
                  className={`flex-1 rounded-lg px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                    leftTab === k
                      ? "bg-teal-50 text-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
                      : "text-slate-500 hover:bg-slate-100 dark:hover:bg-[#222130]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {leftTab === "hotspot" && (
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="p-2 border-b border-slate-100 dark:border-[#2e2d3b]">
                  <div className="relative">
                    <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Cari provinsi (38 wilayah)..."
                      value={searchRegion}
                      onChange={(e) => setSearchRegion(e.target.value)}
                      className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#373547] bg-white dark:bg-[#1a1922] focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </div>
                <ol className="divide-y divide-slate-100 dark:divide-[#2e2d3b] overflow-y-auto flex-1 p-1.5">
                  {rankedProvinces.map(({ stat, val }, idx) => {
                    const bin = classOfValue(val, choroBins, metric);
                    const pct =
                      val === null
                        ? 4
                        : Math.min(100, Math.max(4, (Math.abs(val) / maxProvPositive) * 100));
                    return (
                      <li
                        key={stat.code}
                        onClick={() => focusProvince(stat)}
                        className={`p-2 rounded-lg transition cursor-pointer hover:bg-slate-50 dark:hover:bg-[#1e1d28] ${
                          focusedProvCode === stat.code ? "bg-teal-50/80 dark:bg-teal-950/30" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 dark:bg-[#252434] text-[10px] font-black text-slate-600 dark:text-slate-300 tabular-nums">
                              {idx + 1}
                            </span>
                            <span className="truncate font-bold text-xs text-slate-800 dark:text-slate-100">
                              {stat.name}
                            </span>
                          </div>
                          <span className="text-xs font-black tabular-nums text-slate-800 dark:text-slate-100 shrink-0">
                            {formatVal(val)}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#252434] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{ width: `${pct}%`, backgroundColor: bin.color }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}

            {leftTab === "ringkasan" && (
              <div className="p-3.5 space-y-3 overflow-y-auto flex-1 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50 dark:bg-[#1a1922] p-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Total Kasus
                    </p>
                    <p className="text-base font-black text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {nf(summaryStats.totalKasus)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50 dark:bg-[#1a1922] p-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Provinsi Melapor
                    </p>
                    <p className="text-base font-black text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {summaryStats.activeProv} / 38
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50 dark:bg-[#1a1922] p-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Sinyal Alert
                    </p>
                    <p className="text-base font-black text-slate-900 dark:text-white mt-0.5 tabular-nums">
                      {nf(summaryStats.totalAlert)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50 dark:bg-[#1a1922] p-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Kejadian KLB
                    </p>
                    <p className="text-base font-black text-red-600 mt-0.5 tabular-nums">
                      {nf(summaryStats.totalKlb)}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-teal-100 dark:border-teal-900 bg-teal-50/70 dark:bg-teal-950/30 p-3 leading-relaxed text-teal-950 dark:text-teal-100">
                  <p className="font-bold flex items-center gap-1.5 mb-1 text-teal-900 dark:text-teal-300">
                    <Sparkles className="h-3.5 w-3.5 text-teal-700" /> Interpretasi Spasial ({activeMetricMeta.label})
                  </p>
                  <p className="text-[11.5px]">
                    Nilai tertinggi tercatat di <b>{rankedProvinces[0]?.stat.name}</b> sebesar{" "}
                    <b className="tabular-nums">{formatVal(rankedProvinces[0]?.val ?? null)}</b>
                    {rankedProvinces[1] ? `, diikuti oleh ${rankedProvinces[1].stat.name}` : ""}. Klik salah satu
                    klaster atau aktifkan <b>Arsiran wilayah</b> di panel kanan untuk inspeksi PR 018.
                  </p>
                </div>
              </div>
            )}

            {leftTab === "titik" && (
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="p-2 border-b border-slate-100 dark:border-[#2e2d3b]">
                  <div className="relative">
                    <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Cari puskesmas / RS / KKP..."
                      value={searchPoint}
                      onChange={(e) => setSearchPoint(e.target.value)}
                      className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#373547] bg-white dark:bg-[#1a1922] focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </div>
                <ul className="divide-y divide-slate-100 dark:divide-[#2e2d3b] overflow-y-auto flex-1 p-1.5">
                  {rankedUnits.map(({ unit, val }) => {
                    const stMeta = POINT_STATUS_META[unit.status];
                    return (
                      <li
                        key={unit.id}
                        onClick={() => focusUnit(unit, val)}
                        className="p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-[#1e1d28] cursor-pointer transition flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0 flex items-start gap-2">
                          <span
                            className="mt-1 h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: stMeta.color }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                              {unit.unit}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {unit.kabkota} · {unit.src.toUpperCase()} {unit.late24h ? "· >24j" : ""}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-black tabular-nums text-slate-800 dark:text-slate-100 shrink-0">
                          {fmtRb(val)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </aside>
        ) : (
          <aside className="w-10 shrink-0 border-r border-slate-200 dark:border-[#2e2d3b] bg-white/95 dark:bg-[#16151e] backdrop-blur z-20 flex flex-col h-full">
            <button
              type="button"
              onClick={() => setLeftDockOpen(true)}
              className="flex h-full w-full flex-col items-center justify-start gap-3 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              title="Buka Analisa Wilayah"
              aria-label="Buka Analisa Wilayah"
            >
              <ChevronRight className="h-4 w-4 text-slate-400" />
              <MapPin className="h-4 w-4 text-[#00705a]" />
              <span
                className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                Analisa Wilayah
              </span>
            </button>
          </aside>
        )}

        {/* CENTER CANVAS: Real OpenLayers Map */}
        <div className="min-w-0 flex-1 relative h-full">
          <div ref={mapEl} className="absolute inset-0 w-full h-full" />

          {geoErr && (
            <div className="absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 shadow">
              Batas 38 provinsi GeoJSON gagal dimuat; klaster tetap ditampilkan.
            </div>
          )}

          {/* Top-Left Breadcrumb ketika provinsi sedang difokuskan */}
          {focusedProvCode && (
            <div className="absolute left-3 top-3 z-30 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-1.5 shadow-md backdrop-blur text-xs">
              <button
                type="button"
                onClick={resetExecutiveExtent}
                className="font-bold text-[#00705a] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Nasional
              </button>
              <span className="text-slate-300">|</span>
              <span className="font-extrabold text-slate-800">{statsByCode[focusedProvCode]?.name}</span>
            </div>
          )}

          {/* Top-Right Quick Map Controls */}
          <div className="absolute right-3 top-3 z-30 flex items-center gap-1 rounded-xl border border-slate-200 bg-white/95 p-1 shadow-md backdrop-blur">
            <button
              type="button"
              onClick={fitIndonesia}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              title="Pas ke Indonesia"
              aria-label="Pas ke Indonesia"
            >
              <Crosshair className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              title={fs ? "Keluar Layar Penuh" : "Layar Penuh"}
              aria-label="Layar Penuh"
            >
              {fs ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>

          {/* Hover Tooltip */}
          {hover && !popup && (
            <div
              className="pointer-events-none absolute z-30 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow"
              style={{ left: hover.x + 14, top: hover.y + 10 }}
            >
              {hover.text}
            </div>
          )}

          {/* Floating Legend bottom-left when Choropleth is active */}
          {showChoro && (
            <div className="absolute bottom-20 left-3 z-30 w-[220px] rounded-xl border border-slate-200 bg-white/95 p-2.5 text-[10.5px] text-slate-600 shadow-lg backdrop-blur">
              <p className="font-bold text-slate-800 mb-1">{activeMetricMeta.label} per Provinsi</p>
              <ul className="space-y-0.5">
                {choroBins.map((b, i) => (
                  <li key={`${b.label}-${i}`} className="flex items-center gap-1.5">
                    <span className="h-3 w-4 rounded-[2px] border border-slate-300/80" style={{ backgroundColor: b.color }} />
                    <span className="tabular-nums">{b.label}</span>
                  </li>
                ))}
                <li className="flex items-center gap-1.5">
                  <span className="h-3 w-4 rounded-[2px] border border-slate-300/80" style={{ backgroundColor: SKDR_CHORO_PALETTE.naColor }} />
                  <span>Tidak ada data</span>
                </li>
              </ul>
            </div>
          )}

          {/* Floating Bottom Epiweek Playback Pill (Sesuai screenshot) */}
          <div className="absolute bottom-4 left-1/2 z-30 flex w-[min(560px,calc(100%-32px))] -translate-x-1/2 items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur">
            <button
              type="button"
              onClick={() => {
                if (!playing && wi < 0) setWi(0);
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "Jeda animasi minggu epid" : "Putar minggu epid"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-white shadow-sm hover:bg-[#0d625b] transition cursor-pointer"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>
            <input
              type="range"
              min={-1}
              max={SKDR_PLAYBACK_WEEKS.length - 1}
              value={wi}
              onChange={(e) => {
                setPlaying(false);
                setWi(Number(e.target.value));
              }}
              aria-label="Slider minggu epidemiologi"
              className="min-w-0 flex-1 accent-[#0f766e] cursor-pointer"
            />
            <span className="w-[150px] shrink-0 text-right text-[11px] font-extrabold text-slate-700 leading-tight tabular-nums">
              {wi < 0 ? "Semua minggu (M01/26 - M49/26)" : `Periode ${SKDR_PLAYBACK_WEEKS[wi]?.label}`}
            </span>
          </div>

          {/* OpenLayers Overlay Popup Portal */}
          {popNode
            ? createPortal(
                <div className={popup ? "" : "hidden"}>
                  {popup && (
                    <div className="w-[280px] rounded-xl border border-slate-200 bg-white p-3 text-[11px] text-slate-700 shadow-xl">
                      <div className="mb-1.5 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-black text-slate-900">
                            {popup.kind === "area"
                              ? popup.stat.name
                              : popup.kind === "unit"
                              ? popup.unit.unit
                              : `${nf(popup.units.length)} unit pelapor (${fmtRb(popup.totalVal)})`}
                          </p>
                          <p className="text-[10.5px] text-slate-500">
                            {popup.kind === "area"
                              ? `Provinsi · Kode ${popup.stat.code}`
                              : popup.kind === "unit"
                              ? `${popup.unit.kabkota} · ${popup.unit.provinsi}`
                              : "Klaster fasyankes surveilans"}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPopup(null);
                            overlayRef.current?.setPosition(undefined);
                          }}
                          className="rounded p-0.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
                          aria-label="Tutup"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {popup.kind === "area" && (
                        <div className="space-y-0.5 border-t border-slate-100 pt-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Kasus</span>
                            <b className="tabular-nums">{formatVal(getProvinceMetricValue(popup.stat, "kasus", wi))}</b>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Alert / Sinyal</span>
                            <b className="tabular-nums">{formatVal(getProvinceMetricValue(popup.stat, "alert", wi))}</b>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Kejadian KLB</span>
                            <b className="tabular-nums text-red-600">{formatVal(getProvinceMetricValue(popup.stat, "klb", wi))}</b>
                          </div>
                        </div>
                      )}

                      {popup.kind === "unit" && (
                        <div className="space-y-1 border-t border-slate-100 pt-1.5">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                              style={{ backgroundColor: POINT_STATUS_META[popup.unit.status].color }}
                            >
                              {POINT_STATUS_META[popup.unit.status].label}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                              {popup.unit.src === "ebs" ? "Sinyal EBS" : "Agregat IBS"}
                            </span>
                          </div>
                          <div className="flex justify-between pt-1">
                            <span className="text-slate-500">Volume Sinyal</span>
                            <b className="tabular-nums">{nf(popup.val)}</b>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Akurasi Lokasi</span>
                            <b>{popup.unit.lokasi === "c" ? "Pusat kab/kota (c)" : "Koordinat unit (u)"}</b>
                          </div>
                        </div>
                      )}

                      {popup.kind === "cluster" && (
                        <ul className="max-h-40 overflow-y-auto divide-y divide-slate-100 border-t border-slate-100 pt-1">
                          {popup.units.map(({ unit, val }) => (
                            <li key={unit.id}>
                              <button
                                type="button"
                                onClick={() => setPopup({ kind: "unit", unit, val })}
                                className="flex w-full items-center justify-between gap-2 py-1 px-1 text-left hover:bg-slate-50 rounded cursor-pointer"
                              >
                                <span className="flex items-center gap-1.5 min-w-0">
                                  <span
                                    className="h-2 w-2 rounded-full shrink-0"
                                    style={{ backgroundColor: POINT_STATUS_META[unit.status].color }}
                                  />
                                  <span className="truncate">{unit.unit}</span>
                                </span>
                                <b className="tabular-nums shrink-0">{nf(val)}</b>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>,
                popNode
              )
            : null}
        </div>

        {/* RIGHT DOCK: Pengaturan Peta & Lapisan (Default collapsed 40px rail -> 320px panel) */}
        <aside
          className={`shrink-0 border-l border-slate-200 dark:border-[#2e2d3b] bg-white/95 dark:bg-[#16151e] backdrop-blur z-20 flex flex-col h-full transition-all duration-300 ${
            rightDockOpen ? "w-[320px] max-w-[85%]" : "w-10"
          }`}
        >
          {rightDockOpen ? (
            <div className="flex h-full flex-col overflow-hidden">
              <div className="shrink-0 flex items-center justify-between border-b border-slate-100 dark:border-[#2e2d3b] p-3 bg-white dark:bg-[#16151e]">
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-[#00705a]" />
                  <span className="text-sm font-bold text-slate-800 dark:text-white">
                    Pengaturan Peta &amp; Lapisan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setRightDockOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                  aria-label="Tutup pengaturan peta"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 space-y-4 text-xs">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">
                    Visualisasi Kasus &amp; Wilayah
                  </div>
                  <div className="space-y-2.5">
                    {/* Kasus IBS & EBS */}
                    <div
                      className={`rounded-xl border p-2.5 transition ${
                        pointMode !== "off"
                          ? "border-teal-200 bg-white dark:bg-[#1a1922] shadow-2xs"
                          : "border-slate-100 bg-slate-50 dark:bg-[#1a1922]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full bg-blue-600" title="Titik IBS" />
                            <span className="h-2 w-2 rounded-full bg-orange-500" title="Titik EBS" />
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-100 text-xs">
                            Kasus IBS &amp; EBS
                          </span>
                        </div>
                        <SkdrSwitch
                          on={pointMode !== "off"}
                          color="#00705a"
                          label="Tampilkan Kasus IBS & EBS"
                          onChange={() => setPointMode(pointMode === "off" ? "kluster" : "off")}
                        />
                      </div>
                      <p className="mt-0.5 text-[10px] text-slate-500 ml-5">
                        Titik fasyankes · IBS: {countIbs} · EBS: {countEbs} sentinels
                      </p>
                      {pointMode !== "off" && (
                        <div className="mt-2 ml-5 space-y-2">
                          <div className="grid grid-cols-3 gap-1">
                            {(["kluster", "titik", "off"] as const).map((mk) => (
                              <button
                                key={mk}
                                type="button"
                                onClick={() => setPointMode(mk)}
                                className={`rounded-lg py-1 font-bold capitalize transition text-[11px] cursor-pointer ${
                                  pointMode === mk
                                    ? "bg-[#00705a] text-white shadow-xs"
                                    : "bg-slate-100 dark:bg-[#242331] text-slate-600 dark:text-slate-300"
                                }`}
                              >
                                {mk}
                              </button>
                            ))}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                              Opasitas
                            </span>
                            <input
                              type="range"
                              min={0.2}
                              max={1}
                              step={0.05}
                              value={pointOpacity}
                              onChange={(e) => setPointOpacity(Number(e.target.value))}
                              className="h-1 flex-1 cursor-pointer accent-[#00705a]"
                            />
                            <span className="w-8 text-right text-[10px] tabular-nums font-bold text-slate-600">
                              {Math.round(pointOpacity * 100)}%
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Arsiran Wilayah / Choropleth */}
                    <div
                      className={`rounded-xl border p-2.5 transition ${
                        showChoro
                          ? "border-teal-200 bg-white dark:bg-[#1a1922] shadow-2xs"
                          : "border-slate-100 bg-slate-50 dark:bg-[#1a1922]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Shapes className="h-3.5 w-3.5 text-teal-700" />
                          <span className="font-bold text-slate-800 dark:text-slate-100 text-xs">
                            Arsiran wilayah
                          </span>
                        </div>
                        <SkdrSwitch
                          on={showChoro}
                          color="#0f766e"
                          label="Arsiran wilayah 38 provinsi"
                          onChange={() => setShowChoro((v) => !v)}
                        />
                      </div>
                      <p className="mt-0.5 text-[10px] text-slate-500 ml-5">
                        Choropleth 38 provinsi (PR 018)
                      </p>
                      {showChoro && (
                        <div className="mt-2 ml-5 flex items-center gap-2 pt-1 border-t border-slate-100">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                            Opasitas
                          </span>
                          <input
                            type="range"
                            min={0.2}
                            max={1}
                            step={0.05}
                            value={opChoro}
                            onChange={(e) => setOpChoro(Number(e.target.value))}
                            className="h-1 flex-1 cursor-pointer accent-teal-700"
                          />
                          <span className="w-8 text-right text-[10px] tabular-nums font-bold text-slate-600">
                            {Math.round(opChoro * 100)}%
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Heatmap Kepadatan */}
                    <div
                      className={`rounded-xl border p-2.5 transition ${
                        showHeat
                          ? "border-teal-200 bg-white dark:bg-[#1a1922] shadow-2xs"
                          : "border-slate-100 bg-slate-50 dark:bg-[#1a1922]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800 dark:text-slate-100 text-xs">
                          Heatmap Kepadatan
                        </span>
                        <SkdrSwitch
                          on={showHeat}
                          color="#0f766e"
                          label="Heatmap kepadatan"
                          onChange={() => setShowHeat((v) => !v)}
                        />
                      </div>
                      {showHeat && (
                        <div className="mt-2 flex items-center gap-2 pt-1 border-t border-slate-100">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                            Opasitas
                          </span>
                          <input
                            type="range"
                            min={0.2}
                            max={1}
                            step={0.05}
                            value={opHeat}
                            onChange={(e) => setOpHeat(Number(e.target.value))}
                            className="h-1 flex-1 cursor-pointer accent-teal-700"
                          />
                          <span className="w-8 text-right text-[10px] tabular-nums font-bold text-slate-600">
                            {Math.round(opHeat * 100)}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pemilihan Peta Dasar (Basemap) */}
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">
                    Peta Dasar (Basemap)
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ["light", "Terang (Satusehat)"],
                        ["osm", "OpenStreetMap"],
                        ["satellite", "Citra Satelit"],
                        ["none", "Polos (Batas Saja)"],
                      ] as const
                    ).map(([k, l]) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setBaseMap(k)}
                        className={`rounded-lg border px-2 py-1.5 text-left font-bold transition text-[11px] cursor-pointer ${
                          baseMap === k
                            ? "border-teal-700 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300"
                            : "border-slate-200 dark:border-[#373547] bg-white dark:bg-[#1a1922] text-slate-600 dark:text-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setRightDockOpen(true)}
              className="flex h-full w-full flex-col items-center justify-start gap-3 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              title="Buka Pengaturan Peta & Lapisan"
              aria-label="Buka Pengaturan Peta & Lapisan"
            >
              <ChevronLeft className="h-4 w-4 text-slate-400" />
              <Settings className="h-4 w-4 text-[#00705a]" />
              <span
                className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 whitespace-nowrap"
                style={{ writingMode: "vertical-rl" }}
              >
                Pengaturan Lapisan
              </span>
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
