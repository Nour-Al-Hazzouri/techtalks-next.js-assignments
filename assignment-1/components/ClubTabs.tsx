"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface ClubTabsProps {
  slug?: string;
}

const KNOWN_CLUB_SLUGS = new Set([
  "debate",
  "hiking",
  "photography",
  "robitics",
]);

const CLUB_TABS = [
  { label: "About", segment: "" },
  { label: "Events", segment: "/events" },
  { label: "Members", segment: "/members" },
] as const;

const PUBLIC_LINKS = [
  { label: "Home", href: "/" },
  { label: "Clubs", href: "/clubs" },
  { label: "Sign in", href: "/login" },
  { label: "Register", href: "/register" },
] as const;

export function ClubTabs({ slug }: ClubTabsProps) {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);
  const inferredSlug =
    pathSegments[0] === "clubs" && KNOWN_CLUB_SLUGS.has(pathSegments[1] ?? "")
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
