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

function CoupleJharokhaFrame({
  topColor,
  bottomColor,
  src,
  alt,
  objectPosition,
}: {
  topColor: string;
  bottomColor: string;
  src: string;
  alt: string;
  objectPosition: string;
}) {
  const slug = alt.replace(/\s+/g, "-").toLowerCase();
  const gradId = `couple-paint-${slug}`;
  const clipId = `couple-clip-${slug}`;
  const mirrorId = `couple-mirror-${slug}`;
  const petalId = `couple-petal-${slug}`;
  const archD =
    "M17 118 L17 47 A5.8829 5.8829 0 0 1 18.4028 37.6157 A4.7761 4.7761 0 0 1 22.2222 30.9259 A4.5982 4.5982 0 0 1 27.875 26.125 A4.8609 4.8609 0 0 1 34.7778 22.4074 A5.1549 5.1549 0 0 1 42.3472 18.9676 A5.3445 5.3445 0 0 1 50 15 A5.3445 5.3445 0 0 1 57.6528 18.9676 A5.1549 5.1549 0 0 1 65.2222 22.4074 A4.8609 4.8609 0 0 1 72.125 26.125 A4.5982 4.5982 0 0 1 77.7778 30.9259 A4.7761 4.7761 0 0 1 81.5972 37.6157 A5.8829 5.8829 0 0 1 83 47 L83 47 L83 118";
  const clipD =
    "M0 1 L0 0.3107 A0.0891 0.0571 0 0 1 0.0213 0.2196 A0.0724 0.0464 0 0 1 0.0791 0.1546 A0.0697 0.0446 0 0 1 0.1648 0.108 A0.0737 0.0472 0 0 1 0.2694 0.0719 A0.0781 0.0500 0 0 1 0.384 0.0385 A0.0810 0.0519 0 0 1 0.5 0 A0.0810 0.0519 0 0 1 0.616 0.0385 A0.0781 0.0500 0 0 1 0.7306 0.0719 A0.0737 0.0472 0 0 1 0.8352 0.108 A0.0697 0.0446 0 0 1 0.9209 0.1546 A0.0724 0.0464 0 0 1 0.9787 0.2196 A0.0891 0.0571 0 0 1 1 0.3107 L1 0.3107 L1 1 Z";

  return (
    <div className="rgw-live relative mx-auto max-w-xs aspect-[800/1036]">
      <div
        className="absolute overflow-hidden bg-[#f7efe2]"
        style={{
          inset: "11.583% 17% 8.88031%",
          clipPath: `url(#${clipId})`,
        }}
      >
        <div
          className="rgw-slow-zoom h-full w-full"
          style={{ ["--rgw-time" as string]: "14s" }}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className={`h-full w-full object-cover ${objectPosition}`}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_18px_6px_rgba(0,0,0,0.35)]" />
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 129.5"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_10px_14px_rgba(60,20,0,0.35)]"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={clipD} />
          </clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.363" stopColor={topColor} />
            <stop offset="0.363" stopColor={bottomColor} />
          </linearGradient>
          <linearGradient id={mirrorId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#c9d3dc" />
            <stop offset="55%" stopColor="#8796a3" />
            <stop offset="100%" stopColor="#eef3f7" />
          </linearGradient>
          <linearGradient id={petalId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#e8336d" />
            <stop offset="75%" stopColor="#e8336d" />
            <stop offset="100%" stopColor="#fff3f6" />
          </linearGradient>
        </defs>
        <path
          d={`M1 0 H99 Q100 0 100 1 V128.5 Q100 129.5 99 129.5 H1 Q0 129.5 0 128.5 V1 Q0 0 1 0 Z ${archD} Z`}
          fillRule="evenodd"
          fill={`url(#${gradId})`}
        />
        <rect x="4" y="4" width="92" height="121.5" rx="1" fill="none" stroke="#fff" strokeWidth="0.7" />
        <line x1="4" y1="47" x2="14" y2="47" stroke="#fff" strokeWidth="0.6" />
        <line x1="86" y1="47" x2="96" y2="47" stroke="#fff" strokeWidth="0.6" />
        <path d={`${archD} Z`} fill="none" stroke="#c98a00" strokeWidth="3.4" />
        <path d={`${archD} Z`} fill="none" stroke="#fff" strokeWidth="0.6" />
        <g transform="translate(50 66.5) scale(1.085 1.06) translate(-50 -66.5)">
          <path
            d={archD}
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
        <circle cx="50" cy="7.5" r="0.7" fill="#e8336d" />

        {/* Bottom Mirror Glints */}
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 10 + i * 6.15;
          return (
            <path
              key={`b-${i}`}
              d={`M${x} 120.5 L${x + 1.5} 122.5 L${x} 124.5 L${x - 1.5} 122.5 Z`}
              fill={`url(#${mirrorId})`}
              stroke="#fff"
              strokeWidth="0.25"
              className="rgw-mirror-glint"
              style={{ animationDelay: `${(i * 0.23) % 2.4}s` }}
            />
          );
        })}

        {/* Side Mirror Glints */}
        {Array.from({ length: 11 }).map((_, i) => {
          const y = 49 + i * 6.2;
          return (
            <g key={`s-${i}`}>
              <path
                d={`M8.8 ${y} L10.3 ${y + 2} L8.8 ${y + 4} L7.3 ${y + 2} Z`}
                fill={`url(#${mirrorId})`}
                stroke="#fff"
                strokeWidth="0.25"
                className="rgw-mirror-glint"
                style={{ animationDelay: `${(i * 0.23) % 2.4}s` }}
              />
              <path
                d={`M91.2 ${y} L92.7 ${y + 2} L91.2 ${y + 4} L89.7 ${y + 2} Z`}
                fill={`url(#${mirrorId})`}
                stroke="#fff"
                strokeWidth="0.25"
                className="rgw-mirror-glint"
                style={{ animationDelay: `${((i + 1) * 0.23) % 2.4}s` }}
              />
            </g>
          );
        })}

        {/* Top Lotus Corners */}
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
      </svg>
    </div>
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
            <CoupleJharokhaFrame
              topColor="#f36b1c"
              bottomColor="#f8c21b"
              src="/images/gallery-1.jpg"
              alt={couple.groomFull}
              objectPosition="object-left"
            />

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
            <CoupleJharokhaFrame
              topColor="#2f6fd6"
              bottomColor="#f8c21b"
              src="/images/gallery-1.jpg"
              alt={couple.brideFull}
              objectPosition="object-right"
            />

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
