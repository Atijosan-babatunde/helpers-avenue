import Image from "next/image";
import Link from "next/link";
import { qualityFaqs } from "@/content/faqs";
import { site } from "@/content/site";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection, PageHero } from "@/components/sections";
import { CheckItem, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Quality & Safety: Rated Good by the CQC",
  description:
    "Helpers Avenue is rated Good by the CQC in all five areas. What our registration covers, how we keep people safe and how to raise a concern.",
  path: "/quality-and-safety/",
  image: img("garden"),
});

const fiveQuestions = [
  ["Safe", "People are protected from abuse and avoidable harm.", "shield"],
  ["Effective", "Support achieves good outcomes and follows good practice.", "gauge"],
  ["Caring", "People are treated with kindness, dignity and respect.", "heart"],
  ["Responsive", "Support is organised around each person’s needs.", "users"],
  ["Well-led", "The service is well run, open and keeps improving.", "compass"],
];

export default function Quality() {
  return (
    <>
      <PageHero
        image="garden"
        alt="A woman in a wheelchair watering plants in her garden"
        h1="Quality & Safety"
        tagline="Safe, honest support *you can check for yourself.*"
        lead="Our CQC rating, what we are registered to do, how we keep people safe and how to raise a concern, all in one place."
        cta="Ask us a question"
        crumb="Quality & safety"
      />

      <section className="py-20 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <p className="text-3xl font-extrabold leading-tight tracking-tight">
            Families and professionals need to know that support is <em className="accent text-brand-600">safe, well run and honest about its limits.</em>
          </p>
          <div className="prose-body grid gap-4">
            <p>Helpers Avenue is registered with the Care Quality Commission (CQC), the independent regulator of health and social care in England. The CQC inspects our service and publishes what it finds.</p>
            <p>This page sets out our rating, what our registration covers and does not cover, and what to do if you are worried about someone or unhappy with our support.</p>
          </div>
        </div>
      </section>

      <section className="bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Our CQC rating" title="Rated Good *in all five areas.*" lead="The CQC asks five questions of every service it inspects. At our last inspection, it rated us Good for each one." />
          <div className="mt-12 grid gap-6 lg:grid-cols-[22rem_1fr]">
            <a href={site.cqc.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col justify-between rounded-[2rem] bg-[#1f7a46] p-8 text-white shadow-lift transition hover:-translate-y-1">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-white/70">CQC overall rating</p>
                <p className="mt-3 text-6xl font-extrabold tracking-tight">Good</p>
                <p className="mt-3 text-white/80">Report published {site.cqc.published}. {site.cqc.note}</p>
              </div>
              <span className="mt-10 inline-flex items-center gap-2 font-bold">
                Read the full CQC report <Icon name="external" className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </a>
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {fiveQuestions.map(([t, d, i], n) => (
                <Reveal as="li" key={t} delay={n * 70} className="card flex flex-col p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-[#e3f4ea] text-[#1f7a46]">
                    <Icon name={i} />
                  </span>
                  <p className="mt-5 text-lg font-bold">{t}</p>
                  <p className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#e3f4ea] px-2.5 py-0.5 text-xs font-bold text-[#1f7a46]">
                    <Icon name="check" className="size-3" strokeWidth={3} /> Good
                  </p>
                  <p className="mt-3 text-sm text-ink-600">{d}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="What our registration covers" title="What we do, *and what we don’t.*" lead="Knowing what our registration covers helps you judge whether we are the right fit, before anything is agreed." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="card p-8">
              <h3 className="text-xl font-bold">What we provide</h3>
              <ul className="mt-5 grid gap-3 text-ink-700">
                {[
                  "Personal care, our CQC-regulated activity",
                  "Supported living: support in the person’s own home, with housing arranged separately",
                  "Specialist support for adults with learning disabilities, autism and complex needs",
                  "Health-related tasks only when a qualified healthcare professional delegates them, after training and sign-off",
                ].map((t) => (
                  <CheckItem key={t}>{t}</CheckItem>
                ))}
              </ul>
            </div>
            <div className="card bg-sand-50 p-8">
              <h3 className="text-xl font-bold">What we don’t offer</h3>
              <ul className="mt-5 grid gap-3 text-ink-700">
                {["Nursing care or clinical treatment", "Residential care or a care home", "Housing as part of a support agreement: the two are agreed separately", "An emergency or same-day response service"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-red-50 text-red-700">
                      <Icon name="x" className="size-3.5" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-ink-600">Our specialist cleaning service is a separate line of work and is not regulated by the CQC.</p>
        </div>
      </section>

      <section id="safeguarding" className="bg-ink-950 py-20 text-white md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-section">
              Keeping people <em className="accent text-gold-300">safe.</em>
            </h2>
            <p className="mt-5 text-lg text-white/75">Everyone has the right to live free from abuse and neglect. Safeguarding is part of how we plan and deliver all our support.</p>
            <ul className="mt-8 grid gap-3 text-white/85">
              {[
                "Support workers are trained to recognise and report signs of abuse or neglect",
                "Risks and safeguarding needs are looked at before any support is agreed",
                "Support is reviewed as the person’s needs and wishes change",
                "We work with Norfolk’s adult safeguarding team when someone may be at risk",
              ].map((t) => (
                <CheckItem key={t} tone="light">
                  {t}
                </CheckItem>
              ))}
            </ul>
          </div>
          <div className="grid gap-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem]">
              <Image src={img("reading-together")} alt="A man in a wheelchair reading a book at his desk, a friend in a green shirt reading over his shoulder" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="rounded-[2rem] bg-white p-6 text-ink-900">
              <p className="flex items-center gap-2 font-bold">
                <Icon name="bell" className="size-5 text-red-600" /> Worried someone is at risk?
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {[
                  ["Call us", site.phone.display, site.phone.href],
                  [site.safeguarding.label, site.safeguarding.display, site.safeguarding.href],
                  ["If someone is in danger now", "999", "tel:999"],
                ].map(([l, n, h]) => (
                  <li key={l}>
                    <a href={h} className="block rounded-2xl bg-mint-50 p-4 transition hover:bg-mint-100">
                      <span className="block text-xs font-semibold text-ink-600">{l}</span>
                      <span className="mt-1 block text-lg font-extrabold">{n}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Concerns and your information" title="If something *isn’t right.*" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["message", "Raising a concern", "We confirm we have your complaint within 3 working days and give you our answer within 20 working days. Raising a concern never affects anyone’s support.", "How complaints work", "/complaints/"],
              ["lock", "Your information", `We keep the information you share safe and use it only to respond and support you. We are registered with the Information Commissioner’s Office (ICO), number ${site.icoNumber}.`, "Read our privacy notice", "/privacy/"],
              ["scale", "Independent help", "If you are not happy with our answer, the Local Government and Social Care Ombudsman can look at it for free. You can also tell the CQC about your experience.", "The Ombudsman", "https://www.lgo.org.uk/adult-social-care"],
            ].map(([i, t, d, l, h], n) => (
              <Reveal as="li" key={t} delay={n * 80} className="card flex flex-col p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={i} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{t}</h3>
                <p className="mt-2 flex-1 text-ink-600">{d}</p>
                {h.startsWith("http") ? (
                  <a href={h} target="_blank" rel="noopener noreferrer" className="link-arrow mt-5 text-sm">
                    {l} <Icon name="external" className="size-4" />
                  </a>
                ) : (
                  <Link href={h} className="link-arrow mt-5 text-sm">
                    {l} <Icon name="arrow" className="size-4" />
                  </Link>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection faqs={qualityFaqs} title="Questions about *quality and safety.*" tone="sand" />
      <ContactSection eyebrow="Quality & safety" title="Talk to us *about your support.*" lead="Ask us anything about our registration, our rating or how we keep people safe. We are happy to talk it through." />
      <JsonLd data={breadcrumbLd([{ name: "Quality & safety", path: "/quality-and-safety/" }])} />
    </>
  );
}
