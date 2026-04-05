"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Shield,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { validateEmail, validatePassword } from "@/lib/validation";

export function LoginPage() {
  const { login, isLoading, error, clearError, user, isHydrated } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("admin@stackguard.io");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  useEffect(() => {
    if (isHydrated && user) router.replace("/dashboard");
  }, [user, isHydrated, router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    setFieldErrors({
      ...(eErr ? { email: eErr } : {}),
      ...(pErr ? { password: pErr } : {}),
    });
    if (eErr || pErr) return;
    await login(email, password);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#4c1d95] border-t-transparent" />
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <aside className="relative hidden min-h-screen overflow-hidden bg-[#1a032e] lg:block">
        <Image
          src="/image.png"
          alt="StackGuard security dashboard preview"
          fill
          priority
          className="object-cover object-center"
        />
      </aside>

      <main className="flex min-h-screen flex-col justify-center bg-white px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <div className="flex items-center gap-2 text-[#1a032e]">
              <Shield className="h-7 w-7" />
              <span className="text-lg font-semibold">StackGuard</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold leading-snug tracking-tight text-gray-900 sm:text-[1.65rem]">
            Let&apos;s login you first to your StackGuard account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Enter your credentials to get started
          </p>

          <form className="mt-10 space-y-5" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email)
                    setFieldErrors((s) => ({ ...s, email: undefined }));
                }}
                className="w-full rounded-lg border border-transparent bg-[#f0f7ff] px-4 py-3.5 text-sm text-gray-900 outline-none ring-[#4c1d95]/20 transition placeholder:text-gray-400 focus:border-[#4c1d95]/30 focus:ring-2"
                placeholder="admin@stackguard.io"
                aria-invalid={!!fieldErrors.email}
                aria-describedby={fieldErrors.email ? "email-err" : undefined}
              />
              {fieldErrors.email ? (
                <p id="email-err" className="mt-1.5 text-xs text-red-600">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password)
                      setFieldErrors((s) => ({ ...s, password: undefined }));
                  }}
                  className="w-full rounded-lg border border-transparent bg-[#f0f7ff] px-4 py-3.5 pr-12 text-sm text-gray-900 outline-none ring-[#4c1d95]/20 transition placeholder:text-gray-400 focus:border-[#4c1d95]/30 focus:ring-2"
                  placeholder="••••••••"
                  aria-invalid={!!fieldErrors.password}
                  aria-describedby={
                    fieldErrors.password ? "password-err" : undefined
                  }
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {fieldErrors.password ? (
                <p id="password-err" className="mt-1.5 text-xs text-red-600">
                  {fieldErrors.password}
                </p>
              ) : null}
            </div>

            <div className="flex justify-end">
              <Link
                href="#"
                className="text-sm font-medium text-[#4c1d95] hover:underline"
                onClick={(e) => e.preventDefault()}
              >
                Forgot Password?
              </Link>
            </div>

            {error ? (
              <div
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                role="alert"
              >
                {error}
              </div>
            ) : null}

            <div className="flex justify-start">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex min-w-[148px] items-center justify-center rounded-lg bg-[#4c1d95] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3b1678] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Continuing…
                  </span>
                ) : (
                  "Continue"
                )}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="#"
              className="font-medium text-[#4c1d95] underline underline-offset-2 hover:text-[#3b1678]"
              onClick={(e) => e.preventDefault()}
            >
              Sign up
            </Link>
          </p>

          <p className="mt-6 text-center text-xs text-gray-400">
            Demo: <span className="font-mono">admin@stackguard.io</span> /{" "}
            <span className="font-mono">Password123</span>
          </p>
        </div>
      </main>
    </div>
  );
}
