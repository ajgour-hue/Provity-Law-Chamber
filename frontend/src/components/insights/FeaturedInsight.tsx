import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { insights } from "@/data/insights";

export default function FeaturedInsight() {
  const featured = insights.find((item) => item.featured) ?? insights[0];

  return (
    <section className="bg-white px-6 pt-14 pb-10 sm:pt-16">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#B8963E]" />
          <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#B8963E]">
            Editor&apos;s Pick
          </p>
        </div>

        <article className="grid overflow-hidden border border-[#E2E7F0] bg-[#EEF1F6] md:grid-cols-2">
          <div className="relative flex min-h-[250px] flex-col items-center justify-center bg-[#0B1F3A] p-8 text-center sm:min-h-[340px]">
            <div className="pointer-events-none absolute inset-5 border border-[#B8963E]/35" />
            <div className="flex h-16 w-16 items-center justify-center border border-[#B8963E]/60 bg-[#1B3A6B] text-[#B8963E]">
              <BookOpen size={28} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="mt-5 font-serif text-lg text-white">
              Featured Article Placeholder
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#B6C2D2]">
              TODO: Add verified image
            </p>
          </div>

          <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
            <span className="w-fit border border-[#B8963E]/40 bg-white px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-[#B8963E]">
              {featured.category} · {featured.statusLabel}
            </span>

            <h2 className="mt-5 font-serif text-2xl font-semibold leading-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl">
              {featured.title}
            </h2>

            <p className="mt-5 max-w-lg font-sans text-sm leading-7 text-[#5B6B7F]">
              {featured.summary}
            </p>

            <Link
              href={`/insights/${featured.slug}`}
              className="mt-7 inline-flex w-fit items-center gap-3 border-b border-[#B8963E] pb-2 font-sans text-sm font-semibold text-[#0B1F3A] transition-colors hover:text-[#B8963E]"
            >
              View Article Slot
              <ArrowUpRight size={18} />
            </Link>

            <p className="mt-6 border-t border-[#D8DEE8] pt-4 font-sans text-xs leading-5 text-[#8FA0B5]">
              General information only. Not legal advice.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
