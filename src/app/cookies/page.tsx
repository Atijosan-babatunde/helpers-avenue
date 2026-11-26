import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Cookie Notice", description: "How the Helpers Avenue website handles cookies. We do not use cookies or trackers.", path: "/cookies/" });

export default function Cookies() {
  return (
    <LegalPage
      title="Cookie *notice.*"
      crumb="Cookie notice"
      intro="How the Helpers Avenue website handles cookies. We do not use cookies or trackers, so you will not see a cookie banner on this site."
      updated="4 November 2026"
      image="swing"
      alt=""
      sections={[
        { id: "no-cookies", title: "This website does not use cookies", body: <p>That is why you don’t see a cookie banner.</p> },
        {
          id: "what-that-means",
          title: "What that means",
          body: (
            <>
              <ul>
                <li>We don’t store anything on your device when you visit.</li>
                <li>We don’t use visitor statistics, advertising or social media trackers.</li>
                <li>Our fonts and photos come from our own website, so no other company is told about your visit.</li>
              </ul>
              <p>
                To deliver the pages securely, our website host processes technical information such as your IP address. Our <Link href="/privacy/">Privacy Notice</Link> explains this.
              </p>
            </>
          ),
        },
        {
          id: "other-websites",
          title: "Other websites",
          body: <p>Some links take you to other websites, such as the Care Quality Commission’s report on our service. Those websites have their own cookie policies.</p>,
        },
        {
          id: "if-this-changes",
          title: "If this changes",
          body: (
            <>
              <p>If we ever add something that uses cookies, such as visitor statistics, we will update this page first and ask for your consent before setting any.</p>
              <p>
                Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phone.href}>{site.phone.display}</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
