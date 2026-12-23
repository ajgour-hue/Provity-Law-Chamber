
import { Check, Scale, MessageSquareText } from "lucide-react";

const values = [
  {
    title: "Integrity",
    description:
      "Honesty, transparency and ethical conduct in every matter we handle.",
    icon: Scale,
  },
  {
    title: "Clarity",
    description:
      "Clear communication and practical guidance throughout the legal process.",
    icon: MessageSquareText,
  },
  {
    title: "Diligence",
    description:
      "Careful preparation, attention to detail and a considered approach.",
    icon: Check,
  },
];

export default function CoreValues() {
  return (
    <section className="bg-white px-6 py-16 md:py-20">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B8963E]">
            What Guides Us
          </p>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
            Our Core Values
          </h2>
          <div className="mx-auto mt-5 h-px w-16 bg-[#B8963E]" />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="group border border-[#E2E7F0] bg-[#EEF1F6] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8963E] hover:bg-white hover:shadow-[0_12px_30px_rgba(11,31,58,0.07)] sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-[#B8963E]/50 bg-[#0B1F3A] text-[#B8963E] group-hover:bg-[#1B3A6B]">
                  <Icon size={21} strokeWidth={1.7} />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-[#0B1F3A]">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#5B6B7F]">
                  {value.description}
                </p>

                <div className="mt-6 h-px w-10 bg-[#B8963E] transition-all group-hover:w-16" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
