import Link from "next/link";

export default function HikingEventsPage() {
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
          <span>/</span>
          <Link href="/clubs/hiking" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
            Hiking Club
          </Link>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Hiking Club Events
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Upcoming and past events for Hiking Club. Navigate to an event ID in the URL to view details.
          </p>
        </div>

        <Link
          href="/clubs/hiking"
          className="inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition"
        >
          ← Back to Hiking Club
        </Link>
      </div>
    </main>
  );
}
