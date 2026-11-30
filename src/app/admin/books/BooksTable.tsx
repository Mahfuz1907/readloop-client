"use client";

import { BookOpen } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { GetBooksAPI } from "@/lib/Actions/Books";
import BookActions from "./BookActions";
import type { BookTypes } from "./page";

export default function BooksTable() {
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();
  const [books, setBooks] = useState<BookTypes[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadBooks() {
      setIsLoading(true);

      try {
        const result = await GetBooksAPI(queryString);
        const list = Array.isArray(result)
          ? result
          : (result?.books ?? []);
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

  function handleBookDeleted(id: string) {
    setBooks((current) => current.filter((book) => book._id !== id));
  }

  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border border-emerald-100 bg-white/90 shadow-sm ring-1 ring-white/70">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <thead className="bg-emerald-50/80 text-[0.65rem] font-bold tracking-[0.14em] text-emerald-800/70 uppercase">
          <tr>
            <th scope="col" className="px-4 py-3 font-bold">
              Book
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Author
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Category
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Price
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Stock
            </th>
            <th scope="col" className="px-4 py-3 text-right font-bold">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-emerald-100">
          {books.map((book: BookTypes, index: number) => (
            <tr
              key={`${book.title}-${index}`}
              className="transition-colors hover:bg-emerald-50/50"
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#a7cfb4] to-[#3f7a5d] bg-cover bg-center"
                    style={
                      book.coverImage
                        ? { backgroundImage: `url(${book.coverImage})` }
                        : undefined
                    }
                  >
                    <BookOpen
                      className="size-5 text-white/90 drop-shadow"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="font-semibold text-[#10392c]">
                    {book.title}
                  </span>
                </div>
              </td>
              <td className="px-4 py-3 text-[#4a6659]">{book.author}</td>
              <td className="px-4 py-3">
                <span className="inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-[#1f7a5c] uppercase">
                  {book.category}
                </span>
              </td>
              <td className="px-4 py-3 font-semibold text-[#145844]">
                ৳{book.price}
              </td>
              <td className="px-4 py-3">
                <span
                  className={
                    book.stock > 0 ? "text-[#4a6659]" : "text-red-600"
                  }
                >
                  {book.stock > 0
                    ? `${book.stock} in stock`
                    : "Out of stock"}
                </span>
              </td>
              <td className="px-4 py-3">
                <BookActions book={book} onDeleted={handleBookDeleted} />
              </td>
            </tr>
          ))}
          {books.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="px-4 py-10 text-center text-sm text-[#4a6659]"
              >
                {isLoading
                  ? "Loading books..."
                  : "No books found. Try adjusting the filters or add your first book."}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
