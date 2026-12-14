import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function FamilySection() {
  const renderGroup = (
    title: string,
    members: { role: string; name: string }[]
  ) => (
    <div>
      <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-xl sm:text-2xl text-[#9e141e] text-center mb-8">
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {members.map((member, idx) => (
          <div
            key={member.name}
            className={`rounded-2xl border-4 border-[#e8cb8a] p-2.5 shadow-md text-center ${
              idx % 2 === 0
                ? "bg-gradient-to-b from-[#b03a63] to-[#7a1c3d]"
                : "bg-gradient-to-b from-[#f38020] to-[#d48817]"
            }`}
          >
            <div className="rounded-t-[44px] rounded-b-lg border border-[#f6e3a8]/80 bg-[#fbf7f0] px-4 py-6">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d4a94b] bg-[#f7efe2] font-[family-name:var(--font-cinzel-decorative)] text-xl text-[#9e141e]">
                {member.name.charAt(0)}
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#b16f23] mb-1">
                {member.role}
              </p>
              <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[#292524]">
                {member.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="py-16 sm:py-20 px-4">
      <RevealOnScroll className="mx-auto max-w-5xl space-y-14">
        <SectionHeading
          subtitle="With love and blessings"
          title="Our Family"
        />
        {renderGroup("The Groom's Family", WEDDING_DATA.family.groom)}
        {renderGroup("The Bride's Family", WEDDING_DATA.family.bride)}
      </RevealOnScroll>
    </section>
  );
}
