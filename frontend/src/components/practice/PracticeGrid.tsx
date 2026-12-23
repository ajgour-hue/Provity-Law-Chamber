
import Link from "next/link";
import {
  Building2,
  Scale,
  ShieldCheck,
  Users,
  House,
  Landmark,
  ArrowUpRight,
} from "lucide-react";

const practices = [
  {
    title: "Corporate Law",
    description:
      "Legal guidance for business operations, corporate governance and commercial matters.",
    icon: Building2,
    slug: "corporate-law",
  },
  {
    title: "Civil Law",
    description:
      "Legal representation and guidance in civil disputes and related matters.",
    icon: Scale,
    slug: "civil-law",
  },
  {
    title: "Criminal Law",
    description:
      "Legal assistance in criminal proceedings and defence matters.",
    icon: ShieldCheck,
    slug: "criminal-law",
  },
  {
    title: "Family Law",
    description:
      "Guidance for family disputes and personal legal matters.",
    icon: Users,
    slug: "family-law",
  },
  {
    title: "Property Law",
    description:
      "Assistance with property transactions, ownership and disputes.",
    icon: House,
    slug: "property-law",
  },
  {
    title: "Banking Law",
    description:
      "Legal support for banking, finance and recovery-related matters.",
    icon: Landmark,
    slug: "banking-law",
  },
];

export default function PracticeAreas() {
  return (
    <section className="bg-[#EEF1F6] py-20 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#B8963E]">
              What We Do
            </p>

            <h2 className="max-w-2xl font-serif text-4xl font-semibold tracking-tight text-[#0B1F3A] md:text-5xl">
              Our Practice Areas
            </h2>

            <p className="mt-5 max-w-xl font-sans text-base leading-8 text-[#5B6B7F]">
              Legal services designed to address diverse
              personal and business requirements.
            </p>
          </div>

          <Link
            href="/practice-areas"
            className="group inline-flex w-fit items-center gap-2 font-sans text-sm font-semibold text-[#1B3A6B] transition-colors duration-200 hover:text-[#B8963E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3A6B]"
          >
            View All Practices
            <ArrowUpRight
              size={18}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Practice Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {practices.map((practice) => {
            const Icon = practice.icon;

            return (
              <Link
                href={`/practice-areas/${practice.slug}`}
                key={practice.title}
                className="group flex flex-col border border-[#E2E7F0] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8963E] hover:shadow-[0_8px_24px_rgba(11,31,58,0.07)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3A6B] sm:p-8"
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-[4px] border border-[#E2E7F0] bg-[#EEF1F6] transition-colors duration-200 group-hover:border-[#0B1F3A] group-hover:bg-[#0B1F3A]">
                  <Icon
                    size={26}
                    strokeWidth={1.7}
                    className="text-[#1B3A6B] transition-colors duration-200 group-hover:text-[#B8963E]"
                  />
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                  {practice.title}
                </h3>

                <p className="mt-4 min-h-[84px] font-sans text-sm leading-7 text-[#5B6B7F]">
                  {practice.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-[#E2E7F0] pt-5">
                  <span className="font-sans text-sm font-semibold text-[#1B3A6B] transition-colors duration-200 group-hover:text-[#B8963E]">
                    Explore Practice
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-[#B8963E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
