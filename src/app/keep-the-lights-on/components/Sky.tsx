import type { RefObject } from "react";

/** Flat bands from the top of the sky to the horizon. */
const BANDS = [
  { height: 21, night: "#10153C", dusk: "#1A2050", dawn: "#232A66" },
  { height: 14, night: "#171D4C", dusk: "#2F2B74", dawn: "#47398A" },
  { height: 12, night: "#222562", dusk: "#63398C", dawn: "#8A4A90" },
  { height: 11, night: "#352E78", dusk: "#A04A8C", dawn: "#D4607C" },
  { height: 10, night: "#523A8A", dusk: "#C85C86", dawn: "#F5976A" },
  { height: 32, night: "#7A4590", dusk: "#E8798A", dawn: "#FFC48A" },
];

const STARS = Array.from({ length: 90 }, (_, i) => ({
  left: (i * 61.8) % 100,
  top: (i * 23.7) % 46,
  size: i % 6 === 0 ? 4 : 2,
})).filter((s) => s.left > 54 && !(s.left > 76 && s.top < 16)); // keep clear of the text

export function Sky({ ref }: { ref: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {BANDS.map((b) => (
        <div
          key={b.night}
          data-band
          data-dusk={b.dusk}
          data-dawn={b.dawn}
          style={{ height: `${b.height}%`, backgroundColor: b.night }}
        />
      ))}
      <div data-stars className="absolute inset-0 max-md:hidden">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#E4E6FF]"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
          />
        ))}
      </div>
      {/* The sun travels up this track: lower on phones, where the text fills the top. */}
      <div className="absolute bottom-0 left-[62%] top-[46%] md:top-[12%]">
        <div
          data-sun
          className="absolute top-full size-32 -translate-x-1/2 rounded-full bg-[#FFD9A0] md:size-52"
        />
      </div>
    </div>
  );
}
