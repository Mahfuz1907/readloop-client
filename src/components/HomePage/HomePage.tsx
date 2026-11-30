"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, LogIn } from "lucide-react";
import { useEffect, useState } from "react";
import { GetSessionFromClient } from "@/lib/GetSession/GetSessionFromClient";

type HomePageProps = {
  isAuthenticated?: boolean;
};

const AUTH_STORAGE_KEYS = [
  "isAuthenticated",
  "authToken",
  "accessToken",
  "token",
];

function hasStoredSession() {
  try {
    return AUTH_STORAGE_KEYS.some((key) => {
      const value = window.localStorage.getItem(key);
      return value !== null && value !== "false";
    });
  } catch {
    return false;
  }
}

const GetAuthentication = () => {
  const session = GetSessionFromClient();
  const user = session?.user;
  if (user) return true;
  return false;
};

const HomePage = ({ isAuthenticated = false }: HomePageProps) => {
  const [hasSession, setHasSession] = useState(false);
  isAuthenticated = GetAuthentication();

  useEffect(() => {
    const syncSession = () => setHasSession(hasStoredSession());

    syncSession();
    window.addEventListener("storage", syncSession);

    return () => window.removeEventListener("storage", syncSession);
  }, []);

  const signedIn = isAuthenticated || hasSession;

  return (
    <section
      className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-16 sm:px-10"
      aria-labelledby="homepage-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(135deg, #f3f8f0 0%, #c6ddc9 42%, #12392e 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 -z-10 size-136 rounded-full bg-[#e3f2dd]/80 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 -bottom-48 -z-10 size-160 rounded-full bg-[#082b21]/70 blur-[140px]"
      />

      <div className="relative w-full max-w-4xl rounded-[2.5rem] border border-white/60 bg-white/85 px-6 py-14 text-center shadow-[0_28px_90px_rgba(8,45,34,0.28)] ring-1 ring-white/40 backdrop-blur-xl sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="mx-auto mb-8 flex size-16 items-center justify-center rounded-2xl text-white shadow-lg shadow-emerald-950/25"
          style={{
            background: "linear-gradient(135deg, #5f9e74 0%, #145844 100%)",
          }}
        >
          <BookOpen className="size-8" strokeWidth={1.8} />
        </div>

        <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-emerald-800/80 uppercase">
          The ReadLoop Bookstore
        </p>

        <h1
          id="homepage-heading"
          className="text-balance text-5xl leading-[1.05] font-bold tracking-tight text-[#10392c] sm:text-6xl lg:text-7xl"
        >
          Welcome to{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(120deg, #1f7a5c 0%, #4f8f63 55%, #12392e 100%)",
            }}
          >
            ReadLoop
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-[#3f5d51] sm:text-xl">
          Discover your next favorite book and buy it directly from the
          bookstore. No noise, no middlemen—just great stories, ready for your
          shelf.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/shop"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#145844] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0f4635] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#145844] sm:w-auto"
          >
            Get Started
            <ArrowRight
              className="size-5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          {!signedIn && (
            <Link
              href="/signin"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#9db9a7] bg-white/70 px-8 py-4 text-base font-semibold text-[#174f3d] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#145844] sm:w-auto"
            >
              <LogIn className="size-5" aria-hidden="true" />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomePage;
