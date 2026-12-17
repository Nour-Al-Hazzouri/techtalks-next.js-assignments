import { ClubMembersView } from "@/components/ClubMembersView";

const MEMBERS = [
  { name: "Yara Karam", role: "President" },
  { name: "Ziad Maalouf", role: "Darkroom Lead" },
  { name: "Dina Barakat", role: "Member" },
];

export default function PhotographyMembersPage() {
  return (
    <ClubMembersView
      clubName="Photography Club"
      slug="photography"
      members={MEMBERS}
    />
  );
}
