import type { ReactNode } from "react";
import { MaterialIcon } from "./material-icon";

type InputFieldProps = {
  label?: string;
  type: "email" | "password" | "text";
  placeholder: string;
  icon: string;
  trailing?: ReactNode;
};

export function InputField({ label, type, placeholder, icon, trailing }: InputFieldProps) {
  return (
    <div className="space-y-2">
      {label ? (
        <label className="ml-1 text-[1rem] font-semibold text-slate-700">{label}</label>
      ) : null}
      <div className="relative">
        <MaterialIcon
          name={icon}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-slate-400"
        />
        <input
          type={type}
          placeholder={placeholder}
          className="w-full rounded-full border border-slate-200 bg-slate-100 py-4 pl-14 pr-12 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#ee2b2b] focus:ring-2 focus:ring-[#ee2b2b]/20"
        />
        {trailing}
      </div>
    </div>
  );
}
