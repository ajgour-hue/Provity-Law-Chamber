import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import PracticeAreas from "@/components/home/PracticeAreas";
import LatestInsights from "@/components/home/LatestInsights";
import Footer from "@/components/layout/Footer"

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <PracticeAreas />
        <LatestInsights />
</main>

  <Footer />
    </>
  );
}