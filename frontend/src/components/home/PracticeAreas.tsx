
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
    <section className="bg-[#EEF1F6] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-8">

        {/* SECTION HEADING */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <p className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8963E]">
              What We Do
            </p>

            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-[46px]">
              Our Practice Areas
            </h2>

            <p className="mt-5 max-w-xl font-sans text-sm leading-7 text-[#5B6B7F] sm:text-base">
              Legal services designed to address diverse
              personal and business requirements.
            </p>
          </div>

          <Link
            href="/practice-areas"
            className="group inline-flex w-fit items-center gap-2 border-b border-[#B8963E] pb-1 font-sans text-sm font-semibold text-[#0B1F3A] transition-colors duration-200 hover:text-[#B8963E]"
          >
            View All Practices
            <ArrowUpRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

        {/* PRACTICE CARDS */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {practices.map((practice) => {
            const Icon = practice.icon;

            return (
              <Link
                href={`/practice-areas/${practice.slug}`}
                key={practice.title}
                className="group flex h-full flex-col rounded-[4px] border border-[#E2E7F0] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8963E]/60 hover:shadow-[0_16px_40px_rgba(11,31,58,0.09)] sm:p-8"
              >

                {/* ICON */}
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-[4px] border border-[#E2E7F0] bg-[#EEF1F6] transition-all duration-300 group-hover:border-[#B8963E] group-hover:bg-[#0B1F3A]">

                  <Icon
                    size={26}
                    strokeWidth={1.6}
                    className="text-[#1B3A6B] transition-colors duration-300 group-hover:text-[#B8963E]"
                  />

                </div>

                {/* TITLE */}
                <h3 className="font-serif text-xl font-semibold leading-snug text-[#0B1F3A] transition-colors duration-200 group-hover:text-[#1B3A6B] sm:text-2xl">
                  {practice.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 min-h-[84px] font-sans text-sm leading-7 text-[#5B6B7F]">
                  {practice.description}
                </p>

                {/* BOTTOM LINK */}
                <div className="mt-auto flex items-center justify-between border-t border-[#E2E7F0] pt-5">

                  <span className="font-sans text-sm font-semibold text-[#0B1F3A] transition-colors duration-200 group-hover:text-[#B8963E]">
                    Explore Practice
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-[#B8963E] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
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
