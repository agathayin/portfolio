"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../motion";
import { dayLabel } from "../calendar";
import { Interior } from "./Interior";

type Props = {
  day: number;
  date: number;
  lit: boolean;
  /** Not reached yet, so it can't be lit. */
  locked: boolean;
  current: boolean;
  onToggle: (day: number) => void;
};

export function DayWindow({ day, date, lit, locked, current, onToggle }: Props) {
  const blind = useRef<HTMLSpanElement>(null);
  const room = useRef<HTMLSpanElement>(null);
  const wasLit = useRef<boolean | null>(null);

  // The blind rolls up to show the room, and drops again when switched off.
  useLayoutEffect(() => {
    if (wasLit.current === lit) return;
    const instant = wasLit.current === null || prefersReducedMotion();
    wasLit.current = lit;
    gsap.to(blind.current, {
      scaleY: lit ? 0 : 1,
      duration: instant ? 0 : 0.45,
      ease: lit ? "power3.inOut" : "bounce.out",
      overwrite: true,
    });
    if (lit && !instant) {
      gsap.fromTo(
        room.current,
        { yPercent: 60 },
        { yPercent: 0, duration: 0.6, delay: 0.15, ease: "back.out(2)", overwrite: true }
      );
    }
  }, [lit]);

  return (
    <button
      type="button"
      onClick={() => onToggle(day)}
      disabled={locked}
      aria-pressed={lit}
      aria-current={current ? "date" : undefined}
      aria-label={dayLabel(day)}
      className={`relative min-h-14 border-b-[6px] border-[#F0C9B4] bg-[#FFD25E] focus-visible:z-10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:border-[#F0C9B4]/30 disabled:bg-[#191C48] md:border-b-8 ${
        current ? "ring-4 ring-white" : ""
      }`}
    >
      <span className="absolute inset-0 overflow-hidden">
        <span ref={room} className="absolute inset-y-0 right-1 flex items-end pt-5 md:right-2">
          <Interior day={day} />
        </span>
        <span
          ref={blind}
          className={`absolute inset-0 origin-top ${
            locked
              ? "bg-[#191C48]"
              : "bg-[#2A2E6E] bg-[repeating-linear-gradient(to_bottom,transparent_0_9px,rgba(11,14,42,0.35)_9px_11px)]"
          }`}
        />
      </span>
      <span
        className={`absolute left-1.5 top-0.5 text-base font-semibold tabular-nums transition-colors md:left-2 md:top-1 md:text-lg ${
          lit ? "text-[#3A1D2C]" : locked ? "text-[#9AA1DA]" : "text-white"
        }`}
      >
        {date}
      </span>
    </button>
  );
}
