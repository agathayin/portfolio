"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DAYS_IN_YEAR, MONTHS, dayLabel, isSampleDay, monthOf } from "../calendar";
import { gsap, prefersReducedMotion } from "../motion";
import { saveDay, saveResolution, useDaysReached, useSaveFailed, useSaved } from "../store";
import { City } from "./City";
import { Countdown } from "./Countdown";
import { Fireworks } from "./Fireworks";
import { MonthView } from "./MonthView";
import { ResolutionForm } from "./ResolutionForm";
import { Sky } from "./Sky";

const REAL = "#FFD25E";
const SAMPLE = "#FFE7B0";

type Preview = { day: number; changes: ReadonlyMap<number, boolean> };

export function LightsOn() {
  const saved = useSaved();
  const saveFailed = useSaveFailed();
  const reached = useDaysReached();
  const today = reached ?? 0;

  const [preview, setPreview] = useState<Preview | null>(null);
  const [month, setMonth] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const [playing, setPlaying] = useState(false);

  const sky = useRef<HTMLDivElement>(null);
  const city = useRef<HTMLDivElement>(null);
  const headline = useRef<HTMLHeadingElement>(null);
  const skyTimeline = useRef<gsap.core.Timeline | null>(null);
  const shown = useRef(new Map<number, string>());
  const playback = useRef<gsap.core.Tween | null>(null);

  const active = preview ? preview.day : today;

  /** Lit days and their colour. Previews continue from the real days with sample ones. */
  const lights = useMemo(() => {
    const real = new Set(saved.lit);
    const map = new Map<number, string>();
    for (let day = 1; day <= active; day++) {
      const sample = preview !== null && (day > today || preview.changes.has(day));
      const on = preview?.changes.get(day) ?? (sample ? isSampleDay(day) : real.has(day));
      if (on) map.set(day, sample ? SAMPLE : REAL);
    }
    return map;
  }, [saved.lit, preview, active, today]);

  const lit = useMemo(() => new Set(lights.keys()), [lights]);
  const litByMonth = useMemo(() => {
    const counts = MONTHS.map(() => 0);
    lit.forEach((day) => counts[monthOf(day)]++);
    return counts;
  }, [lit]);

  // Night to dawn, driven by how much of the year has passed. Also the opening.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(sky);
      const reduced = prefersReducedMotion();
      skyTimeline.current = gsap
        .timeline({ paused: true, defaults: { ease: "none", duration: 1 } })
        .to(q("[data-band]"), { backgroundColor: (_, el: HTMLElement) => el.dataset.dusk!, duration: 0.5 }, 0)
        .to(q("[data-band]"), { backgroundColor: (_, el: HTMLElement) => el.dataset.dawn!, duration: 0.5 }, 0.5)
        .to(q("[data-stars]"), { opacity: 0, duration: 0.6 }, 0)
        .to(q("[data-sun]"), { top: "0%" }, 0);
      if (reduced) return;
      const buildings = gsap.utils.toArray<HTMLElement>("[data-building]", city.current);
      gsap.from(buildings, {
        yPercent: 100,
        duration: 1,
        stagger: 0.06,
        ease: "expo.out",
        clearProps: "transform",
      });
      flash(city.current!, 0.7);
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!skyTimeline.current) return;
    gsap.to(skyTimeline.current, {
      progress: active / DAYS_IN_YEAR,
      duration: prefersReducedMotion() ? 0 : 0.8,
      ease: "power2.out",
      overwrite: true,
    });
  }, [active]);

  // Fade only the windows that changed.
  useEffect(() => {
    const changed = gsap.utils
      .toArray<HTMLElement>("[data-day]", city.current)
      .filter((el) => shown.current.get(Number(el.dataset.day)) !== lights.get(Number(el.dataset.day)));
    shown.current = lights;
    if (!changed.length) return;
    const color = (el: HTMLElement) => lights.get(Number(el.dataset.day));
    changed.forEach((el) => {
      const c = color(el);
      if (c) el.style.backgroundColor = c;
    });
    gsap.to(changed, {
      opacity: (_, el: HTMLElement) => (color(el) ? 1 : 0),
      duration: prefersReducedMotion() ? 0 : 0.35,
      stagger: prefersReducedMotion() ? 0 : { amount: Math.min(1, changed.length * 0.01) },
      overwrite: true,
    });
  }, [lights]);

  // On phones the skyline scrolls, so start at (or follow) the current month.
  const activeMonth = active > 0 ? monthOf(active) : -1;
  useEffect(() => {
    const el = city.current;
    const building = el?.children[Math.max(0, activeMonth)] as HTMLElement | undefined;
    if (!el || !building || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({
      left: building.offsetLeft - (el.clientWidth - building.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [activeMonth]);

  useEffect(() => () => void playback.current?.kill(), []);

  const stop = () => {
    playback.current?.kill();
    setPlaying(false);
  };

  const showDay = (day: number) => setPreview((p) => ({ day, changes: p?.changes ?? new Map() }));

  const play = () => {
    if (prefersReducedMotion()) return showDay(DAYS_IN_YEAR);
    const clock = { day: active >= DAYS_IN_YEAR ? 1 : Math.max(1, active) };
    setPlaying(true);
    playback.current?.kill();
    playback.current = gsap.to(clock, {
      day: DAYS_IN_YEAR,
      duration: 10 * (1 - clock.day / DAYS_IN_YEAR) + 0.5,
      ease: "none",
      onUpdate: () => showDay(Math.round(clock.day)),
      onComplete: () => setPlaying(false),
    });
  };

  const toggle = useCallback(
    (day: number) => {
      if (!preview) return saveDay(day, !lit.has(day));
      const changes = new Map(preview.changes);
      changes.set(day, !lit.has(day));
      setPreview({ ...preview, changes });
    },
    [preview, lit]
  );

  const save = (resolution: string) => {
    saveResolution(resolution);
    setEditing(false);
    if (prefersReducedMotion()) return;
    // Next frame, once the new words are in the sign.
    requestAnimationFrame(() => {
      gsap.fromTo(
        headline.current,
        { opacity: 0 },
        { keyframes: { opacity: [0, 1, 0.2, 1, 0.1, 0.9, 0.4, 1] }, duration: 0.9, ease: "none" }
      );
      flash(city.current!, 0.3);
    });
  };

  const ready = reached !== null;
  const { resolution } = saved;
  const showForm = ready && (!resolution || editing);
  const finished = active === DAYS_IN_YEAR && lit.has(DAYS_IN_YEAR);
  const inYear = !preview && today > 0;
  const todayLit = lit.has(today);

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[#0B0E2A] text-white">
      <Sky ref={sky} />

      <div className="relative flex flex-col gap-5 px-5 pb-6 pt-6 md:flex-row md:items-start md:justify-between md:px-10 md:pt-8">
        <div className="min-w-0 md:max-w-[56%]">
          {resolution && !showForm && <p className="mb-2 font-semibold text-[#FFD25E]">Keep the lights on</p>}
          <h1
            ref={headline}
            className="font-[family-name:var(--font-sign)] text-[clamp(3rem,min(8.5vw,13dvh),7rem)] font-black uppercase leading-[0.88] text-balance [overflow-wrap:anywhere]"
          >
            {resolution && !showForm ? resolution : "Keep the lights on"}
          </h1>
          {showForm ? (
            <>
              {!resolution && (
                <p className="mt-4 max-w-md text-lg leading-snug text-[#E4E6FF]">
                  2027 is a city of 365 windows. Light one for every day you keep your resolution.
                </p>
              )}
              <ResolutionForm
                initial={resolution}
                onSave={save}
                onCancel={resolution ? () => setEditing(false) : undefined}
              />
            </>
          ) : (
            ready && (
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                {inYear && (
                  <button
                    type="button"
                    aria-pressed={todayLit}
                    onClick={() => toggle(today)}
                    className={`h-12 border-2 border-[#FFD25E] px-5 font-semibold focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      todayLit ? "bg-[#0B0E2A] text-[#FFD25E]" : "bg-[#FFD25E] text-[#0B0E2A] hover:bg-white"
                    }`}
                  >
                    {todayLit ? `${dayLabel(today)} is lit` : `Light ${dayLabel(today)}`}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="min-h-11 font-semibold underline underline-offset-4 hover:text-[#FFD25E]"
                >
                  Change resolution
                </button>
              </div>
            )
          )}
          <div role="status">
            {saveFailed && (
              <p className="mt-3 w-fit bg-[#0B0E2A] px-3 py-2 text-white">
                Your browser isn&apos;t saving your progress. It will be lost when you close this page.
              </p>
            )}
          </div>
        </div>

        <div className="flex-none md:text-right">
          {ready && active === 0 ? (
            <Countdown />
          ) : (
            ready && (
              <>
                <div className="font-[family-name:var(--font-sign)] text-4xl font-black leading-none tabular-nums text-[#FFD25E] md:text-7xl">
                  {lit.size}
                </div>
                <div className="mt-1 text-[#E4E6FF]">
                  {finished ? "windows lit in 2027. What a year." : `windows lit by ${dayLabel(active)}`}
                </div>
              </>
            )
          )}
        </div>
      </div>

      {finished && month === null && <Fireworks />}

      <City ref={city} litByMonth={litByMonth} monthReached={activeMonth} onOpen={(m) => {
        stop();
        setMonth(m);
      }} />

      <div className="relative flex flex-wrap items-center gap-x-5 gap-y-1 bg-[#0B0E2A] px-5 py-3 md:flex-nowrap md:px-10">
        <button
          type="button"
          onClick={playing ? stop : play}
          className="h-11 flex-none bg-[#FFD25E] px-4 font-semibold text-[#0B0E2A] hover:bg-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {playing ? "Pause" : "Play the year"}
        </button>
        <input
          type="range"
          min={1}
          max={DAYS_IN_YEAR}
          value={Math.max(1, active)}
          onChange={(e) => {
            stop();
            showDay(Number(e.target.value));
          }}
          aria-label="Preview a day of 2027"
          aria-valuetext={active > 0 ? dayLabel(active) : "Not started"}
          className="order-last h-11 w-full min-w-0 flex-1 basis-full accent-[#FFD25E] md:order-none md:basis-auto"
        />
        {preview ? (
          <div className="ml-auto flex flex-none items-center gap-4">
            <span className="text-[#D5D9FF]">Preview, not saved</span>
            <button
              type="button"
              onClick={() => {
                stop();
                setPreview(null);
              }}
              className="min-h-11 font-semibold text-[#FFD25E] underline underline-offset-4 hover:text-white"
            >
              Exit
            </button>
          </div>
        ) : (
          <span className="ml-auto flex-none text-[#D5D9FF]">See how 2027 could look</span>
        )}
      </div>

      {month !== null && (
        <MonthView
          month={month}
          resolution={resolution}
          lit={lit}
          reached={active}
          today={inYear ? today : null}
          preview={preview !== null}
          saveFailed={saveFailed}
          onToggle={toggle}
          onMonth={setMonth}
          onClosed={() => setMonth(null)}
        />
      )}
    </main>
  );
}

/** A wave of light across every window, left to right. */
function flash(city: HTMLElement, delay: number) {
  gsap.from(gsap.utils.toArray<HTMLElement>("[data-pane]", city), {
    backgroundColor: REAL,
    duration: 0.7,
    delay,
    immediateRender: false,
    stagger: { amount: 1.1 },
    ease: "power2.out",
    overwrite: true,
    clearProps: "backgroundColor",
  });
}
