import { ArrowUpRight } from "lucide-react";
import BookConsultationButton from "@/components/booking/BookConsultationButton";

export default function TeamCTA() {
  return (
    <section className="bg-white px-6 py-8 sm:py-10">
      <div className="mx-auto max-w-[1320px]">
        <div className="relative flex flex-col items-center justify-between gap-5 overflow-hidden border border-[#1B3A6B] bg-[#0B1F3A] px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left md:py-10">
          {/* Gold Accent */}
          <div className="absolute left-0 top-0 h-full w-1 bg-[#B8963E]" />

          <div className="relative">
            <p className="mb-2 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8963E]">
              Let&apos;s Connect
            </p>

            <h2 className="font-serif text-2xl font-semibold text-white md:text-3xl">
              Need Legal Assistance?
            </h2>

            <p className="mt-2 max-w-xl font-sans text-sm leading-6 text-[#B6C2D2]">
              Get in touch with our team to discuss your legal requirements.
            </p>
          </div>

          <BookConsultationButton className="relative inline-flex min-h-11 shrink-0 items-center justify-center gap-3 border border-[#B8963E] bg-[#1B3A6B] px-6 py-3 font-sans text-sm font-semibold text-white transition-all duration-200 hover:bg-[#B8963E] hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8963E]">
            Book a Consultation
            <ArrowUpRight size={18} aria-hidden="true" />
          </BookConsultationButton>
        </div>
      </div>
    </section>
  );
}
