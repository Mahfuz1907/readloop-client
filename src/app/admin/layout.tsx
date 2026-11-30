"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, LogOut, Menu, Store, X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { signOut } from "@/lib/auth-client";
import { toast } from "sonner";

const navLinks = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/books", label: "Books" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/categories", label: "Categories" },
];

const authStorageKeys = [
  "isAuthenticated",
  "authToken",
  "accessToken",
  "token",
  "user",
  "authUser",
  "currentUser",
  "userName",
  "name",
  "role",
  "userRole",
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href: string) {
    return href === "/admin" ? pathname === href : pathname.startsWith(href);
  }

  async function handleSignOut() {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });

    setMenuOpen(false);
    toast.success("Sign out successfull", {
      description: `User signed out successfully.`,
    });
    router.push("/signin");
  }

  return (
    <div className="min-h-screen bg-[#f5f9f4] text-[#10392c]">
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span
              className="flex size-9 items-center justify-center rounded-lg text-white shadow-md shadow-emerald-950/20"
              style={{
                background: "linear-gradient(135deg, #5f9e74 0%, #145844 100%)",
              }}
            >
              <BookOpen
                className="size-5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </span>
            <span className="text-lg font-bold tracking-tight">ReadLoop</span>
            <span className="rounded-full bg-[#145844] px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-white uppercase">
              Admin
            </span>
          </Link>

          <nav
            aria-label="Admin navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(href)
                    ? "bg-emerald-100 text-[#145844]"
                    : "text-[#4a6659] hover:bg-emerald-50 hover:text-[#145844]"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center justify-end gap-2 md:flex">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg border border-[#9db9a7] bg-white/70 px-3 py-2 text-sm font-semibold text-[#174f3d] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
            >
              <Store className="size-4" aria-hidden="true" />
              View Shop
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg bg-[#145844] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0f4635] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sign Out
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close admin menu" : "Open admin menu"}
            aria-expanded={menuOpen}
            className="flex size-10 items-center justify-center rounded-lg border border-[#9db9a7] bg-white/70 text-[#174f3d] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844] md:hidden"
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-emerald-100 bg-white/95 md:hidden">
            <nav
              aria-label="Admin navigation mobile"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6"
            >
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive(href)
                      ? "bg-emerald-100 text-[#145844]"
                      : "text-[#4a6659] hover:bg-emerald-50 hover:text-[#145844]"
                  }`}
                >
                  {label}
                </Link>
              ))}

              <div className="mt-2 flex flex-col gap-2 border-t border-emerald-100 pt-3">
                <Link
                  href="/shop"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#9db9a7] bg-white/70 px-3 py-2.5 text-sm font-semibold text-[#174f3d] transition-colors hover:bg-white"
                >
                  <Store className="size-4" aria-hidden="true" />
                  View Shop
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#145844] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4635]"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  Sign Out
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
