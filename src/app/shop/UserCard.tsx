"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  LogIn,
  LogOut,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { GetSessionFromClient } from "@/lib/GetSession/GetSessionFromClient";
import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type UserRole = "reader" | "admin";

type UserCardUser = {
  name: string;
  role: UserRole;
};

type UserCardProps = {
  user?: UserCardUser;
  isAuthenticated?: boolean;
};

const AUTH_STORAGE_KEYS = [
  "isAuthenticated",
  "authToken",
  "accessToken",
  "token",
];

const USER_STORAGE_KEYS = [
  "user",
  "authUser",
  "currentUser",
  "userName",
  "name",
];
const ROLE_STORAGE_KEYS = ["role", "userRole"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readStoredUser(): UserCardUser | null {
  try {
    const storage = window.localStorage;

    const authenticated = AUTH_STORAGE_KEYS.some((key) => {
      const value = storage.getItem(key);
      return value !== null && value !== "false";
    });

    let storedUser: Record<string, unknown> | null = null;

    for (const key of USER_STORAGE_KEYS) {
      const value = storage.getItem(key);
      if (!value) continue;

      try {
        const parsed: unknown = JSON.parse(value);
        if (isRecord(parsed)) {
          storedUser = parsed;
          break;
        }
      } catch {
        if (key === "userName" || key === "name") {
          storedUser = { name: value };
          break;
        }
      }
    }

    const roleValue = String(
      storedUser?.role ??
        storedUser?.userRole ??
        ROLE_STORAGE_KEYS.map((key) => storage.getItem(key)).find(Boolean) ??
        "",
    ).toLowerCase();

    const nameValue = String(
      storedUser?.name ?? storedUser?.fullName ?? storedUser?.username ?? "",
    ).trim();

    if (!authenticated && !storedUser && !roleValue && !nameValue) {
      return null;
    }

    return {
      name: nameValue || (roleValue.includes("admin") ? "Admin" : "Reader"),
      role: roleValue.includes("admin") ? "admin" : "reader",
    };
  } catch {
    return null;
  }
}

function getInitials(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return initials || "R";
}

const GetAuthentication = () => {
  const session = GetSessionFromClient();
  const user = session?.user;
  if (user) return true;
  return false;
};

const UserCard = ({ isAuthenticated }: UserCardProps) => {
  const [storedUser, setStoredUser] = useState<UserCardUser | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const router = useRouter();

  isAuthenticated = GetAuthentication();

  const session = GetSessionFromClient();
  const user = session?.user;

  useEffect(() => {
    const syncUser = () => {
      setStoredUser(readStoredUser());
      setSignedOut(false);
    };

    syncUser();
    window.addEventListener("storage", syncUser);

    return () => window.removeEventListener("storage", syncUser);
  }, []);

  const resolvedUser = signedOut
    ? null
    : user !== undefined
      ? user
      : (storedUser ??
        (isAuthenticated ? { name: "Reader", role: "reader" } : null));

  const signedIn = isAuthenticated === false ? false : Boolean(resolvedUser);
  const role = resolvedUser?.role ?? "reader";
  const isAdmin = role === "admin";

  return (
    <aside className="w-full max-w-sm rounded-2xl border border-emerald-100 bg-white/90 p-5 shadow-lg shadow-emerald-950/10 ring-1 ring-white/70 backdrop-blur">
      <div className="flex items-start gap-4">
        <div
          className="flex size-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-md shadow-emerald-950/20"
          style={{
            background: "linear-gradient(135deg, #5f9e74 0%, #145844 100%)",
          }}
          aria-hidden="true"
        >
          {signedIn ? (
            getInitials(resolvedUser?.name ?? "Reader")
          ) : (
            <UserRound className="size-6" strokeWidth={1.8} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-emerald-800/70 uppercase">
            ReadLoop Account
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <h2 className="truncate text-lg font-bold text-[#10392c]">
              {signedIn ? `Hello, ${resolvedUser?.name}` : "Hello, Guest"}
            </h2>
            {signedIn && (
              <span
                className={`rounded-full px-2 py-0.5 text-[0.65rem] font-bold tracking-wide uppercase ${
                  isAdmin
                    ? "bg-[#145844] text-white"
                    : "bg-emerald-100 text-[#1f7a5c]"
                }`}
              >
                {isAdmin ? "Admin" : "Reader"}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#4a6659]">
            {signedIn
              ? isAdmin
                ? "Manage the ReadLoop bookstore."
                : "Your books and orders are ready."
              : "Sign in to access your books and orders."}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        {signedIn ? (
          <>
            <Link
              href={isAdmin ? "/admin" : "/dashboard"}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#145844] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-950/15 transition-colors hover:bg-[#0f4635] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
            >
              {isAdmin ? (
                <ShieldCheck className="size-4" aria-hidden="true" />
              ) : (
                <LayoutDashboard className="size-4" aria-hidden="true" />
              )}
              {isAdmin ? "Admin Dashboard" : "My Dashboard / Orders"}
            </Link>

            <button
              type="button"
              onClick={() =>
                signOut({
                  fetchOptions: {
                    onSuccess: () => {
                      toast.success("Sign out successfull", {
                        description: `User signed out successfully.`,
                      });
                      router.push("/signin");
                    },
                  },
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#9db9a7] bg-white/70 px-4 py-2.5 text-sm font-semibold text-[#174f3d] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sign Out
            </button>
          </>
        ) : (
          <Link
            href="/signin"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#145844] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-950/15 transition-colors hover:bg-[#0f4635] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#145844]"
          >
            <LogIn className="size-4" aria-hidden="true" />
            Sign In
          </Link>
        )}
      </div>
    </aside>
  );
};

export default UserCard;
