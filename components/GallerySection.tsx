"use client";

import { useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function GallerySection() {
  const [index, setIndex] = useState(0);
  const photos = WEDDING_DATA.gallery;
  const prevIdx = index === 0 ? photos.length - 1 : index - 1;
  const nextIdx = index === photos.length - 1 ? 0 : index + 1;

  const current = photos[index];
  const prevPhoto = photos[prevIdx];
  const nextPhoto = photos[nextIdx];

  const getPhotoSrc = (id: number) => {
    if (id === 1) return "/images/gallery-1.jpg";
    if (id === 2 || id === 5) return "/images/grand-palace.jpg";
    if (id === 7) return "/images/peacock-gate.jpg";
    return "/images/gallery-1.jpg";
  };

  const prev = () => setIndex(prevIdx);
  const next = () => setIndex(nextIdx);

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

      <RevealOnScroll className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading subtitle="Moments to treasure" title="Royal Gallery" />

        {/* 3-Arch Ornate Gold Jharokha Display */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left Dimmed Arch */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="hidden md:flex md:col-span-3 rounded-xl border-2 border-[#b16f23]/60 bg-gradient-to-b from-[#8f7948] to-[#5c4c29] p-3 opacity-65 hover:opacity-95 transition-opacity shadow-lg cursor-pointer"
          >
            <div className="relative h-60 w-full overflow-hidden rounded-t-[60px] rounded-b-lg border-2 border-[#e8cb8a]/40">
              <img
                src={getPhotoSrc(prevPhoto.id)}
                alt={prevPhoto.title}
                className="h-full w-full object-cover"
              />
            </div>
          </button>

          {/* Center Active Gold Jharokha Frame */}
          <div className="md:col-span-6 mx-auto w-full max-w-sm rounded-xl border-2 border-[#f6e3a8] bg-gradient-to-b from-[#e8cb8a] via-[#d4a94b] to-[#b16f23] p-4 shadow-2xl">
            <div className="relative h-80 sm:h-96 w-full overflow-hidden rounded-t-[90px] rounded-b-lg border-4 border-[#740912]">
              <img
                src={getPhotoSrc(current.id)}
                alt={current.title}
                className="h-full w-full object-cover transition-all duration-500"
              />
            </div>
          </div>

          {/* Right Dimmed Arch */}
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="hidden md:flex md:col-span-3 rounded-xl border-2 border-[#b16f23]/60 bg-gradient-to-b from-[#8f7948] to-[#5c4c29] p-3 opacity-65 hover:opacity-95 transition-opacity shadow-lg cursor-pointer"
          >
            <div className="relative h-60 w-full overflow-hidden rounded-t-[60px] rounded-b-lg border-2 border-[#e8cb8a]/40">
              <img
                src={getPhotoSrc(nextPhoto.id)}
                alt={nextPhoto.title}
                className="h-full w-full object-cover"
              />
            </div>
          </button>
        </div>

        {/* Crimson Ribbon Banner */}
        <div className="mx-auto mt-6 max-w-xs rounded-md border border-[#d4a94b]/60 bg-gradient-to-r from-[#690911] via-[#8f0f1b] to-[#690911] px-6 py-3 text-center shadow-md">
          <p className="font-[family-name:var(--font-script)] text-2xl sm:text-3xl text-[#f6e3a8]">
            {current.title}
          </p>
          <p className="text-[11px] tracking-[0.25em] text-[#e8cb8a]/85">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
          </p>
        </div>

        {/* Circular Arrows + 7 Mini Arched Thumbnails */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-[#d4a94b] bg-[#8f0f1b] text-sm text-[#f6e3a8] shadow hover:scale-105 transition-transform cursor-pointer"
          >
            ‹
          </button>

          <div className="flex items-center gap-2">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Show photo ${idx + 1}`}
                className={`h-10 w-8 overflow-hidden rounded-t-full rounded-b-sm border transition-all cursor-pointer ${
                  idx === index
                    ? "scale-115 border-2 border-[#d4a94b] shadow-md"
                    : "opacity-55 border-[#d4a94b]/40 hover:opacity-90"
                }`}
              >
                <img
                  src={getPhotoSrc(photo.id)}
                  alt={photo.title}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-[#d4a94b] bg-[#8f0f1b] text-sm text-[#f6e3a8] shadow hover:scale-105 transition-transform cursor-pointer"
          >
            ›
          </button>
        </div>
      </RevealOnScroll>
    </section>
  );
}
