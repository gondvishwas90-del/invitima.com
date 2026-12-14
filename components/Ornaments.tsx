"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function DiamondDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#d4a94b]" />
      <span className="text-[#d4a94b] text-sm leading-none">❖</span>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#d4a94b]" />
    </div>
  );
}

export function SectionHeading({
  subtitle,
  title,
}: {
  subtitle?: string;
  title: string;
}) {
  return (
    <div className="text-center mb-10 sm:mb-12 px-4">
      {subtitle && (
        <p className="font-[family-name:var(--font-cormorant)] italic text-lg sm:text-xl text-[#b16f23] tracking-wide mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="font-[family-name:var(--font-cinzel-decorative)] text-2xl sm:text-4xl text-[#292524] tracking-wide">
        {title}
      </h2>
      <DiamondDivider />
    </div>
  );
}

export function RevealOnScroll({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}
