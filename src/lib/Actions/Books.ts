import { BookFormData } from "@/app/admin/books/AddBooks";
import { BookTypes } from "@/app/admin/books/page";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// Add Book
export const AddBookAPI = async (data: BookFormData) => {
  const res = await fetch(`${BASE_URL}/add-book`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  return result;
};

// Get Books
export const GetBooksAPI = async (query = "") => {
  const cleanQuery = query.startsWith("?") ? query.slice(1) : query;
  const url = cleanQuery
    ? `${BASE_URL}/books?${cleanQuery}`
    : `${BASE_URL}/books`;
  const res = await fetch(url);
  const result = await res.json();
  return result;
};

// Edit Book
export const EditBookAPI = async (id: string, data: BookTypes) => {
  const res = await fetch(`${BASE_URL}/edit-book/${id}`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  return result;
};

// Delete Book
export const DeleteBookAPI = async (id: string) => {
  const res = await fetch(`${BASE_URL}/delete-book/${id}`, {
    method: "DELETE",
  });

  const result = await res.json();
  return result;
};

// Get Single Book
export const GetBookByIdAPI = async (id: string) => {
  const res = await fetch(`${BASE_URL}/books/${id}`);
  if (!res.ok) return null;
  const result = await res.json();
  return result;
};
