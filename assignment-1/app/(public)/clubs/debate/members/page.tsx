import { ClubMembersView } from "@/components/ClubMembersView";

const MEMBERS = [
  { name: "Layla Haddad", role: "President" },
  { name: "Omar Khoury", role: "Parliamentary Lead" },
  { name: "Maya Mansour", role: "Member" },
];

export default function DebateMembersPage() {
  return (
    <ClubMembersView clubName="Debate Club" slug="debate" members={MEMBERS} />
  );
}
