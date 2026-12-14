import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function FamilySection() {
  const palettes = [
    { top: "#e0287d", bottom: "#2bb24c", stroke: "#17803a", petal: "#ff8a1e" },
    { top: "#ff8a1e", bottom: "#d81b60", stroke: "#9c0f45", petal: "#2bb5f2" },
    { top: "#f8c21b", bottom: "#2bb24c", stroke: "#17803a", petal: "#e53935" },
  ];

  const renderGroup = (
    title: string,
    groupKey: string,
    members: { role: string; name: string }[]
  ) => (
    <div>
      <div className="mb-8 flex items-center justify-center gap-3 md:mb-10 md:gap-5">
        <span
          aria-hidden="true"
          className="h-px w-6 origin-right bg-gradient-to-l from-[#c9973a] to-transparent md:w-24"
        />
        <h3 className="rgw-gold-shimmer whitespace-nowrap px-1 pb-2 font-[family-name:var(--font-great-vibes)] text-[2rem] leading-tight sm:text-4xl lg:text-6xl">
          {title}
        </h3>
        <span
          aria-hidden="true"
          className="h-px w-6 origin-left bg-gradient-to-r from-[#c9973a] to-transparent md:w-24"
        />
      </div>

      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-x-6 gap-y-8 md:gap-y-10 lg:gap-x-12">
        {members.map((member, idx) => {
          const palette = palettes[idx % palettes.length];
          const isRight = idx % 2 === 1;
          const gridArea = `${idx + 1} / ${isRight ? 2 : 1} / span 2`;
          const clipId = `rgw-clip-fam-${groupKey}-${idx}`;
          const bodyId = `rgw-body-fam-${groupKey}-${idx}`;
          const paintId = `rgw-paint-fam-${groupKey}-${idx}`;
          const mirrorId = `rgw-mirror-fam-${groupKey}-${idx}`;
          const petalId = `rgw-petal-fam-${groupKey}-${idx}`;

          return (
            <div
              key={member.name}
              className={`w-full min-w-0 sm:w-52 lg:w-72 ${
                isRight ? "justify-self-end" : "justify-self-start"
              }`}
              style={{ gridArea }}
            >
              <div className="w-full text-center">
                <div className="mx-auto w-full sm:max-w-44 lg:max-w-60">
                  <div
                    className="rgw-float"
                    style={
                      {
                        "--rgw-time": "5s",
                        "--rgw-by": "-8px",
                        "--rgw-delay": `${idx * 0.8}s`,
                      } as React.CSSProperties
                    }
                  >
                    <div className="rgw-live relative aspect-[800/1036]">
                      <div
                        className="absolute overflow-hidden"
                        style={{
                          inset: "11.583% 17% 8.88031%",
                          clipPath: `url(#${clipId})`,
                        }}
                      >
                        <img
                          src={
                            member.role.toLowerCase().includes("mother") ||
                            member.role.toLowerCase().includes("sister")
                              ? "/family-woman.jpg"
                              : "/family-man.jpg"
                          }
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_18px_6px_rgba(0,0,0,0.35)]" />
                      </div>

                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 129.5"
                        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                        style={{
                          filter: "drop-shadow(rgba(60, 20, 0, 0.35) 0px 10px 14px)",
                        }}
                      >
                        <defs>
                          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                            <path d="M0 1 L0 0.3107 A0.0891 0.0571 0 0 1 0.0213 0.2196 A0.0724 0.0464 0 0 1 0.0791 0.1546 A0.0697 0.0446 0 0 1 0.1648 0.108 A0.0737 0.0472 0 0 1 0.2694 0.0719 A0.0781 0.0500 0 0 1 0.384 0.0385 A0.0810 0.0519 0 0 1 0.5 0 A0.0810 0.0519 0 0 1 0.616 0.0385 A0.0781 0.0500 0 0 1 0.7306 0.0719 A0.0737 0.0472 0 0 1 0.8352 0.108 A0.0697 0.0446 0 0 1 0.9209 0.1546 A0.0724 0.0464 0 0 1 0.9787 0.2196 A0.0891 0.0571 0 0 1 1 0.3107 L1 0.3107 L1 1 Z" />
                          </clipPath>
                          <clipPath id={bodyId}>
                            <path
                              d="M0 0 H100 V129.5 H0 Z M17 118 L17 47 A5.8829 5.8829 0 0 1 18.4028 37.6157 A4.7761 4.7761 0 0 1 22.2222 30.9259 A4.5982 4.5982 0 0 1 27.875 26.125 A4.8609 4.8609 0 0 1 34.7778 22.4074 A5.1549 5.1549 0 0 1 42.3472 18.9676 A5.3445 5.3445 0 0 1 50 15 A5.3445 5.3445 0 0 1 57.6528 18.9676 A5.1549 5.1549 0 0 1 65.2222 22.4074 A4.8609 4.8609 0 0 1 72.125 26.125 A4.5982 4.5982 0 0 1 77.7778 30.9259 A4.7761 4.7761 0 0 1 81.5972 37.6157 A5.8829 5.8829 0 0 1 83 47 L83 47 L83 118 Z"
                              clipRule="evenodd"
                            />
                          </clipPath>
                          <linearGradient id={paintId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0.36293436293436293" stopColor={palette.top} />
                            <stop offset="0.36293436293436293" stopColor={palette.bottom} />
                          </linearGradient>
                          <linearGradient id={mirrorId} x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#ffffff" />
                            <stop offset="45%" stopColor="#c9d3dc" />
                            <stop offset="55%" stopColor="#8796a3" />
                            <stop offset="100%" stopColor="#eef3f7" />
                          </linearGradient>
                          <linearGradient id={petalId} x1="0" y1="1" x2="0" y2="0">
                            <stop offset="0%" stopColor={palette.petal} />
                            <stop offset="75%" stopColor={palette.petal} />
                            <stop offset="100%" stopColor="#fff3f6" />
                          </linearGradient>
                        </defs>

                        <path
                          d="M1 0 H99 Q100 0 100 1 V128.5 Q100 129.5 99 129.5 H1 Q0 129.5 0 128.5 V1 Q0 0 1 0 Z M17 118 L17 47 A5.8829 5.8829 0 0 1 18.4028 37.6157 A4.7761 4.7761 0 0 1 22.2222 30.9259 A4.5982 4.5982 0 0 1 27.875 26.125 A4.8609 4.8609 0 0 1 34.7778 22.4074 A5.1549 5.1549 0 0 1 42.3472 18.9676 A5.3445 5.3445 0 0 1 50 15 A5.3445 5.3445 0 0 1 57.6528 18.9676 A5.1549 5.1549 0 0 1 65.2222 22.4074 A4.8609 4.8609 0 0 1 72.125 26.125 A4.5982 4.5982 0 0 1 77.7778 30.9259 A4.7761 4.7761 0 0 1 81.5972 37.6157 A5.8829 5.8829 0 0 1 83 47 L83 47 L83 118 Z"
                          fillRule="evenodd"
                          fill={`url(#${paintId})`}
                        />
                        <rect x="4" y="4" width="92" height="121.5" rx="1" fill="none" stroke="#fff" strokeWidth="0.7" />
                        <line x1="4" y1="47" x2="14" y2="47" stroke="#fff" strokeWidth="0.6" />
                        <line x1="86" y1="47" x2="96" y2="47" stroke="#fff" strokeWidth="0.6" />
                        <path
                          d="M17 118 L17 47 A5.8829 5.8829 0 0 1 18.4028 37.6157 A4.7761 4.7761 0 0 1 22.2222 30.9259 A4.5982 4.5982 0 0 1 27.875 26.125 A4.8609 4.8609 0 0 1 34.7778 22.4074 A5.1549 5.1549 0 0 1 42.3472 18.9676 A5.3445 5.3445 0 0 1 50 15 A5.3445 5.3445 0 0 1 57.6528 18.9676 A5.1549 5.1549 0 0 1 65.2222 22.4074 A4.8609 4.8609 0 0 1 72.125 26.125 A4.5982 4.5982 0 0 1 77.7778 30.9259 A4.7761 4.7761 0 0 1 81.5972 37.6157 A5.8829 5.8829 0 0 1 83 47 L83 47 L83 118 Z"
                          fill="none"
                          stroke={palette.stroke}
                          strokeWidth="3.4"
                        />
                        <path
                          d="M17 118 L17 47 A5.8829 5.8829 0 0 1 18.4028 37.6157 A4.7761 4.7761 0 0 1 22.2222 30.9259 A4.5982 4.5982 0 0 1 27.875 26.125 A4.8609 4.8609 0 0 1 34.7778 22.4074 A5.1549 5.1549 0 0 1 42.3472 18.9676 A5.3445 5.3445 0 0 1 50 15 A5.3445 5.3445 0 0 1 57.6528 18.9676 A5.1549 5.1549 0 0 1 65.2222 22.4074 A4.8609 4.8609 0 0 1 72.125 26.125 A4.5982 4.5982 0 0 1 77.7778 30.9259 A4.7761 4.7761 0 0 1 81.5972 37.6157 A5.8829 5.8829 0 0 1 83 47 L83 47 L83 118 Z"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="0.6"
                        />
                        <g transform="translate(50 66.5) scale(1.085 1.06) translate(-50 -66.5)">
                          <path
                            d="M17 118 L17 47 A5.8829 5.8829 0 0 1 18.4028 37.6157 A4.7761 4.7761 0 0 1 22.2222 30.9259 A4.5982 4.5982 0 0 1 27.875 26.125 A4.8609 4.8609 0 0 1 34.7778 22.4074 A5.1549 5.1549 0 0 1 42.3472 18.9676 A5.3445 5.3445 0 0 1 50 15 A5.3445 5.3445 0 0 1 57.6528 18.9676 A5.1549 5.1549 0 0 1 65.2222 22.4074 A4.8609 4.8609 0 0 1 72.125 26.125 A4.5982 4.5982 0 0 1 77.7778 30.9259 A4.7761 4.7761 0 0 1 81.5972 37.6157 A5.8829 5.8829 0 0 1 83 47 L83 47 L83 118"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="1.25"
                            strokeLinecap="round"
                            strokeDasharray="0 2.4"
                            className="rgw-pearl-run"
                          />
                        </g>
                        <path d="M18 9.5 Q 28 4 38 8.5 Q 42 10.5 44 7" fill="none" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" strokeDasharray="0 1.8" />
                        <path d="M82 9.5 Q 72 4 62 8.5 Q 58 10.5 56 7" fill="none" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" strokeDasharray="0 1.8" />
                        <circle cx="50" cy="7.5" r="1.5" fill="#fff" />
                        <circle cx="50" cy="7.5" r="0.7" fill={palette.petal} />

                        {[11, 89].map((cx) => (
                          <g key={cx} transform={`translate(${cx} 17) scale(1)`}>
                            <path d="M-7 1 Q 0 -3 7 1 Q 0 3.5 -7 1 Z" fill="#2e8b3a" />
                            <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(-62) scale(0.78)" fill={`url(#${petalId})`} stroke="#fff" strokeWidth="0.35" />
                            <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(62) scale(0.78)" fill={`url(#${petalId})`} stroke="#fff" strokeWidth="0.35" />
                            <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(-32) scale(0.92)" fill={`url(#${petalId})`} stroke="#fff" strokeWidth="0.35" />
                            <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(32) scale(0.92)" fill={`url(#${petalId})`} stroke="#fff" strokeWidth="0.35" />
                            <path d="M0 0 C -3.2 -3.5 -2.4 -8.6 0 -11.5 C 2.4 -8.6 3.2 -3.5 0 0 Z" transform="rotate(0) scale(1)" fill={`url(#${petalId})`} stroke="#fff" strokeWidth="0.35" />
                            <circle cy="-1.2" r="1.1" fill="#ffd34d" />
                          </g>
                        ))}

                        {Array.from({ length: 14 }).map((_, i) => {
                          const x = 10 + i * 6.15;
                          return (
                            <path
                              key={i}
                              d={`M${x} 120.5 L${x + 1.5} 122.5 L${x} 124.5 L${x - 1.5} 122.5 Z`}
                              fill={`url(#${mirrorId})`}
                              stroke="#fff"
                              strokeWidth="0.25"
                              className="rgw-mirror-glint"
                              style={{ animationDelay: `${(i * 0.23) % 2.4}s` }}
                            />
                          );
                        })}
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Crimson Ribbon Role Badge */}
                <p className="relative mx-auto mt-6 block w-fit max-w-full whitespace-normal px-5 py-1.5 font-[family-name:var(--font-cinzel-decorative)] text-[0.6rem] font-bold uppercase leading-relaxed tracking-[0.15em] text-[#fff1b8] [overflow-wrap:anywhere] sm:px-6 sm:tracking-[0.2em] lg:text-xs lg:tracking-[0.25em]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,#b3122e,#6d0a1d)] shadow-[0_4px_10px_rgba(90,10,20,0.35)] ring-1 ring-[#f6d27a]/70 [clip-path:polygon(0_0,100%_0,94%_50%,100%_100%,0_100%,6%_50%)]"
                  />
                  <span className="relative">{member.role}</span>
                </p>

                {/* Gold Shimmer Name */}
                <h4 className="rgw-gold-shimmer w-full max-w-full whitespace-normal text-center font-[family-name:var(--font-cinzel-decorative)] font-bold leading-snug text-lg md:text-xl lg:text-3xl mt-3 md:drop-shadow-[0_2px_2px_rgba(90,40,0,0.25)]">
                  {member.name}
                </h4>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-28">
      <RevealOnScroll className="space-y-14 md:space-y-20">
        <SectionHeading
          subtitle="With love and blessings"
          title="Our Family"
        />
        <div className="grid grid-cols-1 gap-14 md:gap-20">
          {renderGroup("The Groom's Family", "groom", WEDDING_DATA.family.groom)}
          {renderGroup("The Bride's Family", "bride", WEDDING_DATA.family.bride)}
        </div>
      </RevealOnScroll>
    </section>
  );
}
