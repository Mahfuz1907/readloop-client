import Link from "next/link";
import { ArrowLeft, BookX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f5f9f4] px-4 text-[#10392c]">
      <div className="w-full max-w-md rounded-2xl border border-emerald-100 bg-white/90 p-8 text-center shadow-lg shadow-emerald-950/10 ring-1 ring-white/70">
        <div className="mx-auto flex size-14 items-center justify-center rounded-xl bg-emerald-100 text-[#1f7a5c]">
          <BookX className="size-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-bold">Book not found</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4a6659]">
          This book may have been removed, or the link is incorrect.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#145844] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4635] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Shop
        </Link>
      </div>
    </div>
  );
}
