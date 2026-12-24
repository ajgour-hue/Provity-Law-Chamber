import { UserRound } from "lucide-react";
import { siteConfig } from "@/data/site";

const teamMembers = [
  {
    role: siteConfig.founder.role,
    name: siteConfig.founder.name,
    qualification: `${siteConfig.founder.qualification} · Est. ${siteConfig.foundedYear}`,
    areas: "TODO: Confirm practice areas from probity.docx",
  },
  {
    role: "TODO: Role",
    name: "TODO: Team Member",
    qualification: "TODO: Add verified qualifications",
    areas: "TODO: Add verified practice areas",
  },
  {
    role: "TODO: Role",
    name: "TODO: Team Member",
    qualification: "TODO: Add verified qualifications",
    areas: "TODO: Add verified practice areas",
  },
  {
    role: "TODO: Role",
    name: "TODO: Team Member",
    qualification: "TODO: Add verified qualifications",
    areas: "TODO: Add verified practice areas",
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
            Professional profiles highlighting qualifications, experience and
            areas of practice. Additional team member profiles are marked TODO
            pending verification.
          </p>
        </div>

        {/* Team Cards */}
        <div className="group/team grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <article
              key={`${member.name}-${index}`}
              tabIndex={0}
              className="
                group/card relative overflow-hidden
                border border-[#E2E7F0] bg-white
                transition-all duration-500 ease-out

                hover:z-10
                hover:-translate-y-2
                hover:border-[#B8963E]
                hover:shadow-[0_18px_45px_rgba(11,31,58,0.12)]

                focus-visible:z-10
                focus-visible:-translate-y-2
                focus-visible:border-[#B8963E]
                focus-visible:outline-none
                focus-visible:shadow-[0_18px_45px_rgba(11,31,58,0.12)]
              "
            >
              {/* Profile Placeholder */}
              <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden bg-[#EEF1F6]">
                <div className="flex h-24 w-24 items-center justify-center border border-[#D5DCE7] bg-white transition-transform duration-500 group-hover/card:scale-110">
                  <UserRound
                    size={48}
                    strokeWidth={1}
                    className={index === 0 ? "text-[#0B1F3A]" : "text-[#8FA0B5]"}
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
