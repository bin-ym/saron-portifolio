// app/data/certificates.ts
export type Certificate = {
  name: string;
  date: string;
  issuer?: string; // Optional field for the organization
};

export const certificates: Certificate[] = [
  {
    name: "Digital Marketing Certification",
    date: "2022",
    issuer: "HubSpot Academy",
  },
  {
    name: "Social Media Marketing Certification",
    date: "2022",
    issuer: "HubSpot Academy",
  },
  {
    name: "Social Media Management and Digital Marketing Training Program",
    date: "2021",
    issuer: "Dereja",
  },
  {
    name: "Employability Skills & Job Readiness",
    date: "2021",
    issuer: "Dereja",
  },
];