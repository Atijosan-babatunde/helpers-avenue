import type { Faq } from "./faqs";
import { cleaningFaqs, complexCareFaqs, ldaFaqs, respiteFaqs, supportedLivingFaqs } from "./faqs";

export type ServiceSlug =
  | "specialist-supported-living"
  | "specialist-complex-care"
  | "learning-disability-autism-support"
  | "respite-short-breaks"
  | "specialist-cleaning";

export type EnquiryService =
  | "Supported Living"
  | "Complex Care"
  | "Learning Disability & Autism"
  | "Respite & Short Breaks"
  | "Specialist Cleaning"
  | "Unsure, please advise";

export type ExampleCardKind = "week" | "plan" | "about" | "break" | "cleaning";

export type Block =
  | { kind: "prose"; id: string; nav: string; title: string; paras: string[] }
  | { kind: "checklist"; id: string; nav: string; title: string; intro?: string; items: string[]; note?: string }
  | { kind: "features"; id: string; nav: string; title: string; intro?: string; items: { icon: string; title: string; text: string }[] }
  | {
      kind: "illustrated";
      id: string;
      nav: string;
      title: string;
      bullets: string[];
      image: string;
      alt: string;
      illustration?: boolean;
      link?: { label: string; href: string };
    }
  | { kind: "numbered"; id: string; nav: string; title: string; intro?: string; items: string[]; note?: string }
  | { kind: "notOffered"; id: string; nav: string; title: string; items: string[] }
  | { kind: "callout"; id: string; title: string; paras: string[]; cta: string; link?: { label: string; href: string } };

export type Step = { title: string; text: string };

export type Service = {
  slug: ServiceSlug;
  number: string;
  name: string;
  shortName: string;
  enquiryService: EnquiryService;
  metaTitle: string;
  metaDescription: string;
  /** used on the home page service rail */
  home: { kicker: string; tagline: string; summary: string; whoFor: string; cta: string; explore: string };
  relatedBlurb: string;
  hero: {
    image: string;
    alt: string;
    h1: string;
    tagline: [string, string, string];
    lead: string;
    cta: string;
    cqcBadge: boolean;
  };
  card: ExampleCardKind;
  cardCaption: string;
  sidebarTitle: string;
  intro: string[];
  blocks: Block[];
  approach?: { title: string; steps: Step[] };
  faqTitle: string;
  faqs: Faq[];
  related: { eyebrow: string; title: string; slugs: ServiceSlug[] };
  contact: { eyebrow: string; title: string; lead: string };
};

export const defaultApproach: { title: string; steps: Step[] } = {
  title: "How we approach *every arrangement.*",
  steps: [
    { title: "We listen", text: "To the person’s needs, history, communication preferences and personal goals." },
    { title: "We explore", text: "Suitability, support needs, any risks and which professionals should be involved." },
    { title: "We plan", text: "Where it’s right, an individual support proposal built around the person." },
    { title: "We review", text: "Keeping support in step with the person’s needs and wishes as they change." },
  ],
};

const notOfferedTitle = "What we *don’t offer.*";

