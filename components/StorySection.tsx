import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function StorySection() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <RevealOnScroll className="mx-auto max-w-5xl">
        <SectionHeading subtitle="Once upon a time" title="Our Love Story" />

        <ol className="grid gap-16 md:gap-20">
          {WEDDING_DATA.story.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const clipId = `rgw-clip-story-${idx}`;
            const bodyId = `rgw-body-story-${idx}`;
            const paintId = `rgw-paint-story-${idx}`;
            const mirrorId = `rgw-mirror-story-${idx}`;
            const petalId = `rgw-petal-story-${idx}`;

            const palettes = [
              { top: "#1e9a55", bottom: "#f36b1c", stroke: "#b8460a", petal: "#f9d43a" },
              { top: "#2f6fd6", bottom: "#f8c21b", stroke: "#c98a00", petal: "#ef4f7e" },
              { top: "#e0287d", bottom: "#2bb24c", stroke: "#17803a", petal: "#ff8a1e" },
            ];
            const palette = palettes[idx % palettes.length];
            const topColor = palette.top;
            const bottomColor = palette.bottom;
            const archStroke = palette.stroke;
            const petalColor = palette.petal;

            return (
              <li
                key={item.year}
                className={`flex flex-col items-center gap-6 md:flex-row md:gap-14 ${
                  !isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Jharokha Year Card */}
                <div className="w-52 shrink-0 sm:w-60">
                  <div className="rgw-live relative aspect-[800/1036]">
                    <div
                      className="absolute overflow-hidden"
                      style={{
                        inset: "11.583% 17% 8.88031%",
                        clipPath: `url(#${clipId})`,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#fff6e3,#f3cf8f)]"
                      >
                        <span className="font-[family-name:var(--font-great-vibes)] text-5xl text-[#9e141e]">
                          {item.year}
                        </span>
                      </div>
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
                          <stop offset="0.36293436293436293" stopColor={topColor} />
                          <stop offset="0.36293436293436293" stopColor={bottomColor} />
                        </linearGradient>
                        <linearGradient id={mirrorId} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="45%" stopColor="#c9d3dc" />
                          <stop offset="55%" stopColor="#8796a3" />
                          <stop offset="100%" stopColor="#eef3f7" />
                        </linearGradient>
                        <linearGradient id={petalId} x1="0" y1="1" x2="0" y2="0">
                          <stop offset="0%" stopColor={petalColor} />
                          <stop offset="75%" stopColor={petalColor} />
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
                        stroke={archStroke}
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
                      <circle cx="50" cy="7.5" r="0.7" fill={petalColor} />

                      {/* Corner Lotuses */}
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

                      {/* Bottom Mirror-Glint Diamonds */}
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

                {/* Story Text Card */}
                <div
                  className={`min-w-0 flex-1 text-center ${
                    isEven ? "md:text-left" : "md:text-right"
                  }`}
                >
                  <p className="font-[family-name:var(--font-great-vibes)] text-3xl text-[#b16f23] md:text-4xl">
                    {item.date}
                  </p>
                  <h3 className="mt-2 break-words font-[family-name:var(--font-cinzel-decorative)] text-2xl text-[#9e141e] md:text-3xl">
                    {item.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`mx-auto mt-3 block h-px w-20 bg-gradient-to-r from-[#dea645] to-transparent md:mx-0 ${
                      !isEven ? "md:ml-auto md:bg-gradient-to-l" : ""
                    }`}
                  />
                  <p className="mt-3 whitespace-pre-line break-words font-[family-name:var(--font-cormorant)] text-xl leading-relaxed text-[#7a0c15]/85">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </RevealOnScroll>
    </section>
  );
}
