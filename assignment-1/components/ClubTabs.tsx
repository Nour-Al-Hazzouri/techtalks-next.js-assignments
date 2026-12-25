"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getClub } from "@/lib/clubs";
import { logoutAction } from "@/app/(admin)/actions";

interface ClubTabsProps {
  slug?: string;
  isAuthenticated?: boolean;
}

const CLUB_TABS = [
  { label: "About", segment: "" },
  { label: "Events", segment: "/events" },
  { label: "Members", segment: "/members" },
] as const;

const PUBLIC_LINKS = [
  { label: "Home", href: "/" },
  { label: "Clubs", href: "/clubs" },
] as const;

export function ClubTabs({ slug, isAuthenticated = false }: ClubTabsProps) {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);
  const inferredSlug =
    pathSegments[0] === "clubs" && pathSegments[1] && getClub(pathSegments[1])
      ? pathSegments[1]
      : undefined;
  const activeSlug = slug ?? inferredSlug;

  if (!activeSlug) {
    return (
      <nav
        aria-label="Primary navigation"
        className="flex flex-wrap gap-6 border-t border-zinc-200 pt-3 dark:border-zinc-800"
      >
        {PUBLIC_LINKS.map(({ label, href }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              className={`border-b-2 pb-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-zinc-900 text-zinc-900 dark:border-zinc-50 dark:text-zinc-50"
                  : "border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              {label}
            </Link>
          );
        })}

        {isAuthenticated ? (
          <form action={logoutAction} className="ml-auto">
            <button
              type="submit"
              className="border-b-2 border-transparent pb-2 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              Logout
            </button>
          </form>
        ) : (
          <Link
            href="/login"
            className={`ml-auto border-b-2 pb-2 text-sm font-medium transition-colors ${
              pathname === "/login"
                ? "border-zinc-900 text-zinc-900 dark:border-zinc-50 dark:text-zinc-50"
                : "border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            Login
          </Link>
        )}
      </nav>
    );
  }

  const basePath = `/clubs/${activeSlug}`;

  return (
    <nav
      aria-label="Club sections"
      className="flex flex-wrap gap-6 border-t border-zinc-200 pt-3 dark:border-zinc-800"
    >
      {CLUB_TABS.map(({ label, segment }) => {
        const href = `${basePath}${segment}`;
        const isActive =
          segment === ""
            ? pathname === basePath
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={label}
            href={href}
            className={`border-b-2 pb-2 text-sm font-medium transition-colors ${
              isActive
                ? "border-zinc-900 text-zinc-900 dark:border-zinc-50 dark:text-zinc-50"
                : "border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
