import { ClubBanner } from "@/components/ClubBanner";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ClubBanner />
      {children}
    </>
  );
}
