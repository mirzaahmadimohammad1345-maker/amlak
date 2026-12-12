import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'horizon:favorites';
const EMPTY: string[] = [];

function read(): string[] {
  if (typeof window === 'undefined') return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : EMPTY;
  } catch {
    return EMPTY;
  }
}

let favorites: string[] = read();
const listeners = new Set<() => void>();

function commit(next: string[]) {
  favorites = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — keep the in-memory state */
  }
  listeners.forEach((listener) => listener());
}

export function toggleFavorite(id: string) {
  commit(favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id]);
}

export function useFavorites() {
  const ids = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => favorites,
    () => EMPTY,
  );

  return {
    ids,
    isFavorite: (id: string) => ids.includes(id),
    toggle: toggleFavorite,
  };
}
