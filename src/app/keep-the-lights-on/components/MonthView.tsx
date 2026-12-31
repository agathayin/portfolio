"use client";
import { useLayoutEffect, useRef } from "react";
import { MONTHS } from "../calendar";
import { gsap, prefersReducedMotion } from "../motion";
import { DayWindow } from "./DayWindow";
import { MonthNote } from "./MonthNote";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type Props = {
  month: number;
  resolution: string;
  lit: ReadonlySet<number>;
  /** Last day that can be lit. */
  reached: number;
  /** Today, or null when it isn't 2027 or a preview is on. */
  today: number | null;
  preview: boolean;
  saveFailed: boolean;
  onToggle: (day: number) => void;
  onMonth: (month: number) => void;
  onClosed: () => void;
};

/** Where the facade has to be to sit exactly over its building in the skyline. */
function overBuilding(facade: HTMLElement, month: number) {
  const wall = document.getElementById(`wall-${month}`);
  if (!wall) return {};
  const from = facade.getBoundingClientRect();
  const to = wall.getBoundingClientRect();
  return {
    x: to.left - from.left,
    y: to.top - from.top,
    scaleX: to.width / from.width,
    scaleY: to.height / from.height,
    backgroundColor: MONTHS[month].wall,
  };
}

export function MonthView({
  month,
  resolution,
  lit,
  reached,
  today,
  preview,
  saveFailed,
  onToggle,
  onMonth,
  onClosed,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const facade = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const openedOn = useRef(month);
  const opening = useRef<gsap.core.Timeline | null>(null);

  const m = MONTHS[month];
  const count = Array.from({ length: m.length }, (_, i) => m.firstDay + i).filter((d) => lit.has(d)).length;
  const upcoming = m.firstDay > reached;

  // Zoom in: the building itself grows into the calendar.
  useLayoutEffect(() => {
    const el = dialog.current!;
    const page = document.documentElement;
    page.style.overflow = "hidden"; // no second scrollbar behind the month
    el.showModal();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      opening.current = gsap
        .timeline()
        .from(backdrop.current, { opacity: 0, duration: 0.5 }, 0)
        .from(
          facade.current,
          {
            ...overBuilding(facade.current!, openedOn.current),
            duration: 0.75,
            ease: "expo.inOut",
            clearProps: "transform",
          },
          0
        )
        .from(panel.current!.children, { opacity: 0, x: -24, duration: 0.4, stagger: 0.06 }, 0.4);
    });
    return () => {
      ctx.revert();
      el.close();
      page.style.overflow = "";
    };
  }, []);

  /** Jump to the end of the zoom, so it can't fight whatever happens next. */
  const finishOpening = () => {
    opening.current?.progress(1).kill();
    opening.current = null;
  };

  const showMonth = (next: number) => {
    if (closing.current) return;
    finishOpening();
    onMonth(next);
  };

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    finishOpening();
    const building = document.querySelector<HTMLElement>(`[data-building="${month}"]`);
    building?.scrollIntoView({ inline: "center", block: "nearest" });
    const done = () => {
      onClosed();
      // The dialog returns focus to the building it opened from. After changing month, move it along.
      requestAnimationFrame(() => building?.focus({ preventScroll: true }));
    };
    if (prefersReducedMotion()) return done();
    dialog.current!.scrollTop = 0;
    gsap
      .timeline({ onComplete: done })
      .to([panel.current, note.current], { opacity: 0, duration: 0.2 })
      .to(backdrop.current, { opacity: 0, duration: 0.5 }, 0.05)
      .to(facade.current, { ...overBuilding(facade.current!, month), duration: 0.6, ease: "expo.inOut" }, 0);
  };

  const arrow =
    "grid size-11 place-items-center text-[#FFD25E] hover:text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-white disabled:invisible";

  return (
    <dialog
      ref={dialog}
      aria-label={`${m.name} 2027`}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overflow-x-hidden bg-transparent p-0 text-white backdrop:bg-transparent"
    >
      <div ref={backdrop} className="fixed inset-0 bg-[#141A44]" />
      <div className="relative flex min-h-full flex-col lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <div ref={panel} className="flex flex-none flex-col items-start gap-3 p-5 lg:gap-4 lg:px-9 lg:pb-5 lg:pt-7">
          <button
            type="button"
            onClick={close}
            className="flex min-h-11 items-center gap-2 font-semibold text-[#FFD25E] hover:text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M20 12H5M11 5l-7 7 7 7" />
            </svg>
            Back to the city
          </button>
          <h2 className="break-words font-[family-name:var(--font-sign)] text-4xl font-black uppercase leading-[0.92] [overflow-wrap:anywhere] lg:text-6xl">
            {resolution || "Keep the lights on"}
          </h2>
          <p className="max-w-md leading-relaxed text-[#D5D9FF] lg:text-lg">
            {upcoming
              ? "These windows can be lit once the days arrive."
              : preview
                ? "This is a preview, so try any window. Nothing here is saved."
                : "Tap a window for each day you kept it."}
          </p>
          {saveFailed && !preview && (
            <p className="max-w-md bg-[#0B0E2A] px-3 py-2">Your browser isn&apos;t saving your progress.</p>
          )}
          <p className="flex items-baseline gap-3 lg:block" aria-live="polite">
            <span className="font-[family-name:var(--font-sign)] text-5xl font-black leading-none text-[#FFD25E] lg:block lg:text-8xl">
              {count}
            </span>{" "}
            <span className="text-[#D5D9FF] lg:text-lg">
              of {m.length} windows lit in {m.name}
            </span>
          </p>
        </div>

        <div
          ref={facade}
          className="flex flex-1 origin-top-left lg:col-start-2 lg:row-span-2 lg:row-start-1 flex-col gap-3 px-3 pb-5 pt-4 sm:px-8 lg:pt-7"
          style={{ backgroundColor: m.facade }}
        >
          <div className="flex items-center justify-between bg-[#0B0E2A] px-2 py-1">
            <button type="button" className={arrow} disabled={month === 0} onClick={() => showMonth(month - 1)} aria-label="Previous month">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <path d="M15 4l-8 8 8 8" />
              </svg>
            </button>
            <span className="pl-[0.2em] font-[family-name:var(--font-sign)] text-3xl font-black uppercase leading-none tracking-[0.2em] text-[#FFD25E] md:text-5xl">
              {m.name}
            </span>
            <button type="button" className={arrow} disabled={month === 11} onClick={() => showMonth(month + 1)} aria-label="Next month">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <path d="M9 4l8 8-8 8" />
              </svg>
            </button>
          </div>
          <div aria-hidden="true" className="grid grid-cols-7 gap-1.5 text-center text-sm font-semibold md:gap-4 md:text-base">
            {WEEKDAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div
            key={month}
            className="grid flex-1 auto-rows-fr grid-cols-7 gap-1.5 md:gap-x-4 md:gap-y-3"
          >
            {Array.from({ length: m.offset }, (_, i) => (
              <span key={`empty-${i}`} aria-hidden="true" className="bg-[#0B0E2A]/15" />
            ))}
            {Array.from({ length: m.length }, (_, i) => {
              const day = m.firstDay + i;
              return (
                <DayWindow
                  key={day}
                  day={day}
                  date={i + 1}
                  lit={lit.has(day)}
                  locked={day > reached}
                  current={day === today}
                  onToggle={onToggle}
                />
              );
            })}
          </div>
        </div>

        {/* Bottom left on desktop, under the calendar on phones. */}
        <div ref={note} className="p-5 empty:hidden lg:col-start-1 lg:row-start-2 lg:self-end lg:px-9 lg:pb-5 lg:pt-0">
          <MonthNote month={m.name} />
        </div>
      </div>
    </dialog>
  );
}
