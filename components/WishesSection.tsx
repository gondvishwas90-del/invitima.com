"use client";

import { useState, type FormEvent } from "react";
import { WEDDING_DATA, type WishItem } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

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
    <section className="py-16 sm:py-20 px-4 bg-[#f7efe2]/60">
      <RevealOnScroll className="mx-auto max-w-5xl">
        <SectionHeading title="Wishes Wall" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="rounded-2xl border border-[#d4a94b]/40 bg-white/90 p-6 shadow-sm flex flex-col justify-between"
            >
              <p className="font-[family-name:var(--font-cormorant)] italic text-lg text-[#3a2e38] leading-relaxed mb-4">
                “{wish.quote}”
              </p>
              <div className="border-t border-[#d4a94b]/20 pt-3">
                <p className="font-semibold text-sm text-[#9e141e]">
                  {wish.author}
                </p>
                <p className="text-xs text-[#3a2e38]/65">{wish.relation}</p>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddWish}
          className="mx-auto max-w-xl rounded-2xl border border-[#d4a94b]/45 bg-white/90 p-6 shadow-sm space-y-4"
        >
          <input
            type="text"
            required
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-lg border border-[#d4a94b]/40 bg-[#fbf7f0]/60 px-4 py-2.5 text-sm text-[#292524] focus:border-[#9e141e] focus:outline-none"
          />
          <textarea
            rows={2}
            required
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Leave a wish for the couple"
            className="w-full rounded-lg border border-[#d4a94b]/40 bg-[#fbf7f0]/60 px-4 py-2.5 text-sm text-[#292524] focus:border-[#9e141e] focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-full border border-[#d4a94b] bg-[#d4a94b]/15 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-[#8c2c4e] transition-colors hover:bg-[#d4a94b] hover:text-white cursor-pointer"
          >
            Leave a Wish
          </button>
        </form>
      </RevealOnScroll>
    </section>
  );
}
