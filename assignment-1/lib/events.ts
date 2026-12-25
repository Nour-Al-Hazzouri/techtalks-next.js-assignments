export interface ClubEvent {
  id: string;
  clubSlug: string;
  title: string;
  date: string;
  location: string;
  description: string;
}

export const EVENTS: ClubEvent[] = [
  {
    id: "1",
    clubSlug: "debate",
    title: "Opening Parliamentary Round",
    date: "January 14, 2027",
    location: "Auditorium B",
    description:
      "Kick off the semester with a live British Parliamentary demonstration round followed by open Q&A.",
  },
  {
    id: "2",
    clubSlug: "debate",
    title: "Rebuttal & Framing Workshop",
    date: "January 28, 2027",
    location: "Room 204",
    description:
      "Hands-on drills focused on structuring rebuttals, weighing impacts, and sharpening case framing.",
  },
  {
    id: "3",
    clubSlug: "hiking",
    title: "Cedar Ridge Sunrise Hike",
    date: "January 17, 2027",
    location: "Main Gate (Bus Departure)",
    description:
      "A moderate 6 km morning trail with panoramic views. Bring water, sturdy shoes, and a light jacket.",
  },
  {
    id: "4",
    clubSlug: "hiking",
    title: "Trail Navigation & First Aid",
    date: "February 6, 2027",
    location: "Campus Courtyard",
    description:
      "Learn map reading, compass basics, and essential backcountry first-aid skills before our spring trek.",
  },
  {
    id: "5",
    clubSlug: "photography",
    title: "Golden Hour Street Walk",
    date: "January 21, 2027",
    location: "Old Town Square",
    description:
      "Capture candid scenes in late afternoon light. Film and digital shooters of all levels welcome.",
  },
  {
    id: "6",
    clubSlug: "photography",
    title: "Intro to Darkroom Printing",
    date: "February 11, 2027",
    location: "Arts Annex Lab 3",
    description:
      "Develop and print your first black-and-white 35mm contact sheet with our darkroom lead.",
  },
  {
    id: "7",
    clubSlug: "robotics",
    title: "Line-Follower Build Night",
    date: "January 23, 2027",
    location: "Engineering Lab 102",
    description:
      "Assemble sensor arrays, solder headers, and tune PID loops for our campus mini-competition.",
  },
  {
    id: "8",
    clubSlug: "robotics",
    title: "Autonomous Rover Demo Day",
    date: "February 18, 2027",
    location: "Innovation Hall",
    description:
      "Watch student teams test obstacle-avoidance rovers on the indoor course.",
  },
];

export function getClubEvents(clubSlug: string): ClubEvent[] {
  return EVENTS.filter((event) => event.clubSlug === clubSlug);
}

export function getClubEvent(
  clubSlug: string,
  id: string
): ClubEvent | undefined {
  return EVENTS.find((event) => event.clubSlug === clubSlug && event.id === id);
}
