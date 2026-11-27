import type { Metadata } from "next";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesOfferingsSection } from "@/components/services/ServicesOfferingsSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore what Special Events Channel does: industry coverage, reports & insights, media & webcasts, education, advertising, and Executive Corner.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesOfferingsSection />
    </>
  );
}
