"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RotateCcw, Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const categories = [
  "Fiction",
  "Non-Fiction",
  "Sci-Fi",
  "Academic",
  "Mystery",
  "Romance",
  "Biography",
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Low to High" },
  { value: "price_desc", label: "High to Low" },
];

const labelClass = "mb-1.5 block text-xs font-semibold text-[#204c3c]";
const controlClass =
  "h-11! rounded-xl! border-[#b7cdbd]! bg-white/80! text-sm! text-[#10392c]! placeholder:text-[#7c9486] focus-visible:border-[#2f7758]! focus-visible:ring-[#2f7758]/20!";

export default function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "all";
  const minPrice = searchParams.get("minPrice") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";
  const sort = searchParams.get("sort") ?? "newest";

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    const isDefault =
      value === "" ||
      (key === "category" && value === "all") ||
      (key === "sort" && value === "newest");

    if (isDefault) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  function handleReset() {
    router.replace(pathname, { scroll: false });
  }

  return (
    <div className="rounded-2xl border border-emerald-100 bg-white/90 p-4 shadow-sm ring-1 ring-white/70 sm:p-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="sm:col-span-2 lg:col-span-4">
          <label htmlFor="filter-search" className={labelClass}>
            Search books
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#5f8471]"
              aria-hidden="true"
            />
            <Input
              id="filter-search"
              type="search"
              value={search}
              onChange={(event) => updateParam("search", event.target.value)}
              placeholder="Title, author, or description"
              className={`${controlClass} pl-9!`}
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="filter-category" className={labelClass}>
            Category
          </label>
          <Select
            value={category}
            onValueChange={(value) => updateParam("category", value ?? "all")}
          >
            <SelectTrigger
              id="filter-category"
              className={`${controlClass} w-full!`}
            >
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {categories.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="lg:col-span-1">
          <label htmlFor="filter-min-price" className={labelClass}>
            Min ৳
          </label>
          <Input
            id="filter-min-price"
            type="number"
            min="0"
            value={minPrice}
            onChange={(event) => updateParam("minPrice", event.target.value)}
            placeholder="0"
            className={controlClass}
          />
        </div>

        <div className="lg:col-span-1">
          <label htmlFor="filter-max-price" className={labelClass}>
            Max ৳
          </label>
          <Input
            id="filter-max-price"
            type="number"
            min="0"
            value={maxPrice}
            onChange={(event) => updateParam("maxPrice", event.target.value)}
            placeholder="Any"
            className={controlClass}
          />
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="filter-sort" className={labelClass}>
            Sort by
          </label>
          <Select
            value={sort}
            onValueChange={(value) => updateParam("sort", value ?? "newest")}
          >
            <SelectTrigger
              id="filter-sort"
              className={`${controlClass} w-full!`}
            >
              <SelectValue placeholder="Newest First" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex lg:col-span-2 lg:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="h-11! w-full! rounded-xl! border-[#9db9a7]! bg-white/70! px-4! text-sm! font-semibold! text-[#174f3d]! transition-colors hover:bg-white! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}
