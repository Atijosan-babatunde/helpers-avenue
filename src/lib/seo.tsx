import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Faq } from "@/content/faqs";

export function pageMeta({ title, description, path, image = "/images/family.jpg" }: { title: string; description: string; path: string; image?: string }): Metadata {
  const full = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, type: "website", locale: "en_GB", images: [{ url: image, width: 1200, height: 800 }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

export function organisationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#organisation`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/brand/logo.png`,
    image: `${site.url}/images/family.jpg`,
    telephone: site.phone.e164,
    email: site.email,
    slogan: site.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.town,
      addressRegion: site.address.county,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    areaServed: site.areas.map((a) => ({ "@type": "Place", name: a })),
    identifier: [
      { "@type": "PropertyValue", name: "Companies House number", value: site.companyNumber },
      { "@type": "PropertyValue", name: "CQC location ID", value: site.cqc.locationId },
    ],
    sameAs: [site.cqc.url],
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function serviceLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#organisation` },
    areaServed: site.areas.map((a) => ({ "@type": "Place", name: a })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
