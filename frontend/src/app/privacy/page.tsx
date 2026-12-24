import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | PROVITY Law Chamber",
  description: `Privacy policy notice for ${siteConfig.firmName}.`,
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#B6C2D2] sm:text-base">
              Draft policy outline for {siteConfig.firmName} (founded{" "}
              {siteConfig.foundedYear}). Legal review and final details are
              marked TODO below.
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
                Please have {siteConfig.firmName} review and approve this
                Privacy Policy, confirm retention periods, and supply verified
                grievance/contact details.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                1. Information We Collect
              </h2>
              <p className="mt-3">
                When you submit the consultation booking form, we collect the
                details you choose to provide: full name, phone number, email
                address, selected practice area, preferred consultation date,
                your message, and confirmation of consent. This website does not
                request document uploads through the consultation form.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                2. How We Use Your Information
              </h2>
              <p className="mt-3">
                Consultation enquiry details are stored solely to review your
                request and contact you regarding scheduling or legal enquiry
                follow-up.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                3. Data Retention &amp; Security
              </h2>
              <p className="mt-3">
                TODO: Add the firm&apos;s confirmed data retention period,
                storage safeguards, and access controls approved by{" "}
                {siteConfig.founder.name}.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                4. Contact for Privacy Requests
              </h2>
              <p className="mt-3">
                Email:{" "}
                {siteConfig.office.email ??
                  "TODO: Add confirmed official email address"}
                <br />
                Phone:{" "}
                {siteConfig.office.phone ??
                  "TODO: Add confirmed office phone number"}
                <br />
                Address: {siteConfig.office.address} (TODO: verify against
                probity.docx)
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
