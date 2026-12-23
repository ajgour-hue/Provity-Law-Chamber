
import Image from "next/image";

export default function OurStory() {
  return (
    <section className="bg-white px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative min-h-[380px] overflow-hidden bg-[#EEF1F6] sm:min-h-[480px]">
          <Image
            src="/images/founder.jpg"
            alt="Founder of PROVITY LAW CHAMBER"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B8963E]">
            About Our Firm
          </p>

          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#0B1F3A] sm:text-4xl lg:text-5xl">
            Our Story and Founder
          </h2>

          <div className="mt-6 h-px w-16 bg-[#B8963E]" />

          <div className="mt-7 space-y-5 text-sm leading-7 text-[#5B6B7F] sm:text-base sm:leading-8">
            <p>
              PROVITY is founded on the principles of integrity,
              clarity and diligence in legal practice.
            </p>
            <p>
              Our approach focuses on understanding each matter,
              communicating clearly and providing thoughtful legal
              guidance across different areas of practice.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-[#B8963E] bg-[#EEF1F6] px-5 py-5 sm:px-7">
            <p className="font-serif text-xl italic text-[#0B1F3A] sm:text-2xl">
              “A thoughtful approach to every legal matter.”
            </p>
          </blockquote>

          <div className="mt-8 border-t border-[#E2E7F0] pt-6">
            <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
              Founder Name
            </h3>
            <p className="mt-1 text-sm text-[#5B6B7F]">
              Founder &amp; Advocate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
