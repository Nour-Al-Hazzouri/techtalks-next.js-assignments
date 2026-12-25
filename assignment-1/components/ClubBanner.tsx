"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { getClub } from "@/lib/clubs";
import { ClubTitle } from "./ClubTitle";
import { ClubTabs } from "./ClubTabs";

interface ClubBannerProps {
  name?: string;
  slug?: string;
  isAuthenticated?: boolean;
}

function ClubBannerContent({
  name = "Campus Clubs",
  slug,
  isAuthenticated = false,
}: ClubBannerProps) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const isClubRoute =
    segments[0] === "clubs" && Boolean(segments[1] && getClub(segments[1]));

  if (!slug && isClubRoute) {
    return null;
  }

  return (
    <header className="sticky top-0 z-10 w-full border-b border-zinc-200 bg-white/95 px-6 pt-5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3">
        <ClubTitle name={name} />
        <Suspense fallback={null}>
          <ClubTabs slug={slug} isAuthenticated={isAuthenticated} />
        </Suspense>
      </div>
    </header>
  );
}

export function ClubBanner(props: ClubBannerProps) {
  return (
    <Suspense fallback={null}>
      <ClubBannerContent {...props} />
    </Suspense>
  );
}
