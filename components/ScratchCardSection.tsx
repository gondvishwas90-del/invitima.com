"use client";

import { useEffect, useRef, useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function ScratchCardSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#b16f23");
    grad.addColorStop(0.5, "#d4a94b");
    grad.addColorStop(1, "#e8cb8a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(8, 14, 44, 0.78)";
    ctx.font = "600 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("👆 Scratch to reveal our date", width / 2, height / 2 + 5);
  }, [revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <section className="py-12 sm:py-16 px-4">
      <RevealOnScroll className="mx-auto max-w-2xl rounded-3xl border-2 border-[#dea645] bg-[#fff9eb] py-8 px-6 text-center shadow-xl">
        <SectionHeading
          subtitle="Scratch the card below to reveal it"
          title="Save the Date"
        />

        <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#d4a94b]/60 bg-white p-8 shadow-md">
          {/* Revealed content underneath */}
          <div className="flex flex-col items-center justify-center min-h-[180px] text-center">
            <p className="font-[family-name:var(--font-script)] text-3xl text-[#b16f23] mb-2">
              We&apos;re Getting Married!
            </p>
            <p className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl text-[#9e141e]">
              {WEDDING_DATA.couple.weddingDateDisplay}
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#3a2e38]/75">
              {WEDDING_DATA.couple.weddingTimeDisplay}
            </p>
            <p className="mt-3 font-[family-name:var(--font-cormorant)] italic text-base text-[#3a2e38]/75">
              Save the date and join us in celebration
            </p>
          </div>

          {/* Scratchable Canvas Overlay */}
          {!revealed && (
            <canvas
              ref={canvasRef}
              width={420}
              height={240}
              onMouseDown={(e) => {
                isDrawingRef.current = true;
                scratchAt(e.clientX, e.clientY);
              }}
              onMouseMove={(e) => {
                if (isDrawingRef.current) scratchAt(e.clientX, e.clientY);
              }}
              onMouseUp={() => {
                isDrawingRef.current = false;
              }}
              onMouseLeave={() => {
                isDrawingRef.current = false;
              }}
              onTouchStart={(e) => {
                isDrawingRef.current = true;
                const t = e.touches[0];
                if (t) scratchAt(t.clientX, t.clientY);
              }}
              onTouchMove={(e) => {
                const t = e.touches[0];
                if (t) scratchAt(t.clientX, t.clientY);
              }}
              onTouchEnd={() => {
                isDrawingRef.current = false;
              }}
              className="absolute inset-0 h-full w-full cursor-pointer touch-none"
            />
          )}
        </div>

        {!revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="mt-5 inline-flex items-center justify-center rounded-full border border-[#d4a94b] px-6 py-2 text-xs uppercase tracking-[0.2em] text-[#8c2c4e] transition-colors hover:bg-[#d4a94b] hover:text-white cursor-pointer"
          >
            Reveal
          </button>
        )}
      </RevealOnScroll>
    </section>
  );
}
