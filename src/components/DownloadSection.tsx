"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Smartphone } from "lucide-react";
import { LimeDownloadButton } from "./LimeDownloadButton";
import {
  ATHLETIC_EASE,
  DOWNLOAD_FILENAME,
  DOWNLOAD_URL,
  SPRING_SNAPPY,
} from "@/lib/constants";

interface DownloadSectionProps {
  qrSvg: string;
}

export function DownloadSection({ qrSvg }: DownloadSectionProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(DOWNLOAD_URL);
    } catch {
      // Fallback for non-secure contexts
      const textarea = document.createElement("textarea");
      textarea.value = DOWNLOAD_URL;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <section
      id="download"
      className="py-16 sm:py-20 lg:py-24 bg-canvas border-t border-border-soft"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: ATHLETIC_EASE }}
          className="relative overflow-hidden rounded-[32px] bg-forest text-white p-7 sm:p-10 lg:p-14 shadow-[0_24px_60px_rgba(16,46,38,0.24)] border border-moss"
        >
          {/* Subtle lime radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(200,243,93,0.22) 0%, rgba(200,243,93,0) 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 w-[360px] h-[360px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(29,92,66,0.5) 0%, rgba(16,46,38,0) 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3">
                <img
                  src="/kirkit.webp"
                  alt="Kirkit app icon"
                  className="w-12 h-12 rounded-[14px] shadow-[0_6px_18px_rgba(0,0,0,0.3)] border border-white/15 object-cover"
                />
                <span className="inline-flex items-center gap-1.5 rounded-full bg-moss/90 border border-lime/30 px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.06em] text-lime">
                  Direct Android APK Download
                </span>
              </div>

              <h2 className="text-[clamp(2.2rem,4.8vw,3.65rem)] font-extrabold leading-[1.03] tracking-[-0.048em]">
                Ready for the next over<span className="text-lime">?</span>
              </h2>

              <p className="text-[16.5px] sm:text-[18px] leading-[1.6] text-mint-muted max-w-[540px]">
                Download the latest Kirkit build and bring proper scoring to
                your next match.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <LimeDownloadButton
                  label="Install Latest Build"
                  size="lg"
                  className="w-full sm:w-auto"
                />

                <motion.button
                  type="button"
                  onClick={handleCopy}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SNAPPY}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-mint-muted/30 bg-moss/65 hover:bg-moss px-6 py-4 text-[15px] font-semibold text-white transition-colors cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-2 text-lime font-bold"
                      >
                        <Check className="w-4 h-4" />
                        Copied!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy className="w-4 h-4 text-mint-muted" />
                        Copy install link
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              {/* Compact 3-step install note */}
              <div className="pt-4 border-t border-mint-muted/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px] text-mint-muted">
                {[
                  { step: "1", text: `Tap Download or scan QR` },
                  { step: "2", text: `Allow & install ${DOWNLOAD_FILENAME}` },
                  { step: "3", text: "Open & sign in with Google" },
                ].map((item) => (
                  <div key={item.step} className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-moss border border-lime/35 text-lime font-extrabold text-[11px] inline-flex items-center justify-center shrink-0 tabular-nums">
                      {item.step}
                    </span>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right QR Code Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[270px] rounded-[26px] bg-white p-5 text-center shadow-[0_18px_40px_rgba(0,0,0,0.28)] border border-border-soft">
                <div
                  className="mx-auto w-[196px] h-[196px] rounded-[18px] bg-canvas p-2.5 border border-border-soft flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                  aria-label="QR code to download Kirkit Android APK"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
                <div className="mt-4 flex items-center justify-center gap-1.5 text-[13px] font-bold text-ink">
                  <Smartphone className="w-4 h-4 text-cricket" />
                  Scan with your phone to install
                </div>
                <p className="mt-1 text-[11px] font-mono text-ink-muted truncate">
                  github.com/.../latest/{DOWNLOAD_FILENAME}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
