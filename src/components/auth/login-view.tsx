"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MaterialIcon } from "@/components/ui/material-icon";

const inputClass =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 pl-11 text-sm outline-none transition placeholder:text-muted focus:border-brand/50 focus:ring-2 focus:ring-brand/15";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";
  const { login } = useAuth();
  const { toast } = useToast();

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (mode === "signup" && name.trim().length < 3) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (password.length < 6) nextErrors.password = "Password must be at least 6 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const displayName =
      mode === "signup"
        ? name.trim()
        : email
            .split("@")[0]
            .replace(/[._-]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
    login({ name: displayName, email: email.trim().toLowerCase() });
    toast({
      title: mode === "signup" ? "Account created" : "Welcome back",
      message: `Logged in as ${displayName}`,
    });
    router.push(next.startsWith("/") ? next : "/");
  };

  const fieldError = (message?: string) =>
    message ? (
      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-brand" role="alert">
        <MaterialIcon name="error" className="text-sm" />
        {message}
      </p>
    ) : null;

  return (
    <div className="animate-fade-up mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-line bg-white shadow-lift md:grid-cols-2">
      <div className="relative hidden min-h-[560px] md:block">
        <Image
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop"
          alt="Pepperoni pizza fresh from the oven"
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
        <div className="absolute bottom-0 p-8 text-paper">
          <p className="font-display text-3xl font-bold leading-tight">Your usual, one tap away.</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/80">
            Save your address and favourites, reorder in seconds, and track every pizza from oven
            to door.
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-10">
        <p className="font-display text-3xl font-bold tracking-tight">
          Pizzboy<span className="text-brand">.</span>
        </p>
        <h1 className="mt-4 font-display text-2xl font-semibold">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {mode === "login"
            ? "Log in to check out faster and track your orders."
            : "A minute now, faster pizza forever."}
        </p>

        <div className="mt-6 grid grid-cols-2 rounded-full bg-cream p-1" role="tablist" aria-label="Login or sign up">
          {(["login", "signup"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={mode === tab}
              onClick={() => setMode(tab)}
              className={`rounded-full py-2.5 text-sm font-bold transition ${
                mode === tab ? "bg-ink text-paper shadow-card" : "text-ink-soft hover:text-ink"
              }`}
            >
              {tab === "login" ? "Log in" : "Sign up"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          {mode === "signup" ? (
            <div>
              <label htmlFor="name" className="text-xs font-bold uppercase tracking-wide text-muted">Full name</label>
              <div className="relative mt-1.5">
                <MaterialIcon name="person" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-muted" />
                <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ali Khan" className={inputClass} autoComplete="name" />
              </div>
              {fieldError(errors.name)}
            </div>
          ) : null}

          <div>
            <label htmlFor="email" className="text-xs font-bold uppercase tracking-wide text-muted">Email</label>
            <div className="relative mt-1.5">
              <MaterialIcon name="mail" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-muted" />
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className={inputClass} autoComplete="email" />
            </div>
            {fieldError(errors.email)}
          </div>

          <div>
            <label htmlFor="password" className="text-xs font-bold uppercase tracking-wide text-muted">Password</label>
            <div className="relative mt-1.5">
              <MaterialIcon name="lock" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-muted" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className={`${inputClass} pr-11`}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-ink"
              >
                <MaterialIcon name={showPassword ? "visibility_off" : "visibility"} className="text-xl" />
              </button>
            </div>
            {fieldError(errors.password)}
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-brand py-4 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.98]"
          >
            {mode === "login" ? "Log in" : "Create account"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs leading-relaxed text-muted">
          Demo account — your details stay on this device only.{" "}
          <Link href={next.startsWith("/") ? next : "/"} className="font-bold text-brand hover:underline">
            Continue as guest
          </Link>
        </p>
      </div>
    </div>
  );
}

export function LoginView() {
  return (
    <div className="px-4 py-8 md:py-14">
      <Suspense fallback={<div className="mx-auto h-96 w-full max-w-5xl rounded-[2rem] bg-cream" />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
