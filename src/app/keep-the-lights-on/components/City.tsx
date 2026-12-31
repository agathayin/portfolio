import { memo, type CSSProperties, type RefObject } from "react";
import { MONTHS, type Month } from "../calendar";

/** Never re-renders: GSAP owns the lights, found by data-day. */
const Windows = memo(function Windows({ month }: { month: Month }) {
  return (
    <span className="grid grid-cols-7 gap-x-1 gap-y-2">
      {Array.from({ length: month.length }, (_, i) => (
        <span
          key={i}
          data-pane
          className="relative h-[max(calc(var(--storey)*0.6px),calc(var(--storey)*0.115dvh))] bg-[#969FE6]/25"
          style={i === 0 ? { gridColumnStart: month.offset + 1 } : undefined}
        >
          <span data-day={month.firstDay + i} className="absolute inset-0 bg-[#FFD25E] opacity-0" />
        </span>
      ))}
    </span>
  );
});

type Props = {
  ref: RefObject<HTMLDivElement | null>;
  litByMonth: number[];
  /** Months already reached have their rooftop sign switched on. */
  monthReached: number;
  onOpen: (month: number) => void;
};

export function City({ ref, litByMonth, monthReached, onOpen }: Props) {
  return (
    <div
      ref={ref}
      className="relative mt-auto flex snap-x items-end gap-2 overflow-x-auto overflow-y-hidden px-5 pt-4 [scrollbar-width:none] lg:gap-1.5"
    >
      {MONTHS.map((m) => (
        <button
          key={m.index}
          type="button"
          data-building={m.index}
          onClick={() => onOpen(m.index)}
          aria-label={`Open ${m.name}: ${litByMonth[m.index]} of ${m.length} windows lit`}
          className="group w-32 flex-none snap-center focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-4 focus-visible:outline-white lg:w-auto lg:min-w-0 lg:flex-1"
          style={{ "--storey": m.storey } as CSSProperties}
        >
          {/* The hover lift sits inside the button: GSAP animates the button's own transform. */}
          <span className="block transition-transform duration-300 motion-safe:group-hover:-translate-y-2">
            <span
              className={`mx-auto block w-fit bg-[#0B0E2A] px-2.5 pb-1 pt-0.5 font-[family-name:var(--font-sign)] text-2xl font-black uppercase leading-none tracking-widest transition-colors duration-500 group-hover:text-white ${
                m.index <= monthReached ? "text-[#FFD25E]" : "text-[#8F97D0]"
              }`}
            >
              {m.short}
            </span>
            <span className="mx-auto flex h-2 w-10 justify-between">
              <span className="w-[3px] bg-[#0B0E2A]" />
              <span className="w-[3px] bg-[#0B0E2A]" />
            </span>
            <span id={`wall-${m.index}`} className="block px-2.5 pt-3" style={{ backgroundColor: m.wall }}>
              <Windows month={m} />
              <span className="mx-auto mt-3 block h-6 w-5 bg-[#0B0E2A]" />
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
