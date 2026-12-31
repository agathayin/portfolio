import { MONTHS } from "./calendar";

/** One request covers all twelve months, and the browser may cache it for a day. */
const ENDPOINT = `https://en.wikipedia.org/w/api.php?${new URLSearchParams({
  action: "query",
  format: "json",
  formatversion: "2",
  origin: "*",
  prop: "extracts",
  exintro: "1",
  explaintext: "1",
  exlimit: "max",
  maxage: "86400",
  smaxage: "86400",
  titles: MONTHS.map((m) => m.name).join("|"),
})}`;

const MAX_LENGTH = 300;

/** Openers every month shares ("the fifth month of the year", "Its length is 31 days") and similar filler. */
const FILLER = /^\w+ is the .*month of the year in|^Its length|equivalent|do not correspond|preceded by|succeeds/;
/** These need the sentence before them to make sense. */
const DEPENDENT = /^(Therefore|Conversely|Later|Before then|These|They)\b/;
const NAME_ORIGIN = /\b(re)?named\b|name derives|retained its name|\(from Latin/;

/** Up to two whole sentences, unedited, preferring where the name comes from. */
export function trimIntro(intro: string) {
  const all = intro
    .replace(/\s+/g, " ")
    .trim()
    .split(/(?<=[.!?])\s(?=[A-Z"])/)
    .filter((s) => s.length <= MAX_LENGTH && !DEPENDENT.test(s));
  const useful = all.filter((s) => !FILLER.test(s));
  const sentences = useful.length ? useful : all.slice(-1); // April has little else

  const ranked = [...sentences.filter((s) => NAME_ORIGIN.test(s)), ...sentences.filter((s) => !NAME_ORIGIN.test(s))];
  const picked: string[] = [];
  for (const s of ranked) {
    if (picked.length < 2 && [...picked, s].join(" ").length <= MAX_LENGTH) picked.push(s);
  }
  return sentences.filter((s) => picked.includes(s)).join(" ");
}

let request: Promise<Map<string, string>> | null = null;

async function load() {
  const response = await fetch(ENDPOINT, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`Wikipedia answered ${response.status}`);
  const data: { query: { pages: { title: string; extract?: string }[] } } = await response.json();
  return new Map(data.query.pages.map((p) => [p.title, trimIntro(p.extract ?? "")]));
}

/** Intros by month name. A failed request is forgotten, so the next month view tries again. */
export function monthIntros() {
  request ??= load().catch((error) => {
    request = null;
    throw error;
  });
  return request;
}

export const articleUrl = (month: string) => `https://en.wikipedia.org/wiki/${month}`;
