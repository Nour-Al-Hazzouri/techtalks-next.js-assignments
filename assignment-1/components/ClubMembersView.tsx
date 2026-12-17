import Link from "next/link";

interface ClubMember {
  name: string;
  role: string;
}

interface ClubMembersViewProps {
  clubName: string;
  slug: string;
  members: ClubMember[];
}

export function ClubMembersView({
  clubName,
  slug,
  members,
}: ClubMembersViewProps) {
  return (
    <main className="min-h-screen bg-zinc-50 p-6 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl space-y-6 py-8">
        <div className="flex items-center gap-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <Link
            href="/"
            className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            href="/clubs"
            className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Clubs
          </Link>
          <span>/</span>
          <Link
            href={`/clubs/${slug}`}
            className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            {clubName}
          </Link>
          <span>/</span>
          <span className="text-zinc-900 dark:text-zinc-100">Members</span>
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {clubName} Members
          </h1>

          <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {members.map((member) => (
              <li
                key={member.name}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {member.name}
                </span>
                <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                  {member.role}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/clubs/${slug}`}
          className="inline-block text-sm font-medium text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          ← Back to {clubName}
        </Link>
      </div>
    </main>
  );
}
