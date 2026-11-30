"use client";

import Link from "next/link";
import { BookOpen, Eye, EyeOff, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast, Toaster } from "sonner";
import { type FormEvent, useState } from "react";
import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const signInData = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      remember: formData.has("remember"),
    };

    console.log("Sign in data:", signInData);

    const { data, error } = await signIn.email({
      email: signInData.email,
      password: signInData.password,
      rememberMe: signInData.remember,
    });

    const role = data?.user?.role;
    const redirectRole = role === "admin" ? "admin" : "shop";

    if (data) {
      toast.success("Sign in successfull", {
        description: `User ${signInData.email} signed in.`,
      });
      router.push(`/${redirectRole}`);
    } else if (error) {
      toast.error("Sign in failed", {
        description: `User sign in failed.`,
      });
    }
  }

  return (
    <main
      className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-12 sm:px-8"
      aria-labelledby="signin-heading"
    >
      <Toaster position="top-center" richColors closeButton />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(135deg, #f3f8f0 0%, #c6ddc9 45%, #12392e 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 -z-10 size-128 rounded-full bg-[#e3f2dd]/80 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 -bottom-48 -z-10 size-152 rounded-full bg-[#082b21]/70 blur-[140px]"
      />

      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/90 shadow-[0_28px_90px_rgba(8,45,34,0.28)] ring-1 ring-white/40 backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]">
        <div
          className="relative hidden flex-col justify-between p-10 text-white lg:flex"
          style={{
            background: "linear-gradient(150deg, #4f8f63 0%, #0f4635 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-72 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/30">
              <BookOpen
                className="size-6"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </span>
            <span className="text-xl font-bold tracking-tight">ReadLoop</span>
          </div>

          <div className="relative mt-16">
            <p className="text-xs font-semibold tracking-[0.3em] text-emerald-100/80 uppercase">
              Your next chapter
            </p>
            <h2 className="mt-4 text-4xl leading-tight font-semibold text-balance">
              Great stories are waiting for you.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-emerald-50/80">
              Sign in to pick up where you left off and keep building your
              bookstore collection.
            </p>
          </div>

          <p className="relative mt-16 text-xs text-emerald-50/60">
            Buy books directly. Read endlessly.
          </p>
        </div>

        <div className="px-6 py-12 sm:px-12 sm:py-14">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <span
                className="flex size-11 items-center justify-center rounded-xl text-white shadow-lg shadow-emerald-950/20"
                style={{
                  background:
                    "linear-gradient(135deg, #5f9e74 0%, #145844 100%)",
                }}
              >
                <BookOpen
                  className="size-6"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <span className="text-xl font-bold tracking-tight text-[#10392c]">
                ReadLoop
              </span>
            </div>

            <p className="text-xs font-semibold tracking-[0.28em] text-emerald-800/80 uppercase">
              Welcome back
            </p>
            <h1
              id="signin-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#10392c] sm:text-4xl"
            >
              Sign in to ReadLoop
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4a6659]">
              Enter your details to continue to your bookstore.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#204c3c]"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-xl border border-[#b7cdbd] bg-white/80 px-4 text-sm text-[#10392c] outline-none transition-colors placeholder:text-[#7c9486] focus:border-[#2f7758] focus:ring-4 focus:ring-[#2f7758]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#204c3c]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-xl border border-[#b7cdbd] bg-white/80 pr-12 pl-4 text-sm text-[#10392c] outline-none transition-colors placeholder:text-[#7c9486] focus:border-[#2f7758] focus:ring-4 focus:ring-[#2f7758]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-[#4f7361] transition-colors hover:bg-[#edf5ee] hover:text-[#145844] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#145844]"
                  >
                    {showPassword ? (
                      <EyeOff className="size-5" aria-hidden="true" />
                    ) : (
                      <Eye className="size-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3f5d51]">
                  <input
                    id="remember"
                    name="remember"
                    type="checkbox"
                    className="size-4 rounded border-[#9db9a7] accent-[#145844] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
                  />
                  Remember Me
                </label>

                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-[#1f7a5c] underline-offset-4 transition-colors hover:text-[#145844] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#145844]"
                >
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                className="group h-12! w-full items-center! justify-center! gap-2! rounded-xl! bg-[#145844]! px-6! text-sm! font-semibold! text-white! shadow-lg shadow-emerald-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0f4635]! hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#145844]"
              >
                <LogIn className="size-5" aria-hidden="true" />
                Sign In
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-[#4a6659]">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-[#1f7a5c] underline-offset-4 transition-colors hover:text-[#145844] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#145844]"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
