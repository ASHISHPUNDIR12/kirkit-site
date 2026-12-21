"use client";

import React from "react";
import { MARQUEE_ITEMS } from "@/lib/constants";

export function TickerMarquee() {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Kirkit key capabilities"
      className="relative overflow-hidden bg-forest border-t border-b border-mint-muted/15 py-3.5 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-forest to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-forest to-transparent z-10" />

      <div className="flex w-max animate-marquee">
        {track.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center shrink-0"
            aria-hidden={idx >= MARQUEE_ITEMS.length}
          >
            <span className="px-5 sm:px-7 text-[12px] sm:text-[12.5px] font-bold tracking-[0.12em] uppercase text-mint-muted whitespace-nowrap">
              {item}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-lime shrink-0"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
