import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getClub } from "@/lib/clubs";
import { getClubEvent } from "@/lib/events";

async function ClubEventDetails({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const club = getClub(slug);

  if (!club) {
    notFound();
  }

  const event = getClubEvent(club.slug, id);

  if (!event) {
    notFound();
  }

  return (
    <>
      <div className="flex items-center gap-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
          Home
        </Link>
        <span>/</span>
        <Link href="/clubs" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
          Clubs
        </Link>
        <span>/</span>
        <Link href={`/clubs/${club.slug}`} className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
          {club.name}
        </Link>
        <span>/</span>
        <Link href={`/clubs/${club.slug}/events`} className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
          Events
        </Link>
      </div>

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-3">
        <span className="inline-block rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
          {club.name}
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          {event.title}
        </h1>
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {event.date} · {event.location}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {event.description}
        </p>
      </div>

      <Link
        href={`/clubs/${club.slug}/events`}
        className="inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition"
      >
        ← Back to {club.name} Events
      </Link>
    </>
  );
}

export default function ClubEventPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  return (
    <main className="min-h-screen p-6 bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl space-y-6 py-8">
        <Suspense
          fallback={
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Loading event...
            </p>
          }
        >
          <ClubEventDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}
