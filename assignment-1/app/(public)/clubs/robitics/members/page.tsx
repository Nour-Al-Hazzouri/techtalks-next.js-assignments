import { ClubMembersView } from "@/components/ClubMembersView";

const MEMBERS = [
  { name: "Karim Azar", role: "President" },
  { name: "Sami Daher", role: "Hardware Lead" },
  { name: "Lina Chidiac", role: "Member" },
];

export default function RoboticsMembersPage() {
  return (
    <ClubMembersView
      clubName="Robotics Club"
      slug="robitics"
      members={MEMBERS}
    />
  );
}
