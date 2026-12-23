
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

const articles = [
  {
    category: "Corporate",
    date: "Legal Insights",
    title: "Understanding Corporate Governance and Compliance",
    description:
      "An overview of governance principles and compliance considerations for modern businesses.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900",
  },
  {
    category: "Compliance",
    date: "Legal Insights",
    title: "Important Legal Considerations for Businesses",
    description:
      "Explore key legal considerations that businesses should understand while operating.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900",
  },
  {
    category: "Disputes",
    date: "Legal Insights",
    title: "Understanding Civil Dispute Resolution",
    description:
      "An introduction to legal processes and considerations in civil disputes.",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900",
  },
];

export default function LatestInsights() {
  return (
    <section className="bg-[#EEF1F6] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-8">

        {/* SECTION HEADING */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <p className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8963E]">
              Knowledge & Perspectives
            </p>

            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-[46px]">
              Latest Insights
            </h2>

            <p className="mt-5 max-w-xl font-sans text-sm leading-7 text-[#5B6B7F] sm:text-base">
              Legal perspectives, updates and information
              across areas of law.
            </p>
          </div>

          <Link
            href="/insights"
            className="group inline-flex w-fit items-center gap-2 border-b border-[#B8963E] pb-1 font-sans text-sm font-semibold text-[#0B1F3A] transition-colors duration-200 hover:text-[#B8963E]"
          >
            View All Articles
            <ArrowUpRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

        {/* ARTICLE CARDS */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {articles.map((article) => (
            <article
              key={article.title}
              className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-[#E2E7F0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B8963E]/50 hover:shadow-[0_16px_40px_rgba(11,31,58,0.10)]"
            >

              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden bg-[#EEF1F6]">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-[#0B1F3A]/5 transition-colors duration-300 group-hover:bg-transparent" />

                <span className="absolute left-5 top-5 rounded-[3px] border border-white/30 bg-[#0B1F3A]/90 px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-white">
                  {article.category}
                </span>
              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">

                <div className="flex items-center gap-2 font-sans text-xs text-[#5B6B7F]">
                  <CalendarDays size={14} className="text-[#B8963E]" />
                  <span>{article.date}</span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-[#0B1F3A] transition-colors duration-200 group-hover:text-[#1B3A6B] sm:text-2xl">
                  {article.title}
                </h3>

                <p className="mt-4 font-sans text-sm leading-7 text-[#5B6B7F]">
                  {article.description}
                </p>

                {/* READ MORE */}
                <div className="mt-auto pt-7">
                  <div className="border-t border-[#E2E7F0] pt-5">

                    <Link
                      href="/insights"
                      className="group/link inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#0B1F3A] transition-colors duration-200 hover:text-[#B8963E]"
                    >
                      Read Article
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </Link>

                  </div>

                  <p className="mt-5 border-t border-[#E2E7F0] pt-4 font-sans text-[11px] leading-5 text-[#8FA0B5]">
                    General information only. Not legal advice.
                  </p>
                </div>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
