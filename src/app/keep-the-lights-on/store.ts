import { useSyncExternalStore } from "react";
import { DAYS_IN_YEAR, YEAR, daysReached } from "./calendar";

const STORAGE_KEY = "keep_the_lights_on_2027";

export const MAX_RESOLUTION = 40;

export type Saved = { resolution: string; lit: number[] };

const EMPTY: Saved = { resolution: "", lit: [] };

/** Changes that couldn't be saved yet. Kept apart from the record, so they can go on top of whatever another tab saves. */
type Unsaved = { resolution?: string; days: Map<number, boolean> };

/** The record as last read from storage. */
let stored = EMPTY;
/** What the page shows: the record plus any unsaved changes. Null when it has to be read again. */
let saved: Saved | null = null;
let unsaved: Unsaved | null = null;
const listeners = new Set<() => void>();

function parse(raw: string | null): Saved {
  if (!raw) return EMPTY;
  try {
    const data = JSON.parse(raw);
    return {
      resolution: typeof data?.resolution === "string" ? data.resolution.slice(0, MAX_RESOLUTION) : "",
      lit: Array.isArray(data?.lit)
        ? data.lit.filter((d: unknown) => Number.isInteger(d) && Number(d) >= 1 && Number(d) <= DAYS_IN_YEAR)
        : [],
    };
  } catch {
    return EMPTY;
  }
}

function apply(base: Saved, { resolution = base.resolution, days }: Unsaved): Saved {
  const lit = base.lit.filter((d) => !days.has(d));
  days.forEach((on, day) => on && lit.push(day));
  return { resolution, lit };
}

function read(): Saved {
  if (!saved) {
    try {
      stored = parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      // storage blocked: carry on from what was last read
    }
    saved = unsaved ? apply(stored, unsaved) : stored;
  }
  return saved;
}

/** Saves a change, along with any that failed before it, on top of the latest record. */
function save(change: { resolution?: string; day?: [day: number, on: boolean] }) {
  const days = new Map(unsaved?.days);
  if (change.day) days.set(...change.day);
  unsaved = { resolution: change.resolution ?? unsaved?.resolution, days };
  saved = null; // another tab may have saved since this one last read
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(read()));
    stored = read();
    unsaved = null;
  } catch {
    // storage blocked or full: keep the change in memory and tell the visitor
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const refresh = () => {
    saved = null;
    listener();
  };
  // Changed in another tab.
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) refresh();
  };
  // Restored with the back button: storage events were missed while the page was frozen.
  const onPageShow = (e: PageTransitionEvent) => {
    if (e.persisted) refresh();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", onPageShow);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", onPageShow);
  };
}

export const useSaved = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export const useSaveFailed = () =>
  useSyncExternalStore(
    subscribe,
    () => unsaved !== null,
    () => false
  );

export const saveResolution = (resolution: string) => save({ resolution });

/** Takes the wanted state rather than toggling, so an outdated tab can't switch a day off by mistake. */
export const saveDay = (day: number, on: boolean) => save({ day: [day, on] });

function tick(listener: () => void) {
  const id = setInterval(listener, 1000);
  return () => clearInterval(id);
}

/** Days of 2027 reached so far, or null while prerendered (the build date must not leak into the page). */
export const useDaysReached = () =>
  useSyncExternalStore<number | null>(
    tick,
    () => daysReached(new Date()),
    () => null
  );

/** Whole seconds until midnight on January 1, in the visitor's time zone. */
export const useSecondsToNewYear = () =>
  useSyncExternalStore(
    tick,
    () => Math.max(0, Math.ceil((new Date(YEAR, 0, 1).getTime() - Date.now()) / 1000)),
    () => 0
  );
