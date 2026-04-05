import { HeroSection } from "@/components/home/HeroSection";
import { ServicePillars } from "@/components/home/ServicePillars";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { PackagesTeaser } from "@/components/home/PackagesTeaser";
import { LocalTrust } from "@/components/home/LocalTrust";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicePillars />
      <FeaturedProducts />
      <PackagesTeaser />
      <LocalTrust />
      <CtaBanner />
    </>
  );
}
