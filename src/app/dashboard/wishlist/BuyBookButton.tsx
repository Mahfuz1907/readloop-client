"use client";

import { CreditCard } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { GetEachCartItemAPI } from "@/lib/Actions/Cart";
import type { CartBookType } from "./page";

type BuyBookButtonProps = {
  book: CartBookType;
};

export default function BuyBookButton({ book }: BuyBookButtonProps) {
  async function handleClick() {
    try {
      const id = book._id;

      if (!id) {
        throw new Error("No cart item id is attached to this book.");
      }

      console.log("Book data:", book);

      toast.success("Book data logged", {
        description: `${book.title} • ${id}`,
      });
    } catch (error) {
      console.error("Failed to load book data:", error);
      toast.error("Could not load book data", {
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <Button
      type="button"
      onClick={handleClick}
      variant="outline"
      className="mt-4! h-10! w-full! rounded-xl! border-[#9db9a7]! bg-white/70! text-sm! font-semibold! text-[#174f3d]! transition-colors hover:bg-white!"
    >
      <CreditCard className="size-4" aria-hidden="true" />
      Buy this book
    </Button>
  );
}
