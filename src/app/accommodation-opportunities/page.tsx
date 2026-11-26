import Image from "next/image";
import { properties } from "@/content/properties";
import { Icon } from "@/components/Icon";
import { PropertyCard } from "@/components/PropertyCard";
import { Reveal } from "@/components/client";
import { ContactSection, PageHero } from "@/components/sections";
import { CtaLink, Note, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img, pad } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Supported Living Accommodation in Norwich & Watton",
  description:
    "Accommodation and bespoke placement opportunities in Norwich and Watton for suitable supported living arrangements. Housing, tenancy rights and support discussed separately.",
  path: "/accommodation-opportunities/",
  image: img("front-door"),
});

export default function Accommodation() {
  return (
    <>
      <PageHero
        image="front-door"
        alt="A woman in her wheelchair outside her front door, plants by the step"
        h1="Accommodation & Bespoke Placement Opportunities in Norfolk"
        tagline="The right home, *explored around the person.*"
        lead="We can explore accommodation opportunities in Norwich and Watton for individuals whose assessed needs may be suitable for a tailored supported living arrangement. Housing provision, tenancy rights and care support are discussed transparently and separately."
        cta="Discuss a potential placement"
        crumb="Accommodation opportunities"
      />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Opportunities we can discuss" title="Norwich *and Watton.*" lead="Each home is considered for a suitable arrangement only after assessment. Ask us what is currently available." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {properties.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 100}>
                <PropertyCard p={p} />
              </Reveal>
            ))}
          </ul>

          <figure className="mt-16 grid gap-8 rounded-[2rem] bg-sand-50 p-8 md:p-10 lg:grid-cols-[1fr_2fr] lg:items-center">
            <figcaption>
              <h3 className="text-2xl font-extrabold tracking-tight">How a home can feel</h3>
              <p className="mt-3 text-ink-600">Calm, light rooms with space to relax, and room for a person’s own things and routines.</p>
              <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-ink-500">
                <Icon name="image" className="size-4" /> Illustrations only. These are not photos of our properties.
              </p>
            </figcaption>
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                ["illustration-lounge", "Illustration: a bright living room with a sofa, an armchair and doors open to a garden"],
                ["illustration-bedroom", "Illustration: a calm bedroom with an en-suite shower room and doors to a garden"],
              ].map(([src, alt]) => (
                <li key={src} className="relative aspect-square overflow-hidden rounded-3xl shadow-soft">
                  <Image src={img(src)} alt={alt} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
                  <span className="chip absolute left-3 top-3 bg-white/90 text-ink-700">
                    <Icon name="image" className="size-3.5" /> Illustration
                  </span>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </section>

      {/* Housing and support, separate */}
      <section className="bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="How it works" title="Housing and support, *clearly separate.*" lead="Two agreements, each explained in plain words before anything is decided." align="center" />
          <div className="relative mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            {[
              { icon: "home", t: "The home", items: ["The housing agreement", "The rights that come with it", "Who provides the housing"] },
              { icon: "heart", t: "The support", items: ["The support plan, built around the person", "The staff team", "How the support is reviewed"] },
            ].map((c) => (
              <Reveal key={c.t} className="card p-8">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={c.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-2xl font-bold">{c.t}</h3>
                <ul className="mt-4 grid gap-3">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-ink-700">
                      <Icon name="check" className="size-4 text-brand-600" strokeWidth={3} /> {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <span className="chip absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 bg-gold-400 px-4 py-2 text-sm text-ink-950 shadow-lift md:inline-flex">
              <Icon name="scale" className="size-4" /> Agreed separately
            </span>
          </div>
          <ol className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              ["Your home, your tenancy", "Where a home is part of an arrangement, the housing agreement and its rights are separate from the support, and we explain both clearly."],
              ["Assessment comes first", "We assess needs and suitability before any home is offered. We cannot promise a placement before then."],
              ["Nothing assumed", "Whether a home is shared or lived in alone is decided after assessment, with the person’s own views at the centre."],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-3xl bg-white/70 p-6">
                <span className="font-serif text-3xl italic text-brand-600">{pad(i + 1)}</span>
                <h3 className="h-card mt-3">{t}</h3>
                <p className="mt-2 text-ink-600">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Suitability */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Suitability" title="What we look at *together.*" align="left" />
            <div className="mt-8 grid gap-3">
              <Note icon="building">Commissioners and professionals can discuss a potential placement with us directly.</Note>
              <Note>Each enquiry is considered individually. We cannot promise a home or a start date before assessment.</Note>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="#contact">Discuss a potential placement</CtaLink>
              <CtaLink href="/professional-referrals/" variant="ghost">
                How referrals work
              </CtaLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              ["clipboard", "The person’s assessed support needs"],
              ["users", "Their wishes, and how they would get on with anyone they might live with"],
              ["accessibility", "Accessibility and any adaptations"],
              ["user", "The staffing the arrangement would need"],
              ["file", "Funding for the housing and the support"],
              ["scale", "The housing agreement itself"],
            ].map(([i, t], n) => (
              <Reveal as="li" key={t} delay={(n % 2) * 80} className="card flex items-start gap-4 p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={i} />
                </span>
                <p className="pt-2 font-semibold text-ink-800">{t}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection
        eyebrow="Accommodation opportunities"
        title="Discuss a *potential placement.*"
        lead="Tell us about the person and the arrangement you are exploring. Please do not include names or medical details: we agree a secure way to share those after a first conversation."
        preset={{ as: "professional", service: "Supported Living" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Accommodation opportunities", path: "/accommodation-opportunities/" }])} />
    </>
  );
}
