"use client";

import { useState, type FormEvent } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function RsvpSection() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"accept" | "decline">("accept");
  const [guests, setGuests] = useState(1);
  const [blessings, setBlessings] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="py-16 sm:py-20 px-4">
      <RevealOnScroll className="mx-auto max-w-2xl">
        <SectionHeading subtitle="Kindly respond" title="RSVP" />

        <div className="rounded-2xl border-2 border-[#d4a94b] bg-gradient-to-b from-[#740912] via-[#8f0f1b] to-[#5a0710] p-6 sm:p-10 text-[#fbf7f0] shadow-2xl">
          <div className="text-center mb-8">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#f6e3a8] bg-gradient-to-b from-[#e8cb8a] to-[#b16f23] font-[family-name:var(--font-script)] text-2xl text-[#292524] shadow-md">
              {WEDDING_DATA.couple.monogram}
            </div>
            <p className="font-[family-name:var(--font-script)] text-3xl text-[#e8cb8a]">
              Will you join us?
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.28em] text-[#fbf7f0]/80">
              {WEDDING_DATA.couple.groomFirst} &amp;{" "}
              {WEDDING_DATA.couple.brideFirst}
            </p>
          </div>

          {submitted ? (
            <div className="rounded-xl border border-[#e8cb8a]/50 bg-[#5a0710]/60 p-6 text-center">
              <p className="font-[family-name:var(--font-cinzel-decorative)] text-xl text-[#f6e3a8] mb-2">
                Thank You, {name}!
              </p>
              <p className="font-[family-name:var(--font-cormorant)] text-lg text-[#fbf7f0]/90 mb-4">
                {attending === "accept"
                  ? `We look forward to celebrating with you (${guests} ${
                      guests === 1 ? "guest" : "guests"
                    }).`
                  : "We will miss you and appreciate your warm wishes."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setBlessings("");
                }}
                className="rounded-full border border-[#e8cb8a] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#f6e3a8] hover:bg-[#d4a94b] hover:text-[#292524] cursor-pointer"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.22em] text-[#e8cb8a] mb-2">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-lg border border-[#e8cb8a]/30 bg-[#5a0710]/60 px-4 py-3 text-sm text-[#fbf7f0] placeholder-[#fbf7f0]/45 focus:border-[#f6e3a8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.22em] text-[#e8cb8a] mb-2">
                  WILL YOU ATTEND?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending("accept")}
                    className={`rounded-xl border px-4 py-3.5 text-center text-sm transition-all cursor-pointer ${
                      attending === "accept"
                        ? "border-[#f6e3a8] bg-gradient-to-b from-[#f6e3a8] via-[#d4a94b] to-[#b16f23] text-[#292524] font-semibold shadow-md"
                        : "border-[#e8cb8a]/30 bg-[#5a0710]/60 text-[#fbf7f0]"
                    }`}
                  >
                    <div className="text-base mb-0.5">♥</div>
                    <div className="text-xs uppercase tracking-wider">Joyfully accept</div>
                    <div className="text-[11px] opacity-80">We will be there</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("decline")}
                    className={`rounded-xl border px-4 py-3.5 text-center text-sm transition-all cursor-pointer ${
                      attending === "decline"
                        ? "border-[#f6e3a8] bg-gradient-to-b from-[#f6e3a8] via-[#d4a94b] to-[#b16f23] text-[#292524] font-semibold shadow-md"
                        : "border-[#e8cb8a]/30 bg-[#5a0710]/60 text-[#fbf7f0]"
                    }`}
                  >
                    <div className="text-base mb-0.5">♡</div>
                    <div className="text-xs uppercase tracking-wider">Regretfully decline</div>
                    <div className="text-[11px] opacity-80">With you in spirit</div>
                  </button>
                </div>
              </div>

              {attending === "accept" && (
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.22em] text-[#e8cb8a] mb-2">
                    NUMBER OF GUESTS
                  </label>
                  <div className="flex items-center justify-between rounded-lg border border-[#e8cb8a]/30 bg-[#5a0710]/60 px-4 py-2.5">
                    <span className="text-sm text-[#fbf7f0]/80">Including you</span>
                    <div className="inline-flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Fewer guests"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="h-7 w-7 rounded-full border border-[#e8cb8a]/50 text-sm text-[#f6e3a8] hover:bg-[#d4a94b] hover:text-[#292524] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-semibold text-[#fbf7f0]">
                        {guests}
                      </span>
                      <button
                        type="button"
                        aria-label="More guests"
                        onClick={() => setGuests((g) => Math.min(10, g + 1))}
                        className="h-7 w-7 rounded-full border border-[#e8cb8a]/50 text-sm text-[#f6e3a8] hover:bg-[#d4a94b] hover:text-[#292524] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[11px] uppercase tracking-[0.22em] text-[#e8cb8a] mb-2">
                  BLESSINGS FOR THE COUPLE
                </label>
                <textarea
                  rows={3}
                  value={blessings}
                  onChange={(e) => setBlessings(e.target.value)}
                  placeholder="Write your wishes…"
                  className="w-full rounded-lg border border-[#e8cb8a]/30 bg-[#5a0710]/60 px-4 py-3 text-sm text-[#fbf7f0] placeholder-[#fbf7f0]/45 focus:border-[#f6e3a8] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#d4a94b] via-[#f6e3a8] to-[#d4a94b] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.25em] text-[#292524] shadow-lg transition-transform hover:scale-[1.01] cursor-pointer"
              >
                SEND RSVP
              </button>
            </form>
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
