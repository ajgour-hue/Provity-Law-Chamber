
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BookConsultationButton from "@/components/booking/BookConsultationButton";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#0B1F3A] text-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-6 py-14 sm:px-8 sm:py-16 md:grid-cols-[1.2fr_0.8fr] md:gap-8 lg:px-8 lg:py-20">

        {/* LEFT CONTENT */}
        <div className="mx-auto w-full max-w-2xl md:mx-0">
          <span className="mb-5 inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8963E]">
            PROVITY LAW CHAMBER
          </span>

          <h1 className="font-serif text-[34px] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[52px]">
            Strategic Legal Counsel for Modern Business
          </h1>

          <p className="mt-5 max-w-lg font-sans text-sm leading-7 text-[#B6C2D2] sm:text-base md:text-lg">
            Corporate, civil, criminal and family matters.
            Trusted legal guidance built on integrity,
            professionalism and experience.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 min-[420px]:flex-row">

            {/* Primary CTA */}
            <BookConsultationButton className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] border border-[#B8963E] bg-[#B8963E] px-[22px] py-3 font-sans text-sm font-semibold tracking-wide text-[#0B1F3A] transition-all duration-200 hover:-translate-y-[1px] hover:border-white hover:bg-white min-[420px]:w-auto">
              Book Consultation
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </BookConsultationButton>

            {/* Secondary CTA */}
            <Link
              href="/practice-areas"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-[4px] border border-white/40 bg-transparent px-[22px] py-3 font-sans text-sm font-medium tracking-wide text-white transition-all duration-200 hover:border-[#B8963E] hover:bg-[#1B3A6B] hover:text-white min-[420px]:w-auto"
            >
              Our Practice
            </Link>

          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="flex justify-center md:justify-end">
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#B8963E]/80 sm:h-48 sm:w-48 lg:h-56 lg:w-56">

            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-[#1B3A6B] sm:h-36 sm:w-36 lg:h-40 lg:w-40">
              <div className="h-12 w-12 rounded-full border border-[#B8963E]/60 bg-[#0B1F3A] sm:h-16 sm:w-16 lg:h-20 lg:w-20" />
            </div>

            <div className="absolute -right-2 top-8 h-3 w-3 rounded-full bg-[#B8963E]" />
            <div className="absolute -bottom-1 left-10 h-2 w-2 rounded-full bg-white/70" />

          </div>
        </div>

      </div>
    </section>
  );
}
