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
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 sm:h-[420px] sm:w-[420px] text-[#8a9e7e]/25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="95" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="80" />
        <circle cx="100" cy="100" r="65" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="48" />
        <circle cx="100" cy="100" r="30" />
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse
            key={i}
            cx="100"
            cy="35"
            rx="10"
            ry="30"
            transform={`rotate(${i * 22.5} 100 100)`}
          />
        ))}
      </svg>

      {/* Bottom-Left Pastel Mandala SVG */}
      <svg
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 sm:h-[440px] sm:w-[440px] text-[#b03a63]/20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="95" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="80" />
        <circle cx="100" cy="100" r="65" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="48" />
        <circle cx="100" cy="100" r="30" />
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse
            key={i}
            cx="100"
            cy="35"
            rx="10"
            ry="30"
            transform={`rotate(${i * 22.5} 100 100)`}
          />
        ))}
      </svg>

      {/* Top Divider above Save the Date */}
      <DiamondDivider className="relative z-10 mb-6" />

      {/* Ornate SAVE THE DATE Jharokha Banner */}
      <div className="relative z-10 mx-auto mb-12 max-w-md">
        <div className="relative rounded-md border-4 border-[#e8cb8a] bg-gradient-to-b from-[#f38020] via-[#e8a825] to-[#f4c430] p-2.5 shadow-xl">
          {/* Corner Lotus SVGs */}
          <svg
            viewBox="0 0 32 24"
            className="absolute top-1.5 left-2 h-5 w-6"
            aria-hidden="true"
          >
            <path d="M16 2c3 5 5 10 0 16-5-6-3-11 0-16Z" fill="#f472b6" />
            <path d="M16 18c-6-1-10-5-11-11 5 2 8 6 11 11Z" fill="#ec4899" />
            <path d="M16 18c6-1 10-5 11-11-5 2-8 6-11 11Z" fill="#ec4899" />
          </svg>
          <svg
            viewBox="0 0 32 24"
            className="absolute top-1.5 right-2 h-5 w-6"
            aria-hidden="true"
          >
            <path d="M16 2c3 5 5 10 0 16-5-6-3-11 0-16Z" fill="#f472b6" />
            <path d="M16 18c-6-1-10-5-11-11 5 2 8 6 11 11Z" fill="#ec4899" />
            <path d="M16 18c6-1 10-5 11-11-5 2-8 6-11 11Z" fill="#ec4899" />
          </svg>

          {/* Inner Crimson Arch */}
          <div className="rounded-t-[44px] border-2 border-[#f6e3a8]/85 bg-gradient-to-b from-[#a5121d] to-[#740912] px-6 py-8 shadow-inner">
            <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl tracking-[0.18em] text-[#fbf7f0] uppercase">
              SAVE THE DATE
            </h2>
          </div>
        </div>

        <div className="mt-4 text-[#9e141e] text-lg" aria-hidden="true">
          ⌄
        </div>

        {/* Jewel Rosette Mandala SVG */}
        <svg
          viewBox="0 0 100 100"
          className="mx-auto mt-6 h-24 w-24 drop-shadow-md"
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="46" fill="#080e2c" stroke="#d4a94b" strokeWidth="2" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="22"
              rx="7"
              ry="18"
              fill={i % 2 === 0 ? "#2b7a78" : "#8c2c4e"}
              stroke="#e8cb8a"
              strokeWidth="0.8"
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="14" fill="#d4a94b" />
          <circle cx="50" cy="50" r="7" fill="#080e2c" />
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
