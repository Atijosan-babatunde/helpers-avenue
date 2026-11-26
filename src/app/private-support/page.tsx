import Link from "next/link";
import { privateFaqs } from "@/content/faqs";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection, Journey, PageHero } from "@/components/sections";
import { CheckItem, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img, pad } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Private Specialist Support in Norfolk",
  description:
    "Exploring privately funded supported living, complex support or respite in Norfolk? Personalised conversations, clear options and costs explained before anything is agreed.",
  path: "/private-support/",
  image: img("family"),
});

export default function PrivateSupport() {
  return (
    <>
      <PageHero
        image="family"
        alt="Two parents with their arms around their adult son, all three smiling"
        h1="Private Specialist Support in Norfolk"
        tagline="Exploring private specialist support? *Start here.*"
        lead="Personalised conversations. Clear options. Support designed around individual needs."
        cta="Arrange a confidential conversation"
        crumb="Private support"
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <p className="text-3xl font-extrabold leading-tight tracking-tight lg:col-span-6">
            Arranging specialist support for yourself or someone close to you is an <em className="accent text-brand-600">important decision.</em>
          </p>
          <div className="prose-body grid gap-4 lg:col-span-6">
            <p>You may already have a clear understanding of what is required, or you may be at the early stages of exploring the available options.</p>
            <p>At Helpers Avenue, we aim to make that first conversation straightforward and reassuring.</p>
            <p>We welcome enquiries from individuals, families and representatives considering privately funded supported living, complex support or respite arrangements.</p>
          </div>
        </div>
        <div className="container-x mt-20">
          <SectionHeader eyebrow="Understanding your requirements" title="Families may be exploring support *for different reasons.*" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["home", "Independent living", "You might be considering a more independent living arrangement for an adult family member.", "Explore Supported Living", "/specialist-supported-living/"],
              ["heart", "More specialist support", "You might be looking for support with a learning disability, autism, or needs that have become more complex.", "Explore Complex Support", "/specialist-complex-care/"],
              ["sun", "Planned respite", "Or you may be exploring a planned respite arrangement.", "Explore Respite Options", "/respite-short-breaks/"],
            ].map(([icon, t, d, cta, href], i) => (
              <Reveal as="li" key={t} delay={i * 90}>
                <Link href={href} className="group card flex h-full flex-col p-7 transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon name={icon} />
                    </span>
                    <span className="font-serif text-3xl italic text-ink-900/15">{pad(i + 1)}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{t}</h3>
                  <p className="mt-2 flex-1 text-ink-600">{d}</p>
                  <span className="link-arrow mt-6">
                    {cta} <Icon name="arrow" className="size-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 text-center text-lg font-semibold text-ink-700">Whatever the circumstances, our first step is to listen and understand the requirements.</p>
        </div>
      </section>

      <Journey
        eyebrow="How the process works"
        title="Five clear steps, *starting with a conversation.*"
        steps={[
          { title: "Initial enquiry", text: "Contact us by telephone or through our enquiry form. Provide a brief overview of the support you are seeking." },
          { title: "Confidential discussion", text: "We discuss the individual’s circumstances, requirements and the type of arrangement being considered." },
          { title: "Suitability and assessment", text: "Where appropriate, we explore whether the service is suitable and what further information or assessment is required." },
          { title: "Personalised proposal", text: "If a suitable arrangement can be developed, we outline the proposed service, practical arrangements and associated costs." },
          { title: "Planning the next steps", text: "Any commencement is subject to agreement, staffing and resources, regulatory suitability and completion of the necessary planning." },
        ]}
      />

      <section id="costs" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Costs" title="Privately funded *support.*" align="left" />
            <div className="prose-body mt-6 grid gap-4">
              <p>Costs depend on individual circumstances and the requirements of the proposed support arrangement.</p>
              <p>We aim to explain the proposed scope and associated costs clearly before an arrangement is agreed.</p>
            </div>
            <p className="mt-8 font-bold">Factors may include:</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["The type and intensity of support", "Staffing requirements", "Complexity", "Duration", "Any separate accommodation arrangements"].map((t) => (
                <li key={t} className="chip bg-mint-100 py-2 text-sm text-ink-800">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="rounded-[2rem] bg-ink-900 p-8 text-white md:p-10">
            <span className="grid size-12 place-items-center rounded-2xl bg-gold-400 text-ink-950">
              <Icon name="route" />
            </span>
            <h3 className="mt-6 text-2xl font-bold">If support is funded another way</h3>
            <p className="mt-3 text-white/75">
              Some people’s support is arranged or paid for in other ways. Tell us how it is, or will be, funded and we will explain whether we can work with that route.
            </p>
            <ul className="mt-6 grid gap-3 text-white/90">
              {["A council assessment, including direct payments", "NHS continuing healthcare or a personal health budget", "A case manager or deputy, for example after a settlement"].map((t) => (
                <CheckItem key={t} tone="light">
                  {t}
                </CheckItem>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Before you call" title="Your first call, *and your privacy.*" align="center" />
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
            {[
              { icon: "phone", t: "What happens on the first call", items: ["We listen to what you are looking for", "We ask broad questions only: no medical details are needed", "We explain whether we may be able to help, and what happens next", "There is no obligation to go further"] },
              { icon: "lock", t: "How we protect your information", items: ["We use your details only to respond to your enquiry", "Our form never asks for diagnoses, reports or NHS numbers", "We share information only with your agreement, or where the law requires it", "Anything more detailed is shared later, in a secure way we agree with you"] },
            ].map((c) => (
              <Reveal key={c.t} className="card p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={c.icon} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{c.t}</h3>
                <ul className="mt-5 grid gap-3 text-ink-700">
                  {c.items.map((it) => (
                    <CheckItem key={it}>{it}</CheckItem>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-ink-600">
            Read our{" "}
            <Link href="/privacy/" className="font-semibold text-brand-600 underline">
              privacy notice
            </Link>{" "}
            for the full detail.
          </p>
        </div>
      </section>

      <FaqSection faqs={privateFaqs} title="Questions *people often ask.*" />
      <ContactSection
        eyebrow="Private support"
        title="Let’s explore *what’s possible.*"
        lead="Tell us what you are looking for, and we can discuss your circumstances, the type of support required and whether Helpers Avenue may be suitable."
        preset={{ as: "family" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Private support", path: "/private-support/" }])} />
    </>
  );
}
