"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { EnquiryService, ServiceSlug } from "@/content/services";
import { cn, img } from "@/lib/utils";
import type { Enquirer } from "./EnquiryForm";
import { Icon } from "./Icon";

type Svc = { slug: ServiceSlug; name: string; tagline: string; image: string; enquiry: EnquiryService };

const who: { value: Enquirer; label: string; icon: string }[] = [
  { value: "support", label: "Me", icon: "user" },
  { value: "family", label: "A family member", icon: "heart" },
  { value: "professional", label: "Someone I support professionally", icon: "building" },
  { value: "cleaning", label: "A property that needs cleaning", icon: "spray" },
];

const needs: { slug: ServiceSlug; label: string }[] = [
  { slug: "specialist-supported-living", label: "Living more independently, in a home of their own" },
  { slug: "specialist-complex-care", label: "Support for significant, multiple or changing needs" },
  { slug: "learning-disability-autism-support", label: "Support built around a learning disability or autism" },
  { slug: "respite-short-breaks", label: "A planned break, so usual supporters can recharge" },
];

export function FindSupport({ services }: { services: Svc[] }) {
  const [as, setAs] = useState<Enquirer | null>(null);
  const [need, setNeed] = useState<ServiceSlug | null>(null);
  const [home, setHome] = useState<"yes" | "no" | "unsure" | null>(null);

  const result = as === "cleaning" ? services.find((s) => s.slug === "specialist-cleaning") : need ? services.find((s) => s.slug === need) : undefined;
  const step = !as ? 1 : as !== "cleaning" && !need ? 2 : as !== "cleaning" && !home ? 3 : 4;
  const reset = () => {
    setAs(null);
    setNeed(null);
    setHome(null);
  };

  const startEnquiry = () => {
    if (!result) return;
    window.dispatchEvent(new CustomEvent("enquiry:preset", { detail: { as, service: result.enquiry } }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const opt = (active: boolean) =>
    cn(
      "group flex w-full items-center gap-4 rounded-2xl border p-4 text-left font-semibold transition md:p-5",
      active ? "border-gold-400 bg-gold-400 text-ink-950" : "border-white/15 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/10",
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
      <div className="grid content-start gap-8">
        <div aria-live="polite">
          <ol className="flex items-center gap-2" aria-label="Progress">
            {[1, 2, 3].map((n) => (
              <li key={n} className={cn("h-1.5 flex-1 rounded-full transition-colors", step > n || step === 4 ? "bg-gold-400" : step === n ? "bg-white/60" : "bg-white/15")}>
                <span className="sr-only">Question {n}</span>
              </li>
            ))}
          </ol>
        </div>

        <fieldset>
          <legend className="text-lg font-bold text-white">1. Who is the support for?</legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {who.map((w) => (
              <button
                key={w.value}
                type="button"
                aria-pressed={as === w.value}
                onClick={() => {
                  setAs(w.value);
                  if (w.value === "cleaning") {
                    setNeed(null);
                    setHome(null);
                  }
                }}
                className={opt(as === w.value)}
              >
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", as === w.value ? "bg-ink-950/10" : "bg-white/10 text-gold-300")}>
                  <Icon name={w.icon} />
                </span>
                {w.label}
              </button>
            ))}
          </div>
        </fieldset>

        {as && as !== "cleaning" && (
          <fieldset className="animate-fade-up">
            <legend className="text-lg font-bold text-white">2. What matters most right now?</legend>
            <div className="mt-4 grid gap-2">
              {needs.map((n) => (
                <button key={n.slug} type="button" aria-pressed={need === n.slug} onClick={() => setNeed(n.slug)} className={opt(need === n.slug)}>
                  <span className={cn("grid size-6 shrink-0 place-items-center rounded-full border-2", need === n.slug ? "border-ink-950 bg-ink-950 text-gold-400" : "border-white/30")}>
                    {need === n.slug && <Icon name="check" className="size-3.5" strokeWidth={3} />}
                  </span>
                  {n.label}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {need && as !== "cleaning" && (
          <fieldset className="animate-fade-up">
            <legend className="text-lg font-bold text-white">3. Is finding a home part of the picture?</legend>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {(
                [
                  ["yes", "Yes"],
                  ["no", "No"],
                  ["unsure", "Not sure"],
                ] as const
              ).map(([val, label]) => (
                <button key={val} type="button" aria-pressed={home === val} onClick={() => setHome(val)} className={cn(opt(home === val), "justify-center")}>
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      {/* Result */}
      <div className="lg:sticky lg:top-32 lg:self-start">
        {step < 4 || !result ? (
          <div className="grid min-h-[26rem] place-items-center rounded-[2rem] border border-dashed border-white/20 p-10 text-center">
            <div>
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/10 text-gold-300">
                <Icon name="compass" className="size-7" />
              </span>
              <p className="mt-6 text-xl font-bold">Your suggested starting point appears here.</p>
              <p className="mt-2 text-white/65">Three quick questions. Nothing is sent, and nothing is stored.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[2rem] bg-white text-ink-900 shadow-lift animate-fade-up" aria-live="polite">
            <div className="relative aspect-[16/8]">
              <Image src={img(result.image)} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              <span className="chip absolute left-5 top-5 bg-gold-400 text-ink-950">A good place to start</span>
            </div>
            <div className="p-7 md:p-8">
              <h3 className="text-2xl font-extrabold tracking-tight">{result.name}</h3>
              <p className="mt-1 font-serif text-lg italic text-brand-600">{result.tagline}</p>
              <ul className="mt-5 grid gap-3 text-ink-700">
                {as === "professional" && (
                  <li className="flex gap-3">
                    <Icon name="building" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    <span>
                      Read <Link href="/professional-referrals/" className="font-semibold text-brand-600 underline">how professional referrals work</Link> and
                      what helps us review one.
                    </span>
                  </li>
                )}
                {(as === "family" || as === "support") && (
                  <li className="flex gap-3">
                    <Icon name="heart" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    <span>
                      Exploring private support? <Link href="/private-support/" className="font-semibold text-brand-600 underline">See the five steps and how costs work.</Link>
                    </span>
                  </li>
                )}
                {(home === "yes" || home === "unsure") && (
                  <li className="flex gap-3">
                    <Icon name="home" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    <span>
                      We may be able to explore <Link href="/accommodation-opportunities/" className="font-semibold text-brand-600 underline">accommodation in Norwich and Watton</Link>.
                      Housing and support are always agreed separately.
                    </span>
                  </li>
                )}
                <li className="flex gap-3">
                  <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                  <span>Suitability is always agreed through a conversation and an assessment.</span>
                </li>
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" onClick={startEnquiry} className="btn btn-gold">
                  Start an enquiry, filled in <Icon name="arrow" className="size-4" />
                </button>
                <Link href={`/${result.slug}/`} className="btn btn-ghost">
                  Read about it
                </Link>
              </div>
              <button type="button" onClick={reset} className="mt-5 text-sm font-semibold text-ink-500 underline underline-offset-4 hover:text-ink-900">
                Start again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
