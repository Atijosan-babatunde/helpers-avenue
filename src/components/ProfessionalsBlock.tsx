import Link from "next/link";
import { serviceNav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { CheckItem, CtaLink, PhoneLink, SectionHeader } from "./ui";

export function ProfessionalsBlock({ heading = true }: { heading?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-white md:py-28">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-[0.06] invert" />
      <div className="container-x relative">
        {heading && (
          <SectionHeader
            light
            eyebrow="For professionals"
            title="Working together *for better outcomes.*"
            lead="We welcome enquiries from professionals seeking specialist support for adults with additional or complex needs, with clear communication, appropriate assessment, coordinated planning and a realistic view of suitability."
          />
        )}
        <div className={cn("grid gap-5 lg:grid-cols-3", heading && "mt-14")}>
          <div className="rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10">
            <h3 className="text-xl font-bold">Who can refer?</h3>
            <ul className="mt-5 grid gap-3 text-white/85">
              {["Independent case managers", "Social workers", "NHS and healthcare professionals", "Solicitors and professional deputies", "Commissioners and brokerage teams", "Other authorised representatives"].map((t) => (
                <CheckItem key={t} tone="light">
                  {t}
                </CheckItem>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10">
            <h3 className="text-xl font-bold">What we can discuss</h3>
            <ul className="mt-5 grid gap-2">
              {serviceNav.slice(0, 4).map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="group flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-4 py-3 font-semibold transition hover:bg-white/10">
                    {s.label}
                    <Icon name="arrow" className="size-4 text-gold-300 transition group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
              <li className="flex items-center gap-3 px-4 py-3 text-white/75">
                <Icon name="layers" className="size-4 text-gold-300" /> Potential support models based on assessed needs
              </li>
            </ul>
          </div>
          <div className="rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10">
            <h3 className="text-xl font-bold">What helps us review a referral</h3>
            <p className="mt-2 text-white/70">An initial enquiry may include:</p>
            <ul className="mt-5 grid gap-3 text-white/85">
              {["The broad support requirements", "The proposed service or outcome", "General geographic requirements", "Expected timescale for support", "The funding route, where known", "Need for a suitability discussion"].map((t) => (
                <CheckItem key={t} tone="light">
                  {t}
                </CheckItem>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 grid gap-6 rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="grid gap-3 text-white/80">
            <p className="flex items-start gap-3">
              <Icon name="lock" className="mt-0.5 size-5 shrink-0 text-gold-300" />
              Detailed personal or clinical documentation should only be shared through a secure, agreed process.
            </p>
            <p className="flex items-start gap-3">
              <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-gold-300" />
              Each enquiry is considered individually. We cannot guarantee acceptance of a referral or immediate availability.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/professional-referrals/#contact">Submit a professional referral enquiry</CtaLink>
            <PhoneLink light label={`Discuss a placement: ${site.phone.display}`} />
          </div>
        </div>
      </div>
    </section>
  );
}

