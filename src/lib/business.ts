export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://rivas-martinez-cleaning-website.vercel.app";

export const BUSINESS = {
  name: "Rivas Martinez Cleaning Services",
  shortName: "Rivas Martinez",
  tagline: "Cleaning Services",
  city: "Houston",
  state: "Texas",
  stateAbbr: "TX",
  country: "USA",
  region: "Harris County",
  streetAddress: "642 Arvana St",
  postalCode: "77034",
  fullAddress: "642 Arvana St, Houston, TX 77034",
  phoneDisplay: "+1 (281) 908-8284",
  phoneHref: "tel:+12819088284",
  // Owner-configurable optional contact email via env var (not publicly verified)
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  googleRating: 4.8,
  googleReviewCount: 213,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rivas+Martinez+Cleaning+Services+642+Arvana+St+Houston+TX+77034",
  googleDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=642+Arvana+St+Houston+TX+77034",
} as const;

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  note: string;
  image?: string;
  imageAlt?: string;
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "residential-cleaning",
    title: "Residential Cleaning",
    category: "Home Care",
    description:
      "Routine and one-time cleaning designed to keep living spaces, bedrooms, and high-traffic areas orderly, fresh, and welcoming.",
    note: "Confirm exact checklist & frequency when requesting a quote.",
    image: "/images/service-home.jpg",
    imageAlt:
      "Sunlit, neatly cleaned Houston bedroom with crisp ivory linens, sage throw blanket, and gleaming hardwood floors",
    highlights: [
      "Living areas, bedrooms & common spaces",
      "Dusting, vacuuming & floor care",
      "One-time or recurring scheduling options",
    ],
  },
  {
    id: "kitchen-bathroom-care",
    title: "Kitchen & Bathroom Detailing",
    category: "Focused Areas",
    description:
      "Careful surface cleaning for busy kitchens and bathrooms—focusing on countertops, sinks, fixtures, and everyday buildup.",
    note: "Confirm specific appliances or tile scope when calling.",
    image: "/images/service-kitchen.jpg",
    imageAlt:
      "Spotless modern kitchen with sage green cabinetry, warm white marble countertops, brushed brass faucet, and neatly folded linen towel",
    highlights: [
      "Countertops, backsplashes & exterior surfaces",
      "Sinks, faucets & high-touch handles",
      "Bathroom vanity, mirror & shower area care",
    ],
  },
  {
    id: "office-cleaning",
    title: "Office & Workspace Cleaning",
    category: "Commercial",
    description:
      "Thoughtful cleaning for Houston offices and work environments so desks, meeting areas, and shared spaces stay presentable for staff and guests.",
    note: "Availability and after-hours scheduling confirmed by phone.",
    image: "/images/service-office.jpg",
    imageAlt:
      "Calm, spotless boutique office workspace with warm oak desk, ivory chairs, subtle forest green wall, and natural daylight",
    highlights: [
      "Workstations, desks & conference rooms",
      "Reception areas & shared surfaces",
      "Flexible scheduling based on business hours",
    ],
  },
];

export const ADDITIONAL_INQUIRIES = [
  {
    id: "deep-cleaning",
    title: "Deep Cleaning",
    description:
      "More thorough, top-to-bottom cleaning for spaces that need extra attention beyond routine upkeep. Scope is tailored to your property.",
  },
  {
    id: "general-home-cleaning",
    title: "General Home Upkeep",
    description:
      "Practical day-to-day cleaning requests for Houston households looking for dependable help keeping their home comfortable.",
  },
  {
    id: "custom-cleaning-request",
    title: "Custom Cleaning Requests",
    description:
      "Have a specific area or one-off cleaning need? Share the details and confirm availability directly with the team.",
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Strong Local Reputation",
    description:
      "Rated 4.8 out of 5 across 213 Google reviews in the Houston area—reflecting consistent feedback from local customers.",
    icon: "star" as const,
  },
  {
    number: "02",
    title: "Attention to Detail",
    description:
      "Public customer feedback commonly highlights thoroughness and careful attention to the everyday details that make a space feel refreshed.",
    icon: "sparkles" as const,
  },
  {
    number: "03",
    title: "Direct, Honest Communication",
    description:
      "Call directly to discuss your property, preferred timing, and exact cleaning scope—with no guesswork or automated runaround.",
    icon: "phone" as const,
  },
  {
    number: "04",
    title: "Houston-Based Service",
    description:
      "Located in Houston, Texas (TX 77034), serving homes and workplaces across the local community.",
    icon: "mapPin" as const,
  },
] as const;

export const REVIEW_THEMES = [
  "Thoroughness",
  "Attention to detail",
  "Reliability",
  "Professionalism",
] as const;

export const SERVICE_OPTIONS = [
  "Residential Cleaning",
  "Deep Cleaning",
  "Kitchen & Bathroom Detailing",
  "Office / Workspace Cleaning",
  "General Home Upkeep",
  "Other / Custom Request",
] as const;

export const PROPERTY_TYPES = [
  "House",
  "Apartment / Condo",
  "Townhome",
  "Office / Commercial Space",
  "Other",
] as const;
