import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function FestivitiesSection() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-[#f7efe2]/60">
      <RevealOnScroll className="mx-auto max-w-6xl">
        <SectionHeading
          subtitle="5 days of celebration"
          title="The Royal Festivities"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WEDDING_DATA.events.map((event) => (
            <div
              key={event.id}
              className="rounded-2xl border border-[#d4a94b]/45 bg-white/90 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs uppercase tracking-[0.22em] text-[#b16f23]">
                    EVENT {event.id}
                  </span>
                  {event.note && (
                    <span className="rounded-full bg-[#f3dde4] px-3 py-0.5 text-[11px] font-medium text-[#8c2c4e]">
                      {event.note}
                    </span>
                  )}
                </div>

                <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl text-[#9e141e] mb-4 flex items-center gap-2">
                  <span>{event.emoji}</span>
                  <span>{event.name}</span>
                </h3>

                <div className="space-y-1.5 text-sm text-[#3a2e38]/85">
                  <p>
                    <span className="font-semibold text-[#292524]">Date:</span>{" "}
                    {event.date}
                  </p>
                  <p>
                    <span className="font-semibold text-[#292524]">Time:</span>{" "}
                    {event.time}
                  </p>
                  <p>
                    <span className="font-semibold text-[#292524]">Venue:</span>{" "}
                    {event.venue}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#d4a94b]/25">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#b16f23]">
                  DRESS CODE:{" "}
                  <span className="text-[#292524] font-semibold">
                    {event.dressCode}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
