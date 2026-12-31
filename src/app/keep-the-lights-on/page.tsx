import type { Metadata } from "next";
import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import { LightsOn } from "./components/LightsOn";

const sign = Big_Shoulders({ subsets: ["latin"], weight: "900", variable: "--font-sign", adjustFontFallback: false, fallback: ["Impact", "sans-serif"] });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

const title = "Keep the lights on";
const description = "2027 as a city of 365 windows. Light one for every day you keep your resolution.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/keep-the-lights-on",
    images: [{ url: "/images/projects/keep-the-lights-on.jpg", width: 1280, height: 800, alt: "A city skyline at dawn with many of its windows lit" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return (
    <div className={`${sign.variable} ${body.variable} font-[family-name:var(--font-body)] antialiased`}>
      <LightsOn />
    </div>
  );
}
