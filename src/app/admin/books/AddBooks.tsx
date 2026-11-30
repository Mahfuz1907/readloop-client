"use client";

import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import * as React from "react";
import { toast, Toaster } from "sonner";
import { AddBookAPI } from "@/lib/Actions/Books";
import { useRouter } from "next/navigation";

export type BookFormData = {
  title: string;
  author: string;
  price: number;
  category: string;
  stock: number;
  coverImage: string;
  description: string;
  isPreOrder: boolean;
};

const categories = [
  "Fiction",
  "Non-Fiction",
  "Sci-Fi",
  "Academic",
  "Mystery",
  "Romance",
  "Biography",
];

const labelClass = "mb-1.5 block text-sm font-semibold text-[#204c3c]";
const inputClass =
  "h-11 w-full rounded-xl border border-[#b7cdbd] bg-white/80 px-3.5 text-sm text-[#10392c] outline-none transition-colors placeholder:text-[#7c9486] focus:border-[#2f7758] focus:ring-4 focus:ring-[#2f7758]/15";

function AddBooks() {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    if (!dialogOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setDialogOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [dialogOpen]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const book: BookFormData = {
      title: String(formData.get("title") ?? "").trim(),
      author: String(formData.get("author") ?? "").trim(),
      price: Number(formData.get("price") ?? 0),
      category: String(formData.get("category") ?? ""),
      stock: Number(formData.get("stock") ?? 0),
      coverImage: String(formData.get("coverImage") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
      isPreOrder: formData.has("isPreOrder"),
    };

    console.log("Book data:", book);

    const result = await AddBookAPI(book);
    console.log(result);

    if (result.ok || result.success || result.acknowledged) {
      toast.success("Book added successfully", {
        description: `${book.title} has been added to the bookstore.`,
      });
      router.refresh();
    } else {
      toast.error("Book add failed", {
        description: `${book.title} has not been added to the bookstore.`,
      });
    }

    setDialogOpen(false);
  }
  return (
    <>
      <Toaster position="top-center" richColors closeButton />
      <Button
        type="button"
        onClick={() => setDialogOpen(true)}
        className="group h-11! items-center! gap-2! rounded-xl! bg-[#145844]! px-5! text-sm! font-semibold! text-white! shadow-md shadow-emerald-950/15 transition-colors hover:bg-[#0f4635]! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
      >
        <Plus className="size-4" aria-hidden="true" />
        Add Book
      </Button>

      {dialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#082b21]/55 p-4 backdrop-blur-sm sm:items-center"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialogOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-book-title"
            className="my-4 w-full max-w-2xl rounded-2xl border border-white/70 bg-white/95 p-6 shadow-2xl shadow-emerald-950/25 ring-1 ring-white/60 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-emerald-800/70 uppercase">
                  New title
                </p>
                <h2
                  id="add-book-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-[#10392c]"
                >
                  Add Book
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                aria-label="Close add book dialog"
                className="flex size-9 items-center justify-center rounded-lg text-[#4a6659] transition-colors hover:bg-emerald-50 hover:text-[#145844] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="title" className={labelClass}>
                    Book Title
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    required
                    autoFocus
                    placeholder="e.g. The Quiet Garden"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="author" className={labelClass}>
                    Author Name
                  </label>
                  <input
                    id="author"
                    name="author"
                    type="text"
                    required
                    placeholder="e.g. Maya Rahman"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="price" className={labelClass}>
                    Price in BDT
                  </label>
                  <input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    required
                    placeholder="450"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="category" className={labelClass}>
                    Category / Genre
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select a category
                    </option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="stock" className={labelClass}>
                    Stock Quantity
                  </label>
                  <input
                    id="stock"
                    name="stock"
                    type="number"
                    min="0"
                    required
                    placeholder="24"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="coverImage" className={labelClass}>
                    Cover Image URL
                  </label>
                  <input
                    id="coverImage"
                    name="coverImage"
                    type="text"
                    placeholder="https://example.com/cover.jpg"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="description" className={labelClass}>
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  placeholder="Write a short description of the book..."
                  className="w-full rounded-xl border border-[#b7cdbd] bg-white/80 px-3.5 py-2.5 text-sm text-[#10392c] outline-none transition-colors placeholder:text-[#7c9486] focus:border-[#2f7758] focus:ring-4 focus:ring-[#2f7758]/15"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#3f5d51]">
                <input
                  id="isPreOrder"
                  name="isPreOrder"
                  type="checkbox"
                  className="size-4 rounded border-[#9db9a7] accent-[#145844] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
                />
                Is Pre-Order?
              </label>

              <div className="flex flex-col-reverse gap-2 border-t border-emerald-100 pt-5 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  onClick={() => setDialogOpen(false)}
                  variant="outline"
                  className="h-11! rounded-xl! border-[#9db9a7]! bg-white/70! px-5! text-sm! font-semibold! text-[#174f3d]! transition-colors hover:bg-white! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="h-11! rounded-xl! bg-[#145844]! px-5! text-sm! font-semibold! text-white! shadow-md shadow-emerald-950/15 transition-colors hover:bg-[#0f4635]! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
                >
                  Add Book
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AddBooks;
