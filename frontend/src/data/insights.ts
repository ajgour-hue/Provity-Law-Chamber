// TODO: Replace placeholders with verified articles approved by PROVITY Law Chamber.
// Do not invent article text, authors, or publication dates.

export type InsightCategory = "Corporate" | "Compliance" | "Disputes";

export type InsightPlaceholder = {
  slug: string;
  number: string;
  category: InsightCategory;
  title: string;
  summary: string;
  statusLabel: string;
  featured?: boolean;
};

export const insights: InsightPlaceholder[] = [
  {
    slug: "corporate-legal-compliance",
    number: "01",
    category: "Corporate",
    title: "TODO: Add Verified Corporate Law Article",
    summary:
      "TODO: Verified article summary and full text will be published here once supplied by the firm.",
    statusLabel: "TODO · Pending",
    featured: true,
  },
  {
    slug: "regulatory-compliance",
    number: "02",
    category: "Compliance",
    title: "TODO: Add Verified Compliance Article",
    summary:
      "TODO: Verified article summary and full text will be published here once supplied by the firm.",
    statusLabel: "TODO · Pending",
  },
  {
    slug: "dispute-resolution",
    number: "03",
    category: "Disputes",
    title: "TODO: Add Verified Dispute Resolution Article",
    summary:
      "TODO: Verified article summary and full text will be published here once supplied by the firm.",
    statusLabel: "TODO · Pending",
  },
];

export function getInsightBySlug(slug: string): InsightPlaceholder | undefined {
  return insights.find((item) => item.slug === slug);
}
