import Link from "next/link";

const EVENTS = [
  { id: "1", title: "Parliamentary Debate Open", club: "Debate Club", slug: "debate", date: "2026-12-20" },
  { id: "1", title: "Cedars Ridge Day Hike", club: "Hiking Club", slug: "hiking", date: "2026-12-22" },
  { id: "1", title: "Campus Night Walk", club: "Photography Club", slug: "photography", date: "2026-12-26" },
  { id: "1", title: "Line Follower Workshop", club: "Robotics Club", slug: "robitics", date: "2026-12-28" },
];

export default function AdminEventsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Manage Events
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Upcoming events scheduled across campus clubs.
        </p>
      </header>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            <tr>
              <th className="px-5 py-3">Event</th>
              <th className="px-5 py-3">Club</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {EVENTS.map((event) => (
              <tr key={`${event.slug}-${event.id}`}>
                <td className="px-5 py-3.5 font-medium text-zinc-900 dark:text-zinc-100">
                  {event.title}
                </td>
                <td className="px-5 py-3.5 text-zinc-600 dark:text-zinc-400">
                  {event.club}
                </td>
                <td className="px-5 py-3.5 text-zinc-600 dark:text-zinc-400">
                  {event.date}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Link
                    href={`/clubs/${event.slug}/events/${event.id}`}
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
