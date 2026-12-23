
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FeaturedInsight() {
  return (
    <section className="bg-white px-6 pt-14 pb-10 sm:pt-16">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#B8963E]" />
          <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#B8963E]">
            Editor's Pick
          </p>
        </div>

        <article className="grid overflow-hidden border border-[#E2E7F0] bg-[#EEF1F6] md:grid-cols-2">
          <div className="relative min-h-[250px] bg-[#DCE2EA] sm:min-h-[340px]">
            <Image
              src="/images/featured-insight.jpg"
              alt="Featured legal article"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
            <span className="w-fit border border-[#B8963E]/40 bg-white px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-[#B8963E]">
              Featured Article
            </span>

            <h2 className="mt-5 font-serif text-2xl font-semibold leading-tight text-[#0B1F3A] sm:text-3xl lg:text-4xl">
              Understanding Important Legal Developments
            </h2>

            <p className="mt-5 max-w-lg font-sans text-sm leading-7 text-[#5B6B7F]">
              Explore an overview of relevant legal developments and their
              implications for businesses and individuals.
            </p>

            <Link
              href="/insights/corporate-legal-compliance"
              className="mt-7 inline-flex w-fit items-center gap-3 border-b border-[#B8963E] pb-2 font-sans text-sm font-semibold text-[#0B1F3A] transition-colors hover:text-[#B8963E]"
            >
              Read Featured Article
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