export const services: Service[] = [
  {
    slug: "specialist-supported-living",
    number: "01",
    name: "Specialist Supported Living",
    shortName: "Supported Living",
    enquiryService: "Supported Living",
    metaTitle: "Specialist Supported Living in Norfolk",
    metaDescription:
      "Specialist supported living in Norwich, Watton and Norfolk for adults with learning disabilities, autism and other assessed needs. Your home. Your choices. Your life.",
    home: {
      kicker: "Specialist support",
      tagline: "Your Home. Your Choices. Your Life.",
      summary:
        "Individualised support that helps people live as independently as possible, build confidence and participate in their communities. A place to live should be somewhere a person feels comfortable, secure and respected, and able to build a life of their own.",
      whoFor:
        "Adults with learning disabilities, autism or other assessed needs who want to live in their own home, with support built around them.",
      cta: "Discuss your support needs",
      explore: "Explore Supported Living",
    },
    relatedBlurb:
      "Individualised support that helps people live as independently as possible, build confidence and take part in their communities.",
    hero: {
      image: "front-door",
      alt: "A woman in a wheelchair outside the front door of her home",
      h1: "Specialist Supported Living for Adults in Norfolk",
      tagline: ["Your home.", "Your choices.", "Your life."],
      lead:
        "A home should feel like home. Our approach helps adults with learning disabilities, autism and other assessed support needs build independence, make choices and enjoy meaningful routines, relationships and community life. We explore the right support and suitable housing arrangements separately.",
      cta: "Discuss supported living suitability",
      cqcBadge: true,
    },
    card: "week",
    cardCaption: "How support is planned: around the person.",
    sidebarTitle: "Talk to us about supported living",
    intro: [
      "At Helpers Avenue, we believe the right support can make a real difference to how a person experiences everyday life.",
      "Our specialist supported living approach helps adults with additional support needs live in suitable accommodation while keeping as much choice, independence and control as possible.",
      "A place to live should be more than somewhere to receive support. It should be somewhere a person feels comfortable, secure and respected, and able to build a life of their own.",
    ],
    blocks: [
      {
        kind: "prose",
        id: "what-is-supported-living",
        nav: "What it is",
        title: "What is *supported living?*",
        paras: [
          "Supported living means a person lives in their own home, or another suitable place, and receives support tailored to their needs. The aim is greater independence and real choice in everyday life.",
          "Arrangements vary a great deal with each person’s needs, circumstances and assessed requirements. Some people benefit from help developing practical skills and routines. Others need more structured or continuous support.",
          "We design support around the individual, rather than expecting the individual to fit a standard service model.",
        ],
      },
      {
        kind: "checklist",
        id: "who-may-benefit",
        nav: "Who may benefit",
        title: "Who may *benefit?*",
        intro: "Specialist supported living may suit adults who:",
        items: [
          "Have learning disabilities or are autistic",
          "Have complex or multiple support needs",
          "Need help with everyday living and keeping routines",
          "Benefit from structured, consistent support",
          "Want to develop or keep independent living skills",
          "Would like support to take part in their community",
          "Are exploring a move to a more independent way of living",
          "Need a support arrangement built around their circumstances",
        ],
        note: "Suitability is always agreed through assessment and discussion.",
      },
      {
        kind: "features",
        id: "what-support-involves",
        nav: "What support involves",
        title: "What support *may involve.*",
        intro: "Depending on the person’s assessed needs and the agreed arrangement, support may include:",
        items: [
          { icon: "home", title: "Everyday living skills", text: "Confidence with daily routines, organisation, household tasks, shopping and other practical activities." },
          { icon: "compass", title: "Choice and decision-making", text: "Help to express preferences, take part in decisions and have more control over everyday life." },
          { icon: "users", title: "Community participation", text: "Taking part in activities, hobbies, social life, learning or other things that matter to the person." },
          { icon: "message", title: "Communication and relationships", text: "Understanding each person’s communication needs and supporting positive relationships." },
          { icon: "heart", title: "Health and wellbeing", text: "Healthy routines, emotional wellbeing and the right access to community and health services." },
          { icon: "sprout", title: "Personal development", text: "Working towards personal goals, building confidence and celebrating achievements." },
          { icon: "clipboard", title: "Structured support planning", text: "Support built on assessed needs, preferences, aspirations and any risks, written down and agreed." },
        ],
      },
      {
        kind: "illustrated",
        id: "a-home-should-feel-like-home",
        nav: "A home that feels like home",
        title: "A home should *feel like home.*",
        bullets: [
          "Where a person lives plays an important part in their wellbeing and independence.",
          "A good living arrangement respects privacy, personal choice, relationships, daily routines and the person’s identity: a place where they belong and make everyday decisions for themselves.",
          "If accommodation is part of the picture, we explain clearly what is available, who provides the housing and who provides the support. Housing and support are always kept separate.",
        ],
        image: "illustration-cooking",
        alt: "Illustration: a young man with Down’s syndrome mixing food in a bowl while a supporter laughs with him",
        illustration: true,
        link: { label: "Accommodation opportunities in Norwich and Watton", href: "/accommodation-opportunities/" },
      },
      {
        kind: "checklist",
        id: "example-week",
        nav: "An example week",
        title: "What a week of support *might include.*",
        intro: "Every plan is different. As an example only, support in one week might include:",
        items: [
          "Planning the weekly shop and cooking together",
          "Getting to college, work or a club by bus",
          "Keeping on top of money and bills",
          "Seeing family and friends",
          "Getting to health appointments",
          "Time alone, when the person wants it",
        ],
        note: "An illustration, not a real person’s plan.",
      },
      {
        kind: "notOffered",
        id: "what-we-do-not-offer",
        nav: "What we don’t offer",
        title: notOfferedTitle,
        items: [
          "Nursing care or clinical treatment: we are registered for personal care, not nursing",
          "Housing as part of the support: where a home is involved, its agreement is separate",
          "A home, a placement or a start date before assessment",
        ],
      },
      {
        kind: "callout",
        id: "for-private-families",
        title: "For private families",
        paras: [
          "If you are considering supported living for an adult family member, you may have questions about independence, suitability, supervision, funding and how the process works.",
          "We welcome conversations with families who want to understand their options. You don’t need every detail worked out before you get in touch.",
        ],
        cta: "Discuss supported living suitability",
        link: { label: "How private support works", href: "/private-support/" },
      },
    ],
    faqTitle: "Questions families *often ask.*",
    faqs: supportedLivingFaqs,
    related: {
      eyebrow: "Related services",
      title: "More specialist *support.*",
      slugs: ["specialist-complex-care", "learning-disability-autism-support", "respite-short-breaks"],
    },
    contact: {
      eyebrow: "Specialist Supported Living",
      title: "Explore a more personal approach *to supported living.*",
      lead: "Tell us about the person, their hopes and the support they may need. We’ll talk it through in confidence, with no obligation.",
    },
  },

  {
    slug: "specialist-complex-care",
    number: "02",
    name: "Specialist Complex Care and Support",
    shortName: "Complex Care",
    enquiryService: "Complex Care",
    metaTitle: "Specialist Complex Care and Support in Norfolk",
    metaDescription:
      "Bespoke complex care and support in Norfolk for adults with significant, multiple or changing needs. Careful planning, trained staff and joined-up working.",
    home: {
      kicker: "Specialist support",
      tagline: "Complex Needs. Personalised Solutions. Meaningful Lives.",
      summary:
        "Thoughtfully planned support for individuals with complex or multiple needs, with an emphasis on safety, continuity, dignity and quality of life. Complex support requires more than a standard approach: careful understanding, individualised planning and collaboration with relevant professionals.",
      whoFor:
        "Adults whose needs are significant, multiple or changing, where careful planning, the right staff skills and joined-up working matter.",
      cta: "Discuss your support needs",
      explore: "Explore Complex Support",
    },
    relatedBlurb:
      "Thoughtfully planned support for people with complex or multiple needs, with an emphasis on safety, dignity and quality of life.",
    hero: {
      image: "tea-close",
      alt: "A man bringing tea on a tray to a smiling woman on her sofa, her wheelchair nearby",
      h1: "Bespoke Complex Care & Support in Norfolk",
      tagline: ["Complex needs.", "Personalised solutions.", "Meaningful lives."],
      lead:
        "When needs are significant or change over time, the right support requires careful planning, appropriately trained staff and joined-up working. We assess each enquiry individually, including whether agreed staffing and delegated tasks can be delivered safely within our registration and capabilities.",
      cta: "Discuss a complex support referral",
      cqcBadge: true,
    },
    card: "plan",
    cardCaption: "How support is planned: around the person.",
    sidebarTitle: "Talk to us about complex care and support",
    intro: [
      "Living with complex needs can bring extra challenges for individuals and families, especially when support covers physical health, daily living, communication and emotional wellbeing.",
      "Complex support needs more than a standard approach. It needs careful understanding, individual planning, the right staff skills and close work with the professionals involved.",
      "Our focus is the person behind the support needs: their preferences, strengths, identity and right to a fulfilling life.",
    ],
    blocks: [
      {
        kind: "prose",
        id: "understanding-complex-needs",
        nav: "Understanding complex needs",
        title: "Understanding complex *support needs.*",
        paras: [
          "Complex care can describe situations where a person needs more intensive, specialist or coordinated support because of multiple or significant needs.",
          "That may involve physical disabilities, neurological conditions, communication differences, complex learning disabilities or other substantial support needs.",
          "Every situation is different. We start by understanding the person’s circumstances, then consider what it would take to provide safe, appropriate and personal support.",
        ],
      },
      {
        kind: "checklist",
        id: "who-may-benefit",
        nav: "Who may benefit",
        title: "Who may *benefit?*",
        intro: "Our specialist complex care and support is for adults who may:",
        items: [
          "Have multiple or substantial support needs",
          "Need enhanced help with daily living",
          "Have complex physical disabilities",
          "Have a neurological condition that affects daily life",
          "Need structured support for combined needs",
          "Benefit from support coordinated with professionals",
          "Need consistent, individual support arrangements",
        ],
        note: "Every enquiry depends on suitability, our registration, staffing and assessment.",
      },
      {
        kind: "features",
        id: "areas-of-support",
        nav: "Our areas of support",
        title: "Our areas *of support.*",
        items: [
          { icon: "hand", title: "Daily living support", text: "The help a person needs to keep their comfort, dignity, routines and part in everyday life." },
          { icon: "accessibility", title: "Complex physical needs", text: "Support planned around mobility, physical limitations and other assessed needs." },
          { icon: "message", title: "Communication and choice", text: "People communicate in different ways; their voice stays at the centre of every plan." },
          { icon: "stethoscope", title: "Health and wellbeing", text: "Working with healthcare professionals and representatives where support needs coordinating." },
          { icon: "layers", title: "Structured arrangements", text: "The consistency, supervision, staffing and risk management each arrangement needs." },
          { icon: "sun", title: "Quality of life", text: "Keeping relationships, interests and the activities that matter to the person." },
        ],
      },
      {
        kind: "illustrated",
        id: "clinical-and-delegated-tasks",
        nav: "Clinical and delegated tasks",
        title: "Clinical and *delegated tasks.*",
        bullets: [
          "Some people need tasks that involve extra training, clinical oversight or formal delegation from a qualified healthcare professional. We assess any such support individually.",
          "We only take on activities that sit within our CQC registration, and only where the right clinical governance, staffing, training, competence checks and professional sign-off are in place.",
          "We are not a nursing provider, and we will always tell you plainly what we can and cannot do.",
        ],
        image: "illustration-conversation",
        alt: "Illustration: a man in his wheelchair laughing with a supporter in a living room",
        illustration: true,
      },
      {
        kind: "numbered",
        id: "individual-approach",
        nav: "What we consider",
        title: "Our individual *approach.*",
        intro: "Before we propose any support, we look at:",
        items: [
          "The person’s specific support needs",
          "Their preferences, abilities and hopes",
          "Where the support would be delivered",
          "The staffing and skills it would need",
          "Any risks and safeguarding considerations",
          "Which professionals should be involved",
          "Whether the arrangement is practical and sustainable",
        ],
        note: "Only after looking at all of these can we propose support that is safe and right for the person.",
      },
      {
        kind: "features",
        id: "planning-for-change",
        nav: "Planning for change",
        title: "Planning *for change.*",
        items: [
          { icon: "shield", title: "Contingency plans", text: "What happens if health, needs or staffing change suddenly is agreed in the plan, with who to contact." },
          { icon: "route", title: "Transitions", text: "Moves from hospital, another service or a family home are planned with the professionals involved." },
          { icon: "gauge", title: "Support levels", text: "Hours and staffing levels are set by assessment and reviewed, never assumed." },
          { icon: "bell", title: "Escalation", text: "Concerns go to the right professionals, and urgent ones to the emergency services." },
        ],
      },
      {
        kind: "notOffered",
        id: "what-we-do-not-offer",
        nav: "What we don’t offer",
        title: notOfferedTitle,
        items: [
          "Nursing care: we are not a nursing provider",
          "Health-related tasks we have not agreed after assessment, with the right training, competence checks and sign-off from a qualified professional",
          "An emergency response service",
        ],
      },
      {
        kind: "callout",
        id: "for-families-and-representatives",
        title: "For families and representatives",
        paras: [
          "Families exploring complex support often want clarity about safety, suitability, staffing and communication. A first conversation is a chance to talk openly and agree realistic next steps.",
          "People with complex needs deserve choice, belonging, enjoyment and a life that reflects who they are.",
        ],
        cta: "Discuss a complex support referral",
        link: { label: "How private support works", href: "/private-support/" },
      },
    ],
    faqTitle: "Questions families *often ask.*",
    faqs: complexCareFaqs,
    related: {
      eyebrow: "Related services",
      title: "More specialist *support.*",
      slugs: ["specialist-supported-living", "learning-disability-autism-support", "respite-short-breaks"],
    },
    contact: {
      eyebrow: "Specialist Complex Care and Support",
      title: "The right conversation can be the first step *towards better support.*",
      lead: "If you are exploring specialist support for someone with complex needs, talk to our team about the circumstances. In confidence, with no obligation.",
    },
  },

  {
    slug: "learning-disability-autism-support",
    number: "03",
    name: "Learning Disability and Autism Support",
    shortName: "Learning Disability & Autism",
    enquiryService: "Learning Disability & Autism",
    metaTitle: "Learning Disability and Autism Support in Norfolk",
    metaDescription:
      "Personalised learning disability and autism support in Norfolk, built around each person’s strengths, communication, sensory preferences, routines and goals.",
    home: {
      kicker: "Specialist support",
      tagline: "Celebrating Individuality. Building Confidence. Supporting Independence.",
      summary:
        "Personalised approaches that recognise individual communication styles, preferences, strengths and aspirations. We do not believe in defining people by a diagnosis: we seek to understand the individual.",
      whoFor: "Adults with learning disabilities or autism who want support that starts with their strengths, communication and routines.",
      cta: "Discuss your support needs",
      explore: "Explore Specialist Support",
    },
    relatedBlurb:
      "Personalised approaches that recognise each person’s communication style, preferences, strengths and aspirations.",
    hero: {
      image: "dad-laugh",
      alt: "A young man with Down’s syndrome laughing with his father",
      h1: "Learning Disability & Autism Support Built Around the Individual",
      tagline: ["Celebrating individuality.", "Building confidence.", "Supporting independence."],
      lead:
        "We begin with each person’s strengths, communication, preferences, routines and goals. Support is planned to promote choice, belonging, confidence and meaningful everyday life, with attention to sensory and communication needs.",
      cta: "Explore personalised support",
      cqcBadge: true,
    },
    card: "about",
    cardCaption: "How support is planned: around the person.",
    sidebarTitle: "Talk to us about learning disability and autism support",
    intro: [
      "Every adult deserves to be understood, respected and supported to live life in a way that is meaningful to them.",
      "Each person has their own personality, communication style, interests, routines, sensory preferences and goals. We don’t define people by a diagnosis.",
      "Instead, we get to know the individual and explore how the right support can help them enjoy more independence, wellbeing and everyday participation.",
    ],
    blocks: [
      {
        kind: "prose",
        id: "understanding-individual-needs",
        nav: "Understanding the person",
        title: "Understanding *individual needs.*",
        paras: [
          "Adults with learning disabilities and autistic adults have different strengths and support needs.",
          "Some benefit from help with routines, communication or everyday skills. Others have more complex needs that call for a carefully structured environment or enhanced support.",
          "The best approach starts with listening, observing, understanding preferences and involving the person in decisions wherever possible.",
        ],
      },
      {
        kind: "features",
        id: "how-support-may-help",
        nav: "How support may help",
        title: "How support *may help.*",
        items: [
          { icon: "home", title: "Everyday independence", text: "Confidence with practical tasks, personal routines, household skills and making choices." },
          { icon: "message", title: "Communication", text: "Recognising each person’s communication style and using methods that help them be heard." },
          { icon: "ear", title: "Sensory preferences", text: "Understanding how noise, light, busy places, routines or change affect the person." },
          { icon: "calendar", title: "Predictable routines", text: "Structure and familiarity where they help, while respecting choice and flexibility." },
          { icon: "users", title: "Community", text: "Recreation, social time, learning, work-related activities and being part of the community." },
          { icon: "sprout", title: "Confidence and growth", text: "Recognising strengths, setting achievable goals and celebrating progress." },
          { icon: "heart", title: "Relationships", text: "Positive relationships, respected boundaries and emotional wellbeing." },
          { icon: "compass", title: "Choice and involvement", text: "Listening, understanding preferences and involving the person in decisions wherever possible." },
        ],
      },
      {
        kind: "illustrated",
        id: "positive-and-respectful-support",
        nav: "Positive, respectful support",
        title: "Positive and *respectful support.*",
        bullets: [
          "People should be supported in ways that protect their dignity, independence and rights.",
          "Support planning takes account of communication differences, the environment, personal preferences and the importance of avoiding unnecessary restrictions.",
          "Where someone needs extra behavioural or specialist input, we work with the right professionals and assessments.",
        ],
        image: "illustration-painting",
        alt: "Illustration: a young man painting at an easel in a garden",
        illustration: true,
      },
      {
        kind: "features",
        id: "adjustments-and-consent",
        nav: "Adjustments and consent",
        title: "Adjustments, transitions *and consent.*",
        items: [
          { icon: "sliders", title: "Reasonable adjustments", text: "Changes to how we communicate, plan and support, made around the person rather than the service." },
          { icon: "image", title: "Communication aids", text: "Pictures, objects, signing, easy read or whatever the person uses, built into everyday support." },
          { icon: "route", title: "Transitions", text: "Big changes, such as leaving college or a family home, planned gradually with the person." },
          { icon: "scale", title: "Capacity and consent", text: "People make their own decisions wherever they can; otherwise we follow the Mental Capacity Act." },
        ],
      },
      {
        kind: "notOffered",
        id: "what-we-do-not-offer",
        nav: "What we don’t offer",
        title: notOfferedTitle,
        items: [
          "Nursing care or clinical treatment",
          "Positive behaviour support or other specialist approaches our team is not trained in: after assessment, we tell you plainly what we can and cannot offer",
          "A placement or start date before assessment",
        ],
      },
      {
        kind: "callout",
        id: "supporting-families",
        title: "Supporting families",
        paras: [
          "Families often know a person’s preferences, communication and life story best. With consent or the right legal authority, that knowledge helps shape person-centred planning.",
          "Adulthood also brings the right to build independence, make choices and form relationships beyond the family home, and we support that too.",
        ],
        cta: "Explore personalised support",
        link: { label: "How private support works", href: "/private-support/" },
      },
    ],
    faqTitle: "Questions families *often ask.*",
    faqs: ldaFaqs,
    related: {
      eyebrow: "Related services",
      title: "More specialist *support.*",
      slugs: ["specialist-supported-living", "specialist-complex-care", "respite-short-breaks"],
    },
    contact: {
      eyebrow: "Learning Disability and Autism Support",
      title: "Every individual has a story, *strengths and aspirations.*",
      lead: "Let’s explore what meaningful, personalised support could look like. In confidence, with no obligation.",
    },
  },

  {
    slug: "respite-short-breaks",
    number: "04",
    name: "Respite and Short Breaks",
    shortName: "Respite & Short Breaks",
    enquiryService: "Respite & Short Breaks",
    metaTitle: "Specialist Respite and Short Breaks in Norfolk",
    metaDescription:
      "Thoughtfully planned respite and short breaks in Norfolk: a positive change of routine for the person, and time to recharge for families and usual supporters.",
    home: {
      kicker: "Specialist support",
      tagline: "Time to Recharge. Opportunities to Enjoy. Support You Can Trust.",
      summary:
        "Planned opportunities for individuals to enjoy a change of routine and new experiences while families and usual supporters have time to recharge. Respite should be more than temporary cover: it should be positive for the person too.",
      whoFor: "Families and usual supporters who need a planned break, with support for the person at home or out in the community.",
      cta: "Discuss your support needs",
      explore: "Explore Respite Options",
    },
    relatedBlurb:
      "Planned support for a set time, so the person enjoys a change of routine while families and usual supporters recharge.",
    hero: {
      image: "swing",
      alt: "A young man on a swing in the park, arms raised in delight",
      h1: "Thoughtfully Planned Respite & Short Breaks",
      tagline: ["Time to recharge.", "Opportunities to enjoy.", "Support you can trust."],
      lead:
        "A good short break should feel reassuring for those arranging it and meaningful for the person receiving support. We can discuss planned support arrangements following an individual assessment, subject to service scope, availability and appropriate regulatory arrangements.",
      cta: "Enquire about respite suitability",
      cqcBadge: true,
    },
    card: "break",
    cardCaption: "How support is planned: around the person.",
    sidebarTitle: "Talk to us about respite and short breaks",
    intro: [
      "Supporting a loved one can be rewarding, but families and usual supporters also need time to rest, attend to other commitments or simply take time for themselves.",
      "We value planned breaks that consider the needs and wellbeing of everyone involved.",
      "Respite should be more than temporary cover. Where it suits the person, it can bring enjoyable activities, new experiences and time with other people.",
    ],
    blocks: [
      {
        kind: "prose",
        id: "what-are-short-breaks",
        nav: "What short breaks are",
        title: "What are respite and *short breaks?*",
        paras: [
          "Respite and short breaks are planned support for a set period, so the person is well supported while their usual supporters have a break.",
          "We provide this support in the person’s own home or supported living home, and out in the community. We do not currently offer overnight respite in a property of our own.",
          "The form and length of each break depend on the person’s circumstances, availability and suitability.",
        ],
      },
      {
        kind: "checklist",
        id: "who-may-benefit",
        nav: "Who may benefit",
        title: "Who may *benefit?*",
        intro: "Respite may help when:",
        items: [
          "A family supports an adult with a learning disability or autism",
          "Someone has complex or ongoing support needs",
          "Usual supporters need a planned break",
          "The person would enjoy a change of routine",
          "A family wants a short-term specialist arrangement",
          "Support is needed around a family commitment",
        ],
      },
      {
        kind: "features",
        id: "our-approach-to-breaks",
        nav: "How we plan breaks",
        title: "Our approach to *short breaks.*",
        items: [
          { icon: "user", title: "Understanding the person", text: "Their needs, preferences, routines, communication and expectations come first." },
          { icon: "clipboard", title: "Thoughtful planning", text: "Safety, staffing and support needs are planned before any break begins." },
          { icon: "heart", title: "Familiarity and reassurance", text: "Helping the person feel comfortable and respected, especially when routines change." },
          { icon: "sparkles", title: "Meaningful experiences", text: "Relaxing activities, hobbies, outings and time with others, depending on interests." },
          { icon: "message", title: "Family communication", text: "Updates agreed in advance, so families know what to expect." },
        ],
      },
      {
        kind: "illustrated",
        id: "respite-for-the-individual",
        nav: "A break that works for them",
        title: "Respite should work for *the individual too.*",
        bullets: [
          "A good short break isn’t simply temporary cover.",
          "It respects the person’s identity, routines and preferences, with real opportunities for enjoyment and choice.",
          "Our goal is a break that is positive for the person and reassuring for their family.",
        ],
        image: "garden",
        alt: "A woman in a wheelchair watering plants in her garden",
      },
      {
        kind: "notOffered",
        id: "what-we-do-not-offer",
        nav: "What we don’t offer",
        title: notOfferedTitle,
        items: [
          "Overnight respite in a property of our own: we do not currently offer this",
          "Nursing care or clinical treatment",
          "Dates promised before assessment and planning",
        ],
      },
      {
        kind: "callout",
        id: "planning-ahead",
        title: "Planning ahead",
        paras: [
          "We encourage families to get in touch as early as possible, so needs and availability can be discussed in good time.",
          "You don’t need every detail worked out. A first conversation is enough to start.",
        ],
        cta: "Enquire about respite suitability",
        link: { label: "How private support works", href: "/private-support/" },
      },
    ],
    faqTitle: "Questions families *often ask.*",
    faqs: respiteFaqs,
    related: {
      eyebrow: "Related services",
      title: "More specialist *support.*",
      slugs: ["specialist-supported-living", "learning-disability-autism-support", "specialist-complex-care"],
    },
    contact: {
      eyebrow: "Respite and Short Breaks",
      title: "A thoughtfully planned break can make *a meaningful difference.*",
      lead: "Tell us what you need, and we’ll explore whether a suitable short break may be available.",
    },
  },

  {
    slug: "specialist-cleaning",
    number: "05",
    name: "Specialist Cleaning",
    shortName: "Specialist Cleaning",
    enquiryService: "Specialist Cleaning",
    metaTitle: "Specialist Cleaning Norwich",
    metaDescription:
      "Professional, discreet cleaning in Norwich and Norfolk for private homes, supported living settings and managed properties. Scope and price agreed first.",
    home: {
      kicker: "Also from Helpers Avenue",
      tagline: "Clean Environments. Professional Standards. Peace of Mind.",
      summary:
        "Professional cleaning services delivered with attention to hygiene, reliability and respect for the environments we serve. We understand the work required, agree the service, then deliver it with professionalism and consideration.",
      whoFor: "Private homes, supported living settings and managed properties that need a reliable, discreet clean to an agreed scope.",
      cta: "Request a cleaning quotation",
      explore: "Explore Cleaning Services",
    },
    relatedBlurb: "Professional, discreet cleaning for homes, supported living settings and managed properties.",
    hero: {
      image: "cleaning",
      alt: "A cleaner in blue overalls at work in a bright kitchen",
      h1: "Specialist Cleaning for Homes & Supported Environments in Norfolk",
      tagline: ["Clean environments.", "Professional standards.", "Peace of mind."],
      lead:
        "Professional, discreet cleaning tailored to the needs of private homes, supported environments and suitable managed properties. We agree the scope, access arrangements, standards and quotation in advance.",
      cta: "Request a cleaning quotation",
      cqcBadge: false,
    },
    card: "cleaning",
    cardCaption: "How each clean is planned: scope agreed first.",
    sidebarTitle: "Talk to us about cleaning",
    intro: [
      "A clean, well-kept environment adds to comfort, wellbeing and a positive everyday experience.",
      "Our specialist cleaning service offers professional, respectful and carefully planned cleaning for suitable homes and premises.",
      "Every place is different. We start by understanding the work needed, agree the right service, then deliver it with professionalism and care.",
    ],
    blocks: [
      {
        kind: "features",
        id: "our-cleaning-approach",
        nav: "Our approach",
        title: "Our cleaning *approach.*",
        items: [
          { icon: "search", title: "Understanding your needs", text: "The type of premises, what needs cleaning, and any access, safety or environmental points." },
          { icon: "home", title: "Respect for homes", text: "Privacy, dignity and care for people’s belongings and surroundings." },
          { icon: "sparkles", title: "Attention to detail", text: "An organised, professional approach that meets the standard we agreed." },
          { icon: "file", title: "A clear scope", text: "Tasks, timing, access and price agreed in writing before any work begins." },
        ],
      },
      {
        kind: "checklist",
        id: "cleaning-we-provide",
        nav: "Cleaning we provide",
        title: "Cleaning we *provide.*",
        items: [
          "Supported living homes",
          "Private homes",
          "Communal areas and hallways",
          "Deep cleans and periodic cleans",
          "Cleaning between occupants",
          "Regular or one-off visits",
        ],
        note: "We confirm exactly what’s included when we review your enquiry.",
      },
      {
        kind: "checklist",
        id: "who-can-enquire",
        nav: "Who can enquire",
        title: "Who can *enquire?*",
        items: [
          "Individuals and families",
          "Supported living providers",
          "Property owners and managers",
          "Organisations managing accommodation",
          "Suitable commercial or communal premises",
        ],
      },
      {
        kind: "illustrated",
        id: "requesting-a-quote",
        nav: "Requesting a quote",
        title: "Requesting *a quote.*",
        bullets: [
          "We like to understand the premises and the cleaning you need before we prepare a quotation.",
          "Some requests need a site visit or a little more information so we can agree the right scope. Either way, you get a clear price before any work begins.",
        ],
        image: "illustration-cleaning",
        alt: "Illustration: a cleaner in gloves wiping a marble counter",
        illustration: true,
      },
      {
        kind: "notOffered",
        id: "what-we-do-not-offer",
        nav: "What we don’t offer",
        title: notOfferedTitle,
        items: [
          "Hazardous waste removal or biohazard cleaning",
          "Clinical decontamination or infection-control certification",
          "Care or support: our cleaning service is separate from our CQC-registered support",
        ],
      },
      {
        kind: "callout",
        id: "for-providers",
        title: "For providers and property managers",
        paras: [
          "Supported living providers, landlords and organisations managing accommodation can arrange regular or one-off cleaning with a clearly agreed scope.",
          "Tell us about the premises and we’ll come back with a proposal and a price.",
        ],
        cta: "Request a cleaning quotation",
      },
    ],
    approach: {
      title: "How a cleaning job *comes together.*",
      steps: [
        { title: "Tell us about it", text: "The premises, what needs doing and when." },
        { title: "We agree the scope", text: "With a site visit if it helps." },
        { title: "A clear quote", text: "One price, agreed before we start." },
        { title: "Reliable cleaning", text: "To the standard and scope we agreed with you." },
      ],
    },
    faqTitle: "Questions people *often ask.*",
    faqs: cleaningFaqs,
    related: {
      eyebrow: "Also from Helpers Avenue",
      title: "Our specialist *support services.*",
      slugs: ["specialist-supported-living", "specialist-complex-care", "respite-short-breaks"],
    },
    contact: {
      eyebrow: "Specialist Cleaning",
      title: "Looking for a professional *cleaning service?*",
      lead: "Tell us about your premises and the work you need, and we’ll prepare a clear quote.",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Home-page slider images (the original uses a different photo per service on the home page). */
export const homeSlides: { slug: ServiceSlug; image: string; alt: string }[] = [
  { slug: "specialist-supported-living", image: "supported-living", alt: "A young man in a wheelchair drying dishes in his kitchen while a housemate washes up" },
  { slug: "specialist-complex-care", image: "tea-close", alt: "A support worker bringing tea on a tray to a smiling woman on her sofa, her wheelchair nearby" },
  { slug: "learning-disability-autism-support", image: "learning-disability-autism", alt: "A young woman with Down’s syndrome working with a coach at the gym" },
  { slug: "respite-short-breaks", image: "respite", alt: "A man in a wheelchair waving on a boardwalk at sunset, with a friend beside him" },
  { slug: "specialist-cleaning", image: "cleaning", alt: "A cleaner in blue overalls at work in a bright kitchen" },
];
