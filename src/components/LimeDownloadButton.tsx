"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import { DOWNLOAD_FILENAME, DOWNLOAD_URL, SPRING_SNAPPY } from "@/lib/constants";

interface LimeDownloadButtonProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showSeam?: boolean;
}

export function LimeDownloadButton({
  label = "Download Kirkit",
  size = "md",
  className = "",
  showSeam = true,
}: LimeDownloadButtonProps) {
  const padding =
    size === "sm"
      ? "px-4 py-2 text-[13.5px] gap-2"
      : size === "lg"
      ? "px-7 py-4 text-[16px] gap-2.5"
      : "px-6 py-3.5 text-[15px] gap-2.5";

  return (
    <motion.a
      href={DOWNLOAD_URL}
      download={DOWNLOAD_FILENAME}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={SPRING_SNAPPY}
      className={`group relative overflow-hidden inline-flex items-center justify-center rounded-full bg-lime border border-lime-border text-ink font-bold tracking-[-0.015em] shadow-[0_6px_20px_rgba(200,243,93,0.22)] hover:shadow-[0_10px_28px_rgba(200,243,93,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-forest transition-shadow ${padding} ${className}`}
    >
      {/* Subtle cricket-ball seam sweep on hover */}
      {showSeam && (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 60"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          preserveAspectRatio="none"
        >
          <path
            d="M-12 52 C 35 12, 115 8, 192 -8"
            stroke="#102E26"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="transition-transform duration-500 ease-out group-hover:translate-x-2"
          />
          <path
            d="M-12 58 C 38 18, 118 14, 192 -2"
            stroke="#102E26"
            strokeOpacity="0.11"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            className="transition-transform duration-500 ease-out group-hover:translate-x-2"
          />
        </svg>
      )}
      <ArrowDownToLine className="relative z-10 w-4 h-4 shrink-0 stroke-[2.4] transition-transform duration-200 group-hover:translate-y-0.5" />
      <span className="relative z-10 whitespace-nowrap">{label}</span>
    </motion.a>
  );
}
