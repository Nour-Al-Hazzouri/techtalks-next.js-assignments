import Link from "next/link";

export function AuthCard() {
  return (
    <header className="flex w-full justify-center">
      <Link
        href="/clubs"
        className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-3 text-zinc-900 shadow-sm transition-opacity hover:opacity-80 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="text-base font-semibold leading-tight tracking-tight">
            Student Council
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Campus Clubs
          </span>
        </div>
      </Link>
    </header>
  );
}
