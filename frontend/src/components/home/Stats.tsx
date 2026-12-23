
import { Award, BriefcaseBusiness, Users } from "lucide-react";

const stats = [
  {
    id: 1,
    value: "00+",
    label: "Years of Practice",
    icon: Award,
  },
  {
    id: 2,
    value: "000",
    label: "Matters Handled",
    icon: BriefcaseBusiness,
  },
  {
    id: 3,
    value: "00",
    label: "Advocates",
    icon: Users,
  },
];

export default function Stats() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-0 px-6 sm:grid-cols-3 lg:px-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.id}
              className={`group flex items-center justify-center gap-5 border-b border-[#E2E7F0] py-7 sm:border-b-0 sm:py-5 ${
                index !== stats.length - 1
                  ? "sm:border-r sm:border-[#E2E7F0]"
                  : ""
              }`}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[4px] border border-[#E2E7F0] bg-[#EEF1F6] transition-colors duration-200 group-hover:border-[#B8963E] group-hover:bg-[#0B1F3A]">
                <Icon
                  size={25}
                  strokeWidth={1.7}
                  className="text-[#B8963E] transition-colors duration-200"
                />
              </div>

              <div>
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl">
                  {stat.value}
                </h2>

                <p className="mt-1.5 font-sans text-sm font-medium text-[#5B6B7F]">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
