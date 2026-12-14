import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function VenuesSection() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-[#f7efe2]/60">
      <RevealOnScroll className="mx-auto max-w-5xl">
        <SectionHeading subtitle="Where hearts unite" title="The Venues" />

        <div className="space-y-6">
          {WEDDING_DATA.venues.map((venue) => (
            <div
              key={venue.name}
              className="rounded-2xl border-2 border-[#d4a94b]/70 bg-gradient-to-r from-[#740912] via-[#8f0f1b] to-[#740912] p-6 sm:p-8 text-[#fbf7f0] shadow-lg grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-7 text-left">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#e8cb8a] mb-2">
                  {venue.celebrationLabel}: {venue.celebrations}
                </p>
                <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl text-[#f6e3a8] mb-3">
                  {venue.name}
                </h3>
                <p className="text-sm text-[#fbf7f0]/90 mb-1.5">
                  <span className="font-semibold text-[#e8cb8a]">ADDRESS:</span>{" "}
                  {venue.address}
                </p>
                {venue.date && (
                  <p className="text-sm text-[#fbf7f0]/90 mb-1">
                    <span className="font-semibold text-[#e8cb8a]">DATE:</span>{" "}
                    {venue.date}
                  </p>
                )}
                {venue.time && (
                  <p className="text-sm text-[#fbf7f0]/90 mb-4">
                    <span className="font-semibold text-[#e8cb8a]">TIME:</span>{" "}
                    {venue.time}
                  </p>
                )}
                <div className="mt-4">
                  <a
                    href={venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#d4a94b] to-[#e8cb8a] px-6 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#292524] transition-transform hover:scale-105"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Map Preview Card */}
              <div className="md:col-span-5 rounded-xl border border-[#e8cb8a]/50 bg-[#fbf7f0] p-5 text-center text-[#3a2e38] shadow-inner">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#9e141e]/10 text-[#9e141e] text-lg">
                  📍
                </div>
                <p className="font-[family-name:var(--font-cinzel-decorative)] text-sm text-[#9e141e] mb-1">
                  {venue.name}
                </p>
                <p className="text-xs text-[#3a2e38]/75">{venue.address}</p>
              </div>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
