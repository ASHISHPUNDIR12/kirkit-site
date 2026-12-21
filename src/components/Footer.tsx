import React from "react";
import { BrandMark } from "./BrandMark";
import { DOWNLOAD_FILENAME, DOWNLOAD_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-canvas border-t border-border-soft py-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <BrandMark variant="light" size="sm" />
            <p className="mt-2.5 text-[14px] font-semibold text-ink-muted">
              Your game. Your record.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-semibold text-ink-muted">
            <a href="#features" className="hover:text-ink transition-colors">
              Features
            </a>
            <a href="#demo" className="hover:text-ink transition-colors">
              Live Demo
            </a>
            <a href="#analytics" className="hover:text-ink transition-colors">
              Analytics
            </a>
            <a href="#stats" className="hover:text-ink transition-colors">
              Stats
            </a>
            <a
              href={DOWNLOAD_URL}
              download={DOWNLOAD_FILENAME}
              className="hover:text-cricket transition-colors"
            >
              Download
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12.5px] font-medium text-ink-muted">
          <p>
            Made for gully, turf &amp; weekend cricket · Built by{" "}
            <span className="font-bold text-ink">Ashish Pundir</span>
          </p>
          <p>&copy; 2026 Ashish Pundir · Kirkit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
