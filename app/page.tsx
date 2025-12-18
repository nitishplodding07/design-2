import { AnimatedHeader } from "@/components/animated-header";
import { HeroWithGsap } from "@/components/hero-with-gsap";
import { ServicesWithGsap } from "@/components/services-with-gsap";
import { FeaturesWithGsap } from "@/components/features-with-gsap";
import { CtaWithGsap } from "@/components/cta-with-gsap";
import { FooterWithGsap } from "@/components/footer-with-gsap";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <AnimatedHeader />
      <HeroWithGsap />
      <ServicesWithGsap />

      <FooterWithGsap />
    </main>
  );
}
