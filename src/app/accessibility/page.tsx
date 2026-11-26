import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Accessibility Statement",
  description: "How we make the Helpers Avenue website easy to use for everyone, and how to tell us if something doesn’t work for you.",
  path: "/accessibility/",
});

export default function Accessibility() {
  return (
    <LegalPage
      title="Accessibility *statement.*"
      crumb="Accessibility"
      intro="How we make the Helpers Avenue website easy to use for everyone, and how to tell us if something doesn’t work for you."
      updated="29 October 2026"
      image="sink"
      alt="A woman in a wheelchair at the sink in her own kitchen"
      sections={[
        {
          id: "what-you-can-do",
          title: "What you can do on this website",
          body: (
            <>
              <p>We want everyone to be able to use this website, including people who use a screen reader, keyboard, magnification or voice control. You should be able to:</p>
              <ul>
                <li>Zoom in up to 400% without the text running off the screen.</li>
                <li>Use it on screens as narrow as a small phone (320 pixels).</li>
                <li>Skip straight to the main content with the “Skip to main content” link, and see where you are with a clear focus outline.</li>
                <li>Use every menu, the search and the enquiry form with a keyboard alone.</li>
                <li>Turn movement off: the website follows the “reduce motion” setting on your phone or computer, and the home page slideshow can be paused.</li>
                <li>Read text with strong contrast against its background.</li>
                <li>Fill in the enquiry form in short steps, with clear labels and error messages.</li>
                <li>Print any page cleanly, without menus and forms.</li>
              </ul>
              <p>The drawn “Example” support plans next to our services are illustrations, so screen readers skip them. The words beside them say the same thing.</p>
            </>
          ),
        },
        {
          id: "how-we-check",
          title: "How we check it",
          body: (
            <>
              <p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
              <p>We test every page with automated accessibility checks at phone and laptop sizes. Before the website goes live we will also review it by hand, including with screen readers.</p>
            </>
          ),
        },
        {
          id: "if-something-doesnt-work",
          title: "If something doesn’t work for you",
          body: (
            <>
              <p>Please tell us if you find a problem, or if you need information in another format, such as large print, easy read or a phone call instead of the form.</p>
              <p>
                Call <a href={site.phone.href}>{site.phone.display}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>. We will reply within 5 working days.
              </p>
            </>
          ),
        },
        {
          id: "about-this-statement",
          title: "About this statement",
          body: <p>We wrote this statement on 29 October 2026. We will review it whenever the website changes.</p>,
        },
      ]}
    />
  );
}
