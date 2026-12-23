
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import InsightFilters from "./InsightFilters";

const articles = [
  {
    title: "Understanding Corporate Legal Compliance",
    category: "Corporate",
    slug: "corporate-legal-compliance",
    number: "01",
  },
  {
    title: "Why Regulatory Compliance Matters",
    category: "Compliance",
    slug: "regulatory-compliance",
    number: "02",
  },
  {
    title: "Understanding the Dispute Resolution Process",
    category: "Disputes",
    slug: "dispute-resolution",
    number: "03",
  },
];

export default function InsightsGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter(
          (article) => article.category === activeCategory
        );

  return (
    <section className="bg-white px-6 pt-8 pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1320px]">

        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#B8963E]">
              Explore Our Knowledge
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
              Latest Legal Insights
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-6 text-[#5B6B7F]">
            Browse our articles by subject to find relevant legal information.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 border-b border-[#E2E7F0] pb-7">
          <InsightFilters
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        </div>

        {/* Article Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="font-sans text-sm font-medium text-[#0B1F3A]">
            {activeCategory === "All"
              ? "All Articles"
              : `${activeCategory} Articles`}
          </p>

          <span className="font-sans text-xs text-[#8FA0B5]">
            {filteredArticles.length}{" "}
            {filteredArticles.length === 1 ? "Article" : "Articles"}
          </span>
        </div>

        {/* Articles */}
        {filteredArticles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex min-h-[235px] flex-col border border-[#E2E7F0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8963E] hover:shadow-[0_12px_32px_rgba(11,31,58,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8963E] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="border border-[#E2E7F0] bg-[#EEF1F6] px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#B8963E]">
                    {article.category}
                  </span>

                  <span className="font-serif text-2xl text-[#D5DCE7]">
                    {article.number}
                  </span>
                </div>

                <div className="mt-7 flex items-start gap-3">
                  <BookOpen
                    size={19}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-[#B8963E]"
                  />

                  <h3 className="font-serif text-xl font-semibold leading-snug text-[#0B1F3A] transition-colors group-hover:text-[#1B3A6B] sm:text-2xl">
                    {article.title}
                  </h3>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-[#E2E7F0] pt-5">
                  <span className="font-sans text-xs text-[#8FA0B5]">
                    General information only. Not legal advice.
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E2E7F0] text-[#B8963E] transition-all duration-300 group-hover:border-[#B8963E] group-hover:bg-[#0B1F3A] group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-[#E2E7F0] px-6 py-16 text-center">
            <p className="font-serif text-xl text-[#0B1F3A]">
              No articles found
            </p>
            <p className="mt-2 font-sans text-sm text-[#5B6B7F]">
              Try selecting another category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
