import Image from "next/image";
import Link from "next/link";
import { homeFaqs } from "@/content/faqs";
import { homeSlides, services } from "@/content/services";
import { site } from "@/content/site";
import { properties } from "@/content/properties";
import { ExampleCard } from "@/components/ExampleCard";
import { FindSupport } from "@/components/FindSupport";
import { HeroSlider } from "@/components/HeroSlider";
import { Icon } from "@/components/Icon";
import { PropertyCard } from "@/components/PropertyCard";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection } from "@/components/sections";
import { ProfessionalsBlock } from "@/components/ProfessionalsBlock";
import { CtaLink, Eyebrow, SectionHeader } from "@/components/ui";
import { Rich } from "@/components/Rich";
import { pageMeta } from "@/lib/seo";
import { cn, img, pad } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Supported Living & Complex Care Norfolk | Helpers Avenue",
  description:
    "Specialist supported living, complex care, learning disability and autism support, respite and specialist cleaning in Norwich, Watton and Norfolk. CQC rated Good.",
  path: "/",
});

const divisionIds: Record<string, string> = {
  "specialist-supported-living": "division-supported-living",
  "specialist-complex-care": "division-complex-care",
  "learning-disability-autism-support": "division-learning-disability-autism",
  "respite-short-breaks": "division-respite",
  "specialist-cleaning": "division-cleaning",
};

const journey = [
  { title: "Tell us what you need", text: "Contact us with a brief overview of the individual and the type of support being considered." },
  { title: "Let’s talk it through", text: "An initial conversation to understand the circumstances, the requirements and your expectations." },
  { title: "Explore suitability", text: "Whether we may be the right fit, and any assessment or professional input needed." },
  { title: "Develop the proposal", text: "Where suitable, an individualised proposal that sets out the intended support arrangements." },
  { title: "Agree the arrangements", text: "Staffing, schedules, costs, responsibilities and other practical details, all discussed together." },
  { title: "Implement and review", text: "Support begins as agreed, with regular reviews that reflect the plan and any changing needs." },
];

