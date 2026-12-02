"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useHydrated, useLocalStorageState } from "@/lib/use-local-storage";

export type User = {
  name: string;
  email: string;
  phone?: string;
  address?: string;
};

type AuthContextValue = {
  user: User | null;
  hydrated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateProfile: (patch: Partial<User>) => void;
  favorites: string[];
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
};

const NO_USER: User | null = null;
const NO_FAVORITES: string[] = [];

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorageState<User | null>("pizzboy_user_v1", NO_USER);
  const [favorites, setFavorites] = useLocalStorageState<string[]>(
    "pizzboy_favorites_v1",
    NO_FAVORITES,
  );
  const hydrated = useHydrated();

  const login = useCallback((next: User) => setUser(next), [setUser]);

  const logout = useCallback(() => setUser(null), [setUser]);

  const updateProfile = useCallback(
    (patch: Partial<User>) => {
      setUser((prev) => (prev ? { ...prev, ...patch } : prev));
    },
    [setUser],
  );

  const toggleFavorite = useCallback(
    (slug: string) => {
      setFavorites((prev) =>
        prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
      );
    },
    [setFavorites],
  );

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites]);

  const value = useMemo(
    () => ({ user, hydrated, login, logout, updateProfile, favorites, toggleFavorite, isFavorite }),
    [user, hydrated, login, logout, updateProfile, favorites, toggleFavorite, isFavorite],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
