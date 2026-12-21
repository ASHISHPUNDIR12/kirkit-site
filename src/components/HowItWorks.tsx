"use client";

import React from "react";
import { motion } from "framer-motion";
import { Share2, Smartphone, Zap } from "lucide-react";
import { ATHLETIC_EASE } from "@/lib/constants";

const STEPS = [
  {
    num: "01",
    icon: Smartphone,
    title: "Install & Sign In",
    desc: "Open Kirkit on your phone and continue with Google in one tap to unlock encrypted backups and your career profile.",
  },
  {
    num: "02",
    icon: Zap,
    title: "Pick Squads & Score",
    desc: "Set your overs limit, pick opening batters and bowler, and tap every ball offline, with zero signal required.",
  },
  {
    num: "03",
    icon: Share2,
    title: "Share & Track Forever",
    desc: "Export clean PDF scorecards, share a live 5-second web link, and watch verified career stats grow after every game.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-24 bg-white border-t border-border-soft">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: ATHLETIC_EASE }}
          className="text-center max-w-[600px] mx-auto"
        >
          <span className="inline-flex items-center rounded-full bg-field-mint border border-border-soft px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.05em] text-cricket">
            How It Works
          </span>
          <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.1rem)] font-extrabold leading-[1.07] tracking-[-0.045em] text-ink">
            From toss to scorecard in 3 steps<span className="text-cricket">.</span>
          </h2>
        </motion.div>

        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Animated connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-[34px] left-[16%] right-[16%] h-[2px] overflow-hidden"
          >
            <div className="absolute inset-0 bg-border-soft" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cricket via-lime-border to-cricket origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.05, delay: 0.15, ease: ATHLETIC_EASE }}
            />
          </div>

          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.14,
                  ease: ATHLETIC_EASE,
                }}
                className="relative flex flex-col items-start md:items-center md:text-center"
              >
                <div className="relative z-10 flex items-center justify-center w-[68px] h-[68px] rounded-[22px] bg-forest text-lime shadow-[0_8px_22px_rgba(16,46,38,0.16)] border-4 border-white">
                  <Icon className="w-6 h-6" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-lime border border-lime-border text-ink text-[11px] font-extrabold inline-flex items-center justify-center tabular-nums">
                    {step.num}
                  </span>
                </div>

                <h3 className="mt-6 text-[20px] font-extrabold tracking-[-0.025em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-muted max-w-[330px]">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
