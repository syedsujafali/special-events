export const SERVICES_HERO = {
  title: "What We Do",
  intro:
    "Editorial coverage, research reports, broadcasts, and industry discussions for meetings and special events.",
};

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights?: string[];
  image: string;
  imageAlt: string;
}

export const SERVICES_LIST: ServiceOffering[] = [
  {
    id: "industry-coverage",
    number: "01",
    title: "Industry Coverage",
    description: "Meetings, conferences and events.",
    highlights: ["Meetings", "Conferences", "Events"],
    image: "/images/insights-networking.jpg",
    imageAlt: "Professionals networking during an industry event",
  },
  {
    id: "reports-insights",
    number: "02",
    title: "Reports & Insights",
    description: "Industry reports and event research.",
    highlights: ["Industry reports", "Event research", "Market insights"],
    image: "/images/report-keynote.jpg",
    imageAlt: "Keynote speaker presenting at an industry conference",
  },
  {
    id: "media-webcasts",
    number: "03",
    title: "Media & Webcasts",
    description: "Audio, video and online broadcasts.",
    highlights: ["Audio broadcasts", "Video coverage", "Online webcasts"],
    image: "/images/insights-panel.jpg",
    imageAlt: "Panelists speaking on stage at an industry event",
  },
  {
    id: "education-discussions",
    number: "04",
    title: "Education & Discussions",
    description: "Expert knowledge and industry practices.",
    highlights: ["Expert knowledge", "Industry practices", "Professional insights"],
    image: "/images/education-workshop.jpg",
    imageAlt: "Event professionals collaborating in a workshop",
  },
  {
    id: "advertising-sponsorship",
    number: "05",
    title: "Advertising & Sponsorship",
    description: "Opportunities for brands and businesses.",
    highlights: ["Brand opportunities", "Business sponsorships", "Partner visibility"],
    image: "/images/executive-roundtable.jpg",
    imageAlt: "Executives in a roundtable business discussion",
  },
  {
    id: "executive-corner",
    number: "06",
    title: "Executive Corner",
    description:
      "Join us for a lively and timely discussion with a leading expert in the industry into the business practices of today's professionals. Gain practical strategies, and real-world takeaways.",
    highlights: [
      "Leading industry experts",
      "Modern business practices",
      "Timely executive discussions",
    ],
    image: "/images/hero-conference.jpg",
    imageAlt: "Industry leaders at a conference stage",
  },
];
