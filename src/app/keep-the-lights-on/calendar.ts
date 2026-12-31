export const YEAR = 2027;
export const DAYS_IN_YEAR = 365;

export type Month = {
  index: number;
  name: string;
  short: string;
  /** Day of the year (1-365) of the 1st. */
  firstDay: number;
  length: number;
  /** Empty cells before the 1st, with weeks starting on Monday. */
  offset: number;
  /** Relative window height, which gives each building its own height. */
  storey: number;
  /** Building colour in the skyline. */
  wall: string;
  /** Brighter version for the close-up. */
  facade: string;
};

const LOOKS: Pick<Month, "storey" | "wall" | "facade">[] = [
  { storey: 20, wall: "#1A1F52", facade: "#6B2C48" },
  { storey: 32, wall: "#3A1D4C", facade: "#5A3478" },
  { storey: 25, wall: "#12304E", facade: "#1D5670" },
  { storey: 37, wall: "#2A1E58", facade: "#4A3A8C" },
  { storey: 22, wall: "#4A1F42", facade: "#7C3458" },
  { storey: 29, wall: "#17264F", facade: "#2C4A86" },
  { storey: 40, wall: "#321B52", facade: "#5E3380" },
  { storey: 26, wall: "#123A52", facade: "#1C5F6C" },
  { storey: 34, wall: "#411C48", facade: "#74305F" },
  { storey: 21, wall: "#1D2258", facade: "#3B428F" },
  { storey: 36, wall: "#143350", facade: "#23527A" },
  { storey: 30, wall: "#381A50", facade: "#6B2C48" },
];

const format = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString("en-US", options);

export const MONTHS: Month[] = LOOKS.map((look, index) => {
  const first = new Date(YEAR, index, 1);
  return {
    ...look,
    index,
    name: format(first, { month: "long" }),
    short: format(first, { month: "short" }),
    firstDay: dayOfYear(first),
    length: new Date(YEAR, index + 1, 0).getDate(),
    offset: (first.getDay() + 6) % 7,
  };
});

/** 1-365 within YEAR. UTC maths, so daylight saving changes can't shift a day. */
function dayOfYear(date: Date) {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((day - Date.UTC(YEAR, 0, 0)) / 86_400_000);
}

/** How far into YEAR we are: 0 before it starts, 365 once it's over. */
export function daysReached(now: Date) {
  return Math.min(DAYS_IN_YEAR, Math.max(0, dayOfYear(now)));
}

export const dayLabel = (day: number) => format(new Date(YEAR, 0, day), { month: "long", day: "numeric" });

export const monthOf = (day: number) => MONTHS.findLastIndex((m) => m.firstDay <= day);

/** A believable year for the preview: most days kept, a few missed, December 31 always kept. */
export const isSampleDay = (day: number) => day === DAYS_IN_YEAR || (day * 37 + monthOf(day) * 11) % 9 > 1;
