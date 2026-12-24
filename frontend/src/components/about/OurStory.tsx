import Image from "next/image";
import { UserRound } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function OurStory() {
  const { founder, foundedYear } = siteConfig;

  return (
    <section className="bg-white px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Founder Portrait or Placeholder */}
        <div className="relative min-h-[380px] overflow-hidden border border-[#E2E7F0] bg-[#EEF1F6] sm:min-h-[480px]">
          {founder.photoUrl ? (
            <Image
              src={founder.photoUrl}
              alt={`${founder.name}, ${founder.role}`}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          ) : (
            <div className="relative flex h-full min-h-[380px] flex-col items-center justify-center px-6 py-12 text-center sm:min-h-[480px]">
              <div className="pointer-events-none absolute inset-5 border border-[#B8963E]/40" />

              <div className="flex h-28 w-28 items-center justify-center border border-[#B8963E]/60 bg-[#0B1F3A] text-[#B8963E] sm:h-32 sm:w-32">
                <UserRound size={52} strokeWidth={1.2} aria-hidden="true" />
              </div>

              <p className="mt-7 font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                {founder.name}
              </p>

              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8963E]">
                {founder.role} · Est. {foundedYear}
              </p>

              <div className="mt-5 h-px w-12 bg-[#B8963E]/70" />

              <p className="mt-4 max-w-xs text-xs leading-5 text-[#5B6B7F]">
                TODO: Add verified founder photograph
              </p>
            </div>
          )}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B8963E]">
            About Our Firm · Founded {foundedYear}
          </p>

          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#0B1F3A] sm:text-4xl lg:text-5xl">
            Our Story and Founder
          </h2>

          <div className="mt-6 h-px w-16 bg-[#B8963E]" />

          <div className="mt-7 space-y-5 text-sm leading-7 text-[#5B6B7F] sm:text-base sm:leading-8">
            <p>
              Founded in {foundedYear} by {founder.name}, PROBITY Law Chamber
              is built on the principles of integrity, clarity and diligence in
              legal practice.
            </p>
            <p>
              Our approach focuses on understanding each matter, communicating
              clearly and providing thoughtful legal guidance across different
              areas of practice.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-[#B8963E] bg-[#EEF1F6] px-5 py-5 sm:px-7">
            <p className="font-serif text-xl italic text-[#0B1F3A] sm:text-2xl">
              “A thoughtful approach to every legal matter.”
            </p>
          </blockquote>

          <div className="mt-8 border-t border-[#E2E7F0] pt-6">
            <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
              {founder.name}
            </h3>
            <p className="mt-1 text-sm text-[#5B6B7F]">
              {founder.role} · Founded {foundedYear}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
