import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { img } from "@/lib/utils";
import { Icon } from "./Icon";
import { Rich } from "./Rich";
import { OnThisPage } from "./client";
import { Breadcrumb } from "./ui";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({
  title,
  crumb,
  intro,
  updated,
  image,
  alt,
  sections,
}: {
  title: string;
  crumb: string;
  intro: string;
  updated: string;
  image: string;
  alt: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <Image src={img(image)} alt={alt} fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
        <div className="container-x py-16 md:py-20">
          <Breadcrumb items={[{ label: crumb }]} />
          <h1 className="h-display mt-6 max-w-3xl">
            <Rich text={title} accentClass="text-gold-300" />
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">{intro}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/15">
            <Icon name="calendar" className="size-4 text-gold-300" /> Last updated {updated}
          </p>
        </div>
      </section>
      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <OnThisPage items={sections.map((s) => ({ id: s.id, label: s.title }))} />
            <div className="mt-8 rounded-3xl bg-mint-50 p-5 text-sm">
              <p className="font-bold">Questions?</p>
              <p className="mt-1 text-ink-600">
                Email <a href={`mailto:${site.email}`} className="font-semibold text-brand-600">{site.email}</a> or call{" "}
                <a href={site.phone.href} className="font-semibold text-brand-600">{site.phone.display}</a>.
              </p>
            </div>
          </div>
        </aside>
        <div className="max-w-3xl">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-32 border-t border-ink-900/[0.08] py-10 first:border-t-0 first:pt-0">
              <h2 className="flex items-baseline gap-4 text-2xl font-extrabold tracking-tight md:text-3xl">
                <span className="font-serif text-xl italic text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="prose-body mt-5 grid gap-4 [&_a]:font-semibold [&_a]:text-brand-600 [&_a]:underline [&_a]:underline-offset-2 [&_li]:pl-1 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2 [&_ul]:pl-5">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
