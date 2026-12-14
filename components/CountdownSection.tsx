"use client";

import { useEffect, useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { DiamondDivider, RevealOnScroll } from "./Ornaments";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(WEDDING_DATA.couple.weddingDateISO));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_DATA.couple.weddingDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <section
      id="invitation"
      className="relative overflow-hidden py-16 sm:py-20 px-4 text-center bg-gradient-to-b from-[#fcefe3] via-[#fbf7f0] to-[#fbf7f0]"
    >
      {/* Subtle Diamond Lattice Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(#d4a94b 1px, transparent 1px), radial-gradient(#d4a94b 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          backgroundPosition: "0 0, 16px 16px",
        }}
      />

      {/* Top-Right Pastel Mandala SVG */}
      <svg
        viewBox="0 0 240 240"
        className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 sm:h-[460px] sm:w-[460px] text-[#6b8e8e]/30"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        aria-hidden="true"
      >
        {[114, 102, 88, 74, 58, 42, 26].map((r, idx) => (
          <circle
            key={r}
            cx="120"
            cy="120"
            r={r}
            strokeDasharray={idx % 2 === 0 ? "3 3" : undefined}
          />
        ))}
        {Array.from({ length: 24 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 15} 120 120)`}>
            <ellipse cx="120" cy="34" rx="7" ry="26" fill="currentColor" fillOpacity="0.08" />
            <ellipse cx="120" cy="68" rx="5" ry="18" />
          </g>
        ))}
      </svg>

      {/* Bottom-Left Pastel Mandala SVG */}
      <svg
        viewBox="0 0 240 240"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 sm:h-[520px] sm:w-[520px] text-[#6b8e8e]/30"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        aria-hidden="true"
      >
        {[114, 102, 88, 74, 58, 42, 26].map((r, idx) => (
          <circle
            key={r}
            cx="120"
            cy="120"
            r={r}
            strokeDasharray={idx % 2 === 0 ? "3 3" : undefined}
          />
        ))}
        {Array.from({ length: 24 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 15} 120 120)`}>
            <ellipse cx="120" cy="34" rx="7" ry="26" fill="currentColor" fillOpacity="0.08" />
            <ellipse cx="120" cy="68" rx="5" ry="18" />
          </g>
        ))}
      </svg>

      {/* Top Divider above Save the Date */}
      <DiamondDivider className="relative z-10 mb-6" />

      {/* Ornate SAVE THE DATE Jharokha Banner */}
      <div className="relative z-10 mx-auto mb-12 max-w-lg">
        <div className="relative rounded-md border-4 border-[#f6e3a8] bg-gradient-to-b from-[#f38020] via-[#e8a825] to-[#f4c430] p-3.5 shadow-xl">
          {/* Pearl Dots along bottom & side borders */}
          <div className="pointer-events-none absolute inset-x-4 bottom-1 flex justify-between" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#fff8dc]/90 shadow-sm" />
            ))}
          </div>

          {/* Corner Lotus SVGs */}
          <svg
            viewBox="0 0 40 30"
            className="absolute top-1.5 left-2 h-7 w-9 drop-shadow"
            aria-hidden="true"
          >
            <path d="M20 2c4 6 6 12 0 20-6-8-4-14 0-20Z" fill="#f9a8d4" />
            <path d="M20 22c-7-1-12-6-14-14 6 3 10 8 14 14Z" fill="#ec4899" />
            <path d="M20 22c7-1 12-6 14-14-6 3-10 8-14 14Z" fill="#ec4899" />
            <path d="M12 24h16" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <svg
            viewBox="0 0 40 30"
            className="absolute top-1.5 right-2 h-7 w-9 drop-shadow"
            aria-hidden="true"
          >
            <path d="M20 2c4 6 6 12 0 20-6-8-4-14 0-20Z" fill="#f9a8d4" />
            <path d="M20 22c-7-1-12-6-14-14 6 3 10 8 14 14Z" fill="#ec4899" />
            <path d="M20 22c7-1 12-6 14-14-6 3-10 8-14 14Z" fill="#ec4899" />
            <path d="M12 24h16" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          {/* Inner Crimson Scalloped Arch */}
          <div className="relative rounded-t-[48px] border-2 border-dotted border-[#fff8dc]/90 bg-gradient-to-b from-[#a5121d] to-[#6e0811] px-8 py-9 shadow-inner">
            <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl tracking-[0.2em] text-[#fbf7f0] uppercase">
              SAVE THE DATE
            </h2>
          </div>
        </div>

        <div className="mt-4 text-[#9e141e] text-lg" aria-hidden="true">
          ⌄
        </div>

        {/* Intricate Multi-Layered Jewel Rosette Mandala SVG */}
        <svg
          viewBox="0 0 120 120"
          className="mx-auto mt-6 h-28 w-28 drop-shadow-md"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="56" fill="#080e2c" stroke="#d4a94b" strokeWidth="1.5" />
          {Array.from({ length: 24 }).map((_, i) => (
            <ellipse
              key={`outer-${i}`}
              cx="60"
              cy="18"
              rx="4.5"
              ry="14"
              fill={i % 2 === 0 ? "#2b7a78" : "#3b82f6"}
              stroke="#e8cb8a"
              strokeWidth="0.6"
              transform={`rotate(${i * 15} 60 60)`}
            />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <ellipse
              key={`mid-${i}`}
              cx="60"
              cy="32"
              rx="5"
              ry="12"
              fill={i % 2 === 0 ? "#8c2c4e" : "#5eead4"}
              stroke="#080e2c"
              strokeWidth="0.6"
              transform={`rotate(${i * 22.5} 60 60)`}
            />
          ))}
          <circle cx="60" cy="60" r="14" fill="#d4a94b" stroke="#fbf7f0" strokeWidth="1" />
          <circle cx="60" cy="60" r="6" fill="#2b7a78" />
        </svg>
      </div>

      <RevealOnScroll className="relative z-10 mx-auto max-w-3xl">
        <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#b16f23] mb-3">
          Together with their families
        </p>
        <p className="font-[family-name:var(--font-cormorant)] text-lg sm:text-xl text-[#3a2e38]/85 leading-relaxed max-w-2xl mx-auto">
          {WEDDING_DATA.invitationText}
        </p>

        <DiamondDivider className="my-10" />

        <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl text-[#292524] mb-8">
          Counting the moments
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {units.map((unit, idx) => {
            const archColors = [
              "from-[#f38020] to-[#d48817] border-[#f6e3a8]",
              "from-[#1d4e89] to-[#0e2a4d] border-[#e8cb8a]",
              "from-[#b03a63] to-[#7a1c3d] border-[#f3dde4]",
              "from-[#9e141e] to-[#690911] border-[#e8cb8a]",
            ];
            return (
              <div
                key={unit.label}
                className={`rounded-t-[36px] rounded-b-xl border-2 bg-gradient-to-b ${archColors[idx]} px-4 py-6 shadow-md text-[#fbf7f0]`}
              >
                <div className="font-[family-name:var(--font-cinzel-decorative)] text-3xl sm:text-4xl text-[#f6e3a8]">
                  {String(unit.value).padStart(2, "0")}
                </div>
                <div className="mt-1.5 text-[11px] uppercase tracking-[0.22em] text-[#fbf7f0]/90">
                  {unit.label}
                </div>
              </div>
            );
          })}
        </div>
      </RevealOnScroll>
    </section>
  );
}
