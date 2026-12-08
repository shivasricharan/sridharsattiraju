/**
 * Business facts. Source of truth: the SS Works business card.
 * Fields set to null are shown as "to be confirmed" until the owner supplies them.
 */
export const business = {
  brand: "SS Works",
  tagline: "for serious money matters.",
  name: "Sridhar Sattiraju",
  credentials: "FCMA, CFP®",
  designation: "AMFI Regd. Mutual Fund Distributor",
  arn: "284175",
  arnValidity: null as string | null,
  euin: null as string | null,
  grievanceContact: null as string | null,
  email: "ssattiraju@gmail.com",
  phone: "+91 9701234739",
  phoneHref: "tel:+919701234739",
  address: {
    street: "3-4-526/2/3/C, Opp Bank of Baroda, Barkatpura",
    city: "Hyderabad",
    postalCode: "500027",
    region: "Telangana",
    country: "India",
  },
  gstin: "36AMVPS9836K1ZT",
  linkedin: "https://in.linkedin.com/in/sridhar-sattiraju-b17a0b8",
  photoAlt: "Sridhar Sattiraju, AMFI-registered mutual fund distributor.",
};

export const addressLine = `${business.address.street}, ${business.address.city} – ${business.address.postalCode}, ${business.address.region}, ${business.address.country}`;
export const registrationLine = `${business.designation} | ARN ${business.arn}`;

export const disclosures = {
  risk: "Mutual Fund investments are subject to market risks. Read all scheme related documents carefully.",
  antiFraud:
    "SS Works and Sridhar Sattiraju will never request passwords, OTPs, bank credentials, or transaction credentials through unsolicited calls, messages, or email. Investments involve risk, and returns are never guaranteed.",
  scope:
    "Availability, facilitation, and eligibility are subject to applicable regulations, product availability, documentation, and approved business scope.",
  calculator:
    "Results are illustrative and based on the assumptions you enter. They are not a guarantee of investment returns or personalised investment advice.",
  education: "Resources are educational and do not constitute personalised investment advice.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/calculators", label: "Calculators & Tools" },
  { href: "/resources", label: "Resources" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
  { href: "/disclosures", label: "Disclosures" },
] as const;

export function siteUrl(): string {
  return (process.env.SITE_URL || process.env.URL || "http://localhost:3000").replace(/\/$/, "");
}

export const indexingAllowed = () => process.env.SITE_INDEXING === "true";
