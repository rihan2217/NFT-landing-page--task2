import ArtworkSection from "../components/ArtworkSection";
import HeroSection from "../components/HeroSection";
import PopularitySection from "../components/PopularitySection";
import TrendingSection from "../components/TrendingSection";

function Home() {
  return (
    <>
      <HeroSection />
      <ArtworkSection/>
      <TrendingSection />
      <PopularitySection />
    </>
  );
}

export default Home;