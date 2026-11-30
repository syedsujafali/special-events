export const HERO_CONTENT = {
  eyebrow: "Industry Media Platform",
  headline: "Welcome to the Special Events Channel",
  tagline: "everyday is a special event",
  intro:
    "Behind-the-scenes reporting, web-casts, and industry insights for event professionals and engaged audiences.",
  primaryCta: { label: "What We Do", href: "/services" },
  secondaryCta: { label: "About", href: "/about" },
  image: {
    src: "/images/hero-auditorium.jpg",
    alt: "Wide conference auditorium with stage lighting and audience",
  },
};

export const HERO_SLIDES = [
  {
    src: "/images/hero-auditorium.jpg",
    alt: "Wide conference auditorium with stage lighting and audience",
  },
  {
    src: "/images/hero-business-summit.jpg",
    alt: "Business leaders attending an industry conference summit",
  },
  {
    src: "/images/hero-keynote-hall.jpg",
    alt: "Corporate conference reception and business networking hall",
  },
  {
    src: "/images/hero-corporate-summit.jpg",
    alt: "Corporate team collaborating in a modern business meeting",
  },
];

export interface HomeServiceItem {
  number: string;
  title: string;
  description: string;
  href: string;
}

export const HOME_SERVICES: HomeServiceItem[] = [
  {
    number: "01",
    title: "Industry Coverage",
    description: "Meetings, conferences and events.",
    href: "/services#industry-coverage",
  },
  {
    number: "02",
    title: "Reports & Insights",
    description: "Industry reports and event research.",
    href: "/services#reports-insights",
  },
  {
    number: "03",
    title: "Media & Webcasts",
    description: "Audio, video and online broadcasts.",
    href: "/services#media-webcasts",
  },
  {
    number: "04",
    title: "Education & Discussions",
    description: "Expert knowledge and industry practices.",
    href: "/services#education-discussions",
  },
  {
    number: "05",
    title: "Advertising & Sponsorship",
    description: "Opportunities for brands and businesses.",
    href: "/contact?topic=Advertising",
  },
  {
    number: "06",
    title: "Executive Corner",
    description: "Discussions with leading industry experts.",
    href: "/services#executive-corner",
  },
];

export const OUR_GOAL_CONTENT = {
  eyebrow: "Our Goal",
  title: "Behind the Scenes for Consumers & Professionals",
  body: "Our goal is simple: to go behind-the-scenes of some of today’s most exciting events and conferences to provide you with the tools you need as both a consumer and professional to enable you to make smart decisions that affect your daily life, your business, your career. Additionally, we will bring you original special events programming highlighting this exciting profession.",
  closing:
    "So, sit back, relax, point, click and experience the Special Events Channel. Enjoy!",
  image: {
    src: "/images/insights-networking.jpg",
    alt: "Event professionals and guests connecting at an industry gathering",
  },
};

export const FEATURED_REPORT_CONTENT = {
  eyebrow: "Special Events Report",
  badge: "Featured Series",
  title: "The Special Events Report",
  summary:
    "Our flagship editorial series examining meetings, conferences, and special events—built for smart business and career decisions.",
  highlights: [
    "Behind-the-scenes conference coverage",
    "Original special events programming",
  ],
  cta: { label: "Explore the Report", href: "/services#report" },
  image: {
    src: "/images/report-keynote.jpg",
    alt: "Speaker addressing industry professionals during a conference session",
  },
};

export interface InsightItem {
  category: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  href: string;
}

export const INSIGHTS_ITEMS: InsightItem[] = [
  {
    category: "Programming",
    title: "Behind-the-Scenes Coverage",
    description: "Inside today's notable meetings, conferences, and live productions.",
    image: "/images/insights-networking.jpg",
    imageAlt: "Professionals networking during an industry reception",
    href: "/services",
  },
  {
    category: "Digital Media",
    title: "Audio & Web-Casts",
    description: "On-demand conversations with event industry voices.",
    image: "/images/insights-panel.jpg",
    imageAlt: "Industry panelists speaking on stage",
    href: "/services#programming",
  },
  {
    category: "Dispatches",
    title: "Newsletters & Local Events",
    description: "Timely updates and regional event spotlights.",
    href: "/services",
  },
];

export const EXECUTIVE_CORNER_CONTENT = {
  eyebrow: "Executive Corner",
  title: "Industry Leadership Discussions",
  quote:
    "Join us for a lively and timely discussion with a leading expert in the industry—an in-depth look into the business practices of some of the industry's most exciting professionals.",
  attribution: "Special Events Channel",
  cta: { label: "Explore Executive Corner", href: "/services#executive-corner" },
  image: {
    src: "/images/executive-roundtable.jpg",
    alt: "Executives engaged in a roundtable business discussion",
  },
};

export const ADVERTISING_BANNER_CONTENT = {
  eyebrow: "Advertising & Sponsorship",
  title: "Reach Event Industry Decision-Makers",
  description:
    "Partner with Special Events Channel through targeted advertising and sponsorships.",
  cta: { label: "Inquire Now", href: "/contact?topic=Advertising" },
};
