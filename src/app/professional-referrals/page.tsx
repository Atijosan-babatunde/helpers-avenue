import Link from "next/link";
import { professionalFaqs } from "@/content/faqs";
import { site } from "@/content/site";
import { Icon } from "@/components/Icon";
import { ProfessionalsBlock } from "@/components/ProfessionalsBlock";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection, Journey, PageHero } from "@/components/sections";
import { SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Professional Referrals Norfolk",
  description:
    "Placement and referral enquiries from commissioners, NHS teams, social workers, case managers, solicitors and deputies for adults with learning disabilities, autism or complex needs.",
  path: "/professional-referrals/",
  image: img("first-conversation"),
});

export default function ProfessionalReferrals() {
  return (
    <>
      <PageHero
        image="first-conversation"
        alt="A woman explaining something to a colleague across a table in a bright café"
        h1="Professional Referrals & Bespoke Placement Discussions"
        tagline="Working together *for better outcomes.*"
        lead="We welcome proportionate initial enquiries from commissioners, NHS teams, social workers, case managers and authorised representatives exploring support for adults with learning disabilities, autism or complex needs."
        cta="Submit a professional placement enquiry"
        crumb="Professional referrals"
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="h-section">
              Referring to <em className="accent text-brand-600">Helpers Avenue</em>
            </h2>
            <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight">
              Helpers Avenue welcomes appropriate enquiries from professionals seeking potential specialist support solutions for adults with additional or complex needs.
            </p>
          </div>
          <div className="prose-body grid content-end gap-4 lg:col-span-6">
            <p>We understand the importance of clear communication, appropriate assessment, coordinated planning and realistic consideration of service suitability.</p>
            <p>Our aim is to explore whether we can offer a suitable, person-centred arrangement that reflects the individual’s needs, preferences and desired outcomes.</p>
          </div>
        </div>
      </section>

      <ProfessionalsBlock heading={false} />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Our assessment approach" title="Each enquiry is *considered individually.*" lead="Relevant considerations include:" />
          <ul className="mt-10 flex flex-wrap gap-3">
            {["Service scope", "Staffing capability", "Support environment", "Professional input", "Risk considerations", "Funding", "Operational feasibility"].map((t) => (
              <li key={t} className="chip border border-ink-900/10 bg-white px-5 py-3 text-base text-ink-800 shadow-soft">
                <Icon name="check" className="size-4 text-brand-600" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-semibold text-ink-600">We cannot guarantee acceptance of a referral or immediate availability.</p>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { icon: "shieldCheck", t: "Rated Good by the CQC", d: `Good in all five areas in the report published ${site.cqc.published}. ${site.cqc.note}`, link: true },
              { icon: "hand", t: "Registered for personal care", d: "Personal care is our CQC-regulated activity. We are not a nursing provider, and our cleaning service is not CQC-regulated." },
              { icon: "stethoscope", t: "Clinical and delegated tasks", d: "We only take on activities within our registration, and only where the right clinical governance, staffing, training, competence checks and professional sign-off are in place." },
            ].map((c, i) => (
              <Reveal as="li" key={c.t} delay={i * 90} className="card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#e3f4ea] text-[#1f7a46]">
                  <Icon name={c.icon} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{c.t}</h3>
                <p className="mt-2 text-ink-600">{c.d}</p>
                {c.link && (
                  <a href={site.cqc.url} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-sm">
                    See our CQC report <Icon name="external" className="size-4" />
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Before you refer"
            title="What to know *before you refer.*"
            lead="We will review suitability, staffing capability, regulatory scope and any appropriate accommodation arrangements before offering a proposal."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <div className="card p-7">
              <h3 className="text-xl font-bold">What we don’t offer</h3>
              <ul className="mt-5 grid gap-3">
                {[
                  "Nursing care or clinical treatment: we are registered for personal care",
                  "Health-related tasks not agreed after assessment, training and professional sign-off",
                  "An emergency or same-day response service",
                  "Overnight respite in a property of our own",
                  "A home, placement or start date before assessment",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-ink-700">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-red-50 text-red-700">
                      <Icon name="x" className="size-3.5" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                <Icon name="lock" />
              </span>
              <h3 className="mt-5 text-xl font-bold">Sharing information securely</h3>
              <p className="mt-2 text-ink-600">
                Please do not send names, NHS numbers, diagnoses or reports through this website. After a first conversation we confirm who you are and agree a secure way to share what a referral needs.
              </p>
            </div>
            <div className="card p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-gold-400 text-ink-950">
                <Icon name="file" />
              </span>
              <h3 className="mt-5 text-xl font-bold">An enquiry is not yet a referral</h3>
              <p className="mt-2 text-ink-600">
                Your first enquiry is an expression of interest. It becomes an accepted referral only after triage, the information we need, an assessment and an agreed proposal.
              </p>
            </div>
          </div>
          <p className="mt-8 text-ink-700">
            Exploring housing as well as support?{" "}
            <Link href="/accommodation-opportunities/" className="link-arrow">
              Accommodation opportunities <Icon name="arrow" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      <Journey
        eyebrow="How a referral works"
        title="From first enquiry *to agreed support.*"
        steps={[
          { title: "Tell us what you need", text: "Contact us with a brief overview of the individual and the type of support being considered." },
          { title: "Let’s talk it through", text: "An initial conversation to understand the circumstances, the requirements and your expectations." },
          { title: "Explore suitability", text: "Whether we may be the right fit, and any assessment or professional input needed." },
          { title: "Develop the proposal", text: "Where suitable, an individualised proposal that sets out the intended support arrangements." },
          { title: "Agree the arrangements", text: "Staffing, schedules, costs, responsibilities and other practical details, all discussed together." },
          { title: "Implement and review", text: "Support begins as agreed, with regular reviews that reflect the plan and any changing needs." },
        ]}
      />

      <FaqSection faqs={professionalFaqs} title="Questions *professionals ask.*" />
      <ContactSection
        eyebrow="Professional referrals"
        title="Professional *enquiries.*"
        lead="Tell us about the broad support requirements and the proposed service or outcome, and we can discuss whether Helpers Avenue may be suitable."
        preset={{ as: "professional" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Professional referrals", path: "/professional-referrals/" }])} />
    </>
  );
}
