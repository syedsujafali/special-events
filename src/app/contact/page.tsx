import type { Metadata } from "next";
import { HomeContactSection } from "@/components/home/HomeContactSection";

export const metadata: Metadata = {
  title: "Contact & Advertising",
  description:
    "Contact Special Events Channel regarding advertising, sponsorships, special event coverage, or general inquiries.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#79B984] pt-24">
      <HomeContactSection />
    </div>
  );
}
