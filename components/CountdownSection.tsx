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
      <div className="relative z-10 mx-auto mb-12 flex flex-col items-center">
        <div className="rgw-live relative aspect-[320/150] w-[min(92vw,38rem)] [container-type:inline-size]">
          <div
            className="absolute"
            style={{
              inset: "16% 7.5%",
              clipPath: "url(#rgw-clip-re)",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(at 50% 40%, oklch(0.5 0.19 25), oklch(0.36 0.15 22))",
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-[6%] pt-[9%] text-center text-[#fef4df]">
              <p className="font-[family-name:var(--font-cinzel-decorative)] text-[length:5.4cqw] leading-tight tracking-[0.1em]">
                Save the Date
              </p>
            </div>
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_16px_4px_rgba(0,0,0,0.4)]" />
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 320 150"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            style={{ filter: "drop-shadow(rgba(60, 20, 0, 0.35) 0px 10px 14px)" }}
          >
            <defs>
              <clipPath id="rgw-clip-re" clipPathUnits="objectBoundingBox">
                <path d="M0 1 L0 0.3137 A0.0164 0.0437 0 0 1 0.0087 0.2471 A0.0202 0.0539 0 0 1 0.0334 0.1905 A0.0266 0.0709 0 0 1 0.0724 0.1431 A0.0331 0.0883 0 0 1 0.1238 0.1038 A0.0390 0.1041 0 0 1 0.1856 0.0719 A0.0440 0.1175 0 0 1 0.256 0.0465 A0.0480 0.1281 0 0 1 0.3331 0.0266 A0.0509 0.1358 0 0 1 0.4151 0.0114 A0.0527 0.1406 0 0 1 0.5 0 A0.0527 0.1406 0 0 1 0.5849 0.0114 A0.0509 0.1358 0 0 1 0.6669 0.0266 A0.0480 0.1281 0 0 1 0.744 0.0465 A0.0440 0.1175 0 0 1 0.8144 0.0719 A0.0390 0.1041 0 0 1 0.8762 0.1038 A0.0331 0.0883 0 0 1 0.9276 0.1431 A0.0266 0.0709 0 0 1 0.9666 0.1905 A0.0202 0.0539 0 0 1 0.9913 0.2471 A0.0164 0.0437 0 0 1 1 0.3137 L1 0.3137 L1 1 Z" />
              </clipPath>
              <linearGradient id="rgw-paint-re" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.3733" stopColor="#f36b1c" />
                <stop offset="0.3733" stopColor="#f8c21b" />
              </linearGradient>
              <linearGradient id="rgw-mirror-re" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#c9d3dc" />
                <stop offset="55%" stopColor="#8796a3" />
                <stop offset="100%" stopColor="#eef3f7" />
              </linearGradient>
              <linearGradient id="rgw-petal-re" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#e8336d" />
                <stop offset="75%" stopColor="#e8336d" />
                <stop offset="100%" stopColor="#fff3f6" />
              </linearGradient>
            </defs>
            <path
              d="M3 0 H317 Q320 0 320 3 V147 Q320 150 317 150 H3 Q0 150 0 147 V3 Q0 0 3 0 Z M24 126 L24 56 A4.4584 4.4584 0 0 1 26.3594 49.2071 A5.5009 5.5009 0 0 1 33.0974 43.4348 A7.2288 7.2288 0 0 1 43.7037 38.5926 A9.0065 9.0065 0 0 1 57.668 34.5898 A10.6169 10.6169 0 0 1 74.4801 31.3361 A11.9812 11.9812 0 0 1 93.6296 28.7407 A13.0661 13.0661 0 0 1 114.6063 26.7133 A13.8554 13.8554 0 0 1 136.8999 25.1632 A14.3402 14.3402 0 0 1 160 24 A14.3402 14.3402 0 0 1 183.1001 25.1632 A13.8554 13.8554 0 0 1 205.3937 26.7133 A13.0661 13.0661 0 0 1 226.3704 28.7407 A11.9812 11.9812 0 0 1 245.5199 31.3361 A10.6169 10.6169 0 0 1 262.332 34.5898 A9.0065 9.0065 0 0 1 276.2963 38.5926 A7.2288 7.2288 0 0 1 286.9026 43.4348 A5.5009 5.5009 0 0 1 293.6406 49.2071 A4.4584 4.4584 0 0 1 296 56 L296 56 L296 126 Z"
              fillRule="evenodd"
              fill="url(#rgw-paint-re)"
            />
            <rect x="5" y="5" width="310" height="140" rx="2" fill="none" stroke="#fff" strokeWidth="0.9" />
            <line x1="5" y1="56" x2="20" y2="56" stroke="#fff" strokeWidth="0.7" />
            <line x1="300" y1="56" x2="315" y2="56" stroke="#fff" strokeWidth="0.7" />
            <path
              d="M24 126 L24 56 A4.4584 4.4584 0 0 1 26.3594 49.2071 A5.5009 5.5009 0 0 1 33.0974 43.4348 A7.2288 7.2288 0 0 1 43.7037 38.5926 A9.0065 9.0065 0 0 1 57.668 34.5898 A10.6169 10.6169 0 0 1 74.4801 31.3361 A11.9812 11.9812 0 0 1 93.6296 28.7407 A13.0661 13.0661 0 0 1 114.6063 26.7133 A13.8554 13.8554 0 0 1 136.8999 25.1632 A14.3402 14.3402 0 0 1 160 24 A14.3402 14.3402 0 0 1 183.1001 25.1632 A13.8554 13.8554 0 0 1 205.3937 26.7133 A13.0661 13.0661 0 0 1 226.3704 28.7407 A11.9812 11.9812 0 0 1 245.5199 31.3361 A10.6169 10.6169 0 0 1 262.332 34.5898 A9.0065 9.0065 0 0 1 276.2963 38.5926 A7.2288 7.2288 0 0 1 286.9026 43.4348 A5.5009 5.5009 0 0 1 293.6406 49.2071 A4.4584 4.4584 0 0 1 296 56 L296 56 L296 126 Z"
              fill="none"
              stroke="#c98a00"
              strokeWidth="4"
            />
            <path
              d="M24 126 L24 56 A4.4584 4.4584 0 0 1 26.3594 49.2071 A5.5009 5.5009 0 0 1 33.0974 43.4348 A7.2288 7.2288 0 0 1 43.7037 38.5926 A9.0065 9.0065 0 0 1 57.668 34.5898 A10.6169 10.6169 0 0 1 74.4801 31.3361 A11.9812 11.9812 0 0 1 93.6296 28.7407 A13.0661 13.0661 0 0 1 114.6063 26.7133 A13.8554 13.8554 0 0 1 136.8999 25.1632 A14.3402 14.3402 0 0 1 160 24 A14.3402 14.3402 0 0 1 183.1001 25.1632 A13.8554 13.8554 0 0 1 205.3937 26.7133 A13.0661 13.0661 0 0 1 226.3704 28.7407 A11.9812 11.9812 0 0 1 245.5199 31.3361 A10.6169 10.6169 0 0 1 262.332 34.5898 A9.0065 9.0065 0 0 1 276.2963 38.5926 A7.2288 7.2288 0 0 1 286.9026 43.4348 A5.5009 5.5009 0 0 1 293.6406 49.2071 A4.4584 4.4584 0 0 1 296 56 L296 56 L296 126 Z"
              fill="none"
              stroke="#fff"
              strokeWidth="0.7"
            />
            <g transform="translate(160 75) scale(1.035 1.1) translate(-160 -75)">
              <path
                d="M24 126 L24 56 A4.4584 4.4584 0 0 1 26.3594 49.2071 A5.5009 5.5009 0 0 1 33.0974 43.4348 A7.2288 7.2288 0 0 1 43.7037 38.5926 A9.0065 9.0065 0 0 1 57.668 34.5898 A10.6169 10.6169 0 0 1 74.4801 31.3361 A11.9812 11.9812 0 0 1 93.6296 28.7407 A13.0661 13.0661 0 0 1 114.6063 26.7133 A13.8554 13.8554 0 0 1 136.8999 25.1632 A14.3402 14.3402 0 0 1 160 24 A14.3402 14.3402 0 0 1 183.1001 25.1632 A13.8554 13.8554 0 0 1 205.3937 26.7133 A13.0661 13.0661 0 0 1 226.3704 28.7407 A11.9812 11.9812 0 0 1 245.5199 31.3361 A10.6169 10.6169 0 0 1 262.332 34.5898 A9.0065 9.0065 0 0 1 276.2963 38.5926 A7.2288 7.2288 0 0 1 286.9026 43.4348 A5.5009 5.5009 0 0 1 293.6406 49.2071 A4.4584 4.4584 0 0 1 296 56 L296 56 L296 126"
                fill="none"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="0 3.2"
                className="rgw-pearl-run"
              />
            </g>
            <path d="M26 13 Q 80 2 148 10" fill="none" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" strokeDasharray="0 2.2" />
            <path d="M294 13 Q 240 2 172 10" fill="none" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" strokeDasharray="0 2.2" />
            <circle cx="160" cy="11" r="2.2" fill="#fff" />
            <circle cx="160" cy="11" r="1" fill="#e8336d" />
            {Array.from({ length: 34 }).map((_, i) => {
              const x = 18 + i * 8.5;
              return (
                <path
                  key={`b-${i}`}
                  d={`M${x} 135.6 L${x + 1.8} 138 L${x} 140.4 L${x - 1.8} 138 Z`}
                  fill="url(#rgw-mirror-re)"
                  stroke="#fff"
                  strokeWidth="0.25"
                  className="rgw-mirror-glint"
                  style={{ animationDelay: `${(i * 0.23) % 2.4}s` }}
                />
              );
            })}
            {Array.from({ length: 8 }).map((_, i) => {
              const y = 59.6 + i * 8;
              return (
                <g key={`s-${i}`}>
                  <path
                    d={`M12 ${y} L13.8 ${y + 2.4} L12 ${y + 4.8} L10.2 ${y + 2.4} Z`}
                    fill="url(#rgw-mirror-re)"
                    stroke="#fff"
                    strokeWidth="0.25"
                    className="rgw-mirror-glint"
                    style={{ animationDelay: `${(i * 0.23) % 2.4}s` }}
                  />
                  <path
                    d={`M308 ${y} L309.8 ${y + 2.4} L308 ${y + 4.8} L306.2 ${y + 2.4} Z`}
                    fill="url(#rgw-mirror-re)"
                    stroke="#fff"
                    strokeWidth="0.25"
                    className="rgw-mirror-glint"
                    style={{ animationDelay: `${((i + 1) * 0.23) % 2.4}s` }}
                  />
                </g>
              );
            })}
            <g transform="translate(15 30) scale(1.6)">
              <path d="M-7 1 Q 0 -3 7 1 Q 0 3.5 -7 1 Z" fill="#2e8b3a" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(-62) scale(0.78)" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(62) scale(0.78)" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(-32) scale(0.92)" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(32) scale(0.92)" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <circle cy="-1.2" r="1.1" fill="#ffd34d" />
            </g>
            <g transform="translate(305 30) scale(1.6)">
              <path d="M-7 1 Q 0 -3 7 1 Q 0 3.5 -7 1 Z" fill="#2e8b3a" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(-62) scale(0.78)" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(62) scale(0.78)" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(-32) scale(0.92)" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(32) scale(0.92)" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" fill="url(#rgw-petal-re)" stroke="#fff" strokeWidth="0.35" />
              <circle cy="-1.2" r="1.1" fill="#ffd34d" />
            </g>
            {/* Top Pearl Curves & Center Bindi */}
            <path d="M26 13 Q 80 2 148 10" fill="none" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" strokeDasharray="0 2.2" />
            <path d="M294 13 Q 240 2 172 10" fill="none" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" strokeDasharray="0 2.2" />
            <circle cx="160" cy="11" r="2.2" fill="#fff" />
            <circle cx="160" cy="11" r="1" fill="#e8336d" />
            {/* Bottom Mirror Glint Diamonds */}
            {Array.from({ length: 34 }).map((_, i) => {
              const x = 18 + i * 8.5;
              return (
                <path
                  key={`mirror-${i}`}
                  d={`M${x} 135.6 L${x + 1.8} 138 L${x} 140.4 L${x - 1.8} 138 Z`}
                  fill="#eef3f7"
                  stroke="#fff"
                  strokeWidth="0.25"
                />
              );
            })}
          </svg>
        </div>

        <div className="mt-4 text-[#9e141e] text-lg" aria-hidden="true">
          ⌄
        </div>

        {/* Jewel Rosette Mandala */}
        <img
          src="/images/jewel-rosette.png"
          alt="Royal Jewel Rosette"
          className="rgw-spin mx-auto mt-6 h-28 w-28 object-contain drop-shadow-md"
          style={{ "--rgw-time": "60s" } as React.CSSProperties}
        />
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

        <div className="mx-auto grid w-full max-w-2xl grid-cols-4 gap-2.5 sm:gap-5 lg:max-w-3xl lg:gap-7">
          {units.map((unit, idx) => {
            const topColors = ["#f36b1c", "#2f6fd6", "#ff8a1e", "#1e4fbf"];
            const bottomColors = ["#f8c21b", "#f8c21b", "#d81b60", "#e53935"];
            return (
              <div
                key={unit.label}
                className="relative aspect-[100/150] w-full flex flex-col items-center justify-center animate-float-slow"
              >
                {/* Crimson Inner Arch */}
                <div
                  className="absolute inset-x-[15%] top-[17%] bottom-[22%] flex items-center justify-center rounded-t-[30px]"
                  style={{
                    background:
                      "radial-gradient(at 50% 35%, #9e141e, #4a070d)",
                    boxShadow: "inset 0 0 14px 3px rgba(0,0,0,0.45)",
                  }}
                >
                  <span className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-4xl font-bold text-[#f6e3a8] drop-shadow-[0_2px_3px_rgba(40,0,0,0.7)]">
                    {String(unit.value).padStart(2, "0")}
                  </span>
                </div>

                {/* Jharokha Arch Frame SVG */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 150"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_8px_10px_rgba(60,20,0,0.35)]"
                >
                  <defs>
                    <linearGradient id={`cd-paint-${idx}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0.3733" stopColor={topColors[idx]} />
                      <stop offset="0.3733" stopColor={bottomColors[idx]} />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 147 V34 Q0 4 50 2 Q100 4 100 34 V147 Q100 150 97 150 H3 Q0 150 0 147 Z M15 116 L15 56 A5.9752 5.9752 0 0 1 17.296 46.64 A5.6941 5.6941 0 0 1 23.288 39.68 A6.1220 6.1220 0 0 1 31.632 34.4 A6.3870 6.3870 0 0 1 40.984 30.08 A6.1356 6.1356 0 0 1 50 26 A6.1356 6.1356 0 0 1 59.016 30.08 A6.3870 6.3870 0 0 1 68.368 34.4 A6.1220 6.1220 0 0 1 76.712 39.68 A5.6941 5.6941 0 0 1 82.704 46.64 A5.9752 5.9752 0 0 1 85 56 L85 56 L85 116 Z"
                    fillRule="evenodd"
                    fill={`url(#cd-paint-${idx})`}
                  />
                  <path d="M4 145 V35 Q4 8 50 6 Q96 8 96 35 V145 Z" fill="none" stroke="#fff" strokeWidth="0.9" />
                  <path
                    d="M15 116 L15 56 A5.9752 5.9752 0 0 1 17.296 46.64 A5.6941 5.6941 0 0 1 23.288 39.68 A6.1220 6.1220 0 0 1 31.632 34.4 A6.3870 6.3870 0 0 1 40.984 30.08 A6.1356 6.1356 0 0 1 50 26 A6.1356 6.1356 0 0 1 59.016 30.08 A6.3870 6.3870 0 0 1 68.368 34.4 A6.1220 6.1220 0 0 1 76.712 39.68 A5.6941 5.6941 0 0 1 82.704 46.64 A5.9752 5.9752 0 0 1 85 56 L85 56 L85 116 Z"
                    fill="none"
                    stroke="#c98a00"
                    strokeWidth="3.6"
                  />
                  <line x1="10" y1="123" x2="90" y2="123" stroke="#fff" strokeWidth="0.6" />
                  {[60, 69, 78, 87, 96, 105].map((y) => (
                    <g key={y}>
                      <path
                        d={`M7.5 ${y} L9 ${y + 2} L7.5 ${y + 4} L6 ${y + 2} Z`}
                        fill="#eef3f7"
                        stroke="#fff"
                        strokeWidth="0.25"
                      />
                      <path
                        d={`M92.5 ${y} L94 ${y + 2} L92.5 ${y + 4} L91 ${y + 2} Z`}
                        fill="#eef3f7"
                        stroke="#fff"
                        strokeWidth="0.25"
                      />
                    </g>
                  ))}
                  <circle cx="11" cy="134" r="2.2" fill="#fff" />
                  <circle cx="11" cy="134" r="1" fill="#e8336d" />
                  <circle cx="89" cy="134" r="2.2" fill="#fff" />
                  <circle cx="89" cy="134" r="1" fill="#e8336d" />
                  {/* Top Lotus */}
                  <g transform="translate(50 22) scale(1.05)">
                    <path d="M-7 1 Q 0 -3 7 1 Q 0 3.5 -7 1 Z" fill="#2e8b3a" />
                    <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(-62) scale(0.78)" fill="#e8336d" stroke="#fff" strokeWidth="0.35" />
                    <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(62) scale(0.78)" fill="#e8336d" stroke="#fff" strokeWidth="0.35" />
                    <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(-32) scale(0.92)" fill="#e8336d" stroke="#fff" strokeWidth="0.35" />
                    <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(32) scale(0.92)" fill="#e8336d" stroke="#fff" strokeWidth="0.35" />
                    <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" fill="#e8336d" stroke="#fff" strokeWidth="0.35" />
                    <circle cy="-1.2" r="1.1" fill="#ffd34d" />
                  </g>
                  <text
                    x="50"
                    y="137"
                    textAnchor="middle"
                    fill="#fff"
                    className="font-[family-name:var(--font-cinzel-decorative)]"
                    style={{ fontSize: "9.5px", letterSpacing: "0.12em" }}
                  >
                    {unit.label}
                  </text>
                </svg>
              </div>
            );
          })}
        </div>
      </RevealOnScroll>
    </section>
  );
}
