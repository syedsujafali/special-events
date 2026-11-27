export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SECTIONS = {
  platform: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "What We Do", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  connect: [
    { label: "Advertising Inquiries", href: "/contact?topic=Advertising" },
    { label: "Sponsorship Opportunities", href: "/contact?topic=Sponsorship" },
    { label: "Special Event Coverage", href: "/contact?topic=Special+Event" },
  ],
};

export const VERIFIED_ATTRIBUTION = {
  copyright: "© 2026 SPECIAL EVENTS CHANNEL. ALL RIGHTS RESERVED.",
  renaissanceUrl: "https://www.renaissanceevents.com/",
};
