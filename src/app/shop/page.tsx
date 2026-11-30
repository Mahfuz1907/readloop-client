import { Suspense } from "react";
import FilterBar from "@/components/FilterBar";
import BookCards from "./BookCards";
import UserCard from "./UserCard";

function ShopCatalogueFallback() {
  return (
    <>
      <div className="rounded-2xl border border-emerald-100 bg-white/90 p-5">
        <div className="h-28 animate-pulse rounded-xl bg-emerald-50" />
      </div>
      <div className="mt-8 rounded-2xl border border-emerald-100 bg-white/90 px-4 py-12 text-center text-sm text-[#4a6659] shadow-sm ring-1 ring-white/70">
        Loading books...
      </div>
    </>
  );
}

const ShopPage = () => {
  return (
    <div className="min-h-screen bg-[#f5f9f4] text-[#10392c]">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header>
          <p className="text-xs font-semibold tracking-[0.22em] text-emerald-800/70 uppercase">
            ReadLoop Bookstore
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#10392c]">
            Discover your next read
          </h1>
          <p className="mt-2 text-sm text-[#4a6659]">
            Browse the catalogue, filter by genre or price, and find a story
            worth keeping.
          </p>
        </header>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <Suspense fallback={<ShopCatalogueFallback />}>
              <FilterBar />
              <BookCards />
            </Suspense>
          </div>

          <aside className="min-w-0">
            <UserCard />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
