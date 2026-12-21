"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Database,
  FileText,
  Globe,
  ShieldCheck,
  WifiOff,
  RotateCcw,
} from "lucide-react";
import { LimeDownloadButton } from "./LimeDownloadButton";
import { ATHLETIC_EASE } from "@/lib/constants";

const HEADLINE_LINES = [
  { text: "Game on.", accent: false },
  { text: "Score every ball.", accent: true },
  { text: "Wherever you play.", accent: false },
];

const TRUST_ITEMS = [
  { icon: Database, label: "Works Offline · SQLite On-Device" },
  { icon: FileText, label: "PDF Scorecards" },
  { icon: Globe, label: "Live Web Links" },
  { icon: ShieldCheck, label: "Google Sign-In" },
];

export function Hero() {
  const [heroImgOk, setHeroImgOk] = useState(true);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-forest text-white"
    >
      {/* Optional golden-hour cricket hero backdrop with seamless deep-forest scrim */}
      <div className="pointer-events-none absolute inset-0">
        {heroImgOk && (
          <img
            src="/cricket-hero.jpg"
            alt=""
            aria-hidden="true"
            onError={() => setHeroImgOk(false)}
            className="h-full w-full object-cover object-[72%_center] opacity-55 scale-[1.02]"
          />
        )}
        {/* Atmospheric deep-forest stadium pitch gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 70% at 78% 42%, rgba(200,243,93,0.14) 0%, rgba(28,73,57,0.42) 38%, rgba(16,46,38,0.96) 76%), linear-gradient(105deg, rgba(16,46,38,0.98) 0%, rgba(16,46,38,0.92) 48%, rgba(16,46,38,0.58) 100%)",
          }}
        />

        {/* Crisp SVG pitch arcs & animated cricket-ball seam trajectory */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          fill="none"
          className="absolute inset-0 h-full w-full opacity-55"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Outer stadium boundary arc */}
          <ellipse
            cx="1040"
            cy="420"
            rx="540"
            ry="320"
            stroke="#CBE2D3"
            strokeOpacity="0.1"
            strokeWidth="1.25"
          />
          {/* Inner 30-yard circle */}
          <ellipse
            cx="1040"
            cy="420"
            rx="310"
            ry="185"
            stroke="#CBE2D3"
            strokeOpacity="0.12"
            strokeWidth="1.25"
            strokeDasharray="6 8"
          />
          {/* Pitch strip silhouette */}
          <rect
            x="992"
            y="365"
            width="96"
            height="112"
            rx="8"
            transform="rotate(-12 1040 420)"
            fill="#1C4939"
            fillOpacity="0.32"
            stroke="#CBE2D3"
            strokeOpacity="0.14"
          />
          {/* Animated ball flight seam arc */}
          <motion.path
            d="M 520 620 Q 820 140 1290 250"
            stroke="#C8F35D"
            strokeOpacity="0.36"
            strokeWidth="2"
            strokeDasharray="8 8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.35, ease: ATHLETIC_EASE }}
          />
          <motion.circle
            cx="1290"
            cy="250"
            r="5"
            fill="#C8F35D"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.9 }}
            transition={{ duration: 0.4, delay: 1.85, ease: ATHLETIC_EASE }}
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left copy column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: ATHLETIC_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full bg-live-bg border border-live-border px-3.5 py-1.5 text-[11.5px] sm:text-[12px] font-bold tracking-[0.06em] uppercase text-live-text shadow-[0_4px_14px_rgba(16,46,38,0.28)]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-live-ping absolute inline-flex h-full w-full rounded-full bg-live-dot opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-live-dot" />
              </span>
              <span>Offline-first cricket scorer</span>
            </motion.div>

            <h1 className="mt-6 text-[clamp(2.55rem,6vw,4.75rem)] font-extrabold leading-[1.01] tracking-[-0.052em]">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={line.text} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${
                      line.accent ? "text-lime" : "text-white"
                    }`}
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.62,
                      delay: 0.08 + idx * 0.1,
                      ease: ATHLETIC_EASE,
                    }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: ATHLETIC_EASE }}
              className="mt-5 max-w-[540px] text-[16.5px] sm:text-[18px] leading-[1.6] text-mint-muted font-medium"
            >
              Ball-by-ball scoring, wagon wheels, live shareable scorecards, PDF
              exports, and verified career stats — even when your ground has
              zero signal.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46, ease: ATHLETIC_EASE }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <LimeDownloadButton
                label="Download Kirkit"
                size="lg"
                className="w-full sm:w-auto"
              />
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-mint-muted/30 bg-moss/45 hover:bg-moss/80 px-6 py-4 text-[15.5px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <span>Try live scorer</span>
                <ArrowDown className="w-4 h-4 text-lime" />
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.62, ease: ATHLETIC_EASE }}
              className="mt-9 pt-6 border-t border-mint-muted/15 w-full grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-5 text-[13px] font-medium text-mint-muted"
            >
              {TRUST_ITEMS.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2">
                  <Icon className="w-4 h-4 text-lime shrink-0" />
                  <span>{label}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right visual column — floating tilted live phone mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 32, rotate: 4 }}
              animate={{ opacity: 1, y: 0, rotate: 2.2 }}
              transition={{ duration: 0.85, delay: 0.25, ease: ATHLETIC_EASE }}
              className="relative w-full max-w-[330px] sm:max-w-[356px]"
            >
              {/* Soft lime glow behind phone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-[48px] bg-lime/15 blur-3xl"
              />

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative rounded-[38px] bg-[#0B1F19] p-2.5 shadow-[0_28px_60px_rgba(0,0,0,0.48)] border border-white/15"
              >
                {/* Inner phone screen */}
                <div className="rounded-[30px] bg-canvas text-ink overflow-hidden">
                  {/* Phone notch bar */}
                  <div className="bg-forest px-5 pt-3 pb-2.5 flex items-center justify-between text-[11px] font-semibold text-mint-muted">
                    <span className="tabular-nums">17:42</span>
                    <div className="w-16 h-4 rounded-full bg-[#091813]" />
                    <span className="inline-flex items-center gap-1 text-lime">
                      <WifiOff className="w-3 h-3" />
                      <span>Local</span>
                    </span>
                  </div>

                  {/* Match scorecard header inside phone */}
                  <div className="bg-forest px-5 pt-2 pb-5 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-mint-muted">
                        2nd Innings · Turf Final
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-live-bg border border-live-border px-2 py-0.5 text-[10px] font-bold text-live-text">
                        <span className="h-1.5 w-1.5 rounded-full bg-live-dot" />
                        LIVE
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <div>
                        <p className="text-[12px] font-semibold text-mint-muted">
                          Boundary Boys
                        </p>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span className="text-[38px] font-extrabold leading-none tracking-[-0.04em] tabular-nums text-white">
                            142/4
                          </span>
                          <span className="text-[14px] font-semibold text-mint-muted tabular-nums">
                            14.3 ov
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10.5px] uppercase tracking-[0.05em] text-mint-muted font-semibold">
                          CRR
                        </p>
                        <p className="text-[18px] font-extrabold text-lime tabular-nums">
                          9.79
                        </p>
                      </div>
                    </div>

                    {/* Target chase banner */}
                    <div className="mt-3.5 rounded-xl bg-moss/85 border border-lime/25 px-3 py-2 flex items-center justify-between text-[11.5px]">
                      <span className="font-semibold text-mint-muted">
                        Target <strong className="text-white tabular-nums">168</strong>
                      </span>
                      <span className="font-bold text-lime tabular-nums">
                        Need 26 off 33 balls
                      </span>
                    </div>
                  </div>

                  {/* Active batters strip */}
                  <div className="px-4 py-3 bg-white border-b border-border-soft flex items-center justify-between text-[12px]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 font-bold text-ink">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-cricket" />
                        <span>R. Sharma*</span>
                        <span className="tabular-nums font-mono text-[11.5px] text-cricket">
                          58(31)
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-medium text-ink-muted pl-3.5">
                        <span>K. Verma</span>
                        <span className="tabular-nums font-mono text-[11px]">
                          24(19)
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-[0.05em] text-ink-muted">
                        Bowler
                      </p>
                      <p className="font-bold text-ink">S. Khan</p>
                      <p className="text-[11px] font-mono text-ink-muted tabular-nums">
                        2.3-0-26-1
                      </p>
                    </div>
                  </div>

                  {/* Current over chips */}
                  <div className="px-4 py-2.5 bg-canvas flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-ink-muted">
                      This Over
                    </span>
                    <div className="flex items-center gap-1.5">
                      {[
                        { label: "4", cls: "bg-lime border-lime-border text-ink" },
                        { label: "1", cls: "bg-white border-border-soft text-ink" },
                        { label: "6", cls: "bg-lime border-lime-border text-ink" },
                      ].map((b, i) => (
                        <span
                          key={i}
                          className={`w-7 h-7 rounded-full border inline-flex items-center justify-center text-[11.5px] font-extrabold tabular-nums ${b.cls}`}
                        >
                          {b.label}
                        </span>
                      ))}
                      <span className="w-7 h-7 rounded-full border border-dashed border-border-soft inline-flex items-center justify-center text-[10px] text-ink-muted">
                        ·
                      </span>
                    </div>
                  </div>

                  {/* Live scoring keypad preview */}
                  <div className="p-3.5 bg-white border-t border-border-soft">
                    <div className="grid grid-cols-3 gap-2">
                      {["0", "1", "2"].map((val) => (
                        <div
                          key={val}
                          className="h-11 rounded-2xl border border-border-soft bg-canvas flex items-center justify-center text-[16px] font-bold text-ink tabular-nums"
                        >
                          {val}
                        </div>
                      ))}
                      <div className="h-11 rounded-2xl border border-border-soft bg-canvas flex items-center justify-center text-[16px] font-bold text-ink tabular-nums">
                        3
                      </div>
                      <div className="h-11 rounded-2xl border border-lime-border bg-lime flex items-center justify-center text-[17px] font-extrabold text-ink tabular-nums shadow-[0_3px_10px_rgba(200,243,93,0.4)]">
                        4
                      </div>
                      <div className="h-11 rounded-2xl border border-lime-border bg-lime flex items-center justify-center text-[17px] font-extrabold text-ink tabular-nums shadow-[0_3px_10px_rgba(200,243,93,0.4)]">
                        6
                      </div>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      <div className="h-9 rounded-xl border border-border-soft bg-field-mint/50 flex items-center justify-center text-[12px] font-bold text-cricket">
                        Wide
                      </div>
                      <div className="h-9 rounded-xl border border-border-soft bg-canvas flex items-center justify-center gap-1 text-[12px] font-bold text-ink-muted">
                        <RotateCcw className="w-3.5 h-3.5" />
                        Undo
                      </div>
                      <div className="h-9 rounded-xl border border-wicket-red/25 bg-wicket-red flex items-center justify-center text-[12px] font-extrabold text-white">
                        Wicket
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge chip */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, x: -16 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.72, ease: ATHLETIC_EASE }}
                className="hidden sm:flex absolute -left-8 bottom-24 items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-ink border border-border-soft shadow-[0_10px_24px_rgba(16,46,38,0.28)] -rotate-3"
              >
                <span className="w-7 h-7 rounded-xl bg-field-mint text-cricket font-extrabold text-[12px] inline-flex items-center justify-center">
                  6!
                </span>
                <div className="leading-tight">
                  <p className="text-[11.5px] font-extrabold">Saved to SQLite</p>
                  <p className="text-[10px] font-medium text-ink-muted tabular-nums">
                    Syncs on signal · 0ms lag
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
