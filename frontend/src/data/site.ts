export const siteConfig = {
  firmName: "PROBITY Law Chamber",
  shortName: "PROBITY",
  tagline: "LAW CHAMBER",
  foundedYear: 2016,
  founder: {
    name: "Adv. R.N. Mishra",
    role: "Founder & Advocate",
    // TODO: Set to a verified image path once founder photo is added to public/images/
    photoUrl: null as string | null,
    // TODO: Replace with verified qualifications from probity.docx
    qualification: "TODO: Add verified qualifications",
  },
  office: {
    // Existing address in repo; TODO: verify against probity.docx
    address:
      "Near Zindal Hospital, Tirupati Street, Ayodhya Bypass, Bhopal, Madhya Pradesh, India",
    shortAddress: "Ayodhya Bypass, Bhopal",
    // TODO: Replace null values once confirmed contact details are provided
    hours: null as string | null,
    phone: null as string | null,
    email: null as string | null,
    whatsapp: null as string | null,
  },
  apiBaseUrl: (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
  ).replace(/\/+$/, ""),
};
