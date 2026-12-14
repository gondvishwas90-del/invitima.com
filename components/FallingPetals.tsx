"use client";

const PETALS = [
  { left: "4%", size: 20, time: "12s", delay: "0s", turn: "-300deg", tumble: "3s" },
  { left: "18%", size: 26, time: "15s", delay: "1.2s", turn: "300deg", tumble: "4s" },
  { left: "34%", size: 22, time: "14s", delay: "2.8s", turn: "-280deg", tumble: "3.5s" },
  { left: "52%", size: 28, time: "17s", delay: "0.7s", turn: "320deg", tumble: "4.5s" },
  { left: "68%", size: 20, time: "13s", delay: "3.4s", turn: "-300deg", tumble: "3s" },
  { left: "82%", size: 25, time: "16s", delay: "1.9s", turn: "290deg", tumble: "4s" },
  { left: "93%", size: 22, time: "14s", delay: "4.2s", turn: "-310deg", tumble: "3.5s" },
];

export function FallingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          className="rgw-petal absolute -top-8 block"
          style={
            {
              left: p.left,
              perspective: "400px",
              "--rgw-time": p.time,
              "--rgw-delay": p.delay,
              "--rgw-turn": p.turn,
            } as React.CSSProperties
          }
        >
          <span
            className="rgw-tumble block"
            style={{ "--rgw-time": p.tumble } as React.CSSProperties}
          >
            <svg width={p.size} height={p.size} viewBox="0 0 24 24">
              <defs>
                <radialGradient id={`petal-grad-${idx}`} cx="35%" cy="30%" r="80%">
                  <stop offset="0%" stopColor="#ff7f98" />
                  <stop offset="50%" stopColor="#e0244f" />
                  <stop offset="100%" stopColor="#8e0d2c" />
                </radialGradient>
              </defs>
              <path
                d="M12 2 C 19 5 22 12 18 18 C 15 22 9 22 6 18 C 2 12 5 5 12 2 Z"
                fill={`url(#petal-grad-${idx})`}
              />
              <path
                d="M12 4 C 10 9 10 14 12 20"
                stroke="#ffd0da"
                strokeWidth="0.8"
                fill="none"
                opacity="0.5"
              />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}
