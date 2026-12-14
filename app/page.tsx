import { GateOverlay } from "@/components/GateOverlay";
import { FallingPetals } from "@/components/FallingPetals";
import { RoyalBackground } from "@/components/RoyalBackground";
import { HeroSection } from "@/components/HeroSection";
import { CountdownSection } from "@/components/CountdownSection";
import { ScratchCardSection } from "@/components/ScratchCardSection";
import { CoupleSection } from "@/components/CoupleSection";
import { StorySection } from "@/components/StorySection";
import { FamilySection } from "@/components/FamilySection";
import { FestivitiesSection } from "@/components/FestivitiesSection";
import { GallerySection } from "@/components/GallerySection";
import { VenuesSection } from "@/components/VenuesSection";
import { RsvpSection } from "@/components/RsvpSection";
import { WishesSection } from "@/components/WishesSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export default function Home() {
  return (
    <main className="relative isolate min-h-screen text-[#3a2e38]">
      <RoyalBackground />
      <FallingPetals />
      <GateOverlay />
      <HeroSection />
      <CountdownSection />
      <ScratchCardSection />
      <CoupleSection />
      <StorySection />
      <FamilySection />
      <FestivitiesSection />
      <GallerySection />
      <VenuesSection />
      <RsvpSection />
      <WishesSection />
      <ContactFooterSection />
    </main>
  );
}
