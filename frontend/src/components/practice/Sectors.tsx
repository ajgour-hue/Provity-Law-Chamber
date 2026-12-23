
const sectors = [
  "Energy",
  "Mining",
  "Telecom",
  "Pharma",
  "Construction",
];

export default function Sectors() {
  return (
    <section className="bg-white px-6 py-6 sm:py-8">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-center gap-5 border border-[#E2E7F0] bg-[#EEF1F6] px-5 py-6 sm:flex-row sm:gap-7 md:min-h-[88px] md:px-7">

        {/* Section Label */}
        <h3 className="shrink-0 font-serif text-lg font-semibold tracking-tight text-[#0B1F3A]">
          Sectors We Serve
        </h3>

        {/* Divider */}
        <div className="hidden h-8 w-px shrink-0 bg-[#D5DCE7] sm:block" />

        {/* Sector Items */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {sectors.map((sector) => (
            <span
              key={sector}
              className="border border-[#E2E7F0] bg-white px-4 py-2.5 font-sans text-xs font-semibold tracking-wide text-[#0B1F3A] transition-colors duration-200 hover:border-[#B8963E] hover:bg-[#0B1F3A] hover:text-white sm:text-sm"
            >
              {sector}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
