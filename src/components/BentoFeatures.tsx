"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CloudUpload,
  Database,
  FileDown,
  Globe,
  Lock,
  RotateCcw,
  ShieldCheck,
  Users,
  WifiOff,
  Share2,
  Check,
  PencilLine,
} from "lucide-react";
import { ATHLETIC_EASE } from "@/lib/constants";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: ATHLETIC_EASE,
    },
  }),
};

export function BentoFeatures() {
  return (
    <section
      id="features"
      className="py-20 sm:py-24 lg:py-28 bg-canvas border-t border-border-soft/70"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: ATHLETIC_EASE }}
          className="max-w-[680px]"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-border-soft px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.05em] text-cricket shadow-[0_2px_8px_rgba(18,38,31,0.04)]">
            Match-Day Reliability
          </span>
          <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-ink">
            Built for real grounds,
            <br className="hidden sm:inline" /> not spreadsheets
            <span className="text-cricket">.</span>
          </h2>
          <p className="mt-4 text-[16.5px] sm:text-[17.5px] leading-[1.6] text-ink-muted">
            Every detail is engineered for dusty parks, box-turf cages, and
            weekend league mornings where battery and signal are never
            guaranteed.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 gap-5">
          {/* 1. Large card: Offline-first scorebook */}
          <motion.article
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="md:col-span-4 kirkit-card rounded-[26px] p-6 sm:p-8 flex flex-col justify-between gap-8 transition-shadow hover:shadow-[0_14px_34px_rgba(18,38,31,0.11)]"
          >
            <div className="max-w-[540px]">
              <div className="w-11 h-11 rounded-2xl bg-forest text-lime inline-flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="mt-5 text-[24px] sm:text-[27px] font-extrabold tracking-[-0.03em] text-ink">
                Offline-first scorebook
              </h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.6] text-ink-muted">
                Local SQLite storage per account. Score an entire tournament
                with zero signal. Encrypted cloud backup syncs automatically when
                you reconnect, with keep-both conflict protection so no innings
                ever gets overwritten.
              </p>
            </div>

            {/* Visual sync state diagram */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-canvas border border-border-soft p-4">
                <div className="flex items-center justify-between">
                  <WifiOff className="w-4 h-4 text-cricket" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-cricket bg-field-mint px-2 py-0.5 rounded-full">
                    Ground
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] font-bold text-ink">
                  Zero Signal Mode
                </p>
                <p className="mt-1 text-[12px] text-ink-muted tabular-nums">
                  148 balls written to SQLite
                </p>
              </div>

              <div className="rounded-2xl bg-field-mint/65 border border-live-border/70 p-4">
                <div className="flex items-center justify-between">
                  <CloudUpload className="w-4 h-4 text-live-text" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-live-text bg-white/80 px-2 py-0.5 rounded-full">
                    Reconnected
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] font-bold text-ink">
                  Encrypted Sync
                </p>
                <p className="mt-1 text-[12px] text-ink-muted tabular-nums">
                  Delta uploaded · 2.4 KB
                </p>
              </div>

              <div className="rounded-2xl bg-forest text-white p-4">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="w-4 h-4 text-lime" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-forest bg-lime px-2 py-0.5 rounded-full">
                    Safe
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] font-bold text-white">
                  Keep-Both Guard
                </p>
                <p className="mt-1 text-[12px] text-mint-muted">
                  Zero overwritten scorecards
                </p>
              </div>
            </div>
          </motion.article>

          {/* 2. One-tap Undo & Ball Editing */}
          <motion.article
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 kirkit-card rounded-[26px] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-shadow hover:shadow-[0_14px_34px_rgba(18,38,31,0.11)]"
          >
            <div>
              <div className="w-11 h-11 rounded-2xl bg-field-mint text-cricket inline-flex items-center justify-center">
                <RotateCcw className="w-5 h-5" />
              </div>
              <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.03em] text-ink">
                One-tap Undo &amp; Ball Editing
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-muted">
                Fix a mis-tapped run, wide, or dismissal anytime with full
                delivery history and duplicate-score protection.
              </p>
            </div>

            <div className="rounded-2xl bg-canvas border border-border-soft p-3.5 space-y-2">
              {[
                { ball: "14.1", desc: "A. Verma → 1 run", active: false },
                { ball: "14.2", desc: "K. Nair → 4 (edited)", active: true },
                { ball: "14.3", desc: "K. Nair → Wide +1", active: false },
              ].map((row) => (
                <div
                  key={row.ball}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-[12px] ${
                    row.active
                      ? "bg-lime border border-lime-border font-bold text-ink"
                      : "bg-white border border-border-soft/80 text-ink-muted font-medium"
                  }`}
                >
                  <span className="font-mono tabular-nums font-bold">
                    {row.ball}
                  </span>
                  <span className="truncate mx-2">{row.desc}</span>
                  {row.active ? (
                    <PencilLine className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Check className="w-3.5 h-3.5 shrink-0 opacity-45" />
                  )}
                </div>
              ))}
            </div>
          </motion.article>

          {/* 3. Live Shareable Scorecards (Mint/Lime accent card) */}
          <motion.article
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 rounded-[26px] p-6 sm:p-7 bg-field-mint border border-live-border shadow-[0_5px_16px_rgba(18,38,31,0.07)] flex flex-col justify-between gap-6 transition-shadow hover:shadow-[0_14px_34px_rgba(18,38,31,0.11)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-forest text-lime inline-flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-live-border px-2.5 py-1 text-[11px] font-bold text-live-text">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-live-ping absolute inline-flex h-full w-full rounded-full bg-live-dot opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-live-dot" />
                  </span>
                  Every 5s
                </span>
              </div>
              <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.03em] text-ink">
                Live Shareable Scorecards
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-ink/80">
                Toggle any match public to share a live browser link that
                refreshes every 5 seconds for friends watching from home. Email
                addresses always stay private.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-live-border/80 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[11.5px] font-mono font-semibold text-cricket bg-canvas rounded-xl px-3 py-2 border border-border-soft">
                <span className="truncate">/public/matches/8kP2x9Qv…</span>
                <Share2 className="w-3.5 h-3.5 shrink-0" />
              </div>
              <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-live-text">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                Player emails never exposed publicly
              </p>
            </div>
          </motion.article>

          {/* 4. Squads & Saved Teams (Lavender tint) */}
          <motion.article
            custom={3}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 rounded-[26px] p-6 sm:p-7 bg-lavender border border-[#C9D3F5] shadow-[0_5px_16px_rgba(18,38,31,0.06)] flex flex-col justify-between gap-6 transition-shadow hover:shadow-[0_14px_34px_rgba(18,38,31,0.1)]"
          >
            <div>
              <div className="w-11 h-11 rounded-2xl bg-indigo-six text-white inline-flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.03em] text-ink">
                Squads &amp; Saved Teams
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-ink/80">
                Build your squad once, reuse players across matches, and
                automatically track win rate, recent form pills, and team
                leaders for runs, wickets, and catches.
              </p>
            </div>

            <div className="rounded-2xl bg-white/95 border border-[#C9D3F5] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-extrabold text-ink">
                    Boundary Boys
                  </p>
                  <p className="text-[11px] font-semibold text-ink-muted tabular-nums">
                    Win Rate · 72%
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {[
                    { r: "W", cls: "bg-cricket text-white" },
                    { r: "W", cls: "bg-cricket text-white" },
                    { r: "L", cls: "bg-coral text-wicket-red" },
                    { r: "W", cls: "bg-cricket text-white" },
                    { r: "T", cls: "bg-lavender text-indigo-six" },
                  ].map((pill, i) => (
                    <span
                      key={i}
                      className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-[10.5px] font-extrabold ${pill.cls}`}
                    >
                      {pill.r}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border-soft text-center">
                <div>
                  <p className="text-[10px] font-bold uppercase text-ink-muted">
                    Runs
                  </p>
                  <p className="text-[14px] font-extrabold text-ink tabular-nums">
                    642
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-ink-muted">
                    Wkts
                  </p>
                  <p className="text-[14px] font-extrabold text-indigo-six tabular-nums">
                    29
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-ink-muted">
                    Catches
                  </p>
                  <p className="text-[14px] font-extrabold text-cricket tabular-nums">
                    17
                  </p>
                </div>
              </div>
            </div>
          </motion.article>

          {/* 5. Offline PDF Scorecards (White card) */}
          <motion.article
            custom={4}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 kirkit-card rounded-[26px] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-shadow hover:shadow-[0_14px_34px_rgba(18,38,31,0.11)]"
          >
            <div>
              <div className="w-11 h-11 rounded-2xl bg-coral text-wicket-red inline-flex items-center justify-center">
                <FileDown className="w-5 h-5" />
              </div>
              <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.03em] text-ink">
                Offline PDF Scorecards
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-muted">
                Generate clean HTML/PDF match scorecards right on your phone and
                share instantly via WhatsApp, Drive, or Files, with no internet
                required.
              </p>
            </div>

            <div className="rounded-2xl bg-canvas border border-border-soft p-4">
              <div className="flex items-center justify-between pb-2.5 border-b border-border-soft">
                <div>
                  <p className="text-[12px] font-extrabold text-ink">
                    match-final-scorecard.pdf
                  </p>
                  <p className="text-[10.5px] font-medium text-ink-muted tabular-nums">
                    2 pages · Generated offline
                  </p>
                </div>
                <span className="rounded-full bg-lime border border-lime-border px-2.5 py-0.5 text-[10px] font-extrabold text-ink">
                  PDF
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["WhatsApp", "Drive", "Files"].map((target) => (
                  <span
                    key={target}
                    className="rounded-full bg-white border border-border-soft px-2.5 py-1 text-[11px] font-semibold text-ink-muted"
                  >
                    {target}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
