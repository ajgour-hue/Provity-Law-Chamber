import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BookConsultationButton from "@/components/booking/BookConsultationButton";
import { getInsightBySlug, insights } from "@/data/insights";

type InsightDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return insights.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: InsightDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getInsightBySlug(slug);

  if (!item) {
    return { title: "Insight Not Found | PROBITY Law Chamber" };
  }

  return {
    title: `${item.category} Insight (TODO) | PROBITY Law Chamber`,
    description: item.summary,
  };
}

export default async function InsightDetailPage({
  params,
}: InsightDetailProps) {
  const { slug } = await params;
  const item = getInsightBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="bg-white">
        <section className="bg-[#0B1F3A] px-6 py-14 text-white sm:py-20">
          <div className="mx-auto max-w-[960px]">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B8963E] transition hover:text-white"
            >
              <ArrowLeft size={15} />
              Back to Insights
            </Link>

            <p className="mt-7 inline-block border border-[#B8963E]/50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8963E]">
              {item.category} · {item.statusLabel}
            </p>

            <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl">
              {item.title}
            </h1>
          </div>
        </section>

        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-[960px] space-y-8">
            <div className="border border-[#E2E7F0] bg-[#EEF1F6] p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#B8963E]/50 bg-[#0B1F3A] text-[#B8963E]">
                  <BookOpen size={22} strokeWidth={1.6} />
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                    Article Pending Publication
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#5B6B7F] sm:text-base">
                    {item.summary}
                  </p>
                  <p className="mt-4 text-xs text-[#8FA0B5]">
                    General information only. Not legal advice.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-5 border border-[#1B3A6B] bg-[#0B1F3A] p-7 text-white sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="font-serif text-2xl font-semibold">
                  Have a question about this subject?
                </h3>
                <p className="mt-2 text-sm text-[#B6C2D2]">
                  Schedule a consultation with our office to discuss your
                  matter.
                </p>
              </div>

              <BookConsultationButton className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-[#B8963E] bg-[#B8963E] px-6 py-3 text-sm font-semibold text-[#0B1F3A] transition hover:border-white hover:bg-white">
                Book a Consultation
                <ArrowUpRight size={17} />
              </BookConsultationButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
