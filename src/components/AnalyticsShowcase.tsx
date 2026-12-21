"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Target } from "lucide-react";
import { ATHLETIC_EASE, SPRING_SNAPPY } from "@/lib/constants";

type BatterFilter = "all" | "R. Sharma" | "K. Nair" | "A. Verma";

interface Shot {
  id: number;
  angleDeg: number; // 0 = top (straight down ground), clockwise
  dist: number; // 0.35 - 0.98
  kind: "1" | "2" | "3" | "4" | "6" | "wicket";
  zone: string;
  batter: Exclude<BatterFilter, "all">;
}

const WAGON_SHOTS: Shot[] = [
  { id: 1, angleDeg: 28, dist: 0.92, kind: "4", zone: "Long Off", batter: "R. Sharma" },
  { id: 2, angleDeg: 62, dist: 0.98, kind: "6", zone: "Extra Cover", batter: "R. Sharma" },
  { id: 3, angleDeg: 95, dist: 0.89, kind: "4", zone: "Cover Point", batter: "K. Nair" },
  { id: 4, angleDeg: 118, dist: 0.58, kind: "2", zone: "Point", batter: "K. Nair" },
  { id: 5, angleDeg: 148, dist: 0.91, kind: "4", zone: "Third Man", batter: "A. Verma" },
  { id: 6, angleDeg: 196, dist: 0.44, kind: "1", zone: "Fine Leg", batter: "A. Verma" },
  { id: 7, angleDeg: 224, dist: 0.97, kind: "6", zone: "Backward Sq", batter: "R. Sharma" },
  { id: 8, angleDeg: 256, dist: 0.88, kind: "4", zone: "Square Leg", batter: "K. Nair" },
  { id: 9, angleDeg: 292, dist: 0.98, kind: "6", zone: "Mid-Wicket", batter: "A. Verma" },
  { id: 10, angleDeg: 318, dist: 0.65, kind: "2", zone: "Cow Corner", batter: "R. Sharma" },
  { id: 11, angleDeg: 342, dist: 0.91, kind: "4", zone: "Long On", batter: "A. Verma" },
  { id: 12, angleDeg: 8, dist: 0.49, kind: "1", zone: "Straight", batter: "K. Nair" },
  { id: 13, angleDeg: 78, dist: 0.72, kind: "wicket", zone: "Cover (c)", batter: "K. Nair" },
  { id: 14, angleDeg: 274, dist: 0.77, kind: "wicket", zone: "Deep Mid (c)", batter: "A. Verma" },
  { id: 15, angleDeg: 44, dist: 0.52, kind: "1", zone: "Mid Off", batter: "R. Sharma" },
  { id: 16, angleDeg: 168, dist: 0.56, kind: "3", zone: "Fine", batter: "K. Nair" },
  { id: 17, angleDeg: 304, dist: 0.92, kind: "4", zone: "Deep Mid", batter: "R. Sharma" },
  { id: 18, angleDeg: 210, dist: 0.88, kind: "4", zone: "Fine Leg", batter: "A. Verma" },
  { id: 19, angleDeg: 12, dist: 0.98, kind: "6", zone: "Long On", batter: "R. Sharma" },
  { id: 20, angleDeg: 134, dist: 0.42, kind: "1", zone: "Gully", batter: "K. Nair" },
];

const FILTERS: { id: BatterFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "R. Sharma", label: "R. Sharma" },
  { id: "K. Nair", label: "K. Nair" },
  { id: "A. Verma", label: "A. Verma" },
];

function shotStroke(kind: Shot["kind"]): string {
  if (kind === "4") return "#1D5C42";
  if (kind === "6") return "#43559E";
  if (kind === "wicket") return "#A62D2A";
  return "#718B3B";
}

interface OverPoint {
  over: number;
  teamA: number; // cumulative
  teamB: number; // cumulative
  runsA: number;
  wktsA: number;
  wktsB: number;
}

