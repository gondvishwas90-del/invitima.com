"use client";

import { useState, type FormEvent } from "react";
import { WEDDING_DATA, type WishItem } from "@/data/wedding";
import { RevealOnScroll } from "./Ornaments";

export function WishesSection() {
  const [wishes, setWishes] = useState<WishItem[]>(WEDDING_DATA.initialWishes);
  const [author, setAuthor] = useState("");
  const [quote, setQuote] = useState("");

  const handleAddWish = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !quote.trim()) return;
    setWishes((prev) => [
      {
        id: `w-${Date.now()}`,
        quote: quote.trim(),
        author: author.trim(),
        relation: "Wedding Guest",
      },
      ...prev,
    ]);
    setAuthor("");
    setQuote("");
  };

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

      <RevealOnScroll className="relative z-10 mx-auto max-w-3xl">
        <div className="rounded-2xl border border-[#d4a94b]/60 bg-[#fdf8ee] p-6 sm:p-10 shadow-md">
          <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-3xl text-center text-[#292524] tracking-wider uppercase mb-8">
            WISHES WALL
          </h2>

          {/* 2-Column Wish Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {wishes.map((wish) => (
              <div
                key={wish.id}
                className="rounded-xl bg-white p-5 shadow-sm border border-[#d4a94b]/15 text-left"
              >
                <p className="text-sm text-[#3a2e38] leading-relaxed mb-3">
                  “{wish.quote}”
                </p>
                <p className="text-xs text-[#3a2e38]/65">
                  — {wish.author}, {wish.relation}
                </p>
              </div>
            ))}
          </div>

          {/* Add Wish Form */}
          <form
            onSubmit={handleAddWish}
            className="mx-auto max-w-md space-y-3"
          >
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg border border-[#d4a94b]/30 bg-white px-4 py-2.5 text-sm text-[#292524] focus:border-[#9e141e] focus:outline-none"
            />
            <textarea
              rows={3}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Leave a wish for the couple"
              className="w-full rounded-lg border border-[#d4a94b]/30 bg-white px-4 py-2.5 text-sm text-[#292524] focus:border-[#9e141e] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#8f0f1b] px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white transition-colors hover:bg-[#740912] cursor-pointer"
            >
              Leave a Wish
            </button>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
}
