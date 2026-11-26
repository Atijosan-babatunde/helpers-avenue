/**
 * Single source of truth for company details. Change a number or address here and it
 * updates in the header, footer, every page, the structured data and the emails.
 */
export const site = {
  name: "Helpers Avenue",
  legalName: "Helpers Avenue Ltd",
  tagline: "Empowering Independence. Enriching Lives.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://helpersavenue.co.uk",
  phone: { display: "01603 555220", href: "tel:+441603555220", e164: "+441603555220" },
  email: "info@helpersavenue.co.uk",
  address: {
    line1: "33 Earlham West Centre",
    town: "Norwich",
    county: "Norfolk",
    postcode: "NR5 8AD",
    country: "GB",
    directions:
      "https://www.google.com/maps/search/?api=1&query=33%20Earlham%20West%20Centre%2C%20Norwich%20NR5%208AD",
    geo: { lat: 52.6346, lng: 1.2387 },
  },
  areas: ["Norwich", "Watton", "Surrounding Norfolk"],
  companyNumber: "11300760",
  icoNumber: "ZA350784",
  registeredIn: "England & Wales",
  registeredManager: "Abimbola Akinsiku",
  safeguarding: { label: "Norfolk adult safeguarding", display: "0344 800 8020", href: "tel:+443448008020" },
  cqc: {
    rating: "Good",
    published: "19 September 2019",
    short: "Sep 2019",
    url: "https://www.cqc.org.uk/location/1-5469111509",
    locationId: "1-5469111509",
    note: "A 2023 review did not reassess the rating.",
  },
};

/** Set to true after `npm run fetch-assets` has pulled the original SVG logo. */
export const USE_SVG_LOGO = false;

export type NavLink = { label: string; href: string; description?: string };

export const serviceNav: (NavLink & { icon: string })[] = [
  {
    label: "Specialist Supported Living",
    href: "/specialist-supported-living/",
    description: "Your home. Your choices. Your life.",
    icon: "home",
  },
  {
    label: "Specialist Complex Care and Support",
    href: "/specialist-complex-care/",
    description: "Complex needs. Personalised solutions.",
    icon: "heart",
  },
  {
    label: "Learning Disability and Autism Support",
    href: "/learning-disability-autism-support/",
    description: "Celebrating individuality. Building confidence.",
    icon: "sparkles",
  },
  {
    label: "Respite and Short Breaks",
    href: "/respite-short-breaks/",
    description: "Time to recharge. Opportunities to enjoy.",
    icon: "sun",
  },
  {
    label: "Specialist Cleaning",
    href: "/specialist-cleaning/",
    description: "Clean environments. Professional standards.",
    icon: "spray",
  },
];

export const aboutNav: NavLink[] = [
  { label: "About & Standards", href: "/about/", description: "Who we are and what we believe." },
  { label: "Quality & safety", href: "/quality-and-safety/", description: "Our CQC rating, registration and safeguarding." },
  { label: "How we work", href: "/how-we-work/", description: "Six clear steps from first contact." },
];

export const primaryNav: NavLink[] = [
  { label: "Accommodation", href: "/accommodation-opportunities/" },
  { label: "For families", href: "/private-support/" },
  { label: "For professionals", href: "/professional-referrals/" },
];

export const footerExplore: NavLink[] = [
  { label: "About & Standards", href: "/about/" },
  { label: "Quality & safety", href: "/quality-and-safety/" },
  { label: "How we work", href: "/how-we-work/" },
  { label: "Accommodation", href: "/accommodation-opportunities/" },
  { label: "For families", href: "/private-support/" },
  { label: "For professionals", href: "/professional-referrals/" },
  { label: "Questions", href: "/#faq" },
  { label: "Contact", href: "/contact/" },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Notice", href: "/privacy/" },
  { label: "Cookie Notice", href: "/cookies/" },
  { label: "Accessibility", href: "/accessibility/" },
  { label: "Complaints", href: "/complaints/" },
];
