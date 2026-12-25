import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getClub } from "@/lib/clubs";
import { getClubEvents } from "@/lib/events";

async function ClubEventsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const club = getClub(slug);

  if (!club) {
    notFound();
  }

  const events = getClubEvents(club.slug);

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
      </div>

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {club.name} Events
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Upcoming and past events for {club.name}.
          </p>
        </div>

        <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {events.map((event) => (
            <li key={event.id} className="py-3 first:pt-0 last:pb-0">
              <Link
                href={`/clubs/${club.slug}/events/${event.id}`}
                className="group block space-y-1"
              >
                <p className="text-sm font-medium text-zinc-900 group-hover:underline dark:text-zinc-100">
                  {event.title}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {event.date} · {event.location}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={`/clubs/${club.slug}`}
        className="inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition"
      >
        ← Back to {club.name}
      </Link>
    </>
  );
}

export default function ClubEventsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen p-6 bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl space-y-6 py-8">
        <Suspense
          fallback={
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Loading events...
            </p>
          }
        >
          <ClubEventsContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}
