import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Portal | PROVITY Law Chamber",
  description: "Protected administrator portal for managing enquiries.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[65vh] bg-[#EEF1F6]">
        <AdminDashboard />
      </main>
      <Footer />
    </>
  );
}
