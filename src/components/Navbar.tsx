"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { LimeDownloadButton } from "./LimeDownloadButton";
import { ATHLETIC_EASE, NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-canvas/88 backdrop-blur-lg border-b border-border-soft shadow-[0_2px_12px_rgba(18,38,31,0.05)]"
          : "bg-canvas/95 backdrop-blur-sm border-b border-border-soft/50"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8 h-[68px]"
      >
        <a
          href="#top"
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cricket rounded-xl"
          aria-label="Kirkit home"
        >
          <BrandMark variant="light" size="md" />
        </a>

        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-full text-[14px] font-semibold text-ink-muted hover:text-ink hover:bg-field-mint/65 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <LimeDownloadButton
              label="Download App"
              size="sm"
              className="shadow-[0_3px_12px_rgba(18,38,31,0.08)]"
            />
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-soft bg-white text-ink hover:bg-field-mint/50 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: ATHLETIC_EASE }}
            className="md:hidden overflow-hidden border-t border-border-soft bg-canvas/98 backdrop-blur-lg"
          >
            <div className="px-4 py-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl text-[15px] font-semibold text-ink hover:bg-field-mint/70 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <LimeDownloadButton
                  label="Download App"
                  size="md"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
