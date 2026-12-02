"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/ui/material-icon";

type Toast = {
  id: number;
  title: string;
  message?: string;
  actionLabel?: string;
  actionHref?: string;
};

type ToastContextValue = {
  toast: (input: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counter = useRef(0);

  const toast = useCallback((input: Omit<Toast, "id">) => {
    counter.current += 1;
    const id = counter.current;
    setToasts((prev) => [...prev.slice(-2), { ...input, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[80] flex flex-col items-center gap-2 px-4 md:bottom-6">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-toast-in pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-2xl bg-charcoal px-4 py-3 text-paper shadow-lift"
            role="status"
          >
            <MaterialIcon name="check_circle" className="shrink-0 text-xl text-amber-brand" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{t.title}</p>
              {t.message ? <p className="truncate text-xs text-paper/70">{t.message}</p> : null}
            </div>
            {t.actionLabel && t.actionHref ? (
              <Link
                href={t.actionHref}
                className="shrink-0 rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-white"
              >
                {t.actionLabel}
              </Link>
            ) : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
