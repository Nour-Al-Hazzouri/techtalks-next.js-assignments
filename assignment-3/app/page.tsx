import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-zinc-100">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/70 p-10 text-center shadow-xl">
        <p className="mb-2 text-xs font-medium uppercase tracking-widest text-zinc-400">
          Jounieh Dental Clinic
        </p>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-white">
          Dr. Rana&apos;s Clinic
        </h1>
        <p className="mb-8 text-sm text-zinc-400">
          View and manage all patient appointments synced live with the booking API.
        </p>
        <Link
          href="/appointments"
          className="inline-flex items-center justify-center rounded-lg bg-zinc-100 px-6 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
        >
          View Appointments
        </Link>
      </div>
    </main>
  );
}
