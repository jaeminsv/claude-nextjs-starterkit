import { HeroSection } from "@/components/sections/hero-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { TechStackSection } from "@/components/sections/tech-stack-section";
import { CtaSection } from "@/components/sections/cta-section";

// Landing page composed of four distinct sections.
// Each section is a self-contained component for easy maintenance.
// The page itself is a Server Component - only CtaSection and Header
// are client components (they need interactivity).
export default function Home() {
  return (
    <>
      {/* 1. Hero - first impression with gradient title and CTA buttons */}
      <HeroSection />

      {/* 2. Features - 3x2 grid showing what the starter kit offers */}
      <FeaturesSection />

      {/* 3. Tech Stack - badges listing all technologies used */}
      <TechStackSection />

      {/* 4. CTA - copy-paste command + GitHub link to get started */}
      <CtaSection />
    </>
  );
}
