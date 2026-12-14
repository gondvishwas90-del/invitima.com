"use client";

import { useEffect, useRef, useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function FestivitiesSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [unrolls, setUnrolls] = useState<number[]>(() =>
    WEDDING_DATA.events.map(() => 1)
  );

  useEffect(() => {
    const updateProgress = () => {
      const el = timelineRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const viewportH = window.innerHeight;
        const total = rect.height;
        if (total > 0) {
          const raw = (viewportH * 0.65 - rect.top) / total;
          setProgress(Math.max(0, Math.min(1, raw)));
        }
      }

      const vh = window.innerHeight;
      setUnrolls(
        WEDDING_DATA.events.map((_, idx) => {
          const item = itemRefs.current[idx];
          if (!item) return 1;
          const r = item.getBoundingClientRect();
          const u = (vh * 0.92 - r.top) / (vh * 0.45);
          return Math.max(0, Math.min(1, u));
        })
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);
  return (
    <section className="overflow-hidden px-4 py-16 md:px-6 md:py-28">
      <RevealOnScroll className="mx-auto max-w-6xl">
        <SectionHeading
          subtitle="5 days of celebration"
          title="The Royal Festivities"
        />

        <div ref={timelineRef} className="relative mx-auto max-w-6xl">
          {/* Center Vertical Gold Line */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-5 w-px -translate-x-1/2 bg-[#dea645]/30 md:left-1/2"
          >
            <div
              className="rgw-bg-gold-grad h-full w-[3px] origin-top rounded-full"
              style={{ transform: `translateX(-1px) scaleY(${progress})` }}
            />
          </div>

          {/* Moving Vintage Car Indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-5 z-10 w-0 md:left-1/2"
            style={{ transform: `translateY(${progress * 100}%)` }}
          >
            <div className="absolute left-0 top-0 flex h-9 w-9 -translate-x-1/2 -translate-y-[12%] items-center justify-center rounded-full border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#a3172f,#5c0816)] text-base shadow-[0_6px_14px_rgba(60,30,0,0.4)] md:h-12 md:w-12 md:text-2xl">
              <span
                className="rgw-sway inline-block"
                style={{
                  ["--rgw-time" as string]: "2.4s",
                  ["--rgw-tilt" as string]: "1.5deg",
                  ["--rgw-by" as string]: "-2px",
                }}
              >
                🚗
              </span>
            </div>
          </div>

          <ul className="space-y-7 md:space-y-16">
            {WEDDING_DATA.events.map((event, idx) => {
              const isLeft = idx % 2 === 0;
              const u = unrolls[idx] ?? 1;
              return (
                <li
                  key={event.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="relative grid grid-cols-[2.5rem_1fr] items-center gap-2 md:grid-cols-[1fr_5rem_1fr] md:gap-8"
                >
                  {/* Timeline Dot */}
                  <div
                    aria-hidden="true"
                    className="col-start-1 row-start-1 h-3 w-3 justify-self-center rounded-full bg-[#dea645] ring-4 ring-[#ffe4b3] md:col-start-2"
                  />

                  {/* Scroll Card */}
                  <div
                    className={`col-start-2 row-start-1 ${
                      isLeft ? "md:col-start-1" : "md:col-start-3"
                    }`}
                  >
                    <article>
                      <div className="relative mx-auto aspect-[1024/1536] w-full max-w-[26rem] [container-type:inline-size] overflow-hidden rounded-2xl shadow-[0_14px_30px_rgba(60,10,0,0.35)]">
                        <div
                          className="absolute inset-0 transition-[clip-path] duration-150 ease-out"
                          style={{
                            clipPath: `inset(0px 0px ${(1 - u) * 97.4775}%)`,
                          }}
                        >
                          <img
                            src="/images/royal-scroll.jpg"
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full object-cover"
                          />
                          <div
                            className="absolute inset-x-[18%] bottom-[12%] top-[14%] flex flex-col items-center justify-center text-center transition-opacity duration-200"
                            style={{ opacity: u }}
                          >
                          <p className="font-[family-name:var(--font-cinzel-decorative)] text-[length:3.2cqw] leading-none tracking-[0.35em] text-[#dea645]">
                            EVENT {event.id}
                          </p>
                          <span
                            aria-hidden="true"
                            className="rgw-sway mt-[4cqw] inline-block text-[length:9cqw] leading-none md:drop-shadow-[0_0_10px_rgba(255,200,80,0.6)]"
                            style={
                              {
                                "--rgw-time": "3s",
                                "--rgw-delay": `${idx * 0.3}s`,
                              } as React.CSSProperties
                            }
                          >
                            {event.emoji}
                          </span>
                          <h3 className="rgw-text-gold-grad mt-[3cqw] font-[family-name:var(--font-cinzel-decorative)] text-[length:9.5cqw] font-bold leading-[1.05] drop-shadow-[0_2px_2px_rgba(40,0,0,0.6)]">
                            {event.name}
                          </h3>
                          {event.note && (
                            <p className="mt-[2.5cqw] font-[family-name:var(--font-great-vibes)] text-[length:6.4cqw] leading-tight text-[#fbe3b4]">
                              {event.note}
                            </p>
                          )}

                          <div
                            aria-hidden="true"
                            className="my-[4.5cqw] flex items-center gap-[2cqw] text-[#dea645]"
                          >
                            <span className="h-px w-[10cqw] bg-gradient-to-r from-transparent to-current" />
                            <span className="text-[length:3.4cqw]">❖</span>
                            <span className="h-px w-[10cqw] bg-gradient-to-l from-transparent to-current" />
                          </div>

                          <p className="inline-flex items-center gap-[1.6cqw] text-[length:4.2cqw] font-semibold leading-tight text-[#fff1d6]">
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
                              className="h-[4cqw] w-[4cqw] text-[#dea645]"
                              aria-hidden="true"
                            >
                              <circle cx="12" cy="12" r="10" />
                              <path d="M12 6v6l4 2" />
                            </svg>
                            {event.date}
                          </p>
                          <p className="mt-[1.4cqw] text-[length:4.2cqw] font-semibold leading-tight text-[#fff1d6]">
                            {event.time}
                          </p>
                          <p className="mt-[3cqw] inline-flex items-center gap-[1.6cqw] text-[length:4.2cqw] italic leading-tight text-[#fbe3b4]">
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
                              className="h-[4cqw] w-[4cqw] shrink-0 text-[#dea645]"
                              aria-hidden="true"
                            >
                              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            {event.venue}
                          </p>

                          <div className="mt-[3.5cqw] flex flex-col items-center">
                            <p className="flex items-center gap-[1.6cqw] font-[family-name:var(--font-cinzel-decorative)] text-[length:2.6cqw] leading-none tracking-[0.3em] text-[#dea645]">
                              <span
                                aria-hidden="true"
                                className="h-px w-[5cqw] bg-gradient-to-r from-transparent to-current"
                              />
                              DRESS CODE
                              <span
                                aria-hidden="true"
                                className="h-px w-[5cqw] bg-gradient-to-l from-transparent to-current"
                              />
                            </p>
                            <p className="mt-[1.4cqw] rounded-full border border-[#dea645]/60 bg-[#dea645]/10 px-[4cqw] py-[0.6cqw] font-[family-name:var(--font-great-vibes)] text-[length:5.6cqw] leading-tight text-[#fbe3b4] shadow-[inset_0_0_8px_rgba(222,166,69,0.25)]">
                              {event.dressCode}
                            </p>
                          </div>
                        </div>
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* Opposite Date Column */}
                  <div
                    className={`row-start-1 hidden md:block ${
                      isLeft
                        ? "md:col-start-3"
                        : "md:col-start-1 md:text-right"
                    }`}
                  >
                    <p className="font-[family-name:var(--font-great-vibes)] text-5xl text-[#b16f23] lg:text-6xl">
                      {event.date}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </RevealOnScroll>
    </section>
  );
}
