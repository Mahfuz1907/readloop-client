"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { GetSessionFromClient } from "@/lib/GetSession/GetSessionFromClient";
import { CalendarClock, Check, ShoppingCart } from "lucide-react";
import { toast, Toaster } from "sonner";
import type { BookDetail } from "./page";
import { AddBookToCartAPI, GetBooksByReaderAPI } from "@/lib/Actions/Cart";

type BookPurchaseButtonProps = {
  book: BookDetail;
  isAvailable: boolean;
};

export interface PurchaseType {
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

export default function BookPurchaseButton({
  book,
  isAvailable,
}: BookPurchaseButtonProps) {
  const session = GetSessionFromClient();
  const user = session?.user;
  const readerEmail = user?.email;
  const isPreOrder = book.isPreOrder;
  const router = useRouter();
  const [isInCart, setIsInCart] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    async function checkCart() {
      setIsInCart(false);

      const email = readerEmail;
      if (!email) return;

      try {
        const result = await GetBooksByReaderAPI(email);
        const cartBooks: Array<{ bookId?: string }> = Array.isArray(result)
          ? result
          : (result?.books ?? result?.cart ?? []);

        if (!isCancelled) {
          setIsInCart(cartBooks.some((item) => item?.bookId === book._id));
        }
      } catch (error) {
        console.error("Failed to check cart:", error);
      }
    }

    void checkCart();

    return () => {
      isCancelled = true;
    };
  }, [readerEmail, book._id]);

  async function handleClick() {
    try {
      if (!isAvailable) {
        throw new Error("This book is currently unavailable.");
      }

      if (isInCart) return;

      if (!user) {
        throw new Error("Please sign in to add books to your cart.");
      }

      const { name: userName, email: userEmail } = user;
      const { _id: bookId, ...restBook } = book;
      const purchase = { ...restBook, bookId, userName, userEmail };
      console.log(isPreOrder ? "Pre-order book:" : "Add to cart:", purchase);

      const result = await AddBookToCartAPI(purchase);
      if (result.ok || result.success || result.acknowledged) {
        setIsInCart(true);
        toast.success(isPreOrder ? "Pre-order placed" : "Added to cart", {
          description: `${book.title} • ৳${book.price}`,
        });
        router.push("/dashboard/wishlist");
      } else {
        toast.error(isPreOrder ? "Pre-order failed" : "Failed to add to cart", {
          description: "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      console.error("Failed to add book:", error);
      toast.error(isPreOrder ? "Pre-order failed" : "Failed to add to cart", {
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <>
      <Toaster position="top-center" richColors closeButton />
      <Button
        type="button"
        onClick={handleClick}
        disabled={!isAvailable || isInCart}
        className="h-12! w-full! rounded-xl! bg-[#145844]! text-sm! font-semibold! text-white! shadow-md shadow-emerald-950/15 transition-colors hover:bg-[#0f4635]! disabled:cursor-not-allowed! disabled:opacity-50!"
      >
        {isInCart ? (
          <Check className="size-4" aria-hidden="true" />
        ) : isPreOrder ? (
          <CalendarClock className="size-4" aria-hidden="true" />
        ) : (
          <ShoppingCart className="size-4" aria-hidden="true" />
        )}
        {isInCart
          ? "Added to Cart"
          : isPreOrder
            ? "Pre-Order"
            : "Add to Cart"}
      </Button>
    </>
  );
}
