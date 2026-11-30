"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Pencil, Trash, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { BookTypes } from "./page";
import { DeleteBookAPI, EditBookAPI } from "@/lib/Actions/Books";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type BookActionsProps = {
  book: BookTypes;
  onDeleted?: (id: string) => void;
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

export default function BookActions({ book, onDeleted }: BookActionsProps) {
  const [editingBook, setEditingBook] = useState<BookTypes | null>(null);
  const [deletingBook, setDeletingBook] = useState<BookTypes | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const isEditOpen = editingBook !== null;
  const router = useRouter();

  useEffect(() => {
    if (!isEditOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setEditingBook(null);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isEditOpen]);

  function handleEdit(selectedBook: BookTypes) {
    setEditingBook({ ...selectedBook });
  }

  function updateField<K extends keyof BookTypes>(
    field: K,
    value: BookTypes[K],
  ) {
    setEditingBook((current) =>
      current ? { ...current, [field]: value } : current,
    );
  }

  async function handleEditSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingBook) return;

    console.log("Updated book:", editingBook);
    setEditingBook(null);

    const result = await EditBookAPI(book._id, editingBook);

    if (result.ok || result.success || result.acknowledged) {
      toast.success("Book updated successfully", {
        description: `${book.title} has been updated.`,
      });
      router.refresh();
    } else {
      toast.error("Book update failed", {
        description: `${book.title} has not been updated.`,
      });
    }
  }

  async function handleDelete() {
    if (!deletingBook) return;

    const bookToDelete = deletingBook;
    console.log("Deleting book:", bookToDelete);
    setIsDeleting(true);

    try {
      const result = await DeleteBookAPI(bookToDelete._id);

      if (result?.ok || result?.success || result?.acknowledged) {
        toast.success("Book deleted successfully", {
          description: `${bookToDelete.title} has been removed.`,
        });
        onDeleted?.(bookToDelete._id);
        setDeletingBook(null);
      } else {
        toast.error("Book deletion failed", {
          description: `${bookToDelete.title} could not be deleted.`,
        });
      }
    } catch (error) {
      console.error("Failed to delete book:", error);
      toast.error("Book deletion failed", {
        description: "Please try again.",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <div className="flex items-center justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => handleEdit(book)}
          aria-label={`Edit ${book.title}`}
          className="h-9! rounded-lg! border-[#9db9a7]! bg-white/70! px-3! text-xs! font-semibold! text-[#174f3d]! transition-colors hover:bg-white! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
        >
          <Pencil className="size-3.5" aria-hidden="true" />
          Edit
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => setDeletingBook(book)}
          aria-label={`Delete ${book.title}`}
          className="h-9! rounded-lg! border-red-200! bg-white/70! px-3! text-xs! font-semibold! text-red-600! transition-colors hover:bg-red-50! hover:text-red-700! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
          <Trash className="size-3.5" aria-hidden="true" />
          Delete
        </Button>
      </div>

      {editingBook && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#082b21]/55 p-4 backdrop-blur-sm sm:items-center"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setEditingBook(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-book-title"
            className="my-4 w-full max-w-2xl rounded-2xl border border-white/70 bg-white/95 p-6 shadow-2xl shadow-emerald-950/25 ring-1 ring-white/60 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-emerald-800/70 uppercase">
                  Update title
                </p>
                <h2
                  id="edit-book-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-[#10392c]"
                >
                  Edit Book
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingBook(null)}
                aria-label="Close edit book dialog"
                className="flex size-9 items-center justify-center rounded-lg text-[#4a6659] transition-colors hover:bg-emerald-50 hover:text-[#145844] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="edit-title" className={labelClass}>
                    Book Title
                  </label>
                  <input
                    id="edit-title"
                    name="title"
                    type="text"
                    required
                    autoFocus
                    value={editingBook.title}
                    onChange={(event) =>
                      updateField("title", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="edit-author" className={labelClass}>
                    Author Name
                  </label>
                  <input
                    id="edit-author"
                    name="author"
                    type="text"
                    required
                    value={editingBook.author}
                    onChange={(event) =>
                      updateField("author", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="edit-price" className={labelClass}>
                    Price in BDT
                  </label>
                  <input
                    id="edit-price"
                    name="price"
                    type="number"
                    min="0"
                    required
                    value={editingBook.price}
                    onChange={(event) =>
                      updateField("price", Number(event.target.value))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="edit-category" className={labelClass}>
                    Category / Genre
                  </label>
                  <select
                    id="edit-category"
                    name="category"
                    required
                    value={editingBook.category}
                    onChange={(event) =>
                      updateField("category", event.target.value)
                    }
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
                  <label htmlFor="edit-stock" className={labelClass}>
                    Stock Quantity
                  </label>
                  <input
                    id="edit-stock"
                    name="stock"
                    type="number"
                    min="0"
                    required
                    value={editingBook.stock}
                    onChange={(event) =>
                      updateField("stock", Number(event.target.value))
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="edit-coverImage" className={labelClass}>
                    Cover Image URL
                  </label>
                  <input
                    id="edit-coverImage"
                    name="coverImage"
                    type="text"
                    value={editingBook.coverImage}
                    onChange={(event) =>
                      updateField("coverImage", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-description" className={labelClass}>
                  Description
                </label>
                <textarea
                  id="edit-description"
                  name="description"
                  rows={4}
                  value={editingBook.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  className="w-full rounded-xl border border-[#b7cdbd] bg-white/80 px-3.5 py-2.5 text-sm text-[#10392c] outline-none transition-colors placeholder:text-[#7c9486] focus:border-[#2f7758] focus:ring-4 focus:ring-[#2f7758]/15"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-emerald-100 pt-5 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  onClick={() => setEditingBook(null)}
                  variant="outline"
                  className="h-11! rounded-xl! border-[#9db9a7]! bg-white/70! px-5! text-sm! font-semibold! text-[#174f3d]! transition-colors hover:bg-white! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="h-11! rounded-xl! bg-[#145844]! px-5! text-sm! font-semibold! text-white! shadow-md shadow-emerald-950/15 transition-colors hover:bg-[#0f4635]! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AlertDialog
        open={deletingBook !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingBook(null);
        }}
      >
        <AlertDialogContent className="border border-emerald-100 bg-white/95 shadow-2xl shadow-emerald-950/25">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-red-50 text-red-600">
              <Trash className="size-5" aria-hidden="true" />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete book</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#10392c]">
                {deletingBook?.title}
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-red-600! text-white! hover:bg-red-700! focus-visible:outline-red-500"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
