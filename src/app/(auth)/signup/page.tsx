"use client";

import Link from "next/link";
import { BookOpen, Eye, EyeOff, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast, Toaster } from "sonner";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const signUpSchema = z
  .object({
    fullName: z.string().trim().min(4, "Name must be at least 4 characters."),
    email: z.email("Enter a valid email address."),
    password: z.string().min(4, "Password must be at least 4 characters."),
    confirmPassword: z
      .string()
      .min(4, "Confirm password must be at least 4 characters."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type SignUpValues = z.infer<typeof signUpSchema>;

const baseFieldClass =
  "h-12 w-full rounded-xl border bg-white/80 text-sm text-[#10392c] outline-none transition-colors placeholder:text-[#7c9486] focus:ring-4";

function fieldClass(invalid?: boolean, password = false) {
  return `${baseFieldClass} ${password ? "pr-12 pl-4" : "px-4"} ${
    invalid
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
      : "border-[#b7cdbd] focus:border-[#2f7758] focus:ring-[#2f7758]/15"
  }`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {message}
    </p>
  );
}

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onSubmit",
  });

  async function onSubmit(userData: SignUpValues) {
    console.log("Sign up data:", userData);

    const { data, error } = await signUp.email({
      name: userData.fullName,
      email: userData.email,
      password: userData.password,
      role: "reader",
    });

    const role = data?.user?.role;
    const redirectRole = role === "admin" ? "admin" : "shop";

    if (data) {
      toast.success("User Created Successfully", {
        description: `User Email: ${userData.email}`,
      });
      router.push(`/${redirectRole}`);
    } else if (error) {
      toast.error("User Creation Failed", {
        description: "Try Again",
      });
    }
  }

  return (
    <main
      className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-12 sm:px-8"
      aria-labelledby="signup-heading"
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
              Join ReadLoop
            </p>
            <h2 className="mt-4 text-4xl leading-tight font-semibold text-balance">
              Your next great read starts here.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-emerald-50/80">
              Create an account to browse the bookstore, save favorites, and buy
              books directly.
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
              Get started
            </p>
            <h1
              id="signup-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#10392c] sm:text-4xl"
            >
              Create your account
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4a6659]">
              Fill in your details to join the ReadLoop bookstore.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold text-[#204c3c]"
                >
                  Full Name
                </label>
                <input
                  {...register("fullName")}
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "fullName-error" : undefined
                  }
                  className={fieldClass(Boolean(errors.fullName))}
                />
                <FieldError
                  id="fullName-error"
                  message={errors.fullName?.message}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#204c3c]"
                >
                  Email
                </label>
                <input
                  {...register("email")}
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={fieldClass(Boolean(errors.email))}
                />
                <FieldError id="email-error" message={errors.email?.message} />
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
                    {...register("password")}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    placeholder="Create a password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? "password-error" : undefined
                    }
                    className={fieldClass(Boolean(errors.password), true)}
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
                <FieldError
                  id="password-error"
                  message={errors.password?.message}
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-[#204c3c]"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    {...register("confirmPassword")}
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    placeholder="Confirm your password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                      errors.confirmPassword
                        ? "confirmPassword-error"
                        : undefined
                    }
                    className={fieldClass(
                      Boolean(errors.confirmPassword),
                      true,
                    )}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((visible) => !visible)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmation password"
                        : "Show confirmation password"
                    }
                    aria-pressed={showConfirmPassword}
                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-[#4f7361] transition-colors hover:bg-[#edf5ee] hover:text-[#145844] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#145844]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-5" aria-hidden="true" />
                    ) : (
                      <Eye className="size-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <FieldError
                  id="confirmPassword-error"
                  message={errors.confirmPassword?.message}
                />
              </div>

              <Button
                type="submit"
                className="group h-12! w-full items-center! justify-center! gap-2! rounded-xl! bg-[#145844]! px-6! text-sm! font-semibold! text-white! shadow-lg shadow-emerald-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0f4635]! hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#145844]"
              >
                <UserPlus className="size-5" aria-hidden="true" />
                Sign Up
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-[#4a6659]">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="font-semibold text-[#1f7a5c] underline-offset-4 transition-colors hover:text-[#145844] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#145844]"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
