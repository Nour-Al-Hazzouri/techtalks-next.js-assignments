export interface ClubMember {
  name: string;
  role: string;
}

export interface Club {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  members: ClubMember[];
}

export const CLUBS: Club[] = [
  {
    slug: "debate",
    name: "Debate Club",
    shortDescription: "Public speaking & parliamentary debate",
    description:
      "Sharpen your argumentation, critical thinking, and public speaking skills.",
    members: [
      { name: "Layla Haddad", role: "President" },
      { name: "Omar Khoury", role: "Parliamentary Lead" },
      { name: "Maya Mansour", role: "Member" },
    ],
  },
  {
    slug: "hiking",
    name: "Hiking Club",
    shortDescription: "Weekend trails & outdoor adventures",
    description:
      "Explore local trails, build endurance, and enjoy the outdoors together.",
    members: [
      { name: "Tariq Nassar", role: "President" },
      { name: "Nadia Farah", role: "Trail Coordinator" },
      { name: "Rami Saleh", role: "Member" },
    ],
  },
  {
    slug: "photography",
    name: "Photography Club",
    shortDescription: "Portraits, street & darkroom workshops",
    description:
      "Capture campus life, learn composition, and experiment with film and digital.",
    members: [
      { name: "Yara Karam", role: "President" },
      { name: "Ziad Maalouf", role: "Darkroom Lead" },
      { name: "Dina Barakat", role: "Member" },
    ],
  },
  {
    slug: "robotics",
    name: "Robotics Club",
    shortDescription: "Autonomous bots & hardware builds",
    description:
      "Design, wire, and program autonomous robots for campus challenges.",
    members: [
      { name: "Karim Azar", role: "President" },
      { name: "Sami Daher", role: "Hardware Lead" },
      { name: "Lina Chidiac", role: "Member" },
    ],
  },
];

const CLUBS_BY_SLUG = new Map(CLUBS.map((club) => [club.slug, club]));

export function getClub(slug: string): Club | undefined {
  return CLUBS_BY_SLUG.get(slug);
}
