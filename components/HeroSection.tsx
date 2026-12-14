import { WEDDING_DATA } from "@/data/wedding";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#6ea4d8] via-[#f4c08b] to-[#fde4be] pt-12 sm:pt-16 pb-0 text-center">
      {/* Warm Sunset Sky & Sunbeam Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 50% 68%, rgba(255,244,214,0.9) 0%, rgba(251,197,138,0.45) 35%, rgba(110,164,216,0.15) 75%)",
        }}
      />

      {/* Top Content: Ganesh + Invocation + Names */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-4 sm:pt-8">
        {/* Ganesh Emblem */}
        <div className="mx-auto mb-2 h-14 w-14 sm:h-16 sm:w-16 overflow-hidden rounded-full border border-[#d4a94b]/60 bg-[#fbf7f0]/80 shadow-sm">
          <img
            src="/images/ganesh.jpg"
            alt="Shree Ganesh"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Invocation */}
        <p className="font-[family-name:var(--font-script)] text-2xl sm:text-3xl text-[#b16f23] mb-4 drop-shadow-[0_1px_2px_rgba(255,255,255,0.6)]">
          {WEDDING_DATA.invocation}
        </p>

        {/* Couple Names */}
        <div className="my-2">
          <h1 className="font-[family-name:var(--font-cinzel-decorative)] text-5xl sm:text-7xl md:text-8xl font-bold uppercase text-[#9e141e] tracking-wider leading-none drop-shadow-[0_2px_6px_rgba(255,255,255,0.5)]">
            {WEDDING_DATA.couple.groomFirst}
          </h1>
          <p className="font-[family-name:var(--font-script)] text-3xl sm:text-4xl text-[#b16f23] my-1 sm:my-2">
            &amp;
          </p>
          <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-5xl sm:text-7xl md:text-8xl font-bold uppercase text-[#9e141e] tracking-wider leading-none drop-shadow-[0_2px_6px_rgba(255,255,255,0.5)]">
            {WEDDING_DATA.couple.brideFirst}
          </h2>
        </div>
      </div>

      {/* Bottom Grand Palace Cutout + Scroll Now Pill */}
      <div className="relative -mt-6 sm:-mt-10 w-full">
        <img
          src="/images/grand-palace-cutout.jpg"
          alt="Royal Palace"
          className="w-full h-auto block mix-blend-multiply"
        />

        {/* Scroll Now Pill */}
        <a
          href="#invitation"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-[#292524]/85 px-5 py-2 text-[11px] uppercase tracking-[0.22em] text-[#fbf7f0] shadow-lg backdrop-blur-sm border border-[#d4a94b]/40 transition-transform hover:scale-105"
        >
          <span>SCROLL NOW</span>
          <span aria-hidden="true">⌄</span>
        </a>
      </div>
    </section>
  );
}
