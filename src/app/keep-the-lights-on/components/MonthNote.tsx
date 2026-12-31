"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../motion";
import { articleUrl, monthIntros } from "../wikipedia";

/** Something to read about the month, from Wikipedia. Shows nothing if it can't be loaded. */
export function MonthNote({ month }: { month: string }) {
  const [intros, setIntros] = useState<Map<string, string> | null>(null);
  const note = useRef<HTMLElement>(null);
  const text = intros?.get(month);

  useEffect(() => {
    if (intros) return;
    let current = true;
    monthIntros().then(
      (loaded) => current && setIntros(loaded),
      () => {} // optional extra: the calendar works without it
    );
    return () => {
      current = false;
    };
  }, [month, intros]);

  useLayoutEffect(() => {
    if (!text || prefersReducedMotion()) return;
    const tween = gsap.from(note.current, { opacity: 0, y: 12, duration: 0.5, ease: "power2.out" });
    return () => void tween.revert();
  }, [text]);

  if (!text) return null;

  return (
    <section ref={note} aria-label={`About ${month}`} className="max-w-prose border-t-2 border-[#47398A] pt-3">
      <p lang="en" className="leading-snug text-[#E4E6FF]">
        {text}
      </p>
      <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-[#B4BAEC]">
        <a
          href={articleUrl(month)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-semibold text-[#FFD25E] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
        >
          {month} on Wikipedia
        </a>
        <a
          href="https://creativecommons.org/licenses/by-sa/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center hover:text-white hover:underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
        >
          CC BY-SA 4.0
        </a>
      </p>
    </section>
  );
}
