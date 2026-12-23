import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import FeaturedInsight from "@/components/insights/FeaturedInsight";
import InsightsGrid from "@/components/insights/InsightsGrid";

export default function InsightsPage() {
  return (
    <>
      <Navbar />

      <main>
        <FeaturedInsight />
        <InsightsGrid />
      </main>

      <Footer />
    </>
  );
}