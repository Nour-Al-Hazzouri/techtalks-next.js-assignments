import Link from "next/link";

export default async function PhotographyEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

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
          <Link href="/clubs/photography" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition">
            Photography Club
          </Link>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-3">
          <span className="inline-block rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Photography Club
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Event #{id}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Details for Photography Club event {id}.
          </p>
        </div>

        <Link
          href="/clubs/photography"
          className="inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition"
        >
          ← Back to Photography Club
        </Link>
      </div>
    </main>
  );
}
