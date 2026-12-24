import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Disclaimer | PROBITY Law Chamber",
  description: `Legal disclaimer for ${siteConfig.firmName}.`,
};

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        <section className="bg-[#0B1F3A] px-6 py-14 text-white sm:py-16">
          <div className="mx-auto max-w-[960px]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B8963E] transition hover:text-white"
            >
              <ArrowLeft size={15} />
              Home
            </Link>

            <h1 className="mt-6 font-serif text-3xl font-semibold text-white sm:text-5xl">
              Disclaimer
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#B6C2D2] sm:text-base">
              Important information regarding the use of the{" "}
              {siteConfig.firmName} website.
            </p>
          </div>
        </section>

        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-[960px] space-y-8 text-sm leading-7 text-[#5B6B7F] sm:text-base sm:leading-8">
            <div className="border-l-2 border-[#B8963E] bg-[#EEF1F6] px-6 py-5">
              <p className="font-semibold text-[#0B1F3A]">
                TODO: Final Legal Review Required
              </p>
              <p className="mt-1 text-sm">
                Please confirm final disclaimer wording with{" "}
                {siteConfig.founder.name} before production launch, including
                any Bar Council compliance wording required for your
                jurisdiction.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                No Solicitation or Advertisement
              </h2>
              <p className="mt-3">
                This website is intended for informational purposes only and
                does not constitute legal advertising, solicitation, or an
                invitation to create an advocate-client relationship.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                Not Legal Advice
              </h2>
              <p className="mt-3">
                The content published on this website is general information
                only and must not be construed as legal advice. Visitors should
                not act or refrain from acting on the basis of any information
                on this site without seeking appropriate counsel.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                No Advocate-Client Relationship
              </h2>
              <p className="mt-3">
                Submitting a consultation request through this website does not
                establish an advocate-client relationship with{" "}
                {siteConfig.firmName} or {siteConfig.founder.name}. Please avoid
                sharing privileged or confidential documents through the online
                booking form.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
