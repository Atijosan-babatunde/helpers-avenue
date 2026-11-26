import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Notice",
  description: "How Helpers Avenue looks after the information you share through this website and when you get in touch.",
  path: "/privacy/",
});

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy *notice.*"
      crumb="Privacy notice"
      intro="How Helpers Avenue looks after the information you share through this website and when you get in touch."
      updated="4 November 2026"
      image="lake"
      alt=""
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <>
              <p>{site.legalName} is responsible for the personal information described here (we are its “controller”).</p>
              <p>
                We are registered in {site.registeredIn}, company number {site.companyNumber}, at {site.address.line1}, {site.address.town} {site.address.postcode}. If you have any
                questions about this notice, email <a href={`mailto:${site.email}`}>{site.email}</a>, call <a href={site.phone.href}>{site.phone.display}</a> or write to us at the address above.
              </p>
              <p>We are registered with the Information Commissioner’s Office, registration number {site.icoNumber}.</p>
            </>
          ),
        },
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <>
              <p>When you send an enquiry through our form, we collect:</p>
              <ul>
                <li>who you are contacting us as (for example, a family member or a professional)</li>
                <li>the services you are interested in, and broad details such as timescale and funding route if you choose to give them</li>
                <li>your general area (town or postcode district)</li>
                <li>any message you write</li>
                <li>your name, organisation and role if relevant, contact details and how you prefer to be contacted</li>
              </ul>
              <p>We ask you not to include medical details in the form. We can talk those through later, in a conversation.</p>
              <p>If you call or email us, we keep what you tell us so we can deal with your enquiry.</p>
              <p>When you visit the website, our host processes technical information such as your IP address and the page you asked for, so it can deliver the site and keep it secure.</p>
              <p>
                The website does not use cookies, visitor statistics or advertising trackers (see our <Link href="/cookies/">Cookie Notice</Link>).
              </p>
            </>
          ),
        },
        {
          id: "why-we-use-it",
          title: "Why we use it",
          body: (
            <>
              <p>We use your information to reply to your enquiry, to arrange a conversation and to keep a record of what was discussed. We do not sell it.</p>
              <p>
                Our lawful basis is our legitimate interest in answering enquiries and, where you are asking about support for yourself, taking the steps you ask us to take before any agreement.
              </p>
              <p>
                If you tell us about someone’s health or support needs, the law treats that as special category information. We use it only to deal with your enquiry and to consider the
                support requested, under the condition for health or social care.
              </p>
              <p>If you contact us about someone else, please make sure they know, or that you are acting for them as a family member, representative or professional.</p>
            </>
          ),
        },
        {
          id: "who-sees-it",
          title: "Who sees it",
          body: (
            <>
              <p>Only the members of our team who deal with enquiries.</p>
              <p>
                We use trusted providers to run the website and handle enquiries: website hosting (Vercel), email (Microsoft 365), message delivery (Resend) and enquiry records (HubSpot).
                They may only use your information on our instructions.
              </p>
              <p>Some of these companies may process information outside the UK. Where they do, we make sure the transfer is protected in the way UK data protection law requires.</p>
              <p>We share information with anyone else only with your agreement, or where the law requires it, for example to protect someone at risk of harm.</p>
            </>
          ),
        },
        {
          id: "how-long",
          title: "How long we keep it",
          body: (
            <>
              <p>If an enquiry does not lead to support, we delete it 12 months after we were last in touch.</p>
              <p>If it leads to support, it becomes part of the support records, which we keep for as long as the law and our records policy require.</p>
            </>
          ),
        },
        {
          id: "your-rights",
          title: "Your rights",
          body: (
            <>
              <p>You can ask us:</p>
              <ul>
                <li>for a copy of the information we hold about you</li>
                <li>to correct it</li>
                <li>to delete it, or to restrict how we use it</li>
                <li>to transfer it to you or someone else in a usable format</li>
              </ul>
              <p>To ask, contact us using the details above. We will reply within one month.</p>
            </>
          ),
        },
        {
          id: "complaints",
          title: "Complaints",
          body: (
            <>
              <p>If you are unhappy with how we have handled your information, please tell us first so we can put it right.</p>
              <p>
                You can also complain to the Information Commissioner’s Office at{" "}
                <a href="https://ico.org.uk/make-a-complaint" target="_blank" rel="noopener noreferrer">
                  ico.org.uk/make-a-complaint
                </a>{" "}
                or on 0303 123 1113.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this notice",
          body: <p>We will update this page if anything changes. The date at the top shows when it last changed.</p>,
        },
      ]}
    />
  );
}
