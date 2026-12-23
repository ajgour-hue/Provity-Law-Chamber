
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import OurStory from "@/components/about/OurStory";
import CoreValues from "@/components/about/CoreValues";
import AboutCTA from "@/components/about/AboutCTA";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        <OurStory />
        <CoreValues />
        <AboutCTA />
      </main>

      <Footer />
    </>
  );
}
