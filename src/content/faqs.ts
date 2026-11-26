export type Faq = { q: string; a: string };

const nursing: Faq = {
  q: "Do you provide nursing services?",
  a: "No. We are registered with the CQC for personal care, not nursing. Some health-related tasks can be carried out by trained staff when a qualified healthcare professional delegates them; these are discussed individually.",
};
const referral: Faq = {
  q: "Do I need a professional referral to enquire?",
  a: "No. Individuals and families can contact us directly, and professionals can also make referral enquiries.",
};
const discuss: Faq = {
  q: "Can I discuss options before making a decision?",
  a: "Yes. An initial discussion can clarify your requirements and whether further assessment is appropriate.",
};
const packages: Faq = {
  q: "Do you offer standard packages?",
  a: "No. Arrangements are based on individual requirements rather than a one-size-fits-all approach.",
};
const quickly: Faq = {
  q: "How quickly can support begin?",
  a: "It depends on suitability, assessment, resources and other practical factors. We cannot guarantee a start date at the enquiry stage, so it is best to get in touch early.",
};
const quotation: Faq = {
  q: "How do we obtain a quotation?",
  a: "Following an initial discussion and, where appropriate, an assessment, the proposed support arrangements and costs can be considered.",
};
const begin: Faq = {
  q: "How do we begin?",
  a: "Get in touch for a confidential conversation, by phone or through our enquiry form. There’s no obligation.",
};

export const homeFaqs: Faq[] = [
  {
    q: "Who do you support?",
    a: "Adults with learning disabilities, autism, or other complex or changing needs in Norwich, Watton and nearby Norfolk areas. Suitability depends on an individual assessment of their needs and wishes.",
  },
  referral,
  discuss,
  {
    q: "Is supported living the same as residential care?",
    a: "No. Supported living usually means living in your own accommodation with separately arranged support. Residential care follows a different accommodation and service model.",
  },
  {
    q: "Can support be privately funded?",
    a: "It may be considered, depending on suitability, costs and the service model. We explain the proposed scope and costs before anything is agreed.",
  },
  nursing,
  packages,
  quickly,
  {
    q: "Can you help with accommodation?",
    a: "Accommodation in Norwich and Watton may be explored for suitable supported living arrangements. Housing and support are discussed separately, and nothing is offered before an assessment.",
  },
  {
    q: "How should professionals share referral information?",
    a: "Please don’t send names, NHS numbers, diagnoses or reports through the website. After a first conversation, we agree a secure way to share the information a referral needs.",
  },
  {
    q: "Which areas do you cover?",
    a: "We are based in Norwich and support people in Norwich, Watton and the surrounding Norfolk communities. If you are not sure we cover your area, just ask.",
  },
];

export const supportedLivingFaqs: Faq[] = [
  {
    q: "Is supported living the same as residential care?",
    a: "No. In supported living, a person lives in their own accommodation and their support is arranged separately. Residential care is a different model, where accommodation and care come together.",
  },
  {
    q: "Can supported living be privately funded?",
    a: "Some support arrangements can be privately funded, depending on suitability, costs and the housing and support involved. We explain costs clearly before anything is agreed.",
  },
  {
    q: "Can someone with complex needs live in supported living?",
    a: "Potentially. It depends on their needs, the home, staffing, input from professionals and whether the support can be provided safely.",
  },
  {
    q: "Is accommodation automatically included?",
    a: "No. Accommodation is discussed separately from support. If housing is part of the arrangement, we’ll explain who provides it.",
  },
  begin,
];

export const complexCareFaqs: Faq[] = [
  {
    q: "What does specialist complex support involve?",
    a: "Personalised support for people with significant or multiple needs. The exact arrangement depends on assessment and where support is delivered.",
  },
  {
    q: "Do you provide nursing care?",
    a: "No. We are not a nursing provider. Some health-related tasks can be carried out by trained staff when a qualified healthcare professional delegates them; we discuss these individually.",
  },
  {
    q: "Can families arrange support privately?",
    a: "Yes, privately funded arrangements can be considered where they are suitable and within our registration.",
  },
  {
    q: "Can you support someone with more than one condition?",
    a: "Potentially. It depends on the person’s needs and the resources needed to support them safely.",
  },
  {
    q: "How do we get a quote?",
    a: "After a first conversation and, where needed, an assessment, we set out the proposed support and its costs clearly.",
  },
];

