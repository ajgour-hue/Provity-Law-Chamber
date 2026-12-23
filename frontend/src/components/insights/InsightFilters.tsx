
"use client";

import {
  Building2,
  FileCheck2,
  Scale,
  LayoutGrid,
} from "lucide-react";

type InsightFiltersProps = {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
};

const categories = [
  { name: "All", icon: LayoutGrid },
  { name: "Corporate", icon: Building2 },
  { name: "Compliance", icon: FileCheck2 },
  { name: "Disputes", icon: Scale },
];

export default function InsightFilters({
  activeCategory,
  setActiveCategory,
}: InsightFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => {
        const Icon = category.icon;
        const isActive = activeCategory === category.name;

        return (
          <button
            key={category.name}
            type="button"
            onClick={() => setActiveCategory(category.name)}
            aria-pressed={isActive}
            className={`inline-flex min-h-11 items-center gap-2 border px-5 py-3 font-sans text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E] ${
              isActive
                ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                : "border-[#E2E7F0] bg-white text-[#5B6B7F] hover:border-[#B8963E] hover:text-[#0B1F3A]"
            }`}
          >
            <Icon size={16} strokeWidth={1.8} />
            {category.name}
          </button>
        );
      })}
    </div>
  );
}
