import type { PurchaseType } from "@/app/shop/books/[id]/BookPurchaseButton";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// Add Book to Cart
export const AddBookToCartAPI = async (data: PurchaseType) => {
  const res = await fetch(`${BASE_URL}/add-cart`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return result;
};

// Get Books By Each Reader
export const GetBooksByReaderAPI = async (email: string) => {
  const res = await fetch(`${BASE_URL}/carts/${email}`);
  const result = await res.json();
  return result;
};

// Get Each Cart Item
export const GetEachCartItemAPI = async (id: string) => {
  const res = await fetch(`${BASE_URL}/carts/id/${id}`);
  const result = await res.json();
  return result;
};
