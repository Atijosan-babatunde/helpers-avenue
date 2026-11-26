export type Property = {
  id: string;
  town: "Norwich" | "Watton";
  title: string;
  facts: string[];
  /** Add photo file names (in /public/images) when confirmed. Empty shows "Photos to follow". */
  photos: string[];
  status: "Enquiries welcome" | "Under discussion" | "Not currently available";
  features: string[];
  /** ISO date of the last confirmed update, shown on the card. */
  updated?: string;
  placeholder: string;
};

/**
 * Accommodation listings. The current site marks these details as a draft needing
 * Helpers Avenue’s sign-off and adviser confirmation of the housing model.
 */
export const properties: Property[] = [
  {
    id: "watton-bungalow",
    town: "Watton",
    title: "Two-bedroom bungalow",
    facts: ["2 bedrooms", "Bungalow", "Watton, Norfolk"],
    photos: [],
    status: "Enquiries welcome",
    features: [],
    placeholder: "illustration-lounge",
  },
  {
    id: "norwich-five-bed",
    town: "Norwich",
    title: "Five-bedroom property",
    facts: ["5 bedrooms", "Norwich, Norfolk"],
    photos: [],
    status: "Enquiries welcome",
    features: [],
    placeholder: "illustration-bedroom",
  },
];
