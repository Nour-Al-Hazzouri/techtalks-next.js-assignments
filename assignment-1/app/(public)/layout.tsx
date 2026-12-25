import { Suspense } from "react";
import { cookies } from "next/headers";
import { AUTH_COOKIE } from "@/lib/auth";
import { ClubBanner } from "@/components/ClubBanner";

async function AuthenticatedClubBanner() {
  const cookieStore = await cookies();
  const isAuthenticated = Boolean(cookieStore.get(AUTH_COOKIE)?.value);

  return <ClubBanner isAuthenticated={isAuthenticated} />;
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={<ClubBanner />}>
        <AuthenticatedClubBanner />
      </Suspense>
      {children}
    </>
  );
}
