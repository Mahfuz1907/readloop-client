"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { GetBooksAPI } from "@/lib/Actions/Books";

type ShopBook = {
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

export default function BookCards() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();
  const [books, setBooks] = useState<ShopBook[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadBooks() {
      setIsLoading(true);

      try {
        const result = await GetBooksAPI(queryString);
        const list = Array.isArray(result) ? result : (result?.books ?? []);
        if (active) setBooks(list);
      } catch (error) {
        console.error("Failed to load books:", error);
        if (active) setBooks([]);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadBooks();
    return () => {
      active = false;
    };
  }, [queryString]);

  return (
    <section aria-label="Book catalogue" className="mt-8">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-bold text-[#10392c]">Browse books</h2>
        <span className="text-sm text-[#4a6659]">
          {books.length} {books.length === 1 ? "book" : "books"}
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {books.map((book: ShopBook) => (
          <article
            key={book._id}
            className="group overflow-hidden rounded-2xl border border-emerald-100 bg-white/90 shadow-sm ring-1 ring-white/70 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-950/10"
          >
            <div
              className="flex h-44 items-center justify-center bg-linear-to-br from-[#a7cfb4] to-[#3f7a5d] bg-cover bg-center"
              style={
                book.coverImage
                  ? {
                      backgroundImage: `linear-gradient(180deg, rgba(8, 43, 33, 0.05), rgba(8, 43, 33, 0.35)), url(${book.coverImage})`,
                    }
                  : undefined
              }
            >
              <BookOpen
                className="size-10 text-white/90 drop-shadow"
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col p-4">
              <span className="inline-flex w-fit rounded-full bg-emerald-100 px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-[#1f7a5c] uppercase">
                {book.category}
              </span>
              <h3 className="mt-3 truncate text-base font-bold text-[#10392c]">
                {book.title}
              </h3>
              <p className="mt-1 text-sm text-[#4a6659]">{book.author}</p>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5d776a]">
                {book.description}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-emerald-100 pt-3">
                <span className="font-bold text-[#145844]">৳{book.price}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ${
                    book.isPreOrder
                      ? "bg-[#e8f1e4] text-[#44703f]"
                      : book.stock > 0
                        ? "bg-emerald-100 text-[#1f7a5c]"
                        : "bg-red-50 text-red-600"
                  }`}
                >
                  {book.isPreOrder
                    ? "Pre-order"
                    : book.stock > 0
                      ? `${book.stock} in stock`
                      : "Out of stock"}
                </span>
              </div>

              <Button
                type="button"
                onClick={() => router.push(`/shop/books/${book._id}`)}
                className="mt-4 h-10! w-full! rounded-xl! bg-[#145844]! text-sm! font-semibold! text-white! shadow-md shadow-emerald-950/15 transition-colors hover:bg-[#0f4635]!"
              >
                View Details
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </article>
        ))}
      </div>

      {books.length === 0 && (
        <div className="rounded-2xl border border-emerald-100 bg-white/90 px-4 py-12 text-center text-sm text-[#4a6659] shadow-sm ring-1 ring-white/70">
          {isLoading
            ? "Loading books..."
            : "No books match these filters. Try adjusting them or resetting the search."}
        </div>
      )}
    </section>
  );
}
