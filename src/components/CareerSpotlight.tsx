"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView } from "framer-motion";
import { ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { ATHLETIC_EASE, SPRING_SNAPPY } from "@/lib/constants";

type StatTab = "batting" | "bowling" | "fielding";
type FormatFilter = "all" | "tennis" | "leather";

interface ProfileData {
  matches: number;
  runs: number;
  wickets: number;
  form: { score: number; opp: string }[];
  batting: { label: string; value: string }[];
  bowling: { label: string; value: string }[];
  fielding: { label: string; value: string }[];
}

const PROFILES: Record<FormatFilter, ProfileData> = {
  all: {
    matches: 48,
    runs: 1428,
    wickets: 54,
    form: [
      { score: 58, opp: "WCC" },
      { score: 41, opp: "PKX" },
      { score: 72, opp: "KCC" },
      { score: 26, opp: "SXI" },
      { score: 49, opp: "TFC" },
      { score: 63, opp: "GCC" },
    ],
    batting: [
      { label: "Average", value: "38.6" },
      { label: "Strike Rate", value: "148.2" },
      { label: "High Score", value: "84*" },
      { label: "50s / 100s", value: "9 / 0" },
      { label: "Fours", value: "132" },
      { label: "Sixes", value: "61" },
    ],
    bowling: [
      { label: "Economy", value: "6.42" },
      { label: "Bowling Avg", value: "16.8" },
      { label: "Best Figures", value: "4/14" },
      { label: "Overs", value: "141.2" },
      { label: "Strike Rate", value: "15.7" },
      { label: "Maidens", value: "6" },
    ],
    fielding: [
      { label: "Catches", value: "27" },
      { label: "Stumpings", value: "4" },
      { label: "Run-outs", value: "11" },
    ],
  },
  tennis: {
    matches: 31,
    runs: 912,
    wickets: 34,
    form: [
      { score: 19, opp: "SXI" },
      { score: 54, opp: "TFC" },
      { score: 31, opp: "KCC" },
      { score: 63, opp: "GCC" },
      { score: 22, opp: "WCC" },
      { score: 49, opp: "PKX" },
    ],
    batting: [
      { label: "Average", value: "41.5" },
      { label: "Strike Rate", value: "164.8" },
      { label: "High Score", value: "76*" },
      { label: "50s / 100s", value: "6 / 0" },
      { label: "Fours", value: "84" },
      { label: "Sixes", value: "47" },
    ],
    bowling: [
      { label: "Economy", value: "7.18" },
      { label: "Bowling Avg", value: "15.2" },
      { label: "Best Figures", value: "4/14" },
      { label: "Overs", value: "72.0" },
      { label: "Strike Rate", value: "12.7" },
      { label: "Maidens", value: "3" },
    ],
    fielding: [
      { label: "Catches", value: "18" },
      { label: "Stumpings", value: "2" },
      { label: "Run-outs", value: "8" },
    ],
  },
  leather: {
    matches: 17,
    runs: 516,
    wickets: 20,
    form: [
      { score: 72, opp: "DCC" },
      { score: 41, opp: "RCC" },
      { score: 26, opp: "NCC" },
      { score: 58, opp: "VCC" },
      { score: 39, opp: "LCC" },
      { score: 44, opp: "ECC" },
    ],
    batting: [
      { label: "Average", value: "34.4" },
      { label: "Strike Rate", value: "126.1" },
      { label: "High Score", value: "84*" },
      { label: "50s / 100s", value: "3 / 0" },
      { label: "Fours", value: "48" },
      { label: "Sixes", value: "14" },
    ],
    bowling: [
      { label: "Economy", value: "5.24" },
      { label: "Bowling Avg", value: "19.5" },
      { label: "Best Figures", value: "3/18" },
      { label: "Overs", value: "69.2" },
      { label: "Strike Rate", value: "22.3" },
      { label: "Maidens", value: "3" },
    ],
    fielding: [
      { label: "Catches", value: "9" },
      { label: "Stumpings", value: "2" },
      { label: "Run-outs", value: "3" },
    ],
  },
};

function CountUpStat({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(display, value, {
      duration: 0.85,
      ease: ATHLETIC_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, inView]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-IN")}
    </span>
  );
}

export function CareerSpotlight() {
  const [tab, setTab] = useState<StatTab>("batting");
  const [format, setFormat] = useState<FormatFilter>("all");

  const profile = PROFILES[format];
  const maxFormScore = 80;

  return (
    <section
      id="stats"
      className="py-20 sm:py-24 lg:py-28 bg-canvas border-t border-border-soft"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: ATHLETIC_EASE }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-border-soft px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.05em] text-cricket shadow-[0_2px_8px_rgba(18,38,31,0.04)]">
              <Trophy className="w-3.5 h-3.5" />
              My Cricket Profile
            </span>
            <h2 className="text-[clamp(2rem,4.4vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-ink">
              Every weekend inning, verified in one profile
              <span className="text-cricket">.</span>
            </h2>
            <p className="text-[16.5px] leading-[1.65] text-ink-muted">
              Sign in with Google, link your email on any scorecard, and Kirkit
              automatically pulls synced career performances across every team,
              tournament, and scorer.
            </p>
            <ul className="space-y-3 pt-1">
              {[
                "Filter seamlessly by ball type, overs limit, and format.",
                "Cached career stats stay readable even when you go offline.",
                "Public scorecards never reveal your personal email address.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] font-semibold text-ink"
                >
                  <ShieldCheck className="w-4.5 h-4.5 text-cricket shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Deep Forest App Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: ATHLETIC_EASE }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-[30px] bg-forest text-white p-6 sm:p-8 shadow-[0_24px_54px_rgba(16,46,38,0.22)] border border-moss">
              {/* Subtle radial lime glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-lime/12 blur-3xl"
              />

              {/* Profile header + Format pills */}
              <div className="relative flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-mint-muted/15">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-lime text-forest font-extrabold text-[18px] inline-flex items-center justify-center shrink-0">
                    AV
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-[18px] font-extrabold tracking-[-0.02em]">
                        Aarav Verma
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-moss px-2 py-0.5 text-[10.5px] font-bold text-lime">
                        <Sparkles className="w-3 h-3" />
                        Synced
                      </span>
                    </div>
                    <p className="text-[12.5px] text-mint-muted font-medium">
                      All-Rounder · Right-hand Bat
                    </p>
                  </div>
                </div>

                {/* Format filter */}
                <div className="inline-flex rounded-full bg-moss/70 border border-mint-muted/15 p-1">
                  {(
                    [
                      { id: "all", label: "All Balls" },
                      { id: "tennis", label: "Tennis" },
                      { id: "leather", label: "Leather" },
                    ] as const
                  ).map((f) => {
                    const active = format === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFormat(f.id)}
                        className={`relative px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
                          active
                            ? "text-forest"
                            : "text-mint-muted hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="career-format-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-full bg-lime"
                          />
                        )}
                        <span className="relative z-10">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Giant Headline Stats in Electric Lime */}
              <div className="relative grid grid-cols-3 gap-4 py-6 border-b border-mint-muted/15">
                {[
                  { label: "Matches", value: profile.matches },
                  { label: "Runs", value: profile.runs },
                  { label: "Wickets", value: profile.wickets },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.07em] text-mint-muted">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[clamp(2rem,4.2vw,3.3rem)] font-extrabold leading-none tracking-[-0.045em] text-lime tabular-nums">
                      <CountUpStat value={stat.value} />
                    </p>
                  </div>
                ))}
              </div>

              {/* Batting / Bowling / Fielding Tabs */}
              <div className="relative pt-6">
                <div
                  role="tablist"
                  aria-label="Career stat categories"
                  className="inline-flex rounded-full bg-moss/70 border border-mint-muted/15 p-1 mb-5"
                >
                  {(["batting", "bowling", "fielding"] as const).map((t) => {
                    const active = tab === t;
                    return (
                      <button
                        key={t}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setTab(t)}
                        className={`relative px-4 py-1.5 rounded-full text-[12.5px] font-bold capitalize transition-colors cursor-pointer ${
                          active
                            ? "text-forest"
                            : "text-mint-muted hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="career-stat-tab"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-full bg-white"
                          />
                        )}
                        <span className="relative z-10">{t}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${format}-${tab}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: ATHLETIC_EASE }}
                    className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                  >
                    {profile[tab].map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl bg-moss/65 border border-mint-muted/12 px-4 py-3.5"
                      >
                        <p className="text-[11px] font-semibold text-mint-muted uppercase tracking-[0.04em]">
                          {metric.label}
                        </p>
                        <p className="mt-1 text-[22px] font-extrabold text-white tabular-nums tracking-[-0.02em]">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Recent Batting Form Bar Chart */}
              <div className="relative mt-7 pt-5 border-t border-mint-muted/15">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-mint-muted">
                    Recent Batting Form (Last 6)
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-mint-muted">
                    <span className="w-2.5 h-2.5 rounded-sm bg-lime" />
                    Latest Match
                  </span>
                </div>
                <div className="h-[108px] flex items-end gap-2 sm:gap-3 pt-4 border-b border-mint-muted/15 pb-1.5">
                  {profile.form.map((inn, idx) => {
                    const hPct = Math.max(12, (inn.score / maxFormScore) * 100);
                    const isLatest = idx === profile.form.length - 1;
                    return (
                      <div
                        key={`${format}-${inn.opp}-${idx}`}
                        className="flex-1 h-full flex flex-col justify-end items-center gap-1"
                      >
                        <span className="text-[10px] font-bold tabular-nums text-mint-muted">
                          {inn.score}
                        </span>
                        <motion.div
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          animate={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 0.5,
                            delay: idx * 0.045,
                            ease: ATHLETIC_EASE,
                          }}
                          style={{
                            height: `${hPct}%`,
                            transformOrigin: "bottom",
                          }}
                          className={`w-full rounded-t-[6px] ${
                            isLatest ? "bg-lime" : "bg-mint-muted/45"
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2 sm:gap-3 pt-1.5">
                  {profile.form.map((inn, idx) => (
                    <span
                      key={`${inn.opp}-lbl-${idx}`}
                      className="flex-1 text-center text-[10px] font-semibold text-mint-muted/80 uppercase"
                    >
                      {inn.opp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
