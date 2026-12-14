import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function StorySection() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-[#f7efe2]/60">
      <RevealOnScroll className="mx-auto max-w-4xl">
        <SectionHeading subtitle="Once upon a time" title="Our Love Story" />

        <div className="relative space-y-10 before:absolute before:left-4 sm:before:left-1/2 before:top-2 before:bottom-2 before:w-px before:bg-[#d4a94b]/60">
          {WEDDING_DATA.story.map((item, idx) => {
            const isGreen = idx % 2 === 0;
            return (
              <div
                key={item.year}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 ${
                  isGreen ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#d4a94b] bg-[#fbf7f0] text-xs font-semibold text-[#9e141e] z-10">
                  ❖
                </div>

                <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                  <div
                    className={`rounded-2xl border-4 border-[#e8cb8a] p-2.5 shadow-md ${
                      isGreen
                        ? "bg-gradient-to-b from-[#1e6b52] to-[#134e3a]"
                        : "bg-gradient-to-b from-[#1d4e89] to-[#0e2a4d]"
                    }`}
                  >
                    <div className="rounded-t-[40px] rounded-b-lg border border-[#f6e3a8]/70 bg-[#fbf7f0] p-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-[family-name:var(--font-cinzel-decorative)] text-xl text-[#9e141e]">
                          {item.year}
                        </span>
                        <span className="text-xs uppercase tracking-[0.2em] text-[#b16f23]">
                          {item.date}
                        </span>
                      </div>
                      <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-lg text-[#292524] mb-2">
                        {item.title}
                      </h3>
                      <p className="font-[family-name:var(--font-cormorant)] text-base sm:text-lg text-[#3a2e38]/85 leading-relaxed">
                        {item.description}
                      </p>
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
