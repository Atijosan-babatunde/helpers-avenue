import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Compliments and Complaints",
  description: "How to raise a concern, make a complaint or share a compliment with Helpers Avenue, and how we respond.",
  path: "/complaints/",
});

export default function Complaints() {
  return (
    <LegalPage
      title="Compliments *and complaints.*"
      crumb="Compliments and complaints"
      intro="How to raise a concern, make a complaint or share a compliment, and how we respond. If something isn’t right, we want to know, so we can put it right and learn from it."
      updated="29 October 2026"
      image="reading-together"
      alt=""
      sections={[
        {
          id: "who-can-raise",
          title: "Who can raise a concern",
          body: (
            <>
              <p>Raising a concern will never affect the support you or your family member receive. We are always glad to hear what has gone well, too.</p>
              <p>
                Anyone affected by our support, our cleaning service or this website can raise a concern, including people we support, families, representatives and professionals. If you are
                raising a concern for someone else, we may need their agreement before we discuss their support.
              </p>
            </>
          ),
        },
        {
          id: "how-to-tell-us",
          title: "How to tell us",
          body: (
            <>
              <ul>
                <li>Speak to any member of our team, who will pass it on.</li>
                <li>
                  Call <a href={site.phone.href}>{site.phone.display}</a> and ask for {site.registeredManager}, our Registered Manager.
                </li>
                <li>
                  Email <a href={`mailto:${site.email}`}>{site.email}</a>.
                </li>
                <li>
                  Write to {site.legalName}, {site.address.line1}, {site.address.town} {site.address.postcode}.
                </li>
              </ul>
              <p>Please tell us what happened, when, and what you would like us to do. If you would like help to make a complaint, just ask.</p>
            </>
          ),
        },
        {
          id: "what-happens-next",
          title: "What happens next",
          body: (
            <ol className="grid gap-3">
              {[
                "We confirm we have your complaint within 3 working days, and tell you who is looking into it.",
                "We look into what happened and talk to you about it.",
                "We give you our answer within 20 working days. If it will take longer, we keep you updated.",
              ].map((t, i) => (
                <li key={t} className="flex gap-4 rounded-2xl bg-mint-50 p-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                  <span className="pt-1">{t}</span>
                </li>
              ))}
            </ol>
          ),
        },
        {
          id: "not-happy",
          title: "If you are not happy with our answer",
          body: (
            <>
              <p>
                You can ask the Local Government and Social Care Ombudsman to look at it. It is free and independent, and usually expects us to have had the chance to respond first. Call{" "}
                <a href="tel:+443000610614">0300 061 0614</a> or visit{" "}
                <a href="https://www.lgo.org.uk/adult-social-care" target="_blank" rel="noopener noreferrer">
                  lgo.org.uk
                </a>
                .
              </p>
              <ul>
                <li>If a council arranged the support, you can also complain to that council.</li>
                <li>
                  If the NHS funds the support, you can complain to the NHS body that arranged it, then to the Parliamentary and Health Service Ombudsman on{" "}
                  <a href="tel:+443450154033">0345 015 4033</a>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "telling-the-cqc",
          title: "Telling the CQC",
          body: (
            <p>
              The Care Quality Commission regulates our service. It cannot look into individual complaints, but it wants to hear about people’s experiences of care. You can{" "}
              <a href="https://www.cqc.org.uk/give-feedback-on-care" target="_blank" rel="noopener noreferrer">
                give feedback on care
              </a>{" "}
              on the CQC website.
            </p>
          ),
        },
        {
          id: "at-risk",
          title: "If someone is at risk",
          body: (
            <p>
              If you believe someone is at risk of harm, contact us straight away on <a href={site.phone.href}>{site.phone.display}</a>, or Norfolk adult safeguarding on{" "}
              <a href={site.safeguarding.href}>{site.safeguarding.display}</a>. In an emergency, call <a href="tel:999">999</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
