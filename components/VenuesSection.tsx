import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function VenuesSection() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-[#f7efe2]/60">
      <RevealOnScroll className="mx-auto max-w-5xl">
        <SectionHeading subtitle="Where hearts unite" title="The Venues" />

        <div className="space-y-8">
          {WEDDING_DATA.venues.map((venue) => {
            const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
              `${venue.name}, ${venue.address}`
            )}&output=embed`;

            return (
              <div
                key={venue.name}
                className="relative overflow-hidden min-h-[90vh] rounded-2xl border-2 border-[#d4a94b] bg-gradient-to-br from-[#740912] via-[#8f0f1b] to-[#5a0710] p-8 sm:p-12 text-[#fbf7f0] shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                {/* Faint Palace Background Texture */}
                <img
                  src="/images/grand-palace-cutout.jpg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-10 mix-blend-luminosity"
                />
                {/* Inner Golden Frame */}
                <div
                  className="pointer-events-none absolute inset-3 rounded-xl border border-[#e8cb8a]/35"
                  aria-hidden="true"
                />
                <div className="relative z-10 md:col-span-6 text-left">
                  <p className="font-[family-name:var(--font-script)] text-2xl sm:text-3xl text-[#e8cb8a] mb-1">
                    Join us at
                  </p>
                  <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-4xl uppercase tracking-wide text-[#f6e3a8] mb-6 leading-tight">
                    {venue.name}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 rounded-xl border border-[#e8cb8a]/25 bg-[#5a0710]/60 px-4 py-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e8cb8a]/50 bg-[#740912] text-sm text-[#f6e3a8]">
                        ✨
                      </span>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8cb8a]">
                          {venue.celebrationLabel}
                        </p>
                        <p className="text-sm font-medium text-[#fbf7f0]">
                          {venue.celebrations}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-[#e8cb8a]/25 bg-[#5a0710]/60 px-4 py-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e8cb8a]/50 bg-[#740912] text-sm text-[#f6e3a8]">
                        📍
                      </span>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8cb8a]">
                          ADDRESS
                        </p>
                        <p className="text-sm font-medium text-[#fbf7f0]">
                          {venue.address}
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4a94b] via-[#f6e3a8] to-[#d4a94b] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#292524] shadow-md transition-transform hover:scale-105"
                  >
                    <span>GET DIRECTIONS</span>
                    <span aria-hidden="true">›</span>
                  </a>
                </div>

                {/* Embedded Map Preview */}
                <div className="md:col-span-6 relative overflow-hidden rounded-xl border-2 border-[#e8cb8a]/60 bg-[#fbf7f0] shadow-inner h-64 sm:h-72">
                  <iframe
                    title={`Map for ${venue.name}`}
                    src={embedUrl}
                    loading="lazy"
                    className="h-full w-full border-0"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-[90%] rounded-full border border-[#d4a94b]/60 bg-[#292524]/90 px-4 py-1.5 text-center backdrop-blur-sm">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f6e3a8] truncate">
                      {venue.name} • {venue.address}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </RevealOnScroll>
    </section>
  );
}
