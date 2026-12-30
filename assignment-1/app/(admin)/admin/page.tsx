import Link from "next/link";
import { EVENTS } from "@/lib/events";

const SUMMARY_STATS = [
  { label: "Active Clubs", value: "4", detail: "Robotics, Debate, Photography, Hiking" },
  { label: "Upcoming Events", value: String(EVENTS.length), detail: "Scheduled across this semester" },
  { label: "Council Admins", value: "2", detail: "Authorized student council accounts" },
];

const QUICK_ACTIONS = [
  {
    href: "/admin/clubs",
    title: "Manage Clubs",
    description: "Update club details, descriptions, and member rosters.",
  },
  {
    href: "/admin/events",
    title: "Manage Events",
    description: "Create, edit, or schedule upcoming campus club events.",
  },
];

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Admin Dashboard
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage campus clubs, events, and council operations from one place.
        </p>
      </header>

      <section aria-label="Overview statistics" className="grid gap-4 sm:grid-cols-3">
        {SUMMARY_STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {stat.detail}
            </p>
          </div>
        ))}
      </section>

      <section aria-label="Quick actions" className="space-y-3">
        <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Quick Actions
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="block rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
            >
              <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                {action.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {action.description}
              </p>
              <span className="mt-4 inline-block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Open →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
