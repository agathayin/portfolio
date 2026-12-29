import { CartItem } from "./interface";

// Cart persisted in localStorage, exposed as an external store for useSyncExternalStore.
const KEY = "myCart";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedCart: CartItem[] = EMPTY;

function read(): CartItem[] {
  const raw = localStorage.getItem(KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedCart = raw ? JSON.parse(raw) : EMPTY;
    } catch {
      cachedCart = EMPTY;
    }
  }
  return cachedCart;
}

function notify() {
  listeners.forEach((l) => l());
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  },
  getSnapshot: read,
  getServerSnapshot: () => EMPTY,
  set(cart: CartItem[]) {
    if (cart.length) localStorage.setItem(KEY, JSON.stringify(cart));
    else localStorage.removeItem(KEY);
    notify();
  },
};
