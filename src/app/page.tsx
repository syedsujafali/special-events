import { HeroSection } from "@/components/home/HeroSection";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import { OurGoalSection } from "@/components/home/OurGoalSection";
import { ServicesPreviewSection } from "@/components/home/ServicesPreviewSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreviewSection />
      <OurGoalSection />
      <HomeContactSection />
    </>
  );
}
