import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getService, services, type Block, type Service } from "@/content/services";
import { site } from "@/content/site";
import { ExampleCard } from "@/components/ExampleCard";
import { Icon } from "@/components/Icon";
import { Rich } from "@/components/Rich";
import { OnThisPage, Reveal } from "@/components/client";
import { ApproachSteps, ContactSection, FaqSection, PageHero, RelatedServices } from "@/components/sections";
import { CheckItem, CtaLink, IllustrationTag, Note, PhoneLink } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta, serviceLd } from "@/lib/seo";
import { img, pad, plain } from "@/lib/utils";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/${s.slug}/`, image: img(s.hero.image) });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const toc = [
    ...s.blocks.filter((b): b is Exclude<Block, { kind: "callout" }> => b.kind !== "callout").map((b) => ({ id: b.id, label: b.nav })),
    { id: "our-approach", label: "Our approach" },
    { id: "questions", label: "Questions" },
  ];
  const [a, b, c] = s.hero.tagline;

  return (
    <>
      <PageHero
        image={s.hero.image}
        alt={s.hero.alt}
        h1={s.hero.h1}
        tagline={`${a} ${b} *${c}*`}
        lead={s.hero.lead}
        cta={s.hero.cta}
        crumb={s.name}
        cqc={s.hero.cqcBadge}
        aside={
          <figure className="relative">
            <ExampleCard kind={s.card} className="rotate-[1.5deg]" />
            <figcaption className="mt-4 text-center text-sm font-medium text-white/70">{s.cardCaption}</figcaption>
          </figure>
        }
      />

      <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[17rem_1fr] lg:gap-16 xl:gap-24">
        <aside className="hidden lg:block">
          <div className="sticky top-32 grid gap-8">
            <OnThisPage items={toc} />
            <div className="rounded-3xl bg-ink-900 p-6 text-white">
              <p className="font-bold leading-snug">{s.sidebarTitle}</p>
              <p className="mt-2 text-sm text-white/70">A confidential conversation, with no obligation.</p>
              <div className="mt-5 grid gap-2">
                <a href="#contact" className="btn btn-gold min-h-11 text-sm">
                  Enquire
                </a>
                <a href={site.phone.href} className="btn btn-ghost-light min-h-11 text-sm">
                  <Icon name="phone" className="size-4" /> {site.phone.display}
                </a>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          {/* Mobile: example card + jump list */}
          <div className="mb-12 grid gap-8 lg:hidden">
            <ExampleCard kind={s.card} className="mx-auto" />
            <details className="card p-5">
              <summary className="cursor-pointer font-bold">On this page</summary>
              <ol className="mt-3 grid gap-2 text-brand-700">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ol>
            </details>
          </div>

          <div className="max-w-3xl">
            <p className="text-2xl font-semibold leading-snug tracking-tight text-ink-900 md:text-[1.75rem]">{s.intro[0]}</p>
            {s.intro.slice(1).map((p) => (
              <p key={p} className="prose-body mt-5">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-6 grid">
            {s.blocks.map((b, i) => (
              <BlockView key={"id" in b ? b.id : i} block={b} service={s} />
            ))}
          </div>
        </div>
      </div>

      <ApproachSteps title={s.approach?.title} steps={s.approach?.steps} />
      <FaqSection faqs={s.faqs} title={s.faqTitle} />
      <RelatedServices {...s.related} />
      <ContactSection {...s.contact} preset={{ service: s.enquiryService, as: s.slug === "specialist-cleaning" ? "cleaning" : "family" }} />

      <JsonLd data={[serviceLd(s.name, s.metaDescription, `/${s.slug}/`), breadcrumbLd([{ name: s.name, path: `/${s.slug}/` }])]} />
    </>
  );
}

function H2({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={`${id}-title`} className="text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-tight">
      <Rich text={title} />
    </h2>
  );
}

function BlockView({ block: b, service: s }: { block: Block; service: Service }) {
  const wrap = "scroll-mt-32 border-t border-ink-900/[0.08] py-14 first:border-t-0";
  switch (b.kind) {
    case "prose":
      return (
        <section id={b.id} aria-labelledby={`${b.id}-title`} className={wrap}>
          <Reveal className="grid gap-6 xl:grid-cols-[1fr_1.4fr] xl:gap-12">
            <H2 id={b.id} title={b.title} />
            <div className="grid gap-4">
              {b.paras.map((p) => (
                <p key={p} className="prose-body">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </section>
      );
    case "checklist":
      return (
        <section id={b.id} aria-labelledby={`${b.id}-title`} className={wrap}>
          <Reveal>
            <H2 id={b.id} title={b.title} />
            {b.intro && <p className="prose-body mt-4">{b.intro}</p>}
            <ul className="mt-8 grid gap-x-8 gap-y-4 text-[1.02rem] font-medium text-ink-800 sm:grid-cols-2">
              {b.items.map((it) => (
                <CheckItem key={it}>{it}</CheckItem>
              ))}
            </ul>
            {b.note && <Note className="mt-8">{b.note}</Note>}
          </Reveal>
        </section>
      );
    case "features":
      return (
        <section id={b.id} aria-labelledby={`${b.id}-title`} className={wrap}>
          <Reveal>
            <H2 id={b.id} title={b.title} />
            {b.intro && <p className="prose-body mt-4 max-w-2xl">{b.intro}</p>}
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {b.items.map((it, i) => (
              <Reveal as="li" key={it.title} delay={(i % 2) * 80} className="group card flex gap-4 p-6 transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={it.icon} />
                </span>
                <div>
                  <h3 className="h-card">{it.title}</h3>
                  <p className="mt-1.5 text-ink-600">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>
      );
    case "illustrated":
      return (
        <section id={b.id} aria-labelledby={`${b.id}-title`} className={wrap}>
          <div className="grid items-center gap-10 xl:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <H2 id={b.id} title={b.title} />
              <ul className="mt-6 grid gap-4 text-[1.04rem] leading-relaxed text-ink-700">
                {b.bullets.map((t) => (
                  <CheckItem key={t} tone="gold">
                    {t}
                  </CheckItem>
                ))}
              </ul>
              {b.link && (
                <Link href={b.link.href} className="link-arrow mt-7">
                  {b.link.label} <Icon name="arrow" className="size-4" />
                </Link>
              )}
            </Reveal>
            <Reveal delay={120} className="relative">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-lift">
                <Image src={img(b.image)} alt={b.alt} fill sizes="(min-width: 1280px) 30vw, 90vw" className="object-cover" />
                {b.illustration && <IllustrationTag />}
              </div>
              <div aria-hidden className="absolute -bottom-4 -left-4 -z-10 size-2/3 rounded-[2rem] bg-mint-100" />
            </Reveal>
          </div>
        </section>
      );
    case "numbered":
      return (
        <section id={b.id} aria-labelledby={`${b.id}-title`} className={wrap}>
          <Reveal>
            <H2 id={b.id} title={b.title} />
            {b.intro && <p className="prose-body mt-4">{b.intro}</p>}
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {b.items.map((it, i) => (
                <li key={it} className="flex items-center gap-4 rounded-2xl bg-mint-50 px-5 py-4 font-semibold text-ink-800">
                  <span className="font-serif text-2xl italic text-brand-600">{pad(i + 1)}</span>
                  {it}
                </li>
              ))}
            </ol>
            {b.note && <Note className="mt-6">{b.note}</Note>}
          </Reveal>
        </section>
      );
    case "notOffered":
      return (
        <section id={b.id} aria-labelledby={`${b.id}-title`} className={wrap}>
          <Reveal className="rounded-[2rem] border border-ink-900/10 bg-sand-50 p-8 md:p-10">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-white text-gold-600 shadow-soft">
                <Icon name="shield" />
              </span>
              <H2 id={b.id} title={b.title} />
            </div>
            <p className="prose-body mt-4">So you know where you stand from the start, this service does not include:</p>
            <ul className="mt-6 grid gap-3">
              {b.items.map((it) => (
                <li key={it} className="flex gap-3 rounded-2xl bg-white px-5 py-4 text-ink-800 shadow-soft">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-red-50 text-red-700">
                    <Icon name="x" className="size-3.5" strokeWidth={3} />
                  </span>
                  <span>
                    <Rich text={it.replace(/^([^:]+):/, "*$1:*")} accentClass="not-italic font-sans font-bold text-ink-900" />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      );
    case "callout":
      return (
        <section id={b.id} aria-labelledby={`${b.id}-title`} className="scroll-mt-32 pt-14">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-8 text-white md:p-12">
            <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-brand-600/40 blur-3xl" />
            <div className="relative grid gap-8 md:grid-cols-[auto_1fr]">
              <span className="grid size-14 place-items-center rounded-2xl bg-gold-400 text-ink-950">
                <Icon name={s.slug === "specialist-cleaning" ? "building" : "users"} className="size-6" />
              </span>
              <div>
                <h2 id={`${b.id}-title`} className="text-3xl font-extrabold tracking-tight">
                  {plain(b.title)}
                </h2>
                {b.paras.map((p) => (
                  <p key={p} className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
                    {p}
                  </p>
                ))}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <CtaLink href="#contact">{b.cta}</CtaLink>
                  <PhoneLink light />
                  {b.link && (
                    <Link href={b.link.href} className="ml-1 inline-flex items-center gap-2 font-bold text-gold-300 hover:underline">
                      {b.link.label} <Icon name="arrow" className="size-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      );
  }
}
