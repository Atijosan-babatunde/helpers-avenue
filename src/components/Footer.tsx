import Link from "next/link";
import { footerExplore, legalNav, serviceNav, site } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./ui";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-brand-600/20 blur-3xl" />
      <div className="container-x relative">
        {/* Reassurance band */}
        <div className="grid gap-6 border-b border-white/10 py-12 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-2xl font-extrabold tracking-tight md:text-3xl">
              Talk to us <em className="accent text-gold-300">in confidence.</em>
            </p>
            <p className="mt-2 text-white/70">Call or email our team about the support you are looking for.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.phone.href} className="btn btn-gold">
              <Icon name="phone" className="size-4" /> {site.phone.display}
            </a>
            <a href={`mailto:${site.email}`} className="btn btn-ghost-light">
              <Icon name="mail" className="size-4" /> Email us
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="white" className="h-16" />
            <p className="mt-5 max-w-xs text-lg font-semibold text-white/90">{site.tagline}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-white/50">Company no.</dt>
                <dd className="font-semibold">{site.companyNumber}</dd>
              </div>
              <div>
                <dt className="text-white/50">ICO registration</dt>
                <dd className="font-semibold">{site.icoNumber}</dd>
              </div>
              <div>
                <dt className="text-white/50">Registered in</dt>
                <dd className="font-semibold">{site.registeredIn}</dd>
              </div>
            </dl>
            <a
              href={site.cqc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-4 rounded-2xl bg-white p-3 pr-5 text-ink-900 transition hover:-translate-y-0.5"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-[#2a9d5c] text-white">
                <Icon name="shieldCheck" className="size-6" />
              </span>
              <span className="text-sm leading-tight">
                <span className="block text-xs font-semibold text-ink-600">CQC overall rating</span>
                <span className="block text-xl font-extrabold text-[#1f7a46]">Good</span>
                <span className="block text-xs text-ink-600">
                  {site.cqc.published} · <span className="font-semibold text-brand-600">See the report</span>
                </span>
              </span>
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Contact</p>
              <ul className="mt-5 grid gap-4 text-[0.95rem] text-white/80">
                <li className="flex gap-3">
                  <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-white/50" />
                  <a href={`mailto:${site.email}`} className="hover:text-white">
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-white/50" />
                  <a href={site.phone.href} className="hover:text-white">
                    {site.phone.display}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-white/50" />
                  <address className="not-italic">
                    <span className="block text-white/50">Registered office</span>
                    {site.address.line1},<br />
                    {site.address.town}, {site.address.county}
                    <br />
                    {site.address.postcode}
                  </address>
                </li>
              </ul>
            </div>
            <nav aria-label="Our services">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Our services</p>
              <ul className="mt-5 grid gap-3 text-[0.95rem] text-white/80">
                {serviceNav.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Explore">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Explore</p>
              <ul className="mt-5 grid gap-3 text-[0.95rem] text-white/80">
                {footerExplore.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 pb-28 text-sm text-white/60 md:flex-row md:items-center md:justify-between md:pb-7">
          <p>
            © {year} {site.legalName} · Need urgent help? Call <a href="tel:999" className="font-semibold text-white">999</a> or{" "}
            <a href="tel:111" className="font-semibold text-white">NHS 111</a>
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
            <a href="#top" className="inline-flex items-center gap-1.5 font-semibold text-white">
              Back to top <Icon name="arrow" className="size-3.5 -rotate-90" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
