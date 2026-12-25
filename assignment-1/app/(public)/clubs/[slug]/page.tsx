import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getClub } from "@/lib/clubs";

async function ClubDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const club = getClub(slug);

  if (!club) {
    notFound();
  }

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-2">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        {club.name}
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {club.description}
      </p>
    </div>
  );
}

export default function ClubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen p-6 bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl space-y-6 py-8">
        <div className="flex items-center gap-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/clubs" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
            Clubs
          </Link>
        </div>

        <Suspense
          fallback={
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Loading club...
            </p>
          }
        >
          <ClubDetails params={params} />
        </Suspense>

        <Link
          href="/clubs"
          className="inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition"
        >
          ← Back to Clubs
        </Link>
      </div>
    </main>
  );
}
