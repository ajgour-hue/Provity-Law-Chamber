// TODO: Verify and update practice areas, descriptions, and scope once probity.docx is available.

export type PracticeIconName =
  | "building"
  | "scale"
  | "shield"
  | "users"
  | "house"
  | "landmark";

export type PracticeAreaItem = {
  slug: string;
  title: string;
  shortDescription: string;
  icon: PracticeIconName;
  scopePendingNote: string;
};

export const practiceAreas: PracticeAreaItem[] = [
  {
    slug: "corporate-law",
    title: "Corporate Law",
    shortDescription:
      "Legal guidance for business operations, corporate governance and commercial matters.",
    icon: "building",
    scopePendingNote:
      "TODO: Add verified Corporate Law services and details from probity.docx.",
  },
  {
    slug: "civil-law",
    title: "Civil Law",
    shortDescription:
      "Legal representation and guidance in civil disputes and related matters.",
    icon: "scale",
    scopePendingNote:
      "TODO: Add verified Civil Law services and details from probity.docx.",
  },
  {
    slug: "criminal-law",
    title: "Criminal Law",
    shortDescription:
      "Legal assistance in criminal proceedings and defence matters.",
    icon: "shield",
    scopePendingNote:
      "TODO: Add verified Criminal Law services and details from probity.docx.",
  },
  {
    slug: "family-law",
    title: "Family Law",
    shortDescription:
      "Guidance for family disputes and personal legal matters.",
    icon: "users",
    scopePendingNote:
      "TODO: Add verified Family Law services and details from probity.docx.",
  },
  {
    slug: "property-law",
    title: "Property Law",
    shortDescription:
      "Assistance with property transactions, ownership and disputes.",
    icon: "house",
    scopePendingNote:
      "TODO: Add verified Property Law services and details from probity.docx.",
  },
  {
    slug: "banking-law",
    title: "Banking Law",
    shortDescription:
      "Legal support for banking, finance and recovery-related matters.",
    icon: "landmark",
    scopePendingNote:
      "TODO: Add verified Banking Law services and details from probity.docx.",
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeAreaItem | undefined {
  return practiceAreas.find((area) => area.slug === slug);
}
