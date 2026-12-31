"use client";
import { useSecondsToNewYear } from "../store";

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown() {
  const left = useSecondsToNewYear();
  const days = Math.floor(left / 86_400);
  const clock = `${pad(Math.floor(left / 3600) % 24)}:${pad(Math.floor(left / 60) % 60)}:${pad(left % 60)}`;

  return (
    <div role="timer">
      <div className="font-[family-name:var(--font-sign)] text-4xl font-black leading-none tabular-nums text-[#FFD25E] md:text-6xl">
        {days > 0 && `${days}d `}
        {clock}
      </div>
      <div className="mt-1 text-[#E4E6FF]">until the first window</div>
    </div>
  );
}
