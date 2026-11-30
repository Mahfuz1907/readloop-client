// @flow strict

import { Suspense } from "react";
import Link from "next/link";
import { BookOpen, ShoppingCart, UserRound } from "lucide-react";
import { Toaster } from "sonner";
import { GetBooksByReaderAPI } from "@/lib/Actions/Cart";
import { GetSessionFromServer } from "@/lib/GetSession/GetSessionFromServer";
import * as React from "react";
import BuyBookButton from "./BuyBookButton";

export interface CartBookType {
  _id: string;
  bookId: string;
  userName: string;
  userEmail: string;
  title: string;
  author: string;
  price: number;
  category: string;
  stock: number;
  coverImage: string;
  description: string;
  isPreOrder: boolean;
}

function WishlistFallback() {
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="h-80 animate-pulse rounded-2xl border border-emerald-100 bg-emerald-50"
        />
      ))}
    </div>
  );
}

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((part) => part.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase() || "R"
  );
}

async function WishlistContent() {
  const session = await GetSessionFromServer();
  const user = session?.user;

  let books: CartBookType[] = [];
  let hasError = false;

  try {
    const result = await GetBooksByReaderAPI(user?.email as string);
    books = Array.isArray(result)
      ? result
      : (result?.books ?? result?.cart ?? []);
  } catch (error) {
    console.error("Failed to load cart books:", error);
    hasError = true;
  }

  const total = books.reduce((sum, book) => sum + Number(book.price || 0), 0);
  const displayName = user?.name || books[0]?.userName || "Reader";
  const displayEmail = user?.email || books[0]?.userEmail || "";

  return (
    <>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-labelledby="cart-heading">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-[0.22em] text-emerald-800/70 uppercase">
              My Account / Cart
            </p>
            <h1
              id="cart-heading"
              className="text-3xl font-bold tracking-tight text-[#10392c]"
            >
              My Cart
            </h1>
            <p className="text-sm text-[#4a6659]">
              Books you’ve added to your reading list.
            </p>
          </div>

          {hasError ? (
            <div className="mt-8 rounded-2xl border border-red-100 bg-red-50/70 px-4 py-12 text-center text-sm text-red-700">
              We couldn’t load your cart. Please try again later.
            </div>
          ) : books.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-emerald-100 bg-white/90 px-4 py-12 text-center shadow-sm ring-1 ring-white/70">
              <div className="mx-auto flex size-14 items-center justify-center rounded-xl bg-emerald-100 text-[#1f7a5c]">
                <ShoppingCart className="size-7" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#10392c]">
                Your cart is empty
              </h2>
              <p className="mt-1 text-sm text-[#4a6659]">
                Browse the shop and add a book to get started.
              </p>
              <Link
                href="/shop"
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#145844] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4635] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
              >
                Browse books
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {books.map((book: CartBookType) => (
                <article
                  key={book._id}
                  className="overflow-hidden rounded-2xl border border-emerald-100 bg-white/90 shadow-sm ring-1 ring-white/70"
                >
                  <div
                    className="flex h-40 items-center justify-center bg-gradient-to-br from-[#a7cfb4] to-[#3f7a5d] bg-cover bg-center"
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
                    <h2 className="mt-3 truncate text-base font-bold text-[#10392c]">
                      {book.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#4a6659]">
                      {book.author}
                    </p>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5d776a]">
                      {book.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-emerald-100 pt-3">
                      <span className="font-bold text-[#145844]">
                        ৳{book.price}
                      </span>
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

                    <BuyBookButton book={book} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-emerald-100 bg-white/90 p-5 shadow-sm ring-1 ring-white/70">
            <p className="text-xs font-semibold tracking-[0.22em] text-emerald-800/70 uppercase">
              Cart owner
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div
                className="flex size-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-md shadow-emerald-950/20"
                style={{
                  background: "linear-gradient(135deg, #5f9e74 0%, #145844 100%)",
                }}
                aria-hidden="true"
              >
                {user ? getInitials(displayName) : <UserRound className="size-6" />}
              </div>
              <div className="min-w-0">
                <h2 className="truncate font-bold text-[#10392c]">
                  {displayName}
                </h2>
                <p className="truncate text-sm text-[#4a6659]">
                  {displayEmail || "No email on file"}
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-3 border-t border-emerald-100 pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#4a6659]">Books in cart</dt>
                <dd className="font-semibold text-[#10392c]">{books.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#4a6659]">Total</dt>
                <dd className="font-bold text-[#145844]">৳{total}</dd>
              </div>
              {user?.role && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#4a6659]">Role</dt>
                  <dd className="font-semibold text-[#10392c] capitalize">
                    {String(user.role)}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </aside>
      </div>
    </>
  );
}

async function WishListPage() {
  return (
    <div className="text-[#10392c]">
      <Toaster position="top-center" richColors closeButton />
      <Suspense fallback={<WishlistFallback />}>
        <WishlistContent />
      </Suspense>
    </div>
  );
}

export default WishListPage;
