import { site } from "@/content/site";
import { Icon } from "@/components/Icon";
import { PresetLink, Reveal } from "@/components/client";
import { ContactSection, PageHero } from "@/components/sections";
import { SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img, pad } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Contact Helpers Avenue | Norwich, Norfolk",
  description: `Call ${site.phone.display}, email ${site.email} or send a confidential enquiry. Based at 33 Earlham West Centre, Norwich, supporting Norwich, Watton and Norfolk.`,
  path: "/contact/",
  image: img("tea-close"),
});

export default function Contact() {
  return (
    <>
      <PageHero
        image="tea-close"
        alt="A man bringing tea on a tray to a woman on her sofa, her wheelchair beside her"
        h1="Contact Helpers Avenue"
        tagline="Let’s talk about *what matters to you.*"
        lead="Whether you are seeking specialist support for yourself, exploring options for a family member or making a professional enquiry, we welcome the opportunity to understand your requirements."
        cta="Send us an enquiry"
        crumb="Contact"
      />

      <section className="relative z-10 -mt-14">
        <div className="container-x">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "phone", t: "Telephone", body: <a href={site.phone.href} className="text-xl font-extrabold hover:text-brand-600">{site.phone.display}</a> },
              { icon: "mail", t: "Email", body: <a href={`mailto:${site.email}`} className="break-all font-bold hover:text-brand-600">{site.email}</a> },
              {
                icon: "pin",
                t: "Office",
                body: (
                  <address className="not-italic text-ink-700">
                    {site.address.line1},<br />
                    {site.address.town}, {site.address.county} {site.address.postcode}
                    <br />
                    <a href={site.address.directions} target="_blank" rel="noopener noreferrer" className="link-arrow mt-2 text-sm">
                      Get directions <Icon name="external" className="size-3.5" />
                    </a>
                  </address>
                ),
              },
              {
                icon: "bell",
                t: "Urgent help",
                urgent: true,
                body: (
                  <p className="text-ink-700">
                    In an emergency, call <a href="tel:999" className="font-bold">999</a>. For urgent health advice, call <a href="tel:111" className="font-bold">NHS 111</a>.
                  </p>
                ),
              },
            ].map((c) => (
              <li key={c.t} className={`card p-6 ${c.urgent ? "bg-sand-50" : ""}`}>
                <span className={`grid size-11 place-items-center rounded-xl ${c.urgent ? "bg-red-50 text-red-700" : "bg-brand-600 text-white"}`}>
                  <Icon name={c.icon} />
                </span>
                <h2 className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-ink-500">{c.t}</h2>
                <div className="mt-1.5">{c.body}</div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-sm text-ink-600">If you require emergency assistance, please use the appropriate emergency or urgent service rather than this website form.</p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-x">
          <SectionHeader eyebrow="How can we help?" title="The right way in *for your enquiry.*" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["family", "heart", "For you or your family", "Individuals, family members and representatives exploring specialist support.", "Start a family enquiry"],
              ["professional", "building", "For professionals", "Case managers, social workers, NHS teams, solicitors, deputies and commissioners.", "Start a placement enquiry"],
              ["cleaning", "spray", "For specialist cleaning", "Individuals, supported living providers, property owners and managers.", "Request a cleaning quotation"],
            ].map(([as, icon, t, d, cta], i) => (
              <Reveal as="li" key={as} delay={i * 90}>
                <PresetLink
                  as={as}
                  service={as === "cleaning" ? "Specialist Cleaning" : undefined}
                  className="group card flex h-full flex-col p-7 transition hover:-translate-y-1 hover:shadow-lift"
                >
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
                </PresetLink>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand-50 py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Next steps" title="What happens *after you get in touch.*" align="left" />
            <ol className="mt-8 grid gap-4">
              {[
                "We review your enquiry and get back to you to arrange a conversation.",
                "We talk through the person, their needs and the support considered.",
                "Where suitable, you receive a clear proposal before anything begins.",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-600 font-bold text-white">{i + 1}</span>
                  <span className="pt-2 font-medium text-ink-800">{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeader eyebrow="Where we support" title="Based in Norwich, *supporting Norfolk.*" align="left" />
            <div className="mt-8 overflow-hidden rounded-[2rem] bg-white shadow-soft">
              <AreaMap />
              <div className="p-6">
                <ul className="flex flex-wrap gap-2">
                  {site.areas.map((a) => (
                    <li key={a} className="chip bg-mint-100 py-2 text-sm text-ink-800">
                      <Icon name="pin" className="size-3.5 text-brand-600" /> {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-ink-600">
                  We are based in Norwich and support people in Norwich, Watton and the surrounding Norfolk communities. If you are not sure we cover your area, just ask.
                </p>
                <a href={site.address.directions} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4">
                  Get directions to our office <Icon name="external" className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection eyebrow="Contact" title="Tell us *what you are looking for.*" lead="We can discuss your circumstances, the type of support required and whether Helpers Avenue may be suitable." />
      <JsonLd data={breadcrumbLd([{ name: "Contact", path: "/contact/" }])} />
    </>
  );
}

/** A light, privacy-friendly schematic map (no third-party map embed, so no cookies or tracking). */
function AreaMap() {
  return (
    <svg viewBox="0 0 600 260" role="img" aria-label="Map showing Norwich and Watton in Norfolk" className="h-auto w-full bg-[linear-gradient(135deg,#f6f5fc,#f0effd)]">
      <path d="M40 150 C 90 70, 190 40, 300 46 S 500 60, 560 120 C 575 160, 540 210, 470 222 S 300 240, 200 226 S 50 210, 40 150 Z" fill="white" opacity="0.85" stroke="#c5bff6" strokeWidth="2" />
      <text x="300" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7a7699" letterSpacing="3">NORFOLK</text>
      <path d="M210 168 Q 300 140 392 112" stroke="#5140c4" strokeWidth="2.5" strokeDasharray="6 6" fill="none" />
      <circle cx="392" cy="112" r="34" fill="#5140c4" opacity="0.12" />
      <circle cx="392" cy="112" r="9" fill="#5140c4" stroke="white" strokeWidth="3" />
      <text x="392" y="80" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1c1840">Norwich</text>
      <text x="392" y="150" textAnchor="middle" fontSize="11" fontWeight="600" fill="#5c5781">Our office · NR5 8AD</text>
      <circle cx="210" cy="168" r="26" fill="#ff8a6b" opacity="0.2" />
      <circle cx="210" cy="168" r="8" fill="#f26b4a" stroke="white" strokeWidth="3" />
      <text x="210" y="205" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1c1840">Watton</text>
    </svg>
  );
}
