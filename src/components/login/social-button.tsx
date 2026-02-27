import type { ReactNode } from "react";

type SocialButtonProps = {
  label: string;
  icon: ReactNode;
};

export function SocialButton({ label, icon }: SocialButtonProps) {
  return (
    <button
      type="button"
      className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3.5 transition-colors hover:bg-slate-50"
    >
      {icon}
      <span className="text-lg font-medium text-slate-700">{label}</span>
    </button>
  );
}
