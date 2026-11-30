import { HeroSection } from "@/components/home/HeroSection";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import { OurGoalSection } from "@/components/home/OurGoalSection";
import { ServicesPreviewSection } from "@/components/home/ServicesPreviewSection";
import { IntroCurtain } from "@/components/layout/IntroCurtain";

export default function HomePage() {
  return (
    <>
      <IntroCurtain />
      <HeroSection />
      <ServicesPreviewSection />
      <OurGoalSection />
      <HomeContactSection />
    </>
  );
}
