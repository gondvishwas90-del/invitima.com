"use client";

import { useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

const ARCH_CLIP_PATH =
  "M0 1 L0 0.3137 A0.0753 0.0547 0 0 1 0.0164 0.2264 A0.0614 0.0445 0 0 1 0.0613 0.1624 A0.0575 0.0417 0 0 1 0.1287 0.1162 A0.0594 0.0431 0 0 1 0.2124 0.0823 A0.0626 0.0454 0 0 1 0.3063 0.0553 A0.0645 0.0468 0 0 1 0.4042 0.0297 A0.0646 0.0469 0 0 1 0.5 0 A0.0646 0.0469 0 0 1 0.5958 0.0297 A0.0645 0.0468 0 0 1 0.6937 0.0553 A0.0626 0.0454 0 0 1 0.7876 0.0823 A0.0594 0.0431 0 0 1 0.8713 0.1162 A0.0575 0.0417 0 0 1 0.9387 0.1624 A0.0614 0.0445 0 0 1 0.9836 0.2264 A0.0753 0.0547 0 0 1 1 0.3137 L1 0.3137 L1 1 Z";

const INNER_ARCH_D =
  "M13 126 L13 56 A5.5747 5.5747 0 0 1 14.2099 47.0904 A4.5440 4.5440 0 0 1 17.5364 40.5598 A4.2541 4.2541 0 0 1 22.5248 35.8484 A4.3971 4.3971 0 0 1 28.7201 32.3965 A4.6331 4.6331 0 0 1 35.6676 29.6443 A4.7749 4.7749 0 0 1 42.9125 27.0321 A4.7795 4.7795 0 0 1 50 24 A4.7795 4.7795 0 0 1 57.0875 27.0321 A4.7749 4.7749 0 0 1 64.3324 29.6443 A4.6331 4.6331 0 0 1 71.2799 32.3965 A4.3971 4.3971 0 0 1 77.4752 35.8484 A4.2541 4.2541 0 0 1 82.4636 40.5598 A4.5440 4.5440 0 0 1 85.7901 47.0904 A5.5747 5.5747 0 0 1 87 56 L87 56 L87 126";

const FRAME_OUTER_D = `M3 14 Q3 10 7 10 H93 Q97 10 97 14 V138 Q97 141 94 141 H6 Q3 141 3 138 Z ${INNER_ARCH_D} Z`;
const BODY_CLIP_D = `M-10 -10 H110 V150 H-10 Z ${INNER_ARCH_D} Z`;

const GALLERY_IMAGES = [
  "/gallery/couple.jpg",
  "/gallery/courtyard.jpg",
  "/gallery/mandap.jpg",
  "/gallery/haldi.jpg",
  "/gallery/lake.jpg",
  "/gallery/jharokha.jpg",
  "/gallery/gate.jpg",
];

export function GallerySection() {
  const [index, setIndex] = useState(0);
  const photos = WEDDING_DATA.gallery;
  const total = photos.length;

  const prev = () => setIndex((i) => (i === 0 ? total - 1 : i - 1));
  const next = () => setIndex((i) => (i === total - 1 ? 0 : i + 1));

  const getOffset = (i: number) => {
    let diff = i - index;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-28">
      <SectionHeading subtitle="Moments to treasure" title="Royal Gallery" />

      <RevealOnScroll>
        {/* 3D Perspective Carousel */}
        <div className="relative cursor-grab touch-pan-y select-none overflow-hidden py-10 active:cursor-grabbing">
          <div
            aria-hidden="true"
            className="invisible mx-auto w-[64%] px-2 sm:w-[38%] md:px-4 lg:w-[26%]"
          >
            <div className="aspect-[100/140]" />
          </div>

          {photos.map((photo, i) => {
            const offset = getOffset(i);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const transformX = `${offset * 100 - 50}%`;
            let transform3d = "translateZ(0px) scale(1) rotateY(0deg)";
            let filter = "none";
            let opacity = 1;
            const zIndex = 10 - absOffset * 2;

            if (absOffset === 1) {
              transform3d = `translateZ(-140px) scale(0.88) rotateY(${
                offset < 0 ? 32 : -32
              }deg)`;
              filter = "brightness(0.7) saturate(0.85)";
              opacity = 0.9;
            } else if (absOffset >= 2) {
              transform3d = `translateZ(-280px) scale(0.82) rotateY(${
                offset < 0 ? 64 : -64
              }deg)`;
              filter = "brightness(0.55) saturate(0.7)";
              opacity = absOffset === 2 ? 0.6 : 0;
            }

            const clipId = `rgw-clip-gal-${i}`;
            const bodyId = `rgw-body-gal-${i}`;
            const goldId = `rgw-gold-gal-${i}`;
            const rimId = `rgw-rim-gal-${i}`;
            const sheenId = `rgw-sheen-gal-${i}`;
            const carveId = `rgw-carve-gal-${i}`;

            return (
              <div
                key={photo.caption}
                onClick={() => setIndex(i)}
                className="absolute left-1/2 top-10 w-[64%] px-2 transition-all duration-500 ease-out sm:w-[38%] md:px-4 lg:w-[26%] [perspective:1100px]"
                style={{
                  zIndex,
                  pointerEvents: absOffset <= 2 ? "auto" : "none",
                  transform: `translateX(${transformX})`,
                  cursor: isCenter ? "default" : "pointer",
                }}
              >
                <div
                  className="transition-all duration-500 ease-out [transform-style:preserve-3d]"
                  style={{
                    opacity,
                    transform: transform3d,
                    filter,
                  }}
                >
                  <div className="rgw-live relative aspect-[100/140] w-full">
                    {/* Photo inside arch */}
                    <div
                      className="absolute overflow-hidden bg-[#080e2c]"
                      style={{
                        inset: "17.1429% 13% 10%",
                        clipPath: `url(#${clipId})`,
                      }}
                    >
                      <img
                        src={GALLERY_IMAGES[i % GALLERY_IMAGES.length]}
                        alt={photo.caption}
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full object-cover transition-transform duration-700"
                        style={{
                          transform: isCenter ? "scale(1.08)" : "none",
                        }}
                      />
                      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_6px_rgba(40,15,0,0.55)]" />
                    </div>

                    {/* Jeweled Gold Jharokha SVG Frame */}
                    <svg
                      aria-hidden="true"
                      viewBox="-2 -6 104 154"
                      className="pointer-events-none absolute -left-[2%] -top-[4.3%] h-[110%] w-[104%] overflow-visible"
                      style={{
                        filter: "drop-shadow(rgba(60, 25, 0, 0.45) 0px 14px 18px)",
                      }}
                    >
                      <defs>
                        <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                          <path d={ARCH_CLIP_PATH} />
                        </clipPath>
                        <clipPath id={bodyId}>
                          <path d={BODY_CLIP_D} clipRule="evenodd" />
                        </clipPath>
                        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#fff1b8" />
                          <stop offset="22%" stopColor="#e3b44c" />
                          <stop offset="45%" stopColor="#9c6a17" />
                          <stop offset="62%" stopColor="#f2cf6e" />
                          <stop offset="80%" stopColor="#b98321" />
                          <stop offset="100%" stopColor="#6e4a0e" />
                        </linearGradient>
                        <linearGradient id={rimId} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#7a0f22" />
                          <stop offset="100%" stopColor="#3d0610" />
                        </linearGradient>
                        <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                          <stop offset="50%" stopColor="#fff" stopOpacity="0.7" />
                          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                        </linearGradient>
                        <pattern id={carveId} width="6" height="6" patternUnits="userSpaceOnUse">
                          <path
                            d="M3 0.6 Q4.2 3 3 5.4 Q1.8 3 3 0.6 Z M0.6 3 Q3 1.8 5.4 3 Q3 4.2 0.6 3 Z"
                            fill="#6e4a0e"
                            opacity="0.35"
                          />
                        </pattern>
                      </defs>

                      {/* Crown Dome & Finial */}
                      <path
                        d="M28 12 Q28 -2 50 -3 Q72 -2 72 12 Z"
                        fill={`url(#${goldId})`}
                        stroke="#6e4a0e"
                        strokeWidth="0.6"
                      />
                      <path
                        d="M34 11 Q34 1 50 0.5 Q66 1 66 11"
                        fill="none"
                        stroke="#fff3c4"
                        strokeWidth="0.5"
                        strokeDasharray="0 1.6"
                        strokeLinecap="round"
                      />
                      <ellipse
                        cx="50"
                        cy="-5"
                        rx="3.2"
                        ry="2.6"
                        fill={`url(#${goldId})`}
                        stroke="#6e4a0e"
                        strokeWidth="0.4"
                      />
                      <path d="M50 -11 L51.4 -7.5 L48.6 -7.5 Z" fill={`url(#${goldId})`} />

                      {/* Main Gold Frame Body & Carved Pattern */}
                      <path
                        d={FRAME_OUTER_D}
                        fillRule="evenodd"
                        fill={`url(#${goldId})`}
                        stroke="#6e4a0e"
                        strokeWidth="0.6"
                      />
                      <path d={FRAME_OUTER_D} fillRule="evenodd" fill={`url(#${carveId})`} />

                      <rect
                        x="6.5"
                        y="13.5"
                        width="87"
                        height="125"
                        rx="1.5"
                        fill="none"
                        stroke="#fff3c4"
                        strokeWidth="0.5"
                        opacity="0.8"
                      />
                      <rect
                        x="7.5"
                        y="14.5"
                        width="85"
                        height="123"
                        rx="1.2"
                        fill="none"
                        stroke="#6e4a0e"
                        strokeWidth="0.4"
                      />

                      {/* Crimson & Gold Arch Trim */}
                      <path
                        d={`${INNER_ARCH_D} Z`}
                        fill="none"
                        stroke={`url(#${rimId})`}
                        strokeWidth="4.2"
                      />
                      <path
                        d={`${INNER_ARCH_D} Z`}
                        fill="none"
                        stroke="#f6d27a"
                        strokeWidth="0.8"
                      />

                      {/* Pearl-run dots along the arch */}
                      <g transform="translate(50 75) scale(1.085 1.055) translate(-50 -75)">
                        <path
                          d={INNER_ARCH_D}
                          fill="none"
                          stroke="#fffaf0"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                          strokeDasharray="0 2.3"
                          className="rgw-pearl-run"
                        />
                      </g>

                      {/* Top Jewels */}
                      <g>
                        <circle cx="21.12" cy="17" r="2.6" fill="#8a5a12" />
                        <circle cx="21.12" cy="17" r="1.7" fill="#d4123a" stroke="#6d0418" strokeWidth="0.4" />
                        <circle cx="20.525" cy="16.405" r="0.595" fill="#ff8fa3" opacity="0.9" />
                      </g>
                      <g>
                        <circle cx="34.8" cy="17" r="2.6" fill="#8a5a12" />
                        <circle cx="34.8" cy="17" r="1.7" fill="#14935a" stroke="#05472a" strokeWidth="0.4" />
                        <circle cx="34.205" cy="16.405" r="0.595" fill="#9ff0c2" opacity="0.9" />
                      </g>
                      <g>
                        <circle cx="50" cy="17" r="3.3" fill="#8a5a12" />
                        <circle cx="50" cy="17" r="2.4" fill="#d4123a" stroke="#6d0418" strokeWidth="0.4" />
                        <circle cx="49.16" cy="16.16" r="0.84" fill="#ff8fa3" opacity="0.9" />
                      </g>
                      <g>
                        <circle cx="65.2" cy="17" r="2.6" fill="#8a5a12" />
                        <circle cx="65.2" cy="17" r="1.7" fill="#14935a" stroke="#05472a" strokeWidth="0.4" />
                        <circle cx="64.605" cy="16.405" r="0.595" fill="#9ff0c2" opacity="0.9" />
                      </g>
                      <g>
                        <circle cx="78.88" cy="17" r="2.6" fill="#8a5a12" />
                        <circle cx="78.88" cy="17" r="1.7" fill="#d4123a" stroke="#6d0418" strokeWidth="0.4" />
                        <circle cx="78.285" cy="16.405" r="0.595" fill="#ff8fa3" opacity="0.9" />
                      </g>

                      {/* Side Jewels */}
                      {[
                        { y: 66, fill: "#14935a", stroke: "#05472a", glint: "#9ff0c2" },
                        { y: 84, fill: "#d4123a", stroke: "#6d0418", glint: "#ff8fa3" },
                        { y: 102, fill: "#14935a", stroke: "#05472a", glint: "#9ff0c2" },
                        { y: 120, fill: "#d4123a", stroke: "#6d0418", glint: "#ff8fa3" },
                      ].map((j) => (
                        <g key={j.y}>
                          <circle cx="7.6" cy={j.y} r="2.4" fill="#8a5a12" />
                          <circle cx="7.6" cy={j.y} r="1.5" fill={j.fill} stroke={j.stroke} strokeWidth="0.4" />
                          <circle cx="7.075" cy={j.y - 0.525} r="0.525" fill={j.glint} opacity="0.9" />
                          <circle cx="92.4" cy={j.y} r="2.4" fill="#8a5a12" />
                          <circle cx="92.4" cy={j.y} r="1.5" fill={j.fill} stroke={j.stroke} strokeWidth="0.4" />
                          <circle cx="91.875" cy={j.y - 0.525} r="0.525" fill={j.glint} opacity="0.9" />
                        </g>
                      ))}

                      {/* Crown Jewel */}
                      <g>
                        <circle cx="50" cy="4" r="3.5" fill="#8a5a12" />
                        <circle cx="50" cy="4" r="2.6" fill="#d4123a" stroke="#6d0418" strokeWidth="0.4" />
                        <circle cx="49.09" cy="3.09" r="0.91" fill="#ff8fa3" opacity="0.9" />
                      </g>

                      {/* Hanging Diamond Tassels */}
                      {[8, 50, 92].map((x) => (
                        <g key={x}>
                          <line x1={x} y1="141" x2={x} y2="145" stroke="#d4a23a" strokeWidth="0.5" />
                          <circle cx={x} cy="145.6" r="0.9" fill="#fffaf0" />
                          <path
                            d={`M${x} 146.4 l1.6 2.6 l-1.6 2.6 l-1.6 -2.6 z`}
                            fill="#d4123a"
                            stroke="#8a5a12"
                            strokeWidth="0.3"
                          />
                        </g>
                      ))}

                      {/* Sheen */}
                      {isCenter && (
                        <g clipPath={`url(#${bodyId})`}>
                          <rect
                            y="-20"
                            width="22"
                            height="180"
                            fill={`url(#${sheenId})`}
                            transform="skewX(-18)"
                            className="animate-[rgw-sheen_4s_ease-in-out_infinite]"
                          />
                        </g>
                      )}
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Crimson Ribbon Caption & Counter */}
        <div className="mx-auto mt-2 flex max-w-md flex-col items-center">
          <div className="rgw-shadow-royal relative w-full rounded-md bg-[radial-gradient(ellipse_at_50%_30%,#a3172f,#5c0816)] px-6 py-3 text-center ring-1 ring-[#f6d27a]/70 [clip-path:polygon(0_0,100%_0,96%_50%,100%_100%,0_100%,4%_50%)]">
            <div className="pointer-events-none absolute inset-[5px] rounded-sm border border-dashed border-[#f6d27a]/50" />
            <p className="rgw-text-gold-grad font-great-vibes text-3xl leading-tight md:text-4xl">
              {photos[index].caption}
            </p>
            <p className="mt-0.5 font-cinzel-decorative text-[0.65rem] tracking-[0.35em] text-[#f6d27a]/90">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
          </div>
        </div>

        {/* Controls + Arched Thumbnail Strip */}
        <div className="mt-6 flex items-center justify-center gap-3 px-3 md:gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            data-screen-only="true"
            className="group relative flex h-12 w-12 shrink-0 items-center justify-center md:h-14 md:w-14"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 transition-transform duration-700 group-hover:rotate-90"
              style={{
                background:
                  "repeating-conic-gradient(rgb(246, 210, 122) 0deg, rgb(246, 210, 122) 15deg, rgb(185, 131, 33) 15deg, rgb(185, 131, 33) 30deg)",
                maskImage:
                  "radial-gradient(circle, transparent 58%, black 60%, black 70%, transparent 72%)",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#a3172f,#5c0816)] shadow-[inset_0_0_0_1.5px_#f6d27a,0_6px_14px_rgba(60,20,0,0.35)]"
            />
            <span className="relative text-[#f6d27a]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 md:h-6 md:w-6"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </span>
          </button>

          <div className="flex max-w-[60vw] flex-wrap items-end justify-center gap-1.5 md:gap-2.5">
            {photos.map((photo, i) => {
              const isActive = i === index;
              return (
                <button
                  key={photo.caption}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show photo ${i + 1}: ${photo.caption}`}
                  aria-current={isActive ? "true" : "false"}
                  className={`relative overflow-hidden rounded-t-full border transition-all duration-500 ${
                    isActive
                      ? "h-12 w-8 border-2 border-[#d4a23a] shadow-[0_4px_10px_rgba(120,60,0,0.4)] md:h-16 md:w-11"
                      : "h-9 w-6 border-[#d4a23a]/60 opacity-60 hover:opacity-100 md:h-12 md:w-8"
                  }`}
                >
                  <img
                    src={GALLERY_IMAGES[i % GALLERY_IMAGES.length]}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            data-screen-only="true"
            className="group relative flex h-12 w-12 shrink-0 items-center justify-center md:h-14 md:w-14"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 transition-transform duration-700 group-hover:rotate-90"
              style={{
                background:
                  "repeating-conic-gradient(rgb(246, 210, 122) 0deg, rgb(246, 210, 122) 15deg, rgb(185, 131, 33) 15deg, rgb(185, 131, 33) 30deg)",
                maskImage:
                  "radial-gradient(circle, transparent 58%, black 60%, black 70%, transparent 72%)",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#a3172f,#5c0816)] shadow-[inset_0_0_0_1.5px_#f6d27a,0_6px_14px_rgba(60,20,0,0.35)]"
            />
            <span className="relative text-[#f6d27a]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 md:h-6 md:w-6"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </span>
          </button>
        </div>
      </RevealOnScroll>
    </section>
  );
}
