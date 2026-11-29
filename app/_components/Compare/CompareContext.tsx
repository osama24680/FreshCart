"use client";
import { createContext, useContext, useSyncExternalStore } from "react";
import { MAX_COMPARE, type ICompareItem } from "./compareItem";

// ===== A tiny store in localStorage, so the list survives a refresh =====
// useSyncExternalStore reads it; every change tells the listeners to re-read.
const KEY = "freshcart-compare";
const EMPTY: ICompareItem[] = [];
const listeners = new Set<() => void>();
let cache: ICompareItem[] | null = null;

function read(): ICompareItem[] {
  if (cache) return cache;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(saved) ? saved.slice(0, MAX_COMPARE) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache!;
}

function write(items: ICompareItem[]) {
  cache = items;
  localStorage.setItem(KEY, JSON.stringify(items));
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the list → read it again
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

// ===== The Context: any component under <CompareProvider> can use it =====
interface ICompareContext {
  items: ICompareItem[];
  has: (id: string) => boolean;
  /** "added" | "removed" | "full" so the button can show the right toast */
  toggle: (item: ICompareItem) => "added" | "removed" | "full";
  remove: (id: string) => void;
  clear: () => void;
}

const CompareContext = createContext<ICompareContext | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  // On the server there's no localStorage: start empty, fill in on the browser
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);

  const value: ICompareContext = {
    items,
    has: (id) => items.some((item) => item._id === id),
    toggle: (item) => {
      const current = read();
      if (current.some((x) => x._id === item._id)) {
        write(current.filter((x) => x._id !== item._id));
        return "removed";
      }
      if (current.length >= MAX_COMPARE) return "full";
      write([...current, item]);
      return "added";
    },
    remove: (id) => write(read().filter((x) => x._id !== id)),
    clear: () => write(EMPTY),
  };

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
}

// useCompare() instead of useContext(CompareContext) everywhere,
// with a clear error if someone forgets the provider
export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) throw new Error("useCompare must be used inside CompareProvider");
  return context;
}
