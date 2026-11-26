import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", ...services.map((s) => `/${s.slug}/`), "/accommodation-opportunities/", "/private-support/", "/professional-referrals/",
    "/about/", "/quality-and-safety/", "/how-we-work/", "/contact/", "/privacy/", "/cookies/", "/accessibility/", "/complaints/",
  ];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p.startsWith("/specialist") || p.includes("support") ? 0.9 : 0.6,
  }));
}
