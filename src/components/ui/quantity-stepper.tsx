"use client";

import { MaterialIcon } from "./material-icon";

type QuantityStepperProps = {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  size?: "sm" | "md";
  label: string;
};

export function QuantityStepper({ value, onIncrement, onDecrement, size = "md", label }: QuantityStepperProps) {
  const btn =
    size === "sm"
      ? "h-7 w-7 text-base"
      : "h-9 w-9 text-lg";
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-line bg-white p-1">
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Decrease quantity of ${label}`}
        className={`flex ${btn} items-center justify-center rounded-full text-ink transition hover:bg-cream active:scale-95`}
      >
        <MaterialIcon name="remove" className="text-lg" />
      </button>
      <span className="min-w-6 text-center text-sm font-bold tabular-nums">{value}</span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Increase quantity of ${label}`}
        className={`flex ${btn} items-center justify-center rounded-full bg-ink text-paper transition hover:bg-charcoal active:scale-95`}
      >
        <MaterialIcon name="add" className="text-lg" />
      </button>
    </div>
  );
}
