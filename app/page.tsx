import { HeroBanner } from "@/components/homepage/hero-banner";
import { ShopCollections } from "@/components/homepage/shop-collections";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { EditorialStory } from "@/components/homepage/editorial-story";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { SeasonalCollection } from "@/components/homepage/seasonal-collection";
import { BestSellers } from "@/components/homepage/best-sellers";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <ShopCollections />
      <FeaturedCollection />
      <EditorialStory />
      <NewArrivals />
      <SeasonalCollection />
      <BestSellers />
      <PromotionalBanner />
      <AboutSection />
      <Newsletter />
    </>
  );
}
