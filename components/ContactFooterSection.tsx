import { WEDDING_DATA } from "@/data/wedding";
import { DiamondDivider, RevealOnScroll, SectionHeading } from "./Ornaments";

export function ContactFooterSection() {
  return (
    <>
      <section className="py-16 sm:py-20 px-4">
        <RevealOnScroll className="mx-auto max-w-4xl">
          <SectionHeading subtitle="For any assistance" title="Contact Us" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WEDDING_DATA.contacts.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-[#d4a94b]/40 bg-white/90 p-7 text-center shadow-sm"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-[#b16f23] mb-1">
                  {person.relation}
                </p>
                <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-xl text-[#292524] mb-1">
                  {person.name}
                </h3>
                <p className="text-sm text-[#3a2e38]/75 mb-5">{person.phone}</p>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={person.telUrl}
                    className="rounded-full border border-[#d4a94b] px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#8c2c4e] transition-colors hover:bg-[#d4a94b] hover:text-white"
                  >
                    Call
                  </a>
                  <a
                    href={person.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#8a9e7e] px-5 py-2 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#758a69]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      <footer className="bg-[#080e2c] text-[#fbf7f0] py-14 px-4 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="font-[family-name:var(--font-cormorant)] italic text-xl text-[#e8cb8a] mb-3">
            We await your gracious presence
          </p>
          <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-3xl sm:text-4xl text-[#fbf7f0] mb-2">
            {WEDDING_DATA.couple.groomFirst} &amp;{" "}
            {WEDDING_DATA.couple.brideFirst}
          </h2>
          <p className="text-sm tracking-[0.18em] uppercase text-[#e8cb8a]/80">
            {WEDDING_DATA.couple.weddingDayFull}
          </p>
          <DiamondDivider className="my-6" />
          <span className="inline-block rounded-full border border-[#d4a94b]/50 px-5 py-1.5 text-xs tracking-[0.2em] text-[#d4a94b]">
            {WEDDING_DATA.couple.hashtag}
          </span>
        </div>
      </footer>
    </>
  );
}
