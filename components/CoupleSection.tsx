import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function CoupleSection() {
  const { couple } = WEDDING_DATA;

  return (
    <section className="py-16 sm:py-20 px-4">
      <RevealOnScroll className="mx-auto max-w-5xl">
        <SectionHeading
          subtitle="With the blessings of our elders"
          title="The Royal Couple"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Groom — Ornate Orange/Gold Jharokha Frame */}
          <div className="rounded-2xl border-4 border-[#e8cb8a] bg-gradient-to-b from-[#f38020] via-[#e8a825] to-[#f4c430] p-3 shadow-lg text-center">
            <div className="rounded-t-[60px] rounded-b-xl border-2 border-[#f6e3a8] bg-[#fbf7f0] px-6 py-8">
              <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#d4a94b] bg-gradient-to-b from-[#f38020]/15 to-[#d4a94b]/20 font-[family-name:var(--font-cinzel-decorative)] text-3xl text-[#9e141e]">
                R
              </div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#b16f23] mb-2">
                The Groom
              </p>
              <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl text-[#292524] mb-2">
                {couple.groomFull}
              </h3>
              <p className="font-[family-name:var(--font-cormorant)] italic text-lg text-[#3a2e38]/80">
                {couple.groomParents}
              </p>
            </div>
          </div>

          {/* Bride — Ornate Royal Blue/Gold Jharokha Frame */}
          <div className="rounded-2xl border-4 border-[#e8cb8a] bg-gradient-to-b from-[#1d4e89] via-[#2b6cb0] to-[#d4a94b] p-3 shadow-lg text-center">
            <div className="rounded-t-[60px] rounded-b-xl border-2 border-[#f6e3a8] bg-[#fbf7f0] px-6 py-8">
              <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#d4a94b] bg-gradient-to-b from-[#1d4e89]/15 to-[#d4a94b]/20 font-[family-name:var(--font-cinzel-decorative)] text-3xl text-[#9e141e]">
                P
              </div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#b16f23] mb-2">
                The Bride
              </p>
              <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl text-[#292524] mb-2">
                {couple.brideFull}
              </h3>
              <p className="font-[family-name:var(--font-cormorant)] italic text-lg text-[#3a2e38]/80">
                {couple.brideParents}
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
