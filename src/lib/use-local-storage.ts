"use client";

import { useCallback, useSyncExternalStore } from "react";

const EVENT = "pizzboy:storage";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

const cache = new Map<string, { raw: string | null; value: unknown }>();

function readValue<T>(key: string, initial: T): T {
  const raw = window.localStorage.getItem(key);
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = initial;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = initial;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

/**
 * State persisted to localStorage, read through useSyncExternalStore so the
 * server render and the first client render agree (no hydration mismatch),
 * then the stored value takes over.
 */
export function useLocalStorageState<T>(
  key: string,
  initial: T,
): [T, (next: T | ((prev: T) => T)) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => readValue(key, initial),
    () => initial,
  );

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = readValue(key, initial);
      const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      if (resolved === null || resolved === undefined) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      }
      cache.delete(key);
      window.dispatchEvent(new Event(EVENT));
    },
    [key, initial],
  );

  return [value, setValue];
}

export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
