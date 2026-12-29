import { ExploreCards } from "@/components/home/explore-cards";
import { HomeHero } from "@/components/home/home-hero";
import { MigrationSection } from "@/components/home/migration-section";
import { SsrProof } from "@/components/home/ssr-proof";

export default function HomePage() {
  return (
    <div className="lab-page" data-testid="page-home">
      <HomeHero />
      <ExploreCards />
      <MigrationSection />
      <SsrProof />
    </div>
  );
}
