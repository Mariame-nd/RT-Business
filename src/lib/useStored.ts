"use client";

import { useMemo, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const memory = new Map<string, string>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function read(key: string) {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

/** Valeur conservée dans le navigateur (panier, favoris). */
export function useStored<T>(key: string, initial: T) {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
  const value = useMemo<T>(() => {
    try {
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  }, [raw, initial]);

  const update = (change: (current: T) => T) => {
    const stored = read(key);
    let current = initial;
    try {
      if (stored) current = JSON.parse(stored) as T;
    } catch {}
    const next = JSON.stringify(change(current));
    memory.set(key, next);
    try {
      window.localStorage.setItem(key, next);
    } catch {}
    listeners.forEach((listener) => listener());
  };

  return [value, update] as const;
}
