import Link from "next/link";

const CLUBS = [
  { slug: "debate", name: "Debate Club", members: 24, status: "Active" },
  { slug: "hiking", name: "Hiking Club", members: 38, status: "Active" },
  { slug: "photography", name: "Photography Club", members: 19, status: "Active" },
  { slug: "robotics", name: "Robotics Club", members: 31, status: "Active" },
];

export default function AdminClubsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Manage Clubs
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Overview of all registered campus clubs and their public pages.
        </p>
      </header>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            <tr>
              <th className="px-5 py-3">Club</th>
              <th className="px-5 py-3">Members</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Public Page</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {CLUBS.map((club) => (
              <tr key={club.slug}>
                <td className="px-5 py-3.5 font-medium text-zinc-900 dark:text-zinc-100">
                  {club.name}
                </td>
                <td className="px-5 py-3.5 text-zinc-600 dark:text-zinc-400">
                  {club.members}
                </td>
                <td className="px-5 py-3.5">
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {club.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Link
                    href={`/clubs/${club.slug}`}
                    className="text-xs font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
                  >
                    View →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
