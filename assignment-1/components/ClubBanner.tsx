import { Suspense } from "react";
import { ClubTitle } from "./ClubTitle";
import { ClubTabs } from "./ClubTabs";

interface ClubBannerProps {
  name?: string;
  slug?: string;
}

export function ClubBanner({ name = "Campus Clubs", slug }: ClubBannerProps) {
  return (
    <header className="sticky top-0 z-10 w-full border-b border-zinc-200 bg-white/95 px-6 pt-5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3">
        <ClubTitle name={name} />
        <Suspense fallback={null}>
          <ClubTabs slug={slug} />
        </Suspense>
      </div>
    </header>
  );
}
