
import { ArrowUpRight, UserRound } from "lucide-react";

const teamMembers = [
  {
    role: "Founder",
    name: "Founder Name",
    qualification: "Add verified qualifications",
    areas: "Corporate · Civil",
  },
  {
    role: "Partner",
    name: "Partner Name",
    qualification: "Add verified qualifications",
    areas: "Corporate · Banking",
  },
  {
    role: "Associate",
    name: "Associate Name",
    qualification: "Add verified qualifications",
    areas: "Criminal · Civil",
  },
  {
    role: "Associate",
    name: "Associate Name",
    qualification: "Add verified qualifications",
    areas: "Family · Property",
  },
];

export default function TeamGrid() {
  return (
    <section className="bg-white px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-[1320px]">

        {/* Section Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#B8963E]">
            The Team
          </p>

          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#0B1F3A] md:text-4xl">
            Meet Our Legal Professionals
          </h2>

          <p className="mt-4 font-sans text-sm leading-7 text-[#5B6B7F] sm:text-base">
            Professional profiles highlighting qualifications,
            experience and areas of practice.
          </p>
        </div>

        {/* Team Cards */}
        <div className="group/team grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <article
              key={`${member.role}-${index}`}
              tabIndex={0}
              className="
                group/card relative overflow-hidden
                border border-[#E2E7F0] bg-white
                transition-all duration-500 ease-out

                hover:z-10
                hover:-translate-y-3
                hover:scale-[1.03]
                hover:border-[#B8963E]
                hover:shadow-[0_18px_45px_rgba(11,31,58,0.16)]

                focus-visible:z-10
                focus-visible:-translate-y-3
                focus-visible:border-[#B8963E]
                focus-visible:outline-none
                focus-visible:shadow-[0_18px_45px_rgba(11,31,58,0.16)]

                group-hover/team:blur-[3px]
                group-hover/team:opacity-40
                group-focus-within/team:blur-[3px]
                group-focus-within/team:opacity-40

                hover:!blur-none
                hover:!opacity-100
                focus-visible:!blur-none
                focus-visible:!opacity-100
              "
            >
              {/* Profile Placeholder */}
              <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden bg-[#EEF1F6]">
                <div className="flex h-24 w-24 items-center justify-center border border-[#D5DCE7] bg-white transition-transform duration-500 group-hover/card:scale-110">
                  <UserRound
                    size={48}
                    strokeWidth={1}
                    className="text-[#8FA0B5]"
                    aria-hidden="true"
                  />
                </div>

                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#B8963E] transition-all duration-500 group-hover/card:w-full" />
              </div>

              {/* Profile Details */}
              <div className="p-5 sm:p-6">
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.17em] text-[#B8963E]">
                  {member.role}
                </p>

                <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">
                  {member.name}
                </h3>

                <p className="mt-3 min-h-[48px] font-sans text-sm leading-6 text-[#5B6B7F]">
                  {member.qualification}
                </p>

                <div className="mt-5 border-t border-[#E2E7F0] pt-4">
                  <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Practice Areas
                  </p>

                  <p className="mt-2 font-sans text-sm leading-6 text-[#5B6B7F]">
                    {member.areas}
                  </p>
                </div>

                <div className="mt-5 flex justify-end">
                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.7}
                    className="text-[#B8963E] transition-transform duration-300 group-hover/card:translate-x-1 group-hover/card:-translate-y-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
