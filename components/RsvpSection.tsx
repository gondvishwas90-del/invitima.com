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

        <div className="rounded-2xl border-2 border-[#d4a94b]/70 bg-gradient-to-b from-[#740912] via-[#8f0f1b] to-[#690911] p-6 sm:p-10 text-[#fbf7f0] shadow-xl">
          <div className="text-center mb-8">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#e8cb8a] bg-[#080e2c]/40 font-[family-name:var(--font-cinzel-decorative)] text-lg text-[#f6e3a8]">
              {WEDDING_DATA.couple.monogram}
            </div>
            <p className="font-[family-name:var(--font-cormorant)] italic text-xl text-[#e8cb8a]">
              Will you join us?
            </p>
            <p className="font-[family-name:var(--font-cinzel-decorative)] text-lg text-[#fbf7f0]">
              {WEDDING_DATA.couple.groomFirst} &amp;{" "}
              {WEDDING_DATA.couple.brideFirst}
            </p>
          </div>

          {submitted ? (
            <div className="rounded-xl border border-[#8a9e7e]/50 bg-[#8a9e7e]/10 p-6 text-center">
              <p className="font-[family-name:var(--font-cinzel-decorative)] text-xl text-[#292524] mb-2">
                Thank You, {name}!
              </p>
              <p className="font-[family-name:var(--font-cormorant)] text-lg text-[#3a2e38]/85 mb-4">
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
                className="rounded-full border border-[#d4a94b] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#8c2c4e] hover:bg-[#d4a94b] hover:text-white cursor-pointer"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#b16f23] mb-2">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-lg border border-[#d4a94b]/40 bg-[#fbf7f0]/60 px-4 py-3 text-sm text-[#292524] focus:border-[#9e141e] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#b16f23] mb-2">
                  WILL YOU ATTEND?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending("accept")}
                    className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                      attending === "accept"
                        ? "border-[#9e141e] bg-[#9e141e]/10 text-[#9e141e] font-semibold"
                        : "border-[#d4a94b]/40 bg-white text-[#3a2e38]"
                    }`}
                  >
                    <div>Joyfully accept</div>
                    <div className="text-xs opacity-75">We will be there</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("decline")}
                    className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                      attending === "decline"
                        ? "border-[#9e141e] bg-[#9e141e]/10 text-[#9e141e] font-semibold"
                        : "border-[#d4a94b]/40 bg-white text-[#3a2e38]"
                    }`}
                  >
                    <div>Regretfully decline</div>
                    <div className="text-xs opacity-75">With you in spirit</div>
                  </button>
                </div>
              </div>

              {attending === "accept" && (
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-[#b16f23] mb-2">
                    NUMBER OF GUESTS{" "}
                    <span className="normal-case text-[#3a2e38]/60">
                      (Including you)
                    </span>
                  </label>
                  <div className="inline-flex items-center gap-4 rounded-lg border border-[#d4a94b]/40 bg-[#fbf7f0]/60 px-4 py-2">
                    <button
                      type="button"
                      aria-label="Fewer guests"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="h-8 w-8 rounded-full border border-[#d4a94b]/60 text-lg text-[#8c2c4e] hover:bg-[#d4a94b] hover:text-white cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold text-[#292524]">
                      {guests}
                    </span>
                    <button
                      type="button"
                      aria-label="More guests"
                      onClick={() => setGuests((g) => Math.min(10, g + 1))}
                      className="h-8 w-8 rounded-full border border-[#d4a94b]/60 text-lg text-[#8c2c4e] hover:bg-[#d4a94b] hover:text-white cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#b16f23] mb-2">
                  BLESSINGS FOR THE COUPLE
                </label>
                <textarea
                  rows={3}
                  value={blessings}
                  onChange={(e) => setBlessings(e.target.value)}
                  placeholder="Write your wishes…"
                  className="w-full rounded-lg border border-[#d4a94b]/40 bg-[#fbf7f0]/60 px-4 py-3 text-sm text-[#292524] focus:border-[#9e141e] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#9e141e] px-6 py-3.5 text-xs uppercase tracking-[0.25em] text-white transition-colors hover:bg-[#8c2c4e] cursor-pointer"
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
