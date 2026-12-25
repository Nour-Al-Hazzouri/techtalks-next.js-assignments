import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ClubMembersView } from "@/components/ClubMembersView";
import { getClub } from "@/lib/clubs";

async function ClubMembersContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const club = getClub(slug);

  if (!club) {
    notFound();
  }

  return (
    <ClubMembersView
      clubName={club.name}
      slug={club.slug}
      members={club.members}
    />
  );
}

export default function ClubMembersPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen p-6 bg-zinc-50 dark:bg-zinc-950">
          <div className="mx-auto max-w-2xl py-8">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Loading members...
            </p>
          </div>
        </main>
      }
    >
      <ClubMembersContent params={params} />
    </Suspense>
  );
}
