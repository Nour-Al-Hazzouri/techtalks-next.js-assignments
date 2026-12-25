import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { AUTH_COOKIE } from "@/lib/auth";
import { ClubBanner } from "@/components/ClubBanner";
import { getClub } from "@/lib/clubs";

async function ClubLayoutContent({
  params,
  children,
}: {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}) {
  const { slug } = await params;
  const club = getClub(slug);

  if (!club) {
    notFound();
  }

  const cookieStore = await cookies();
  const isAuthenticated = Boolean(cookieStore.get(AUTH_COOKIE)?.value);

  return (
    <>
      <ClubBanner
        name={club.name}
        slug={club.slug}
        isAuthenticated={isAuthenticated}
      />
      {children}
    </>
  );
}

export default function ClubLayout({
  params,
  children,
}: {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<ClubBanner name="Loading..." />}>
      <ClubLayoutContent params={params}>{children}</ClubLayoutContent>
    </Suspense>
  );
}
