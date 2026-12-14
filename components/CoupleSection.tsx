import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

function LotusCorner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
      <path d="M20 2c4 6 6 12 0 20-6-8-4-14 0-20Z" fill="#f9a8d4" />
      <path d="M20 22c-7-1-12-6-14-14 6 3 10 8 14 14Z" fill="#ec4899" />
      <path d="M20 22c7-1 12-6 14-14-6 3-10 8-14 14Z" fill="#ec4899" />
      <path d="M12 24h16" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function CoupleSection() {
  const { couple } = WEDDING_DATA;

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

      <RevealOnScroll className="relative z-10 mx-auto max-w-4xl">
        <SectionHeading
          subtitle="With the blessings of our elders"
          title="The Royal Couple"
        />

        <div className="grid grid-cols-2 gap-5 md:gap-16 items-start">
          {/* Groom */}
          <div className="text-center animate-float-slow">
            <div className="relative mx-auto max-w-xs rounded-md border-2 border-[#f6e3a8] bg-gradient-to-b from-[#f38020] from-40% via-[#f4c430] via-40% to-[#f4c430] p-4 shadow-xl">
              <LotusCorner className="absolute top-2 left-2 h-6 w-8" />
              <LotusCorner className="absolute top-2 right-2 h-6 w-8" />

              <div className="overflow-hidden rounded-t-[90px] rounded-b-sm border-2 border-[#fff8dc] bg-[#f7efe2] h-72 sm:h-80">
                <img
                  src="/images/gallery-1.jpg"
                  alt={couple.groomFull}
                  className="h-full w-full object-cover object-left"
                />
              </div>
            </div>

            <div className="mt-5">
              <p className="font-[family-name:var(--font-script)] text-2xl sm:text-3xl text-[#b16f23]">
                The Groom
              </p>
              <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl uppercase tracking-wide text-[#9e141e]">
                {couple.groomFull}
              </h3>
              <p className="mt-1 font-[family-name:var(--font-cormorant)] italic text-base sm:text-lg text-[#3a2e38]/75">
                {couple.groomParents}
              </p>
            </div>
          </div>

          {/* Bride */}
          <div className="text-center animate-float-slow">
            <div className="relative mx-auto max-w-xs rounded-md border-2 border-[#f6e3a8] bg-gradient-to-b from-[#2563eb] from-40% via-[#f4c430] via-40% to-[#f4c430] p-4 shadow-xl">
              <LotusCorner className="absolute top-2 left-2 h-6 w-8" />
              <LotusCorner className="absolute top-2 right-2 h-6 w-8" />

              <div className="overflow-hidden rounded-t-[90px] rounded-b-sm border-2 border-[#fff8dc] bg-[#f7efe2] h-72 sm:h-80">
                <img
                  src="/images/gallery-1.jpg"
                  alt={couple.brideFull}
                  className="h-full w-full object-cover object-right"
                />
              </div>
            </div>

            <div className="mt-5">
              <p className="font-[family-name:var(--font-script)] text-2xl sm:text-3xl text-[#b16f23]">
                The Bride
              </p>
              <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl uppercase tracking-wide text-[#9e141e]">
                {couple.brideFull}
              </h3>
              <p className="mt-1 font-[family-name:var(--font-cormorant)] italic text-base sm:text-lg text-[#3a2e38]/75">
                {couple.brideParents}
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