export default function Home() {
  const slides = homeSlides.map((h) => ({ href: `/${h.slug}/`, name: services.find((s) => s.slug === h.slug)!.name, image: h.image, alt: h.alt }));
  return (
    <>
      <HeroSlider slides={slides} />

      {/* Registration and rating */}
      <section aria-label="Registration and rating" className="border-b border-ink-900/[0.07] bg-white">
        <ul className="container-x grid divide-ink-900/[0.07] py-2 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
          {[
            { icon: "shieldCheck", t: "Rated Good by the CQC", d: `Inspection report published ${site.cqc.published}.`, href: site.cqc.url, green: true },
            { icon: "hand", t: "Registered for personal care", d: "Our regulated activity. We are not a nursing provider." },
            { icon: "users", t: "Adults with complex needs", d: "Learning disabilities, autism and other complex needs." },
            { icon: "pin", t: "Norwich, Watton and Norfolk", d: "Based in Norwich, supporting Watton and nearby areas." },
          ].map((x) => (
            <li key={x.t} className="flex items-start gap-4 px-2 py-6 lg:px-8 lg:first:pl-0">
              <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", x.green ? "bg-[#e3f4ea] text-[#1f7a46]" : "bg-brand-50 text-brand-600")}>
                <Icon name={x.icon} />
              </span>
              <div>
                {x.href ? (
                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold hover:text-brand-600">
                    {x.t} <Icon name="external" className="size-3.5" />
                  </a>
                ) : (
                  <p className="font-bold">{x.t}</p>
                )}
                <p className="mt-0.5 text-sm text-ink-600">{x.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section id="divisions" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Our specialist services"
            title="Specialist support. *Individually designed. Meaningfully delivered.*"
            lead="We focus on understanding the whole person, not simply their support requirements. Our aim is to provide thoughtfully planned, individualised support that enables people to thrive, develop independence and enjoy fulfilling lives."
          />
          <nav aria-label="Jump to a service" className="no-scrollbar mt-12 flex gap-2 overflow-x-auto pb-2">
            {services.map((s) => (
              <a key={s.slug} href={`#${divisionIds[s.slug]}`} className="chip shrink-0 border border-ink-900/10 bg-white py-2 text-sm text-ink-800 hover:border-brand-600 hover:text-brand-700">
                <span className="font-serif italic text-brand-600">{s.number}</span> {s.shortName}
              </a>
            ))}
          </nav>
          <ol className="mt-10 grid gap-8">
            {services.map((s, i) => (
              <li key={s.slug} id={divisionIds[s.slug]} className="scroll-mt-28">
                <Reveal className="group grid overflow-hidden rounded-[2rem] border border-ink-900/[0.07] bg-white shadow-soft lg:grid-cols-2">
                  <div className={cn("relative min-h-[22rem] overflow-hidden bg-ink-900 lg:min-h-[34rem]", i % 2 === 1 && "lg:order-2")}>
                    <Image src={img(homeSlides[i].image)} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-90 transition duration-[1.2s] group-hover:scale-[1.03]" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/10 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 hidden justify-end sm:flex">
                      <ExampleCard kind={s.card} className="origin-bottom-right scale-90 lg:scale-95" />
                    </div>
                    <span className="absolute left-6 top-6 font-serif text-6xl italic text-white/90">{s.number}</span>
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12 xl:p-16">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">{s.home.kicker}</p>
                    <h3 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{s.name}</h3>
                    <p className="mt-3 font-serif text-xl italic text-brand-600">{s.home.tagline}</p>
                    <p className="prose-body mt-5">{s.home.summary}</p>
                    <div className="mt-6 rounded-2xl bg-mint-50 p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-500">Who it’s for</p>
                      <p className="mt-1.5 font-medium text-ink-800">{s.home.whoFor}</p>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <CtaLink href={`/${s.slug}/#contact`} variant="gold">
                        {s.home.cta}
                      </CtaLink>
                      <CtaLink href={`/${s.slug}/`} variant="ghost">
                        {s.home.explore}
                      </CtaLink>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Find the right support */}
      <section id="find-support" className="relative scroll-mt-24 overflow-hidden bg-ink-950 py-20 text-white md:py-28">
        <div aria-hidden className="pointer-events-none absolute -right-32 top-0 size-[34rem] rounded-full bg-brand-600/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 size-[26rem] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-x relative">
          <SectionHeader
            light
            eyebrow="Find the right support"
            title="Not sure where to start? *Answer three questions.*"
            lead="We’ll suggest a good starting point and fill in the enquiry form for you. It only takes a moment, and you can always just call us."
          />
          <div className="mt-14">
            <FindSupport services={services.map((s) => ({ slug: s.slug, name: s.name, tagline: s.home.tagline, image: s.hero.image, enquiry: s.enquiryService }))} />
          </div>
        </div>
      </section>

      {/* Accommodation */}
      <section aria-labelledby="accommodation-title" className="bg-sand-50 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Accommodation opportunities</Eyebrow>
            <h2 id="accommodation-title" className="h-section mt-4">
              <Rich text="The right home, *explored around the person.*" />
            </h2>
            <p className="lead mt-5">
              Accommodation opportunities in Norwich and Watton may be considered for suitable placements, subject to assessment and the right housing arrangements.
            </p>
            <ul className="mt-8 grid gap-4 font-semibold">
              {[
                ["home", "Your home, your tenancy"],
                ["clipboard", "Assessment comes first"],
                ["compass", "Nothing assumed"],
              ].map(([i, t]) => (
                <li key={t} className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-white text-brand-600 shadow-soft">
                    <Icon name={i} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <CtaLink href="/accommodation-opportunities/#contact">Discuss a potential placement</CtaLink>
              <CtaLink href="/accommodation-opportunities/" variant="ghost">
                How accommodation works
              </CtaLink>
            </div>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {properties.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 100}>
                <PropertyCard p={p} compact />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="How we work"
            title="A thoughtful approach *from the first conversation.*"
            lead="Finding suitable specialist support should not require families to navigate an unnecessarily complicated process. Our client journey is clear and structured."
          />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
            {journey.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 100} className="relative">
                <div className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-brand-600 bg-white font-serif text-xl italic text-brand-600">
                    {pad(i + 1)}
                  </span>
                  <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-brand-200 to-transparent" />
                </div>
                <h3 className="h-card mt-5 text-xl">{s.title}</h3>
                <p className="mt-2 text-ink-600">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-mint-50 p-8 md:flex-row md:items-center md:p-10">
            <p className="max-w-xl text-xl font-bold leading-snug">Step one is a conversation. Tell us what you are looking for and we will take it from there.</p>
            <CtaLink href="/how-we-work/" variant="blue">
              See how we work
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Why choose Helpers Avenue?" title="Your life. Your choices. *Your support.*" lead="We believe meaningful support starts with listening." />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "user", t: "Individuality", d: "Support shaped around the person: their strengths, needs, interests, routines, relationships and hopes for the future.", visual: <GoalsVisual /> },
              { icon: "lock", t: "Dignity", d: "Respecting people’s rights, identity, preferences and personal space.", visual: <ConsentVisual /> },
              { icon: "users", t: "Partnership", d: "Working collaboratively with individuals, families and relevant professionals.", visual: <PartnersVisual /> },
              { icon: "sparkles", t: "Specialist Focus", d: "Thoughtful planning for individuals with additional or complex requirements.", visual: <TagsVisual tags={["Supported living", "Complex needs", "Autism support"]} /> },
              { icon: "sprout", t: "Independence", d: "Encouraging choice, confidence and everyday participation.", visual: <TagsVisual tags={["Chose my own curtains", "Bus to college on my own", "Football with friends"]} ticks /> },
              { icon: "sun", t: "Quality of Life", d: "Recognising the importance of wellbeing, relationships and meaningful experiences.", visual: <GrowthVisual /> },
            ].map((c, i) => (
              <Reveal key={c.t} delay={(i % 3) * 90} className="card flex flex-col p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={c.icon} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{c.t}</h3>
                <p className="mt-2 flex-1 text-ink-600">{c.d}</p>
                <div aria-hidden className="mt-6 rounded-2xl bg-mint-50 p-4">
                  {c.visual}
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-ink-500">The drawings above are examples, not real people or results.</p>

          <div className="mt-16 grid gap-10 rounded-[2rem] bg-white p-8 shadow-soft md:p-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <Eyebrow>What sets us apart</Eyebrow>
              <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight">
                Flexible, safe and joined-up, <em className="accent text-brand-600">by design.</em>
              </h3>
              <p className="mt-4 text-ink-600">How we work with every person, family and professional team, from the first enquiry.</p>
              <Link href="/about/" className="link-arrow mt-6">
                Our standards <Icon name="arrow" className="size-4" />
              </Link>
            </div>
            <ol className="grid gap-px overflow-hidden rounded-2xl bg-ink-900/[0.07]">
              {[
                ["Assessed individually", "Every enquiry is assessed on its own merits. We do not offer fixed, one-size-fits-all packages."],
                ["Staffing built around the person", "We consider the staffing each arrangement needs, including 1:1 or 2:1 support and bespoke shift patterns where assessed."],
                ["Safety planned in", "Risks are talked through with the person and those around them, written into the support plan and reviewed as needs change."],
                ["Joined-up working", "We work openly with commissioners, families and the professionals who know the person, from the first conversation onwards."],
                ["Homes in Norwich and Watton", "Accommodation opportunities may be explored for suitable placements, subject to assessment, availability and the right housing arrangements."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5 bg-white p-5">
                  <span className="font-serif text-2xl italic text-brand-600">{pad(i + 1)}</span>
                  <div>
                    <h4 className="font-bold">{t}</h4>
                    <p className="mt-1 text-ink-600">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Private support */}
      <section className="py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-last lg:order-first">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] shadow-lift">
              <Image src={img("family")} alt="Two parents with their arms around their adult son, all three smiling" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-4 max-w-[16rem] rounded-3xl bg-white p-5 shadow-lift md:-right-8">
              <p className="font-serif text-lg italic leading-snug text-ink-900">“You do not need every detail before that first conversation.”</p>
            </div>
          </Reveal>
          <div>
            <Eyebrow>Private specialist support</Eyebrow>
            <h2 className="h-section mt-4">
              <Rich text="Exploring private support? *Start with a conversation.*" />
            </h2>
            <p className="lead mt-5">Arranging support for you or someone close is a big decision. You do not need every detail before that first conversation.</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {["We listen first", "Clear options", "Around your needs"].map((t) => (
                <li key={t} className="chip bg-mint-100 py-2 text-sm text-ink-800">
                  <Icon name="check" className="size-3.5 text-brand-600" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
            <ul aria-label="You might be considering" className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                ["home", "Independent living", "For an adult family member", "/specialist-supported-living/"],
                ["heart", "More complex support", "As someone’s needs change", "/specialist-complex-care/"],
                ["sun", "Planned respite", "Short breaks, planned ahead", "/respite-short-breaks/"],
                ["file", "Privately funded", "Clear costs before you agree", "/private-support/#costs"],
              ].map(([i, t, d, href]) => (
                <li key={t}>
                  <Link href={href} className="group flex items-center gap-4 rounded-2xl border border-ink-900/10 p-4 transition hover:border-brand-600 hover:bg-brand-50">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon name={i} />
                    </span>
                    <span>
                      <span className="block font-bold">{t}</span>
                      <span className="text-sm text-ink-600">{d}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="#contact">Arrange a confidential conversation</CtaLink>
              <CtaLink href="/private-support/" variant="ghost">
                How it works
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      {/* Professionals */}
      <ProfessionalsBlock />

      <FaqSection id="faq" faqs={homeFaqs} title="Good *questions.*" lead="The things families and professionals most often ask before getting in touch. Anything else, just ask." />

      <ContactSection
        eyebrow="Contact"
        title="Let’s start with *a conversation.*"
        lead="Finding the right support can feel complicated. We aim to make the first step straightforward. Tell us what you are looking for, and we can discuss your circumstances, the type of support required and whether Helpers Avenue may be suitable."
      />
    </>
  );
}

/* Small decorative visuals for the "Why choose" cards (hidden from screen readers). */
function GoalsVisual() {
  return (
    <div className="grid gap-2.5 text-xs font-semibold">
      {[
        ["Cooking with support", 80],
        ["Bus to college on my own", 65],
        ["Weekly football club", 90],
      ].map(([t, v]) => (
        <div key={t as string}>
          <div className="flex justify-between text-ink-700">
            <span>{t}</span>
            <span>{v}%</span>
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-white">
            <div className="h-full rounded-full bg-brand-600" style={{ width: `${v}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
function ConsentVisual() {
  return (
    <div className="grid gap-3">
      <div className="flex gap-2">
        <span className="chip whitespace-nowrap bg-white text-ink-800">
          <Icon name="lock" className="size-3.5 text-brand-600" /> Private
        </span>
        <span className="chip whitespace-nowrap bg-white text-ink-800">
          <Icon name="check" className="size-3.5 text-[#2a9d5c]" /> Consent-led
        </span>
      </div>
      <p className="flex items-center gap-2 text-xs font-semibold text-ink-600">
        <Icon name="shield" className="size-3.5 text-brand-600" /> Shared only with the person’s consent
      </p>
    </div>
  );
}
function PartnersVisual() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
      {["Family", "Social worker", "GP & NHS team", "Case manager"].map((t) => (
        <span key={t} className="chip bg-white text-ink-800">
          {t}
        </span>
      ))}
      <span className="chip bg-brand-600 text-white">
        <Icon name="heart" className="size-3.5" /> Your plan
      </span>
    </div>
  );
}
function TagsVisual({ tags, ticks }: { tags: string[]; ticks?: boolean }) {
  return (
    <ul className="grid gap-1.5 text-xs font-semibold text-ink-800">
      {tags.map((t) => (
        <li key={t} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2">
          <Icon name={ticks ? "check" : "sparkles"} className={cn("size-3.5", ticks ? "text-[#2a9d5c]" : "text-gold-500")} strokeWidth={ticks ? 3 : 2} />
          {t}
        </li>
      ))}
    </ul>
  );
}
function GrowthVisual() {
  return (
    <div>
      <svg viewBox="0 0 240 64" className="h-16 w-full" fill="none">
        <path d="M4 56 C 60 50, 90 40, 130 30 S 200 12, 236 6" stroke="var(--color-brand-600)" strokeWidth="3" strokeLinecap="round" />
        <path d="M4 56 C 60 50, 90 40, 130 30 S 200 12, 236 6 V 64 H 4 Z" fill="var(--color-brand-600)" opacity="0.08" />
        {[
          [4, 56],
          [130, 30],
          [236, 6],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4.5" fill="white" stroke="var(--color-brand-600)" strokeWidth="2.5" />
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-[0.7rem] font-semibold text-ink-600">
        <span>Month 1</span>
        <span>Month 3</span>
        <span>Month 6</span>
      </div>
    </div>
  );
}