const OVER_DATA: OverPoint[] = [
  { over: 1, teamA: 8, teamB: 6, runsA: 8, wktsA: 0, wktsB: 0 },
  { over: 2, teamA: 21, teamB: 15, runsA: 13, wktsA: 0, wktsB: 1 },
  { over: 3, teamA: 30, teamB: 28, runsA: 9, wktsA: 1, wktsB: 0 },
  { over: 4, teamA: 46, teamB: 39, runsA: 16, wktsA: 0, wktsB: 0 },
  { over: 5, teamA: 55, teamB: 53, runsA: 9, wktsA: 1, wktsB: 0 },
  { over: 6, teamA: 72, teamB: 64, runsA: 17, wktsA: 0, wktsB: 1 },
  { over: 7, teamA: 81, teamB: 79, runsA: 9, wktsA: 0, wktsB: 0 },
  { over: 8, teamA: 96, teamB: 88, runsA: 15, wktsA: 1, wktsB: 1 },
  { over: 9, teamA: 110, teamB: 103, runsA: 14, wktsA: 0, wktsB: 0 },
  { over: 10, teamA: 126, teamB: 118, runsA: 16, wktsA: 0, wktsB: 1 },
];

export function AnalyticsShowcase() {
  const [filter, setFilter] = useState<BatterFilter>("all");
  const [hoveredOver, setHoveredOver] = useState<number | null>(null);

  const visibleShots = useMemo(() => {
    if (filter === "all") return WAGON_SHOTS;
    return WAGON_SHOTS.filter((s) => s.batter === filter);
  }, [filter]);

  const counts = useMemo(() => {
    return {
      all: WAGON_SHOTS.length,
      "R. Sharma": WAGON_SHOTS.filter((s) => s.batter === "R. Sharma").length,
      "K. Nair": WAGON_SHOTS.filter((s) => s.batter === "K. Nair").length,
      "A. Verma": WAGON_SHOTS.filter((s) => s.batter === "A. Verma").length,
    };
  }, []);

  const visibleKindCounts = useMemo(() => {
    return {
      fours: visibleShots.filter((s) => s.kind === "4").length,
      sixes: visibleShots.filter((s) => s.kind === "6").length,
      wickets: visibleShots.filter((s) => s.kind === "wicket").length,
    };
  }, [visibleShots]);

  // Worm chart geometry
  const W = 460;
  const H = 205;
  const padL = 34;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxScore = 140;

  const toX = (overIdx: number) =>
    padL + (overIdx / OVER_DATA.length) * plotW;
  const toY = (score: number) => padT + plotH - (score / maxScore) * plotH;

  const pathA = [
    `M ${toX(0)} ${toY(0)}`,
    ...OVER_DATA.map((d) => `L ${toX(d.over)} ${toY(d.teamA)}`),
  ].join(" ");

  const pathB = [
    `M ${toX(0)} ${toY(0)}`,
    ...OVER_DATA.map((d) => `L ${toX(d.over)} ${toY(d.teamB)}`),
  ].join(" ");

  const maxOverRun = 20;

  return (
    <section
      id="analytics"
      className="py-20 sm:py-24 lg:py-28 bg-white border-t border-border-soft"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: ATHLETIC_EASE }}
          className="max-w-[700px]"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-field-mint border border-border-soft px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.05em] text-cricket">
            <BarChart3 className="w-3.5 h-3.5" />
            Match Analytics
          </span>
          <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-ink">
            Pro-level insights for your gully league
            <span className="text-cricket">.</span>
          </h2>
          <p className="mt-4 text-[16.5px] sm:text-[17.5px] leading-[1.6] text-ink-muted">
            Every ball you tap automatically powers interactive wagon wheels,
            score progression worms, and over-by-over momentum breakdowns.
          </p>
        </motion.div>

        {/* Row 1: Wagon Wheel */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: ATHLETIC_EASE }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="rounded-[28px] bg-canvas border border-border-soft p-6 sm:p-8 shadow-[0_6px_22px_rgba(18,38,31,0.06)]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-cricket">
                    {filter === "all" ? "Boundary Boys Innings" : filter}
                  </p>
                  <p className="text-[16px] font-extrabold text-ink">
                    Shot Distribution Wagon Wheel
                  </p>
                </div>
                <span className="rounded-full bg-white border border-border-soft px-3 py-1 text-[12px] font-bold text-ink tabular-nums">
                  {visibleShots.length} shots
                </span>
              </div>

              {/* Filter Chips with layoutId indicator */}
              <div
                role="tablist"
                aria-label="Filter wagon wheel by batter"
                className="inline-flex flex-wrap gap-1.5 rounded-full bg-white border border-border-soft p-1 mb-6"
              >
                {FILTERS.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setFilter(f.id)}
                      className={`relative px-3.5 py-1.5 rounded-full text-[12.5px] font-bold transition-colors cursor-pointer ${
                        active ? "text-white" : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="wagon-filter-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-forest"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5 tabular-nums">
                        {f.label}
                        <span
                          className={
                            active ? "text-lime" : "text-ink-muted/70"
                          }
                        >
                          {counts[f.id]}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* SVG Wagon Wheel */}
              <div className="relative mx-auto max-w-[350px] aspect-square">
                <svg
                  viewBox="0 0 320 320"
                  className="w-full h-full overflow-visible"
                  role="img"
                  aria-label="Interactive cricket wagon wheel chart"
                >
                  {/* Field grass disk */}
                  <circle
                    cx="160"
                    cy="160"
                    r="142"
                    fill="#DCF0E2"
                    stroke="#1D5C42"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                  />
                  {/* Subtle radial outfield mowing rings */}
                  <circle
                    cx="160"
                    cy="160"
                    r="112"
                    fill="none"
                    stroke="#1D5C42"
                    strokeOpacity="0.1"
                    strokeWidth="12"
                  />
                  {/* 30-yard inner ring */}
                  <circle
                    cx="160"
                    cy="160"
                    r="76"
                    fill="none"
                    stroke="#1D5C42"
                    strokeOpacity="0.4"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                  />
                  {/* Pitch strip */}
                  <rect
                    x="151"
                    y="142"
                    width="18"
                    height="36"
                    rx="3"
                    fill="#FFFFFF"
                    fillOpacity="0.88"
                    stroke="#1D5C42"
                    strokeOpacity="0.3"
                  />
                  {/* Zone labels */}
                  {[
                    { text: "LONG ON", x: 160, y: 31 },
                    { text: "COVER", x: 266, y: 120 },
                    { text: "POINT", x: 274, y: 184 },
                    { text: "FINE LEG", x: 64, y: 242 },
                    { text: "MID-WKT", x: 52, y: 146 },
                  ].map((lbl) => (
                    <text
                      key={lbl.text}
                      x={lbl.x}
                      y={lbl.y}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      letterSpacing="0.06em"
                      fill="#1D5C42"
                      fillOpacity="0.6"
                    >
                      {lbl.text}
                    </text>
                  ))}

                  {/* Shot rays */}
                  {WAGON_SHOTS.map((shot, idx) => {
                    const isVisible =
                      filter === "all" || shot.batter === filter;
                    const rad = ((shot.angleDeg - 90) * Math.PI) / 180;
                    const r = 136 * shot.dist;
                    const endX = 160 + Math.cos(rad) * r;
                    const endY = 160 + Math.sin(rad) * r;
                    const color = shotStroke(shot.kind);

                    return (
                      <g key={shot.id}>
                        <motion.line
                          x1="160"
                          y1="158"
                          x2={endX}
                          y2={endY}
                          stroke={color}
                          strokeWidth={
                            shot.kind === "6"
                              ? 2.8
                              : shot.kind === "4"
                              ? 2.4
                              : shot.kind === "wicket"
                              ? 2.2
                              : 1.5
                          }
                          strokeDasharray={
                            shot.kind === "wicket" ? "4 3" : undefined
                          }
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0.95 }}
                          whileInView={{ pathLength: 1 }}
                          animate={{ opacity: isVisible ? 0.95 : 0.08 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            pathLength: {
                              duration: 0.65,
                              delay: 0.1 + idx * 0.028,
                              ease: ATHLETIC_EASE,
                            },
                            opacity: { duration: 0.25 },
                          }}
                        />
                        <motion.circle
                          cx={endX}
                          cy={endY}
                          r={
                            shot.kind === "6" || shot.kind === "wicket"
                              ? 4.6
                              : shot.kind === "4"
                              ? 4
                              : 2.8
                          }
                          fill={color}
                          stroke="#FFFFFF"
                          strokeWidth="1.2"
                          initial={{ scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1 }}
                          animate={{
                            scale: isVisible ? 1 : 0.6,
                            opacity: isVisible ? 1 : 0.08,
                          }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            scale: {
                              delay: 0.2 + idx * 0.02,
                              duration: 0.28,
                            },
                            opacity: { duration: 0.25 },
                          }}
                        />
                      </g>
                    );
                  })}

                  {/* Batter crease anchor */}
                  <circle cx="160" cy="158" r="5.5" fill="#102E26" />
                  <circle cx="160" cy="158" r="2.2" fill="#C8F35D" />
                </svg>
              </div>

              {/* Legend */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] font-semibold text-ink-muted">
                {[
                  { label: "4s", color: "bg-cricket" },
                  { label: "6s", color: "bg-indigo-six" },
                  { label: "1–3s", color: "bg-olive-run" },
                  { label: "Wickets", color: "bg-wicket-red" },
                ].map((l) => (
                  <span key={l.label} className="inline-flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                    {l.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: ATHLETIC_EASE }}
            className="lg:col-span-6 order-1 lg:order-2 space-y-5 lg:pl-6"
          >
            <div className="w-11 h-11 rounded-2xl bg-forest text-lime inline-flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-[28px] sm:text-[34px] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink">
              Spot every batter&rsquo;s scoring zone instantly.
            </h3>
            <p className="text-[16px] leading-[1.65] text-ink-muted">
              Filter by batter to see every recorded shot direction across the
              ground — whether it&rsquo;s a heavy cover drive game or cowshed
              sixes over mid-wicket. Every delivery stays color-coded in
              Kirkit&rsquo;s crisp match palette.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-2xl bg-field-mint/70 border border-border-soft p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-cricket">
                  Fours
                </p>
                <p className="mt-1 text-[28px] font-extrabold text-ink tabular-nums leading-none">
                  {visibleKindCounts.fours}
                </p>
              </div>
              <div className="rounded-2xl bg-lavender border border-[#C9D3F5] p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-indigo-six">
                  Sixes
                </p>
                <p className="mt-1 text-[28px] font-extrabold text-ink tabular-nums leading-none">
                  {visibleKindCounts.sixes}
                </p>
              </div>
              <div className="rounded-2xl bg-coral border border-[#F3C5BE] p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-wicket-red">
                  Dismissals
                </p>
                <p className="mt-1 text-[28px] font-extrabold text-ink tabular-nums leading-none">
                  {visibleKindCounts.wickets}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Row 2: Worm Chart & Runs per Over */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Worm Chart Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: ATHLETIC_EASE }}
            className="lg:col-span-7 rounded-[28px] bg-canvas border border-border-soft p-6 sm:p-8 shadow-[0_6px_22px_rgba(18,38,31,0.06)] flex flex-col justify-between"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-cricket">
                  Momentum Comparison
                </p>
                <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-ink">
                  Score Progression Worm
                </h3>
              </div>
              <div className="flex items-center gap-4 text-[12px] font-bold">
                <span className="inline-flex items-center gap-1.5 text-ink">
                  <span className="w-3 h-1 rounded-full bg-cricket" />
                  Boundary Boys
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <span className="w-3 h-1 rounded-full bg-indigo-six" />
                  Street XI
                </span>
              </div>
            </div>

            <div className="relative">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Dual innings score progression worm chart"
              >
                {/* Horizontal grid lines */}
                {[0, 35, 70, 105, 140].map((val) => (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={toY(val)}
                      x2={W - padR}
                      y2={toY(val)}
                      stroke="#D4E0D9"
                      strokeDasharray={val === 0 ? undefined : "3 4"}
                    />
                    <text
                      x={padL - 8}
                      y={toY(val) + 3.5}
                      textAnchor="end"
                      fontSize="10"
                      fontWeight="600"
                      fill="#4C6057"
                      className="tabular-nums"
                    >
                      {val}
                    </text>
                  </g>
                ))}

                {/* Hover vertical highlight */}
                {hoveredOver !== null && (
                  <line
                    x1={toX(hoveredOver)}
                    y1={padT}
                    x2={toX(hoveredOver)}
                    y2={padT + plotH}
                    stroke="#102E26"
                    strokeOpacity="0.18"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                )}

                {/* Team B line (Street XI) */}
                <motion.path
                  d={pathB}
                  fill="none"
                  stroke="#43559E"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 1.15, delay: 0.12, ease: ATHLETIC_EASE }}
                />

                {/* Team A line (Boundary Boys) */}
                <motion.path
                  d={pathA}
                  fill="none"
                  stroke="#1D5C42"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 1.15, ease: ATHLETIC_EASE }}
                />

                {/* Wicket dots */}
                {OVER_DATA.map((d, i) => (
                  <g key={d.over}>
                    {d.wktsA > 0 && (
                      <motion.circle
                        cx={toX(d.over)}
                        cy={toY(d.teamA)}
                        r="4.5"
                        fill="#A62D2A"
                        stroke="#FFFFFF"
                        strokeWidth="1.6"
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ delay: 0.35 + i * 0.08, duration: 0.28 }}
                      />
                    )}
                    {d.wktsB > 0 && (
                      <motion.circle
                        cx={toX(d.over)}
                        cy={toY(d.teamB)}
                        r="4"
                        fill="#A62D2A"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ delay: 0.42 + i * 0.08, duration: 0.28 }}
                      />
                    )}

                    {/* X-axis labels */}
                    <text
                      x={toX(d.over)}
                      y={H - 8}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="#4C6057"
                      className="tabular-nums"
                    >
                      {d.over}
                    </text>

                    {/* Invisible hover hit area */}
                    <rect
                      x={toX(d.over) - plotW / (OVER_DATA.length * 2)}
                      y={padT}
                      width={plotW / OVER_DATA.length}
                      height={plotH}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredOver(d.over)}
                      onMouseLeave={() => setHoveredOver(null)}
                    />
                  </g>
                ))}
              </svg>

              {/* Dynamic hover readout */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] font-semibold text-ink-muted bg-white border border-border-soft rounded-xl px-3.5 py-2 tabular-nums">
                {hoveredOver !== null ? (
                  <>
                    <span className="font-bold text-ink">
                      After Over {hoveredOver}
                    </span>
                    <span className="text-cricket">
                      Boundary Boys:{" "}
                      {OVER_DATA[hoveredOver - 1].teamA}
                    </span>
                    <span className="text-indigo-six">
                      Street XI: {OVER_DATA[hoveredOver - 1].teamB}
                    </span>
                  </>
                ) : (
                  <>
                    <span>Hover any over to compare innings totals</span>
                    <span className="inline-flex items-center gap-1.5 text-wicket-red">
                      <span className="w-2 h-2 rounded-full bg-wicket-red" />
                      Red dot = wicket fell
                    </span>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Runs Per Over Bar Chart Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: ATHLETIC_EASE }}
            className="lg:col-span-5 rounded-[28px] bg-canvas border border-border-soft p-6 sm:p-8 shadow-[0_6px_22px_rgba(18,38,31,0.06)] flex flex-col justify-between"
          >
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-cricket">
                Manhattan Breakdown
              </p>
              <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-ink">
                Runs per Over
              </h3>
            </div>

            <div className="mt-6 h-[210px] flex items-end gap-2 sm:gap-2.5 pt-8 pb-2 border-b border-border-soft">
              {OVER_DATA.map((d, idx) => {
                const heightPct = (d.runsA / maxOverRun) * 100;
                const isPeak = d.runsA >= 16;
                return (
                  <div
                    key={d.over}
                    className="flex-1 h-full flex flex-col items-center justify-end gap-1"
                  >
                    <div className="relative w-full flex-1 flex flex-col justify-end items-center">
                      {d.wktsA > 0 && (
                        <span className="mb-1 inline-flex items-center justify-center rounded-full bg-wicket-red text-white text-[9.5px] font-extrabold px-1.5 py-0.5 leading-none tabular-nums">
                          {d.wktsA}w
                        </span>
                      )}
                      <span className="text-[10.5px] font-bold text-ink-muted tabular-nums mb-1">
                        {d.runsA}
                      </span>
                      <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.55,
                          delay: 0.08 + idx * 0.05,
                          ease: ATHLETIC_EASE,
                        }}
                        style={{
                          height: `${heightPct}%`,
                          transformOrigin: "bottom",
                        }}
                        className={`w-full rounded-t-[8px] border ${
                          isPeak
                            ? "bg-lime border-lime-border"
                            : "bg-cricket border-cricket"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 pt-2">
              {OVER_DATA.map((d) => (
                <span
                  key={d.over}
                  className="flex-1 text-center text-[11px] font-bold text-ink-muted tabular-nums"
                >
                  {d.over}
                </span>
              ))}
            </div>

            <p className="mt-4 text-[12px] font-medium text-ink-muted">
              Peak overs highlighted in{" "}
              <span className="font-bold text-ink bg-lime px-1.5 py-0.5 rounded">
                lime
              </span>
              ; wicket markers appear directly above affected overs.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
