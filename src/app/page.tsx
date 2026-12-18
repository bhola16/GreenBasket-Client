import { Footer } from "@/components/home/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyWeChoose } from "@/components/home/WhyWeChoose";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhyWeChoose />
      <HowItWorks />
      <Footer />
    </main>
  );
}
