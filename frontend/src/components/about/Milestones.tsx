
import { CalendarDays } from "lucide-react";

const milestones = [
  {
    year: "2016",
    title: "Firm Established",
    description:
      "PROVITY Law Chamber was founded by Adv. R.N. Mishra in 2016.",
  },
  {
    year: "TODO",
    title: "Practice Expansion",
    description:
      "TODO: Add verified information about the development of practice areas from probity.docx.",
  },
  {
    year: "TODO",
    title: "Key Milestone",
    description:
      "TODO: Add an important verified achievement or professional milestone from probity.docx.",
  },
];

export default function Milestones() {
  return (
    <section className="bg-[#EEF1F6] px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B8963E]">
            Our Journey
          </p>

          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#0B1F3A] sm:text-4xl md:text-5xl">
            Milestones That Shape Our Journey
          </h2>

          <div className="mx-auto mt-6 h-px w-16 bg-[#B8963E]" />

          <p className="mt-6 text-sm leading-7 text-[#5B6B7F] sm:text-base sm:leading-8">
            A timeline of the firm&apos;s verified history,
            development and professional milestones.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-5 left-[11px] top-5 w-px bg-[#B8963E]/50 sm:left-[15px]" />

          <div className="space-y-8 md:space-y-10">
            {milestones.map((item) => (
              <article
                key={`${item.year}-${item.title}`}
                className="relative pl-10 sm:pl-12"
              >
                <span className="absolute left-0 top-7 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#B8963E] bg-white sm:h-8 sm:w-8">
                  <span className="h-2 w-2 rounded-full bg-[#B8963E]" />
                </span>

                <div className="border border-[#E2E7F0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8963E] hover:shadow-[0_12px_30px_rgba(11,31,58,0.07)] sm:p-8">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#B8963E]">
                    <CalendarDays size={16} />
                    <span>{item.year}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5B6B7F] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
