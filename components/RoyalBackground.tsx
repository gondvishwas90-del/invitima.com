export function RoyalBackground() {
  const stars = [
    { left: "11%", top: "7%", size: 3, delay: "0s" },
    { left: "48%", top: "60%", size: 5, delay: "0.7s" },
    { left: "85%", top: "13%", size: 7, delay: "1.4s" },
    { left: "22%", top: "66%", size: 3, delay: "2.1s" },
    { left: "59%", top: "19%", size: 5, delay: "2.8s" },
    { left: "96%", top: "72%", size: 7, delay: "3.5s" },
    { left: "33%", top: "25%", size: 3, delay: "4.2s" },
    { left: "70%", top: "78%", size: 5, delay: "4.9s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#fbf1e4]"
    >
      {/* Warm Radial Paper Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,#fffaf2_0%,#fbeedd_45%,#f3d9c4_80%,#e9c3a6_100%)]" />

      {/* Ambient Pink & Gold Pools */}
      <div className="absolute -left-[20vmax] -top-[15vmax] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(244,190,200,0.55),transparent_65%)]" />
      <div className="absolute -bottom-[20vmax] -right-[15vmax] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(240,200,130,0.5),transparent_65%)]" />

      {/* Gold Diamond-Lotus Lattice Pattern */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cpath d='M36 2 L70 36 L36 70 L2 36 Z' fill='none' stroke='%23b8862b' stroke-width='1'/%3E%3Cpath d='M36 22 Q44 28 36 36 Q28 28 36 22 Z M36 50 Q44 44 36 36 Q28 44 36 50 Z M22 36 Q28 28 36 36 Q28 44 22 36 Z M50 36 Q44 28 36 36 Q44 44 50 36 Z' fill='none' stroke='%23b8862b' stroke-width='1'/%3E%3Ccircle cx='36' cy='36' r='2' fill='%23b8862b'/%3E%3C/svg%3E")`,
          backgroundSize: "72px 72px",
        }}
      />

      {/* Double Gold Page Border + 4 Corner Diamonds */}
      <div className="absolute inset-2 rounded-[18px] border border-[#c9973a]/60 md:inset-4" />
      <div className="absolute inset-[13px] rounded-[14px] border border-dashed border-[#c9973a]/40 md:inset-[25px]" />
      <span className="absolute left-0 top-0 m-[3px] text-lg leading-none text-[#b8862b] md:m-[11px] md:text-2xl">
        ❖
      </span>
      <span className="absolute right-0 top-0 m-[3px] text-lg leading-none text-[#b8862b] md:m-[11px] md:text-2xl">
        ❖
      </span>
      <span className="absolute left-0 bottom-0 m-[3px] text-lg leading-none text-[#b8862b] md:m-[11px] md:text-2xl">
        ❖
      </span>
      <span className="absolute right-0 bottom-0 m-[3px] text-lg leading-none text-[#b8862b] md:m-[11px] md:text-2xl">
        ❖
      </span>

      {/* Twinkling Gold Stars */}
      {stars.map((s, idx) => (
        <span
          key={idx}
          className="rgw-twinkle absolute rounded-full bg-[radial-gradient(circle,#fff6d0,#d4a23a_60%,transparent_70%)]"
          style={
            {
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              "--rgw-time": "3.2s",
              "--rgw-delay": s.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
