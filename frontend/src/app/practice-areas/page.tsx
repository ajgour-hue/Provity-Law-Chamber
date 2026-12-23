import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";


import PracticeGrid from "@/components/practice/PracticeGrid";
import Sectors from "@/components/practice/Sectors";
import PracticeCTA from "@/components/practice/PracticeCTA";

export default function PracticeAreasPage() {
  return (
    <>
      <Navbar />

      <main>
        <PracticeGrid />
        <Sectors />
        <PracticeCTA />
      </main>

      <Footer />
    </>
  );
}