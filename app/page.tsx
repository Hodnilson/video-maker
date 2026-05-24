import HeroSection from "@/components/HeroSection";
import FeaturedReelsSection from "@/components/FeaturedReelsSection";
import MetricsSection from "@/components/MetricsSection";
import FeaturesSection from "@/components/FeaturesSection";
import PortfolioSection from "@/components/PortfolioSection";
import CtaSection from "@/components/CtaSection";

export default function Home() {
  return (
    <main className="bg-[#131313]/70">
      <HeroSection />
      <FeaturedReelsSection />
      <MetricsSection />
      <FeaturesSection />
      <PortfolioSection />
      <CtaSection />
    </main>
  );
}
