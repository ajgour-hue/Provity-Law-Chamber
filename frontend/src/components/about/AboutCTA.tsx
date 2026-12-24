
import { ArrowUpRight } from "lucide-react";
import BookConsultationButton from "@/components/booking/BookConsultationButton";

export default function AboutCTA() {
  return (
    <section className="bg-white px-6 py-12 md:py-16">
      <div className="mx-auto max-w-[1320px]">
        <div className="relative overflow-hidden bg-[#0B1F3A] px-7 py-12 sm:px-12 md:py-16 lg:px-16">
          <div className="absolute left-0 top-0 h-full w-1 bg-[#B8963E]" />

          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-16 h-48 w-48 rounded-full border border-[#B8963E]/30" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B8963E]">
                Take the Next Step
              </p>

              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
                Let&apos;s Discuss Your Legal Requirements
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#B6C2D2] sm:text-base">
                Connect with our team to discuss your matter and
                explore the appropriate next steps.
              </p>
            </div>

            <BookConsultationButton className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 border border-[#B8963E] bg-[#B8963E] px-6 py-3 text-sm font-semibold text-[#0B1F3A] transition-all duration-300 hover:border-white hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8963E]">
              Book a Consultation
              <ArrowUpRight size={18} />
            </BookConsultationButton>
          </div>
        </div>
      </div>
    </section>
  );
}
