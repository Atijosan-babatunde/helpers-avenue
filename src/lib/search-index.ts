import type { SearchEntry } from "@/components/Search";
import {
  cleaningFaqs, complexCareFaqs, homeFaqs, howWeWorkFaqs, ldaFaqs, privateFaqs, professionalFaqs, qualityFaqs,
  respiteFaqs, supportedLivingFaqs, type Faq,
} from "@/content/faqs";
import { services } from "@/content/services";
import { plain } from "./utils";

const pages: SearchEntry[] = [
  { title: "Home", href: "/", section: "Page", text: "Specialist supported living and complex care in Norfolk." },
  { title: "Accommodation opportunities", href: "/accommodation-opportunities/", section: "Page", text: "Two-bedroom bungalow in Watton and a five-bedroom property in Norwich. Housing and support kept separate." },
  { title: "For families: private support", href: "/private-support/", section: "Page", text: "Privately funded supported living, complex support or respite. Five clear steps and costs explained." },
  { title: "For professionals: referrals", href: "/professional-referrals/", section: "Page", text: "Case managers, social workers, NHS teams, solicitors, deputies and commissioners. Placement enquiries." },
  { title: "About & Standards", href: "/about/", section: "Page", text: "Who we are, what we believe and our values: choice, independence, dignity, respect, inclusion, quality of life." },
  { title: "Quality & safety", href: "/quality-and-safety/", section: "Page", text: "CQC rated Good in all five areas. Registration, safeguarding and how to raise a concern." },
  { title: "How we work", href: "/how-we-work/", section: "Page", text: "Six steps from first contact to agreed support. Choice, independence, quality of life." },
  { title: "Contact us", href: "/contact/", section: "Page", text: "Telephone 01603 555220, email info@helpersavenue.co.uk, 33 Earlham West Centre, Norwich NR5 8AD." },
  { title: "Compliments and complaints", href: "/complaints/", section: "Page", text: "How to raise a concern, the Ombudsman, telling the CQC and safeguarding." },
  { title: "Privacy notice", href: "/privacy/", section: "Page", text: "What we collect, why, who sees it, how long we keep it and your rights." },
  { title: "Cookie notice", href: "/cookies/", section: "Page", text: "This website does not use cookies or trackers." },
  { title: "Accessibility statement", href: "/accessibility/", section: "Page", text: "WCAG 2.2 AA, zoom, reduce motion, screen readers, other formats." },
];

const faqSets: [string, Faq[]][] = [
  ["/#faq", homeFaqs],
  ["/specialist-supported-living/#questions", supportedLivingFaqs],
  ["/specialist-complex-care/#questions", complexCareFaqs],
  ["/learning-disability-autism-support/#questions", ldaFaqs],
  ["/respite-short-breaks/#questions", respiteFaqs],
  ["/specialist-cleaning/#questions", cleaningFaqs],
  ["/private-support/#questions", privateFaqs],
  ["/professional-referrals/#questions", professionalFaqs],
  ["/quality-and-safety/#questions", qualityFaqs],
  ["/how-we-work/#questions", howWeWorkFaqs],
];

export function buildSearchIndex(): SearchEntry[] {
  const out: SearchEntry[] = [];
  for (const s of services) {
    out.push({ title: s.name, href: `/${s.slug}/`, section: "Page", text: `${s.hero.lead} ${s.intro.join(" ")}` });
    for (const b of s.blocks) {
      const text =
        b.kind === "prose" ? b.paras.join(" ")
        : b.kind === "features" ? b.items.map((i) => `${i.title}. ${i.text}`).join(" ")
        : b.kind === "illustrated" ? b.bullets.join(" ")
        : b.kind === "callout" ? b.paras.join(" ")
        : `${"intro" in b && b.intro ? b.intro + " " : ""}${b.items.join(". ")}`;
      const id = "id" in b ? b.id : "";
      out.push({ title: `${plain(b.title)} · ${s.shortName}`, href: `/${s.slug}/#${id}`, section: "Section", text });
    }
  }
  out.unshift(...pages);
  const seen = new Set<string>();
  for (const [href, list] of faqSets)
    for (const f of list) {
      const key = f.q + href.split("#")[0];
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ title: f.q, href, section: "Question", text: f.a });
    }
  return out;
}
