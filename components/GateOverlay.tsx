"use client";

import { useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";

export function GateOverlay({ onOpen }: { onOpen?: () => void }) {
  const [stage, setStage] = useState<"idle" | "doors" | "zoom">("idle");
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleOpen = () => {
    if (stage !== "idle") return;
    setStage("doors");
    onOpen?.();
    setTimeout(() => {
      setStage("zoom");
    }, 650);
    setTimeout(() => {
      setDismissed(true);
    }, 1550);
  };

  return (
    <div
      onClick={handleOpen}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-end bg-[#080e2c] text-[#fbf7f0] transition-all duration-900 ease-in-out cursor-pointer select-none ${
        stage === "zoom"
          ? "opacity-0 scale-150 pointer-events-none"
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

      {/* Center Wooden Door Split Animation */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[48%] mx-auto w-44 sm:w-56 overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 w-1/2 bg-[#3d2314]/85 border-r border-[#d4a94b]/60 transition-transform duration-700 ease-in-out ${
            stage !== "idle" ? "-translate-x-full" : "translate-x-0 opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 right-0 w-1/2 bg-[#3d2314]/85 border-l border-[#d4a94b]/60 transition-transform duration-700 ease-in-out ${
            stage !== "idle" ? "translate-x-full" : "translate-x-0 opacity-0"
          }`}
        />
      </div>

      {/* Warm Golden Light Bloom when walking through the gate */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          stage === "zoom" ? "opacity-100" : stage === "doors" ? "opacity-55" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,232,179,0.95) 0%, rgba(232,190,120,0.85) 55%, rgba(160,120,70,0.9) 100%)",
        }}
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
      <div
        className={`relative z-10 flex flex-col items-center mb-10 sm:mb-14 transition-opacity duration-300 ${
          stage !== "idle" ? "opacity-0" : "opacity-100"
        }`}
      >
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
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v0" />
            <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
            <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
            <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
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
