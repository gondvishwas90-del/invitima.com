"use client";

import { useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function GallerySection() {
  const [index, setIndex] = useState(0);
  const photos = WEDDING_DATA.gallery;
  const current = photos[index];

  const prev = () => setIndex((i) => (i === 0 ? photos.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === photos.length - 1 ? 0 : i + 1));

  return (
    <section className="py-16 sm:py-20 px-4">
      <RevealOnScroll className="mx-auto max-w-4xl">
        <SectionHeading
          subtitle="Moments to treasure"
          title="Royal Gallery"
        />

        <div className="relative overflow-hidden rounded-2xl border-2 border-[#d4a94b]/50 bg-white p-3 shadow-md">
          {/* Slide */}
          <div
            className={`relative flex h-72 sm:h-96 w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br ${current.gradient} p-6 text-center text-[#fbf7f0] transition-all duration-500`}
          >
            <span className="mb-3 rounded-full border border-[#e8cb8a]/50 bg-[#080e2c]/40 px-4 py-1 text-xs uppercase tracking-[0.25em] text-[#e8cb8a]">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(photos.length).padStart(2, "0")}
            </span>
            <h3 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-4xl mb-2">
              {current.title}
            </h3>
            <p className="font-[family-name:var(--font-cormorant)] italic text-lg sm:text-xl text-[#e8cb8a]">
              {current.caption}
            </p>
          </div>

          {/* Controls */}
          <div className="mt-4 flex items-center justify-between gap-4 px-2 pb-1">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="rounded-full border border-[#d4a94b]/60 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#8c2c4e] transition-colors hover:bg-[#d4a94b] hover:text-white cursor-pointer"
            >
              Prev
            </button>

            <div className="flex items-center gap-2">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show photo ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === index
                      ? "w-6 bg-[#9e141e]"
                      : "w-2.5 bg-[#d4a94b]/50 hover:bg-[#d4a94b]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="rounded-full border border-[#d4a94b]/60 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#8c2c4e] transition-colors hover:bg-[#d4a94b] hover:text-white cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
