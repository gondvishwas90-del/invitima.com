import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function FestivitiesSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 px-4 bg-gradient-to-b from-[#fcefe3] via-[#fbf7f0] to-[#fcefe3]">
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
      <RevealOnScroll className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          subtitle="5 days of celebration"
          title="The Royal Festivities"
        />

        <div className="relative space-y-10 before:hidden sm:before:block before:absolute before:left-1/2 before:top-2 before:bottom-2 before:w-px before:bg-[#d4a94b]/60">
          {WEDDING_DATA.events.map((event, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={event.id}
                className={`relative flex flex-col sm:flex-row items-center gap-6 ${
                  isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 h-9 w-9 items-center justify-center rounded-full border-2 border-[#d4a94b] bg-[#fbf7f0] text-sm text-[#9e141e] z-10">
                  {event.emoji}
                </div>

                <div className="w-full sm:w-1/2 sm:px-8">
                  <div className="relative overflow-hidden rounded-2xl border-2 border-[#d4a94b] bg-[#5a0710] px-10 py-10 text-[#fbf7f0] shadow-2xl">
                    {/* Royal Velvet Scroll Background */}
                    <img
                      src="/images/royal-scroll.jpg"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                    />
                    <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs uppercase tracking-[0.22em] text-[#e8cb8a]">
                        EVENT {event.id}
                      </span>
                      {event.note && (
                        <span className="rounded-full bg-[#e8cb8a]/20 border border-[#e8cb8a]/50 px-3 py-0.5 text-[11px] font-medium text-[#f6e3a8]">
                          {event.note}
                        </span>
                      )}
                    </div>

                    <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl text-[#f6e3a8] mb-4 flex items-center gap-2">
                      <span>{event.emoji}</span>
                      <span>{event.name}</span>
                    </h3>

                    <div className="space-y-1.5 text-sm text-[#fbf7f0]/90">
                      <p>
                        <span className="font-semibold text-[#e8cb8a]">Date:</span>{" "}
                        {event.date}
                      </p>
                      <p>
                        <span className="font-semibold text-[#e8cb8a]">Time:</span>{" "}
                        {event.time}
                      </p>
                      <p>
                        <span className="font-semibold text-[#e8cb8a]">Venue:</span>{" "}
                        {event.venue}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#d4a94b]/30">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#e8cb8a]">
                        DRESS CODE:{" "}
                        <span className="text-[#fbf7f0] font-semibold">
                          {event.dressCode}
                        </span>
                      </p>
                    </div>
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block sm:w-1/2" />
              </div>
            );
          })}
        </div>
      </RevealOnScroll>
    </section>
  );
}
