import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PracticeIcon from "@/components/practice/PracticeIcon";
import BookConsultationButton from "@/components/booking/BookConsultationButton";
import {
  getPracticeAreaBySlug,
  practiceAreas,
} from "@/data/practiceAreas";

type PracticeAreaDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PracticeAreaDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);

  if (!area) {
    return {
      title: "Practice Area Not Found | PROVITY Law Chamber",
    };
  }

  return {
    title: `${area.title} | PROVITY Law Chamber`,
    description: area.shortDescription,
  };
}

export default async function PracticeAreaDetailPage({
  params,
}: PracticeAreaDetailProps) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  const otherAreas = practiceAreas.filter((item) => item.slug !== area.slug);

  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Header Band */}
        <section className="bg-[#0B1F3A] px-6 py-14 text-white sm:py-20">
          <div className="mx-auto max-w-[1320px]">
            <Link
              href="/practice-areas"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B8963E] transition hover:text-white"
            >
              <ArrowLeft size={15} />
              All Practice Areas
            </Link>

            <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#B8963E]/60 bg-[#1B3A6B] text-[#B8963E]">
                <PracticeIcon name={area.icon} size={30} strokeWidth={1.6} />
              </div>

              <div className="max-w-3xl">
                <h1 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl">
                  {area.title}
                </h1>
                <p className="mt-4 text-sm leading-7 text-[#B6C2D2] sm:text-base">
                  {area.shortDescription}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[1.5fr_0.8fr]">
            <div className="space-y-8">
              <div className="border border-[#E2E7F0] bg-[#EEF1F6] p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8963E]">
                  Overview &amp; Scope
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                  {area.title} Advisory
                </h2>
                <div className="mt-4 h-px w-14 bg-[#B8963E]" />
                <p className="mt-5 text-sm leading-7 text-[#5B6B7F] sm:text-base">
                  {area.shortDescription}
                </p>
                <p className="mt-5 border-l-2 border-[#B8963E] bg-white px-5 py-4 text-sm leading-6 text-[#5B6B7F]">
                  {area.scopePendingNote}
                </p>
              </div>

              <div className="flex flex-col items-start justify-between gap-5 border border-[#1B3A6B] bg-[#0B1F3A] p-7 text-white sm:flex-row sm:items-center sm:p-8">
                <div>
                  <h3 className="font-serif text-2xl font-semibold">
                    Need assistance in {area.title}?
                  </h3>
                  <p className="mt-2 text-sm text-[#B6C2D2]">
                    Schedule a consultation to discuss your requirements.
                  </p>
                </div>

                <BookConsultationButton
                  defaultPracticeArea={area.title}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-[#B8963E] bg-[#B8963E] px-6 py-3 text-sm font-semibold text-[#0B1F3A] transition hover:border-white hover:bg-white"
                >
                  Book a Consultation
                  <ArrowUpRight size={17} />
                </BookConsultationButton>
              </div>
            </div>

            <aside className="border border-[#E2E7F0] bg-white p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8963E]">
                Explore More
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A]">
                Other Practice Areas
              </h3>

              <ul className="mt-6 divide-y divide-[#E2E7F0]">
                {otherAreas.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/practice-areas/${item.slug}`}
                      className="group flex items-center justify-between py-4 text-sm font-semibold text-[#0B1F3A] transition hover:text-[#B8963E]"
                    >
                      <span>{item.title}</span>
                      <ArrowUpRight
                        size={16}
                        className="text-[#B8963E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
