import { ClubMembersView } from "@/components/ClubMembersView";

const MEMBERS = [
  { name: "Tariq Nassar", role: "President" },
  { name: "Nadia Farah", role: "Trail Coordinator" },
  { name: "Rami Saleh", role: "Member" },
];

export default function HikingMembersPage() {
  return (
    <ClubMembersView clubName="Hiking Club" slug="hiking" members={MEMBERS} />
  );
}
