import { Suspense } from "react";
import AddBooks from "./AddBooks";
import BooksTable from "./BooksTable";
import FilterBar from "./FilterBar";

export interface BookTypes {
  _id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  stock: number;
  coverImage: string;
  description: string;
  isPreOrder: boolean;
}

function BooksSectionFallback() {
  return (
    <>
      <div className="mt-6 h-28 rounded-2xl border border-emerald-100 bg-white/90" />
      <div className="mt-8 rounded-2xl border border-emerald-100 bg-white/90 p-10 text-center text-sm text-[#4a6659] shadow-sm ring-1 ring-white/70">
        Loading books...
      </div>
    </>
  );
}

export default function BooksPage() {
  return (
    <>
      <section aria-labelledby="manage-books-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-emerald-800/70 uppercase">
              Admin / Books
            </p>
            <h1
              id="manage-books-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#10392c]"
            >
              Manage Books
            </h1>
            <p className="mt-2 text-sm text-[#4a6659]">
              Add new titles and keep your bookstore catalogue up to date.
            </p>
          </div>

          <AddBooks />
        </div>

        <Suspense fallback={<BooksSectionFallback />}>
          <div className="mt-6">
            <FilterBar />
          </div>
          <BooksTable />
        </Suspense>
      </section>
    </>
  );
}
