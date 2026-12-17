import Link from "next/link";

const CLUBS = [
  { slug: "debate", name: "Debate Club", description: "Public speaking & parliamentary debate" },
  { slug: "hiking", name: "Hiking Club", description: "Weekend trails & outdoor adventures" },
  { slug: "photography", name: "Photography Club", description: "Portraits, street & darkroom workshops" },
  { slug: "robitics", name: "Robotics Club", description: "Autonomous bots & hardware builds" },
];

export default function ClubsPage() {
  return (
    <main className="min-h-screen p-6 bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl space-y-8 py-8">
        <div className="flex items-center justify-between">
          <div>
            <Link
              href="/"
              className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition"
            >
              ← Back to Home
            </Link>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Campus Clubs
            </h1>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {CLUBS.map((club) => (
            <li key={club.slug}>
              <Link
                href={`/clubs/${club.slug}`}
                className="block rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm transition hover:border-zinc-400 dark:hover:border-zinc-600"
              >
                <h2 className="font-medium text-zinc-900 dark:text-zinc-100">
                  {club.name}
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {club.description}
                </p>
                <span className="mt-4 inline-block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  View club →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
