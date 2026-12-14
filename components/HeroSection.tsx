"use client";

import { useEffect, useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";

export function HeroSection() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center overflow-hidden pt-20">
      {/* Sky & Sunbeam Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#6ea4d8_0%,#f7b98e_70%,#fbd9a8_100%)]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-conic-gradient(at 50% 70%, rgba(255, 236, 190, 0.34) 0deg, rgba(255, 236, 190, 0.34) 4deg, transparent 4deg, transparent 13deg)",
            maskImage:
              "radial-gradient(circle at 50% 70%, black 0%, transparent 70vmax)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 42% at 50% 24%, rgba(255, 228, 179, 0.62), transparent 75%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/6 bg-gradient-to-t from-[#ffe4b3] to-transparent" />
      </div>

      {/* Ganesh Invocation & Couple Names */}
      <div className="relative z-20 px-4 text-center">
        <div className="flex flex-col items-center">
          <img
            src="/images/ganesh.png"
            alt="Shri Ganesh"
            width={94}
            height={130}
            className="h-auto w-9 drop-shadow-[0_1px_6px_rgba(255,236,190,0.8)] md:w-11"
          />
          <p className="mt-1 font-great-vibes text-3xl text-[#b16f23] md:text-4xl">
            Shree Ganeshay Namah
          </p>
        </div>

        <h1 className="font-cinzel-decorative text-5xl font-bold leading-none tracking-[0.05em] text-[#9e141e] drop-shadow md:text-8xl">
          {WEDDING_DATA.couple.groomFirst}
        </h1>
        <p className="font-great-vibes text-5xl text-[#b16f23] md:text-7xl">
          &amp;
        </p>
        <h1 className="font-cinzel-decorative text-5xl font-bold leading-none tracking-[0.05em] text-[#9e141e] drop-shadow md:text-8xl">
          {WEDDING_DATA.couple.brideFirst}
        </h1>
      </div>

      {/* Grand Rajasthani Palace Gate & Breathing Sun Halo */}
      <div className="relative z-10 mt-auto flex w-full justify-center">
        <div className="relative w-[150%] shrink-0 md:w-[112%]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[14%] -translate-x-1/2 -translate-y-1/2"
          >
            <div
              className="rgw-breathe h-[80vw] w-[80vw] md:h-[56vw] md:w-[56vw]"
              style={{
                ["--rgw-time" as string]: "7s",
                ["--rgw-scale" as string]: "1.05",
                background:
                  "radial-gradient(circle, rgb(255, 255, 255) 0px, rgb(255, 255, 255) 6%, rgb(255, 246, 204) 9%, rgba(255, 222, 130, 0.95) 14%, rgba(255, 190, 95, 0.6) 24%, rgba(255, 160, 75, 0.28) 38%, rgba(255, 150, 70, 0.1) 52%, transparent 70%)",
              }}
            />
          </div>

          <img
            src="/images/grand-palace.png"
            alt="Grand Rajasthani palace gate"
            className="relative block h-auto w-full"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
          >
            <div
              className="rgw-sheen absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              style={{
                ["--rgw-time" as string]: "10s",
                ["--rgw-delay" as string]: "3s",
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll Now Button */}
      <button
        type="button"
        aria-label="Scroll down to see the invitation"
        onClick={() =>
          document
            .getElementById("invitation")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[85] mx-auto flex w-max items-center gap-1.5 rounded-full py-2 pl-4 pr-3 font-inter text-xs font-bold uppercase tracking-[0.24em] transition-opacity duration-500"
        style={{
          color: "rgb(255, 255, 255)",
          background: "rgba(24, 14, 10, 0.62)",
          border: "1px solid rgba(255, 255, 255, 0.45)",
          boxShadow: "rgba(0, 0, 0, 0.35) 0px 4px 14px",
          pointerEvents: scrolled ? "none" : "auto",
          opacity: scrolled ? 0 : 1,
        }}
      >
        <span>Scroll now</span>
        <span aria-hidden="true" className="rgw-float rgw-hint-arrow flex">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
    </section>
  );
}
