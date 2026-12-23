
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PracticeCTA() {
  return (
    <section className="bg-white px-6 py-8 sm:py-10">
      <div className="mx-auto max-w-[1320px]">
        <Link
          href="/contact"
          className="group flex min-h-[64px] items-center justify-center gap-3 border border-[#0B1F3A] bg-[#0B1F3A] px-6 py-5 text-center font-sans text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:border-[#1B3A6B] hover:bg-[#1B3A6B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3A6B] sm:text-base"
        >
          <span>Discuss Your Matter With Us</span>

          <ArrowUpRight
            size={19}
            className="shrink-0 text-[#B8963E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
