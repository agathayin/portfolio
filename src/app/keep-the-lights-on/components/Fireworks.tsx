"use client";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../motion";

const SPARKS = 30;
const BURSTS = [
  { left: 22, top: 30, color: "#FFD25E" },
  { left: 74, top: 22, color: "#FFFFFF" },
  { left: 48, top: 38, color: "#FF9BB0" },
  { left: 88, top: 42, color: "#FFD25E" },
  { left: 10, top: 46, color: "#9FE3F0" },
  { left: 60, top: 16, color: "#FFD25E" },
  { left: 34, top: 18, color: "#FFFFFF" },
];

/** Mount to play once. */
export function Fireworks() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-burst]").forEach((burst, b) => {
        const reach = 110 + (b % 3) * 45;
        const sparks = Array.from(burst.children);
        const angle = (i: number) => (i / SPARKS) * Math.PI * 2;
        const far = (i: number) => reach * [1, 0.45, 0.75][i % 3];
        gsap
          .timeline({ delay: b * 0.45, repeat: 1, repeatDelay: 1.6 })
          .fromTo(
            sparks,
            { x: 0, y: 260, opacity: 0, scale: 1 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
          )
          .to(sparks, {
            x: (i) => Math.cos(angle(i)) * far(i),
            y: (i) => Math.sin(angle(i)) * far(i),
            duration: 0.9,
            ease: "expo.out",
          })
          .to(sparks, { y: "+=60", opacity: 0, scale: 0.3, duration: 1, ease: "power1.in" }, "-=0.35");
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {BURSTS.map((b, i) => (
        <div key={i} data-burst className="absolute" style={{ left: `${b.left}%`, top: `${b.top}%` }}>
          {Array.from({ length: SPARKS }, (_, s) => (
            <span
              key={s}
              className="absolute h-1 w-5 rounded-full opacity-0"
              style={{ backgroundColor: b.color, rotate: `${(s / SPARKS) * 360}deg` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
