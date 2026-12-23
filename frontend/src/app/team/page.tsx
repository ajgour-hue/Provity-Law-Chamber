import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TeamGrid from "@/components/team/TeamGrid";
import TeamCTA from "@/components/team/TeamCTA";

export default function TeamPage() {
  return (
    <>
      <Navbar />

      <main>
      
        <TeamGrid />
        <TeamCTA />
      </main>

      <Footer />
    </>
  );
}