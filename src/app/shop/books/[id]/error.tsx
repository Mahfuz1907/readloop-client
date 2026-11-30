"use client";

import { Button } from "@/components/ui/button";
import { RotateCcw, TriangleAlert } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  console.error(error);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f5f9f4] px-4 text-[#10392c]">
      <div className="w-full max-w-md rounded-2xl border border-emerald-100 bg-white/90 p-8 text-center shadow-lg shadow-emerald-950/10 ring-1 ring-white/70">
        <div className="mx-auto flex size-14 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <TriangleAlert className="size-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-bold">Couldn’t load this book</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4a6659]">
          Something went wrong while fetching the details. Please try again.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button
            type="button"
            onClick={retry}
            className="h-11! rounded-xl! bg-[#145844]! px-5! text-sm! font-semibold! text-white! transition-colors hover:bg-[#0f4635]!"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Try again
          </Button>
          <Button
            type="button"
            variant="outline"
            render={<Link href="/shop" />}
            className="h-11! rounded-xl! border-[#9db9a7]! bg-white/70! px-5! text-sm! font-semibold! text-[#174f3d]! transition-colors hover:bg-white!"
          >
            Back to Shop
          </Button>
        </div>
      </div>
    </div>
  );
}
