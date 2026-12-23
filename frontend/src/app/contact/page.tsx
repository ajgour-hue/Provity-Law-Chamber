
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";


import ContactForm from "@/components/contact/ContactForm";
import OfficeInfo from "@/components/contact/OfficeInfo";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
   

        {/* Secure Intake Layout */}
        <section className="px-5 py-5 md:px-6">
          <div className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-[1.4fr_0.9fr]">

            <ContactForm />

            <OfficeInfo />

          </div>
        </section>

        {/* Information Strip */}
        <section className="px-5 py-2 md:px-6">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 border border-gray-300 bg-mist px-4 py-4 text-sm text-slate">
            <span>Privacy-conscious enquiry</span>
            <span className="text-gray-400">|</span>
            <span>No document uploads</span>
            <span className="text-gray-400">|</span>
            <span>Consent required</span>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
