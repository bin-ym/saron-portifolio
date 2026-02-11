// app/data/voluntary.ts
export type Voluntary = {
  name: string;       // Role / position
  organization: string; // Organization / club
  duration?: string;  // Optional: could add years if you have them
  details?: string[]; // Optional: description of work
};

export const voluntary: Voluntary[] = [
  {
    name: "Volunteer",
    organization: "Interact Club of Ethiopia",
    details: [
      "Participated in community service initiatives",
      "Engaged in youth development programs",
      "Contributed to social impact activities",
    ],
  },
  {
    name: "Volunteer",
    organization: "Ethiopian Red Cross Society",
    details: [
      "Supported humanitarian and community outreach programs",
      "Contributed to social welfare initiatives",
    ],
  },
];