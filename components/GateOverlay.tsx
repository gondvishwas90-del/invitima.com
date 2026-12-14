"use client";

import { useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";

export function GateOverlay({ onOpen }: { onOpen?: () => void }) {
  const [opening, setOpening] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpen?.();
    setTimeout(() => {
      setDismissed(true);
    }, 900);
  };

  return (
    <div
      onClick={handleOpen}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-end bg-[#080e2c] text-[#fbf7f0] transition-all duration-900 ease-in-out cursor-pointer select-none ${
        opening
          ? "opacity-0 scale-110 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Open the palace gates"
    >
      {/* Full-bleed Peacock Gate Background */}
      <img
        src="/images/peacock-gate.jpg"
        alt="Royal Peacock Palace Gate"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Subtle bottom vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,14,44,0.1) 0%, rgba(8,14,44,0.15) 55%, rgba(8,14,44,0.78) 100%)",
        }}
      />

      {/* Center Tap-to-Open Golden Button */}
      <div className="relative z-10 flex flex-col items-center mb-10 sm:mb-14">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen();
          }}
          aria-label="Open the palace gates"
          className="group relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f6e3a8] via-[#d4a94b] to-[#b16f23] text-[#292524] shadow-[0_0_25px_rgba(212,169,75,0.65)] transition-transform duration-300 group-hover:scale-105 cursor-pointer"
        >
          <span className="pointer-events-none absolute -inset-3 rounded-full border border-[#e8cb8a]/60 animate-ping opacity-50" />
          <span className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#f6e3a8]/70" />
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 fill-current"
            aria-hidden="true"
          >
            <path d="M12.5 2a1.5 1.5 0 0 1 1.5 1.5V10h1.25a1.5 1.5 0 0 1 1.5 1.5v.25h.75a1.5 1.5 0 0 1 1.5 1.5v2.92a5.5 5.5 0 0 1-5.5 5.33H11.5a5.5 5.5 0 0 1-4.88-2.96l-2.1-4.05a1.35 1.35 0 0 1 2.24-1.48L8.5 14.5V3.5A1.5 1.5 0 0 1 10 2h2.5Z" />
          </svg>
        </button>

        <span className="mt-3 rounded-full bg-[#080e2c]/75 px-4 py-1 text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#e8cb8a] backdrop-blur-sm border border-[#d4a94b]/30">
          TAP TO OPEN
        </span>
      </div>

      {/* Bottom Couple Title */}
      <div className="relative z-10 pb-8 sm:pb-10 text-center px-4">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[#e8cb8a] mb-1">
          THE WEDDING OF
        </p>
        <h1 className="font-[family-name:var(--font-script)] text-5xl sm:text-6xl md:text-7xl text-[#fbf7f0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          {WEDDING_DATA.couple.groomFirst} &amp;{" "}
          {WEDDING_DATA.couple.brideFirst}
        </h1>
      </div>
    </div>
  );
}