export const ldaFaqs: Faq[] = [
  {
    q: "Do you support autistic adults?",
    a: "Yes, we consider enquiries for autistic adults, depending on the person’s support needs, suitability and what we can provide.",
  },
  {
    q: "Can support help someone become more independent?",
    a: "Yes. Developing or keeping independence is often a central goal, shaped by the person’s abilities and wishes.",
  },
  {
    q: "Do you support people with learning disabilities and complex needs?",
    a: "We consider each enquiry individually. Whether an arrangement is right depends on assessment and the resources it needs.",
  },
  {
    q: "How are communication preferences taken into account?",
    a: "From the start. The person’s communication needs and preferences shape the assessment and the support plan.",
  },
];

export const respiteFaqs: Faq[] = [
  {
    q: "Can respite be arranged privately?",
    a: "Yes, privately funded respite can be considered, depending on suitability, assessment and availability.",
  },
  {
    q: "How long can a short break last?",
    a: "It depends on the person’s circumstances and what is available. We agree the length after a conversation and assessment, never before.",
  },
  {
    q: "Can someone with complex needs have respite?",
    a: "Potentially. It depends on whether the support they need can be delivered safely during the break.",
  },
  {
    q: "Is accommodation included?",
    a: "No. Respite is support in the person’s own home or supported living home and out in the community. We do not currently offer overnight respite in a property of our own.",
  },
  {
    q: "How far in advance should we ask?",
    a: "As early as you can, so we can discuss requirements and availability.",
  },
];

export const cleaningFaqs: Faq[] = [
  {
    q: "Do you provide one-off or regular cleaning?",
    a: "Both, depending on what you need. We’ll confirm what suits you when we review your enquiry.",
  },
  {
    q: "Can you clean supported living homes?",
    a: "Yes, we can discuss cleaning for supported living homes and their communal areas.",
  },
  {
    q: "Do you provide quotes?",
    a: "Yes. Tell us about the premises and the work needed, and we’ll prepare a clear quotation.",
  },
];

export const privateFaqs: Faq[] = [
  { ...referral, q: "Do I need a referral from a professional to enquire?" },
  discuss,
  packages,
  quickly,
];

export const professionalFaqs: Faq[] = [
  {
    q: "Can you support someone with more than one condition?",
    a: "Potentially. Suitability depends on the nature and complexity of the individual’s requirements and the resources needed to support them safely.",
  },
  {
    q: "Do you support people with learning disabilities and additional complex needs?",
    a: "Enquiries can be considered individually. The suitability of arrangements depends on assessment and the resources required.",
  },
  {
    q: "Can someone with complex needs live in supported living?",
    a: "Potentially. Suitability depends on their needs, the environment, staffing arrangements, professional input and whether the support can be provided safely.",
  },
  nursing,
  quotation,
  {
    q: "How should detailed documents be shared?",
    a: "Detailed personal or clinical documentation should only be transferred through an appropriately secure, agreed process.",
  },
];

export const qualityFaqs: Faq[] = [
  {
    q: "What does “rated Good” mean?",
    a: "Good is the second-highest of the CQC’s four ratings: Outstanding, Good, Requires improvement and Inadequate. It means a service is performing well and meeting the CQC’s expectations.",
  },
  {
    q: "When was Helpers Avenue last inspected?",
    a: "The report behind our rating was published on 19 September 2019. A review in 2023 did not reassess the rating. You can read the report on the CQC website.",
  },
  nursing,
  {
    q: "Is the cleaning service regulated by the CQC?",
    a: "No. Specialist cleaning is a separate service and is not a CQC-regulated activity.",
  },
  {
    q: "Who is responsible for the service?",
    a: "Our Registered Manager, Abimbola Akinsiku, is responsible for the regulated service day to day. You can ask for them when you call.",
  },
  {
    q: "How do I report a safeguarding concern?",
    a: "Call us on 01603 555220, or Norfolk adult safeguarding on 0344 800 8020. If someone is in immediate danger, call 999.",
  },
];

export const howWeWorkFaqs: Faq[] = [
  begin,
  { ...referral, q: "Do I need a referral from a professional to enquire?" },
  discuss,
  quotation,
  packages,
  quickly,
];
