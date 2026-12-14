import { WEDDING_DATA } from "@/data/wedding";
import { DiamondDivider, RevealOnScroll, SectionHeading } from "./Ornaments";

export function ContactFooterSection() {
  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-24 px-4 bg-gradient-to-b from-[#fcefe3] via-[#fbf7f0] to-[#fcefe3]">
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

        <RevealOnScroll className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="font-[family-name:var(--font-script)] text-3xl sm:text-4xl text-[#b16f23] mb-1">
            For any assistance
          </p>
          <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-3xl sm:text-4xl uppercase tracking-wider text-[#9e141e]">
            CONTACT US
          </h2>
          <DiamondDivider className="mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-12">
            {WEDDING_DATA.contacts.map((person) => (
              <div key={person.name} className="text-center">
                <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-xl sm:text-2xl uppercase tracking-wide text-[#9e141e] mb-1">
                  {person.name}
                </h3>
                <p className="font-[family-name:var(--font-script)] text-2xl text-[#b16f23] mb-1">
                  {person.relation}
                </p>
                <p className="text-sm tracking-[0.18em] text-[#3a2e38]/80 mb-5">
                  {person.phone}
                </p>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={person.telUrl}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d4a94b] via-[#e8cb8a] to-[#d4a94b] px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#292524] shadow-md transition-transform hover:scale-105"
                  >
                    <span>📞</span>
                    <span>CALL</span>
                  </a>
                  <a
                    href={person.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#9e141e]/40 bg-white/60 px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9e141e] transition-colors hover:bg-[#9e141e] hover:text-white"
                  >
                    <span>💬</span>
                    <span>WHATSAPP</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      <footer className="relative overflow-hidden bg-gradient-to-b from-[#fcefe3] via-[#fbf7f0] to-[#fbf7f0] text-[#3a2e38] pt-16 text-center">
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

        {/* Top-Right Pastel Mandala SVG */}
        <svg
          viewBox="0 0 240 240"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 sm:h-[420px] sm:w-[420px] text-[#6b8e8e]/30"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          aria-hidden="true"
        >
          {[114, 102, 88, 74, 58, 42, 26].map((r, idx) => (
            <circle
              key={r}
              cx="120"
              cy="120"
              r={r}
              strokeDasharray={idx % 2 === 0 ? "3 3" : undefined}
            />
          ))}
          {Array.from({ length: 24 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 15} 120 120)`}>
              <ellipse cx="120" cy="34" rx="7" ry="26" fill="currentColor" fillOpacity="0.08" />
              <ellipse cx="120" cy="68" rx="5" ry="18" />
            </g>
          ))}
        </svg>

        {/* Bottom-Left Pastel Mandala SVG */}
        <svg
          viewBox="0 0 240 240"
          className="pointer-events-none absolute bottom-16 -left-28 h-80 w-80 sm:h-[460px] sm:w-[460px] text-[#6b8e8e]/30"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          aria-hidden="true"
        >
          {[114, 102, 88, 74, 58, 42, 26].map((r, idx) => (
            <circle
              key={r}
              cx="120"
              cy="120"
              r={r}
              strokeDasharray={idx % 2 === 0 ? "3 3" : undefined}
            />
          ))}
          {Array.from({ length: 24 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 15} 120 120)`}>
              <ellipse cx="120" cy="34" rx="7" ry="26" fill="currentColor" fillOpacity="0.08" />
              <ellipse cx="120" cy="68" rx="5" ry="18" />
            </g>
          ))}
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-4 pb-10">
          {/* Center Jewel Rosette Mandala */}
          <img
            src="/images/jewel-rosette.png"
            alt="Royal Jewel Rosette"
            className="rgw-spin mx-auto mb-6 h-24 w-24 sm:h-28 sm:w-28 object-contain drop-shadow-md"
            style={{ "--rgw-time": "60s" } as React.CSSProperties}
          />

          <p className="font-[family-name:var(--font-script)] text-3xl sm:text-4xl text-[#b16f23] mb-3">
            We await your gracious presence
          </p>
          <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-4xl sm:text-6xl uppercase tracking-wider text-[#9e141e] mb-3">
            {WEDDING_DATA.couple.groomFirst} &amp;{" "}
            {WEDDING_DATA.couple.brideFirst}
          </h2>
          <p className="text-xs sm:text-sm tracking-[0.25em] uppercase text-[#3a2e38]/75 mb-4">
            {WEDDING_DATA.couple.weddingDayFull}
          </p>
          <p className="font-[family-name:var(--font-script)] text-2xl sm:text-3xl text-[#9e141e]">
            {WEDDING_DATA.couple.hashtag}
          </p>
        </div>

        {/* Full-Width Rajasthani Village Panorama */}
        <div className="relative z-10 w-full">
          <img
            src="/images/footer-village.jpg"
            alt="Rajasthani Royal Village Panorama"
            className="w-full h-auto block mix-blend-multiply"
          />
        </div>

        {/* Made with Invitima Badge */}
        <div className="relative z-10 flex justify-center px-4 py-6">
          <a
            href="https://invitima.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-inter text-xs tracking-wide no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 text-stone-600 hover:text-stone-900 focus-visible:outline-stone-700"
          >
            Made with
            <span aria-hidden="true" className="inline-flex items-center text-[#9e141e]">
              ✦
            </span>
            <span className="font-semibold">Invitima</span>
          </a>
        </div>
      </footer>
    </>
  );
}
