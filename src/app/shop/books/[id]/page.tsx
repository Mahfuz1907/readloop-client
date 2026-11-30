import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { notFound } from "next/navigation";
import { GetBookByIdAPI } from "@/lib/Actions/Books";
import BookPurchaseButton from "./BookPurchaseButton";

export type BookDetail = {
  _id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  stock: number;
  coverImage: string;
  description: string;
  isPreOrder: boolean;
};

function DetailsFallback() {
  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-2">
      <div className="min-h-80 animate-pulse rounded-2xl border border-emerald-100 bg-emerald-50" />
      <div className="space-y-4 py-4">
        <div className="h-5 w-24 animate-pulse rounded-full bg-emerald-50" />
        <div className="h-9 w-3/4 animate-pulse rounded-lg bg-emerald-50" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-emerald-50" />
        <div className="h-24 animate-pulse rounded-lg bg-emerald-50" />
      </div>
    </div>
  );
}

async function BookDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const raw = await GetBookByIdAPI(id);
  const book: BookDetail | null = Array.isArray(raw)
    ? (raw[0] ?? null)
    : (raw?.book ?? raw ?? null);

  if (!book || !book._id) notFound();

  const isAvailable = book.isPreOrder || book.stock > 0;

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-2">
      <div
        className="flex min-h-80 items-center justify-center overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-[#a7cfb4] to-[#3f7a5d] bg-cover bg-center shadow-lg shadow-emerald-950/10 sm:min-h-[420px]"
        style={
          book.coverImage
            ? {
                backgroundImage: `linear-gradient(180deg, rgba(8, 43, 33, 0.05), rgba(8, 43, 33, 0.4)), url(${book.coverImage})`,
              }
            : undefined
        }
      >
        <BookOpen
          className="size-16 text-white/90 drop-shadow"
          strokeWidth={1.3}
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col">
        <span className="inline-flex w-fit rounded-full bg-emerald-100 px-3 py-1 text-[0.7rem] font-bold tracking-wide text-[#1f7a5c] uppercase">
          {book.category}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#10392c] sm:text-4xl">
          {book.title}
        </h1>
        <p className="mt-2 text-base text-[#4a6659]">by {book.author}</p>

        <p className="mt-5 text-3xl font-bold text-[#145844]">৳{book.price}</p>

        <span
          className={`mt-3 inline-flex w-fit rounded-full px-3 py-1 text-sm font-semibold ${
            book.isPreOrder
              ? "bg-[#e8f1e4] text-[#44703f]"
              : book.stock > 0
                ? "bg-emerald-100 text-[#1f7a5c]"
                : "bg-red-50 text-red-600"
          }`}
        >
          {book.isPreOrder
            ? "Available for pre-order"
            : book.stock > 0
              ? `${book.stock} in stock`
              : "Out of stock"}
        </span>

        <div className="mt-6 border-t border-emerald-100 pt-6">
          <h2 className="text-sm font-bold tracking-wide text-[#204c3c] uppercase">
            Description
          </h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-[#4a6659]">
            {book.description || "No description available for this book."}
          </p>
        </div>

        <div className="mt-8">
          <BookPurchaseButton book={book} isAvailable={isAvailable} />
        </div>
      </div>
    </div>
  );
}

export default function BookDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="min-h-screen bg-[#f5f9f4] text-[#10392c]">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#174f3d] transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Shop
        </Link>

        <Suspense fallback={<DetailsFallback />}>
          <BookDetailsContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
