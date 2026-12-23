
const sectors = [
  "Energy",
  "Mining",
  "Telecom",
  "Pharma",
  "Construction",
];

export default function Sectors() {
  return (
    <section className="bg-white px-6 py-2">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 border border-gray-200 bg-mist px-5 py-5 sm:flex-row sm:gap-7 md:min-h-[76px]">

        {/* Label */}
        <h3 className="shrink-0 font-serif text-lg font-semibold text-navy">
          Sectors We Serve
        </h3>

        <div className="hidden h-8 w-px bg-gray-300 sm:block" />

        {/* Sector Items */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {sectors.map((sector) => (
            <span
              key={sector}
              className="border border-royal/15 bg-white px-4 py-2 text-sm font-medium text-navy transition hover:border-gold hover:text-royal"
            >
              {sector}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
