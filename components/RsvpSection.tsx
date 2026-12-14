"use client";

import { useState, type FormEvent } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { RevealOnScroll, SectionHeading } from "./Ornaments";

export function RsvpSection() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-xl px-4 py-16 md:px-6 md:py-28">
      <SectionHeading subtitle="Kindly respond" title="RSVP" />
      <RevealOnScroll>
        <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_30%_20%,#a3172f_0%,#6d0a1d_45%,#3a0410_100%)] p-[3px] shadow-[0_30px_60px_-20px_rgba(90,10,20,0.6)]">
          {/* Spinning Gold Border */}
          <div
            aria-hidden="true"
            className="rgw-spin-wide absolute inset-[-50%]"
            style={{
              background:
                "conic-gradient(rgb(246, 210, 122), rgb(138, 90, 18) 20%, rgb(255, 241, 184) 30%, rgb(185, 131, 33) 50%, rgb(246, 210, 122) 70%, rgb(138, 90, 18) 85%, rgb(246, 210, 122))",
              ["--rgw-time" as string]: "18s",
            }}
          />

          <div className="relative overflow-hidden rounded-[calc(2rem-3px)] bg-[radial-gradient(ellipse_at_30%_20%,#a3172f_0%,#6d0a1d_45%,#3a0410_100%)]">
            {/* Subtle Gold Dot Pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgb(246, 210, 122) 1.2px, transparent 1.6px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* Inner Gold Borders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#f6d27a]/70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[18px] rounded-[1.3rem] border border-dashed border-[#f6d27a]/35"
            />

            {/* 4 Corner Diamond Jewels */}
            <span
              aria-hidden="true"
              className="absolute left-2 top-2 h-4 w-4 rotate-45 border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#ff8fa3,#b3122e)]"
            />
            <span
              aria-hidden="true"
              className="absolute right-2 top-2 h-4 w-4 rotate-45 border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#ff8fa3,#b3122e)]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-2 h-4 w-4 rotate-45 border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#ff8fa3,#b3122e)]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 right-2 h-4 w-4 rotate-45 border border-[#f6d27a] bg-[radial-gradient(circle_at_35%_30%,#ff8fa3,#b3122e)]"
            />

            <div className="relative px-6 pb-10 pt-10 md:px-12 md:pb-12">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff1b8,#e3b44c_40%,#9c6a17_75%,#6e4a0e)] text-3xl text-[#5c0816] shadow-lg">
                    ✓
                  </div>
                  <p className="rgw-text-gold-grad mt-5 font-great-vibes text-5xl leading-tight">
                    Thank You, {name}!
                  </p>
                  <p className="mt-2 font-cormorant text-xl text-[#fff3dc]/90">
                    {attending
                      ? `We look forward to celebrating with you (${guests} ${
                          guests === 1 ? "guest" : "guests"
                        }).`
                      : "We will miss you and keep your blessings in our hearts."}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setMessage("");
                      setGuests(1);
                    }}
                    className="mt-8 rounded-full border border-[#f6d27a]/60 px-6 py-2 font-cinzel-decorative text-xs uppercase tracking-[0.2em] text-[#f6d27a] transition-colors hover:bg-[#f6d27a]/10"
                  >
                    Send Another Response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Monogram Seal & Heading */}
                  <div className="text-center">
                    <div
                      aria-hidden="true"
                      className="relative mx-auto h-24 w-24 md:h-28 md:w-28"
                    >
                      <div
                        className="rgw-spin-wide absolute inset-0 rounded-full"
                        style={{
                          ["--rgw-time" as string]: "30s",
                          background:
                            "repeating-conic-gradient(rgb(255, 241, 184) 0deg, rgb(255, 241, 184) 7.5deg, rgb(185, 131, 33) 7.5deg, rgb(185, 131, 33) 15deg)",
                          maskImage:
                            "radial-gradient(circle, transparent 60%, black 62%)",
                        }}
                      />
                      <div className="absolute inset-[13%] flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff1b8,#e3b44c_40%,#9c6a17_75%,#6e4a0e)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.6),inset_0_-4px_8px_rgba(60,30,0,0.5),0_8px_18px_rgba(0,0,0,0.4)]">
                        <span className="font-great-vibes text-4xl leading-none text-[#5c0816] drop-shadow-[0_1px_0_rgba(255,240,200,0.8)] md:text-5xl">
                          {WEDDING_DATA.couple.groomFirst[0]}
                          <span className="mx-0.5 text-2xl md:text-3xl">&amp;</span>
                          {WEDDING_DATA.couple.brideFirst[0]}
                        </span>
                      </div>
                    </div>

                    <p className="rgw-text-gold-grad mt-4 font-great-vibes text-5xl leading-tight">
                      Will you join us?
                    </p>
                    <p className="mt-1 font-cinzel-decorative text-xs tracking-[0.3em] text-[#fbe3b4]">
                      {WEDDING_DATA.couple.groomFirst} &amp;{" "}
                      {WEDDING_DATA.couple.brideFirst}
                    </p>

                    <div className="mt-4">
                      <div
                        className="flex items-center justify-center gap-3 text-[#dea645]"
                        aria-hidden="true"
                      >
                        <span className="h-px w-16 bg-[#dea645]" />
                        <span
                          className="rgw-spin inline-block text-xl"
                          style={{ ["--rgw-time" as string]: "16s" }}
                        >
                          ❖
                        </span>
                        <span className="h-px w-16 bg-[#dea645]" />
                      </div>
                    </div>
                  </div>

                  {/* Your Name */}
                  <div>
                    <label
                      htmlFor="rgw-rsvp-name"
                      className="mb-2 block font-cinzel-decorative text-[0.65rem] uppercase tracking-[0.3em] text-[#f6d27a]"
                    >
                      Your name
                    </label>
                    <div className="relative">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#f6d27a]"
                        aria-hidden="true"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      <input
                        id="rgw-rsvp-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-[#f6d27a]/40 bg-white/10 py-3 pl-12 pr-4 text-lg text-[#fff3dc] outline-none transition duration-300 placeholder:text-[#fff3dc]/45 focus:border-[#f6d27a] focus:bg-white/15 focus:shadow-[0_0_0_3px_rgba(246,210,122,0.25),0_0_24px_rgba(246,210,122,0.25)]"
                        placeholder="Full name"
                        maxLength={120}
                        required
                      />
                    </div>
                  </div>

                  {/* Will You Attend? */}
                  <fieldset>
                    <legend className="mb-2 block font-cinzel-decorative text-[0.65rem] uppercase tracking-[0.3em] text-[#f6d27a]">
                      Will you attend?
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        aria-pressed={attending}
                        onClick={() => setAttending(true)}
                        className={`relative flex flex-col items-center gap-1 overflow-hidden rounded-b-xl rounded-t-[3rem] border px-2 pb-4 pt-6 text-center transition-colors duration-500 ${
                          attending
                            ? "border-[#fff1b8] bg-[linear-gradient(160deg,#fff1b8,#e3b44c_40%,#b98321)] text-[#5c0816] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.5),0_0_24px_rgba(246,210,122,0.35)]"
                            : "border-[#f6d27a]/40 bg-white/5 text-[#fff3dc]"
                        }`}
                      >
                        {attending && (
                          <span
                            aria-hidden="true"
                            className="rgw-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            style={{
                              ["--rgw-time" as string]: "4.4s",
                              ["--rgw-delay" as string]: "0s",
                            }}
                          />
                        )}
                        <span
                          className={`relative inline-flex ${
                            attending ? "rgw-breathe" : ""
                          }`}
                          style={{
                            ["--rgw-time" as string]: "1.1s",
                            ["--rgw-scale" as string]: "1.25",
                          }}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`h-7 w-7 ${
                              attending ? "text-[#a3172f]" : "text-[#f6d27a]"
                            }`}
                            aria-hidden="true"
                          >
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </span>
                        <span className="relative mt-1 font-cinzel-decorative text-xs font-bold leading-tight tracking-wide sm:text-sm">
                          Joyfully accept
                        </span>
                        <span
                          className={`relative text-sm italic ${
                            attending ? "text-[#5c0816]/80" : "text-[#fff3dc]/70"
                          }`}
                        >
                          We will be there
                        </span>
                      </button>

                      <button
                        type="button"
                        aria-pressed={!attending}
                        onClick={() => setAttending(false)}
                        className={`relative flex flex-col items-center gap-1 overflow-hidden rounded-b-xl rounded-t-[3rem] border px-2 pb-4 pt-6 text-center transition-colors duration-500 ${
                          !attending
                            ? "border-[#fff1b8] bg-[linear-gradient(160deg,#fff1b8,#e3b44c_40%,#b98321)] text-[#5c0816] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.5),0_0_24px_rgba(246,210,122,0.35)]"
                            : "border-[#f6d27a]/40 bg-white/5 text-[#fff3dc]"
                        }`}
                      >
                        <span className="relative inline-flex">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`h-7 w-7 ${
                              !attending ? "text-[#a3172f]" : "text-[#f6d27a]"
                            }`}
                            aria-hidden="true"
                          >
                            <path d="M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15" />
                            <path d="M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z" />
                          </svg>
                        </span>
                        <span className="relative mt-1 font-cinzel-decorative text-xs font-bold leading-tight tracking-wide sm:text-sm">
                          Regretfully decline
                        </span>
                        <span
                          className={`relative text-sm italic ${
                            !attending ? "text-[#5c0816]/80" : "text-[#fff3dc]/70"
                          }`}
                        >
                          With you in spirit
                        </span>
                      </button>
                    </div>
                  </fieldset>

                  {/* Number of Guests */}
                  {attending && (
                    <div className="overflow-hidden">
                      <span
                        id="rgw-rsvp-guests"
                        className="mb-2 block font-cinzel-decorative text-[0.65rem] uppercase tracking-[0.3em] text-[#f6d27a]"
                      >
                        Number of guests
                      </span>
                      <div
                        role="group"
                        aria-labelledby="rgw-rsvp-guests"
                        className="flex items-center justify-between rounded-xl border border-[#f6d27a]/40 bg-white/10 px-4 py-2.5"
                      >
                        <span className="flex items-center gap-2 whitespace-nowrap text-base text-[#fff3dc]/80 sm:gap-3 sm:text-lg">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5 text-[#f6d27a]"
                            aria-hidden="true"
                          >
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                            <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                            <circle cx="9" cy="7" r="4" />
                          </svg>
                          Including you
                        </span>
                        <span className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            disabled={guests <= 1}
                            aria-label="Fewer guests"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-[conic-gradient(#f6d27a,#8a5a12,#fff1b8,#b98321,#f6d27a)] p-[2px] shadow-[0_4px_10px_rgba(0,0,0,0.35)] disabled:opacity-40"
                          >
                            <span className="flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#c21a3c,#5c0816)] text-[#f6d27a]">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                                aria-hidden="true"
                              >
                                <path d="M5 12h14" />
                              </svg>
                            </span>
                          </button>

                          <span
                            aria-live="polite"
                            className="relative flex h-10 w-10 items-center justify-center overflow-hidden"
                          >
                            <span className="rgw-text-gold-grad font-cinzel-decorative text-3xl font-bold">
                              {guests}
                            </span>
                          </span>

                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(10, g + 1))}
                            disabled={guests >= 10}
                            aria-label="More guests"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-[conic-gradient(#f6d27a,#8a5a12,#fff1b8,#b98321,#f6d27a)] p-[2px] shadow-[0_4px_10px_rgba(0,0,0,0.35)] disabled:opacity-40"
                          >
                            <span className="flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#c21a3c,#5c0816)] text-[#f6d27a]">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                                aria-hidden="true"
                              >
                                <path d="M5 12h14" />
                                <path d="M12 5v14" />
                              </svg>
                            </span>
                          </button>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Blessings */}
                  <div>
                    <label
                      htmlFor="rgw-rsvp-message"
                      className="mb-2 block font-cinzel-decorative text-[0.65rem] uppercase tracking-[0.3em] text-[#f6d27a]"
                    >
                      Blessings for the couple
                    </label>
                    <textarea
                      id="rgw-rsvp-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-[#f6d27a]/40 bg-white/10 px-4 py-3 text-lg text-[#fff3dc] outline-none transition duration-300 placeholder:text-[#fff3dc]/45 focus:border-[#f6d27a] focus:bg-white/15 focus:shadow-[0_0_0_3px_rgba(246,210,122,0.25),0_0_24px_rgba(246,210,122,0.25)]"
                      rows={3}
                      maxLength={500}
                      placeholder="Write your wishes…"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(135deg,#fff1b8,#e3b44c_35%,#b98321_70%,#f2cf6e)] py-4 font-cinzel-decorative font-bold tracking-[0.25em] text-[#5c0816] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.6)] ring-2 ring-[#fff1b8]/60 transition-transform hover:scale-[1.02] active:scale-[0.99] disabled:opacity-60"
                  >
                    <span
                      aria-hidden="true"
                      className="rgw-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      style={{
                        ["--rgw-time" as string]: "4.4s",
                        ["--rgw-delay" as string]: "0s",
                      }}
                    />
                    <span className="relative inline-flex">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                        <path d="m21.854 2.147-10.94 10.939" />
                      </svg>
                    </span>
                    <span className="relative">SEND RSVP</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
