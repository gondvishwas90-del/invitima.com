import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function FamilySection() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <RevealOnScroll className="mx-auto max-w-5xl">
        <SectionHeading
          subtitle="With love and blessings"
          title="Our Family"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Groom's Family */}
          <div className="rounded-2xl border border-[#d4a94b]/40 bg-white/80 p-8 shadow-sm">
            <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-xl sm:text-2xl text-[#9e141e] text-center mb-6">
              The Groom&apos;s Family
            </h3>
            <div className="space-y-4">
              {WEDDING_DATA.family.groom.map((member) => (
                <div
                  key={member.name}
                  className="border-b border-[#d4a94b]/20 pb-3 last:border-b-0 last:pb-0 text-center"
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#b16f23] mb-1">
                    {member.role}
                  </p>
                  <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[#292524]">
                    {member.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bride's Family */}
          <div className="rounded-2xl border border-[#d4a94b]/40 bg-white/80 p-8 shadow-sm">
            <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-xl sm:text-2xl text-[#9e141e] text-center mb-6">
              The Bride&apos;s Family
            </h3>
            <div className="space-y-4">
              {WEDDING_DATA.family.bride.map((member) => (
                <div
                  key={member.name}
                  className="border-b border-[#d4a94b]/20 pb-3 last:border-b-0 last:pb-0 text-center"
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#b16f23] mb-1">
                    {member.role}
                  </p>
                  <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[#292524]">
                    {member.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
