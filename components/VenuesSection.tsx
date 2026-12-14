"use client";

import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function VenuesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-28">
      <SectionHeading subtitle="Where hearts unite" title="The Venues" />

      <div className="space-y-12 md:space-y-16">
        {WEDDING_DATA.venues.map((venue, idx) => {
          const embedQuery = encodeURIComponent(`${venue.name}, ${venue.address}`);
          const infoItems = [
            {
              label: venue.celebrationLabel,
              value: venue.celebrations,
              delay: "0s",
              icon: (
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
                  className="h-6 w-6 lg:h-7 lg:w-7"
                  aria-hidden="true"
                >
                  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                  <path d="M20 2v4" />
                  <path d="M22 4h-4" />
                  <circle cx="4" cy="20" r="2" />
                </svg>
              ),
            },
            {
              label: "Address",
              value: venue.address,
              delay: "0.6s",
              icon: (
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
                  className="h-6 w-6 lg:h-7 lg:w-7"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              ),
            },
            ...(venue.date
              ? [
                  {
                    label: "Date",
                    value: venue.date,
                    delay: "1.2s",
                    icon: (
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
                        className="h-6 w-6 lg:h-7 lg:w-7"
                        aria-hidden="true"
                      >
                        <path d="M8 2v3" />
                        <path d="M16 2v3" />
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M3 9h18" />
                        <path d="M8 13h.01" />
                        <path d="M12 13h.01" />
                        <path d="M16 13h.01" />
                        <path d="M8 17h.01" />
                        <path d="M12 17h.01" />
                        <path d="M16 17h.01" />
                      </svg>
                    ),
                  },
                ]
              : []),
            ...(venue.time
              ? [
                  {
                    label: "Time",
                    value: venue.time,
                    delay: "1.8s",
                    icon: (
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
                        className="h-6 w-6 lg:h-7 lg:w-7"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                    ),
                  },
                ]
              : []),
          ];

          return (
            <RevealOnScroll key={venue.name} delay={idx * 100}>
              <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_30%_20%,#a3172f_0%,#6d0a1d_45%,#3a0410_100%)] p-[3px] shadow-[0_30px_60px_-20px_rgba(90,10,20,0.6)]">
                {/* Spinning Gold Border */}
                <div
                  aria-hidden="true"
                  className="rgw-spin-wide absolute inset-[-50%]"
                  style={{
                    background:
                      "conic-gradient(rgb(246, 210, 122), rgb(138, 90, 18) 20%, rgb(255, 241, 184) 30%, rgb(185, 131, 33) 50%, rgb(246, 210, 122) 70%, rgb(138, 90, 18) 85%, rgb(246, 210, 122))",
                    ["--rgw-time" as string]: "18s",
                  }}
                />

                <div className="relative overflow-hidden rounded-[calc(2rem-3px)] bg-[radial-gradient(ellipse_at_30%_20%,#a3172f_0%,#6d0a1d_45%,#3a0410_100%)]">
                  {/* Palace Background Overlays */}
                  <div aria-hidden="true" className="absolute inset-0">
                    <img
                      src="/gallery/jharokha.jpg"
                      alt=""
                      loading="lazy"
                      className="absolute inset-y-0 left-0 h-full w-full object-cover object-left opacity-[0.12] md:w-[45%] md:opacity-25 md:mix-blend-luminosity"
                      style={{
                        maskImage: "linear-gradient(to right, black 20%, transparent)",
                      }}
                    />
                    <img
                      src="/gallery/courtyard.jpg"
                      alt=""
                      loading="lazy"
                      className="absolute inset-x-0 bottom-0 h-[30%] w-full object-cover object-[center_35%] opacity-[0.14] md:opacity-30 md:mix-blend-luminosity"
                      style={{
                        maskImage: "linear-gradient(to top, black 10%, transparent)",
                      }}
                    />
                    <div
                      className="absolute inset-0 opacity-[0.12]"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, rgb(246, 210, 122) 1.2px, transparent 1.6px)",
                        backgroundSize: "22px 22px",
                      }}
                    />
                    <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,200,110,0.35),transparent_70%)]" />
                  </div>

                  {/* Inner Gold Borders */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#f6d27a]/70 md:inset-5"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[18px] rounded-[1.3rem] border border-dashed border-[#f6d27a]/35 md:inset-[26px]"
                  />

                  {/* 4 Corner Diamond Jewels */}
                  <span
                    aria-hidden="true"
                    className="absolute left-2 top-2 h-4 w-4 rotate-45 border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#ff8fa3,#b3122e)] md:h-5 md:w-5"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-2 h-4 w-4 rotate-45 border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#ff8fa3,#b3122e)] md:h-5 md:w-5"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-2 h-4 w-4 rotate-45 border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#ff8fa3,#b3122e)] md:h-5 md:w-5"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 h-4 w-4 rotate-45 border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#ff8fa3,#b3122e)] md:h-5 md:w-5"
                  />

                  {/* Content Grid */}
                  <div className="relative grid items-center gap-12 px-6 pb-20 pt-14 md:grid-cols-[1fr_1.1fr] md:gap-10 md:px-14 md:py-16 lg:px-20 lg:py-20">
                    {/* Left Details */}
                    <div className="text-center md:text-left">
                      <p className="font-great-vibes text-4xl text-[#f6d27a] lg:text-5xl">
                        Join us at
                      </p>
                      <h3 className="rgw-text-gold-grad mt-2 font-cinzel-decorative text-4xl font-bold leading-tight drop-shadow-[0_3px_4px_rgba(40,0,0,0.6)] md:text-5xl lg:text-6xl">
                        {venue.name}
                      </h3>

                      <div className="mt-5 flex justify-center md:justify-start">
                        <div
                          className="flex items-center justify-center gap-3 text-[#dea645]"
                          aria-hidden="true"
                        >
                          <span className="h-px w-16 bg-[#dea645]" />
                          <span
                            className="rgw-spin inline-block text-xl"
                            style={{ ["--rgw-time" as string]: "16s" }}
                          >
                            ❖
                          </span>
                          <span className="h-px w-16 bg-[#dea645]" />
                        </div>
                      </div>

                      <ul className="mt-8 space-y-4 text-left">
                        {infoItems.map((item) => (
                          <li
                            key={item.label}
                            className="flex items-center gap-4 rounded-2xl border border-[#f6d27a]/25 bg-white/5 p-3 md:gap-5"
                          >
                            <span
                              className="rgw-sway flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[conic-gradient(#f6d27a,#8a5a12,#fff1b8,#b98321,#f6d27a)] p-[3px] shadow-[0_6px_14px_rgba(0,0,0,0.35)] lg:h-16 lg:w-16"
                              style={{
                                ["--rgw-time" as string]: "4s",
                                ["--rgw-delay" as string]: item.delay,
                                ["--rgw-tilt" as string]: "8deg",
                                ["--rgw-by" as string]: "0px",
                              }}
                            >
                              <span className="flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#c21a3c,#5c0816)] text-[#f6d27a]">
                                {item.icon}
                              </span>
                            </span>
                            <span>
                              <span className="block font-cinzel-decorative text-xs uppercase tracking-[0.25em] text-[#f6d27a]">
                                {item.label}
                              </span>
                              <span className="block text-xl leading-snug text-[#fff3dc] lg:text-2xl">
                                {item.value}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div>
                        <a
                          href={venue.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative mt-9 inline-flex items-center gap-3 overflow-hidden rounded-full bg-[linear-gradient(135deg,#fff1b8,#e3b44c_35%,#b98321_70%,#f2cf6e)] px-9 py-3.5 font-cinzel-decorative text-sm font-bold tracking-[0.2em] text-[#5c0816] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.5)] ring-2 ring-[#fff1b8]/60 transition-transform hover:scale-105 lg:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="rgw-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            style={{
                              ["--rgw-time" as string]: "4.4s",
                              ["--rgw-delay" as string]: "0s",
                            }}
                          />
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
                            className="h-4 w-4"
                            aria-hidden="true"
                          >
                            <polygon points="3 11 22 2 13 21 11 13 3 11" />
                          </svg>
                          Get Directions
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
                            className="h-4 w-4"
                            aria-hidden="true"
                          >
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </a>
                      </div>
                    </div>

                    {/* Right Map */}
                    <div className="mx-auto w-full max-w-[34rem]">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6),0_0_0_1px_rgba(246,210,122,0.35),0_0_50px_rgba(246,210,122,0.18)]">
                        <iframe
                          title={`Map of ${venue.name}`}
                          className="absolute inset-0 h-full w-full"
                          loading="lazy"
                          src={`https://maps.google.com/maps?q=${embedQuery}&z=15&output=embed`}
                          style={{
                            filter:
                              "sepia(0.28) saturate(1.2) hue-rotate(-10deg) contrast(1.03)",
                          }}
                        />

                        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                          <div className="absolute inset-0 shadow-[inset_0_0_60px_12px_rgba(60,4,16,0.55)]" />

                          {/* Radar Rings & Sweep */}
                          <div className="absolute left-1/2 top-1/2">
                            {["1.8s", "2.8s", "3.8s"].map((delay) => (
                              <span
                                key={delay}
                                className="rgw-ring absolute -left-10 -top-10 h-20 w-20 rounded-full border-2 border-[#f6d27a] bg-[radial-gradient(circle,rgba(246,210,122,0.25),transparent_70%)]"
                                style={{
                                  ["--rgw-time" as string]: "3s",
                                  ["--rgw-delay" as string]: delay,
                                  ["--rgw-from" as string]: "0.2",
                                  ["--rgw-scale" as string]: "3.2",
                                }}
                              />
                            ))}
                            <span
                              className="rgw-spin absolute -left-36 -top-36 hidden h-72 w-72 rounded-full md:block"
                              style={{
                                ["--rgw-time" as string]: "6s",
                                background:
                                  "conic-gradient(rgba(246, 210, 122, 0.32), transparent 22%, transparent)",
                                maskImage: "radial-gradient(circle, black 30%, transparent 70%)",
                              }}
                            />
                          </div>

                          {/* Compass Rose */}
                          <div className="absolute right-3 top-3 h-14 w-14 md:right-4 md:top-4 md:h-20 md:w-20 md:drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
                            <div
                              className="rgw-sway h-full w-full"
                              style={{
                                ["--rgw-time" as string]: "8s",
                                ["--rgw-tilt" as string]: "15deg",
                                ["--rgw-by" as string]: "0px",
                              }}
                            >
                              <svg viewBox="-50 -50 100 100" className="h-full w-full" aria-hidden="true">
                                <circle r="46" fill="rgba(40, 4, 12, 0.55)" stroke="#f6d27a" strokeWidth="2" />
                                <circle r="40" fill="none" stroke="#f6d27a" strokeWidth="0.8" strokeDasharray="1 4" />
                                <path d="M0 -38 L6 0 L0 6 L-6 0 Z" transform="rotate(0)" fill="#e3354f" stroke="#6b3d07" strokeWidth="0.6" />
                                <path d="M0 -38 L6 0 L0 6 L-6 0 Z" transform="rotate(90)" fill="#f6d27a" stroke="#6b3d07" strokeWidth="0.6" />
                                <path d="M0 -38 L6 0 L0 6 L-6 0 Z" transform="rotate(180)" fill="#f6d27a" stroke="#6b3d07" strokeWidth="0.6" />
                                <path d="M0 -38 L6 0 L0 6 L-6 0 Z" transform="rotate(270)" fill="#f6d27a" stroke="#6b3d07" strokeWidth="0.6" />
                                <path d="M0 -24 L3.5 0 L-3.5 0 Z" transform="rotate(45)" fill="#b98321" />
                                <path d="M0 -24 L3.5 0 L-3.5 0 Z" transform="rotate(135)" fill="#b98321" />
                                <path d="M0 -24 L3.5 0 L-3.5 0 Z" transform="rotate(225)" fill="#b98321" />
                                <path d="M0 -24 L3.5 0 L-3.5 0 Z" transform="rotate(315)" fill="#b98321" />
                                <circle r="4" fill="#fff1b8" stroke="#6b3d07" strokeWidth="0.6" />
                                <text y="-41" textAnchor="middle" fontSize="9" fill="#fff1b8" fontFamily="serif">
                                  N
                                </text>
                              </svg>
                            </div>
                          </div>

                          {/* Bottom Floating Venue Badge */}
                          <div
                            className="absolute bottom-9 left-1/2 flex max-w-[calc(100%-2rem)] items-center gap-3 whitespace-nowrap rounded-full border border-[#f6d27a]/60 bg-[rgba(40,4,12,0.88)] py-2 pl-2 pr-5 shadow-[0_10px_24px_rgba(0,0,0,0.45)] md:bottom-10 md:bg-[rgba(40,4,12,0.72)] md:backdrop-blur-md"
                            style={{ transform: "translateX(-50%)" }}
                          >
                            <span
                              className="rgw-float flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff1b8,#e3b44c_45%,#9c6a17)] text-[#a3172f]"
                              style={{
                                ["--rgw-time" as string]: "1.4s",
                                ["--rgw-by" as string]: "-5px",
                              }}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                stroke="#fff1b8"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-5 w-5"
                                aria-hidden="true"
                              >
                                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                <circle cx="12" cy="10" r="3" />
                              </svg>
                            </span>
                            <span className="min-w-0 leading-tight">
                              <span className="rgw-text-gold-grad block truncate font-cinzel-decorative text-sm font-bold md:text-base">
                                {venue.name}
                              </span>
                              <span className="block truncate font-cinzel-decorative text-[0.6rem] uppercase tracking-[0.25em] text-[#fbe3b4] md:text-[0.65rem]">
                                {venue.address}
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
