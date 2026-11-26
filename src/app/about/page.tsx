import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/client";
import { ContactSection, PageHero } from "@/components/sections";
import { CheckItem, Eyebrow, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img, pad } from "@/lib/utils";

export const metadata = pageMeta({
  title: "About & Standards",
  description:
    "Helpers Avenue is a specialist supported living, complex care and support services provider in Norfolk. Who we are, what we believe and the standards we hold ourselves to.",
  path: "/about/",
  image: img("embrace"),
});

export default function About() {
  return (
    <>
      <PageHero
        image="embrace"
        alt="A young man with Down’s syndrome and his father sharing a happy moment"
        h1="About Helpers Avenue"
        tagline="People. Communities. *Brighter futures.*"
        lead="At Helpers Avenue, we believe everyone deserves the opportunity to live with dignity, purpose and a sense of belonging."
        cta="Discuss your support needs"
        crumb="About & Standards"
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Who we are</Eyebrow>
            <p className="mt-5 text-3xl font-extrabold leading-tight tracking-tight">
              A specialist supported living, specialist complex care and support services provider dedicated to empowering individuals to live{" "}
              <em className="accent text-brand-600">meaningful, independent and fulfilling lives.</em>
            </p>
          </div>
          <div className="prose-body grid gap-5 lg:col-span-6 lg:col-start-7">
            <p>
              We believe that everyone deserves to be recognised as an individual, with their own identity, abilities, preferences, aspirations and ambitions, and that everyone deserves the opportunity to live a meaningful life with dignity, choice and confidence.
            </p>
            <p>
              Our approach goes beyond providing practical assistance. We focus on understanding what matters to each person and developing personalised support arrangements that promote choice, dignity, wellbeing, independence and quality of life.
            </p>
            <p>
              We recognise that specialist support can involve complex decisions for individuals and their families. Our aim is to make the process clearer, more personal and more reassuring by listening carefully, understanding individual circumstances and working collaboratively to explore appropriate support solutions.
            </p>
            <p className="font-serif text-2xl italic text-ink-900">At Helpers Avenue, the person comes first.</p>
          </div>
        </div>
        <div className="container-x mt-16 grid grid-cols-3 gap-3 md:gap-5">
          {[
            ["garden", "A woman in a wheelchair watering plants in her garden", "aspect-[3/4]"],
            ["dad-laugh", "A young man with Down’s syndrome laughing with his father", "aspect-[3/4] md:mt-12"],
            ["swing", "A young man on a swing in the park, arms raised in delight", "aspect-[3/4]"],
          ].map(([src, alt, cls]) => (
            <Reveal key={src} className={`relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem] ${cls}`}>
              <Image src={img(src)} alt={alt} fill sizes="33vw" className="object-cover" />
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-20 grid gap-10 lg:grid-cols-2">
          <h2 className="h-section">
            Because every individual deserves <em className="accent text-brand-600">more than a standard approach.</em>
          </h2>
          <div className="prose-body grid gap-4">
            <p>No two people are the same, and their support should never be treated as though they are. We are committed to promoting independence and wellbeing through thoughtful, person-centred support planning.</p>
            <p>Our approach is grounded in respect, collaboration and the belief that meaningful support should make a positive difference to everyday life.</p>
            <p className="font-bold text-ink-900">We focus on the whole person:</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {["Their strengths and needs", "Their interests and routines", "Their relationships", "Their hopes for the future"].map((t) => (
                <CheckItem key={t}>{t}</CheckItem>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="What we believe"
            title="Support that respects *the whole person.*"
            lead="We are a specialist supported living, complex care and support services provider with a strong focus on individualised, person-centred support. Our purpose is to help individuals enjoy meaningful lives through support that respects their identity, values their abilities and promotes choice and independence."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["user", "People come first", "We value individuality and recognise that every person has different needs, strengths, preferences and ambitions."],
              ["sprout", "Independence matters", "We believe support should encourage meaningful choice and promote independence wherever possible."],
              ["shield", "Dignity is essential", "Respect, privacy and personal rights should underpin every interaction."],
              ["users", "Community is important", "We recognise the value of relationships, social connections, inclusion and a sense of belonging."],
              ["sun", "Quality of life is our focus", "We believe everyday enjoyment, personal aspirations and wellbeing are essential parts of meaningful support."],
            ].map(([i, t, d], n) => (
              <Reveal as="li" key={t} delay={n * 70} className="card p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={i} />
                </span>
                <h3 className="h-card mt-5">{t}</h3>
                <p className="mt-2 text-[0.95rem] text-ink-600">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="What makes us different" title="More than *a standard approach.*" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[2rem] bg-ink-900/[0.08] md:grid-cols-2">
            {[
              ["Specialist support, individually designed", "We do not believe in a one-size-fits-all approach. Every individual has a different combination of needs, strengths, preferences and goals. Our approach starts with understanding those differences and exploring how support can be planned around them."],
              ["Beyond everyday tasks", "Support should contribute to an individual’s confidence, participation, wellbeing and sense of purpose. We want to help individuals enjoy meaningful routines and opportunities rather than simply complete a checklist of activities."],
              ["Understanding complex needs", "Where individuals have complex or multiple support requirements, we recognise the importance of structured planning, appropriate skills, collaborative working and ongoing review."],
              ["Families matter", "We understand how important reassurance and communication can be for families and representatives. Where appropriate and with the individual’s consent, we aim to involve those who know the person best."],
              ["Independence with appropriate support", "We believe independence is not necessarily about doing everything alone. It is about having meaningful choice and the right level of support to live life on one’s own terms."],
            ].map(([t, d], i) => (
              <li key={t} className={`flex gap-6 bg-white p-8 ${i === 4 ? "md:col-span-2" : ""}`}>
                <span className="font-serif text-4xl italic text-brand-600">{pad(i + 1)}</span>
                <div>
                  <h3 className="text-xl font-bold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 overflow-hidden rounded-[2rem] bg-ink-900 p-8 text-white md:p-12 lg:grid-cols-2">
            <div>
              <Eyebrow light>Our approach</Eyebrow>
              <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight">
                Thoughtful planning, <em className="accent text-gold-300">honest communication.</em>
              </h2>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-white/50">Our values</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {["Choice", "Independence", "Dignity", "Respect", "Inclusion", "Quality of life"].map((v) => (
                  <li key={v} className="chip bg-white/10 px-4 py-2 text-sm text-white ring-1 ring-white/15">
                    {v}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 text-lg leading-relaxed text-white/80">
              <p>
                We deliver personalised, person-centred support designed around each individual’s needs, abilities, preferences and aspirations, and we aim to work alongside individuals and, where appropriate, their families and professional networks to understand needs, explore appropriate support and promote positive outcomes.
              </p>
              <p>We recognise that suitable support arrangements require thoughtful planning, honest communication, appropriate resources and ongoing review.</p>
              <p>Our ambition is to build a specialist service recognised for professionalism, respect, responsiveness and genuine commitment to individuals.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Our standards" title="Clear about who we are *and what we offer.*" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "shieldCheck", t: "Rated Good by the CQC", d: `Good in all five areas in the report published ${site.cqc.published}. ${site.cqc.note}`, href: site.cqc.url, label: "See our CQC report" },
              { icon: "hand", t: "Registered for personal care", d: "Personal care is our CQC-regulated activity. We are not a nursing provider, and our cleaning service is not CQC-regulated." },
              { icon: "bell", t: "Keeping people safe", d: `Worried someone is at risk? Call us on ${site.phone.display}, or Norfolk adult safeguarding on ${site.safeguarding.display}. In an emergency, call 999.` },
              { icon: "message", t: "Honest from the start", d: "We explain what we can and cannot provide, and how housing and support are kept separate, before anything is agreed." },
            ].map((c, i) => (
              <Reveal as="li" key={c.t} delay={i * 80} className="card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={c.icon} />
                </span>
                <h3 className="h-card mt-5">{c.t}</h3>
                <p className="mt-2 text-[0.95rem] text-ink-600">{c.d}</p>
                {c.href && (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-sm">
                    {c.label} <Icon name="external" className="size-4" />
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 rounded-[2rem] bg-white p-8 shadow-soft">
            <p className="text-xl font-bold">Our standards in full</p>
            <p className="mt-1 text-ink-600">How we handle concerns, protect information and plan support with each person.</p>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {[
                ["shieldCheck", "Quality and safety", "Our CQC rating, registration and safeguarding.", "/quality-and-safety/"],
                ["message", "Compliments and complaints", "How to raise a concern and what happens next.", "/complaints/"],
                ["lock", "How we protect your information", "What we collect, why, and your rights.", "/privacy/"],
                ["accessibility", "Accessibility", "How we make this website work for everyone.", "/accessibility/"],
              ].map(([i, t, d, href]) => (
                <li key={href}>
                  <Link href={href} className="group flex items-center gap-4 rounded-2xl border border-ink-900/10 p-4 transition hover:border-brand-600 hover:bg-brand-50">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint-100 text-brand-600">
                      <Icon name={i} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-bold">{t}</span>
                      <span className="text-sm text-ink-600">{d}</span>
                    </span>
                    <Icon name="arrow" className="size-4 text-brand-600 transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactSection
        eyebrow="About & Standards"
        title="Supporting individuals. Strengthening communities. *Creating brighter futures.*"
        lead="Whether you are exploring specialist support for yourself, a family member or someone you represent, we are here to listen, understand your requirements and help you explore suitable options."
      />
      <JsonLd data={breadcrumbLd([{ name: "About & Standards", path: "/about/" }])} />
    </>
  );
}
