"use client";

import { useState } from "react";
import { InputField } from "./input-field";
import { MaterialIcon } from "./material-icon";
import { SocialButton } from "./social-button";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="space-y-6 px-8 pb-8">
      <InputField label="Email Address" type="email" placeholder="name@example.com" icon="mail" />

      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <label className="text-[1rem] font-semibold text-slate-700">Password</label>
          <a href="#" className="text-sm font-medium text-[#ee2b2b] hover:underline">
            Forgot password?
          </a>
        </div>

        <InputField
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          icon="lock"
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <MaterialIcon name={showPassword ? "visibility_off" : "visibility"} className="text-2xl" />
            </button>
          }
        />
      </div>

      <button
        type="submit"
        className="mt-3 w-full rounded-full bg-[#ee2b2b] py-4 text-xl font-bold text-white shadow-[0_12px_28px_rgba(238,43,43,0.28)] transition-all hover:bg-[#da2020] active:scale-[0.99]"
      >
        Login
      </button>

      <div className="relative flex items-center py-5">
        <div className="flex-grow border-t border-slate-200" />
        <span className="mx-4 flex-shrink text-base text-slate-400">or continue with</span>
        <div className="flex-grow border-t border-slate-200" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <SocialButton
          label="Google"
          icon={
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL2J3mgbmTKyceNHomQc_VY1zJjSdhFNiTIJY2pEIcyaLG5vQl5yFmMKHrPt4wWH0CsO76fMjI8FMp0FI_WLCkHTDWVi6nB3yg-pD4-0ZdJm2jrSLP1rbUoBMZhCjohrrbrQVezoP0mKRZtz-dbj8HmcUWhgIB6jmOa6c5jmHRiqTgnMONTdinjzgJ6SPJovpqtTbk2eXRc548wzKwg7hZ_j-PmlLAcAmxoUrF53Noj1ZSb8hdbJASzUvMSuCwT1s7mBJI-onerFU"
              alt="Google logo"
              className="h-4 w-4"
            />
          }
        />
        <SocialButton
          label="Apple"
          icon={<MaterialIcon name="ios" className="text-xl text-slate-900" />}
        />
      </div>
    </form>
  );
}
