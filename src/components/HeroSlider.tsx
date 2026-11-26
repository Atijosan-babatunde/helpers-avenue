"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { site } from "@/content/site";
import { cn, img } from "@/lib/utils";
import { Icon } from "./Icon";
import { CqcBadge } from "./ui";

type Slide = { href: string; name: string; image: string; alt: string };
const DURATION = 7000;

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) setPaused(true);
  }, []);

  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  const s = slides[i];

  return (
    <section aria-roledescription="carousel" aria-label="Our five services" className="relative isolate overflow-hidden bg-ink-950 text-white">
      {slides.map((sl, n) => (
        <div key={sl.image} aria-hidden={n !== i} className={cn("absolute inset-0 -z-20 transition-opacity duration-[1400ms]", n === i ? "opacity-100" : "opacity-0")}>
          <Image
            src={img(sl.image)}
            alt={n === i ? sl.alt : ""}
            fill
            priority={n === 0}
            sizes="100vw"
            className={cn("object-cover", !reduced && n === i && "scale-[1.06] transition-transform duration-[8000ms] ease-out", !reduced && n !== i && "scale-100")}
          />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(18_15_43/0.35)_0%,rgb(18_15_43/0.88)_60%)] md:bg-[linear-gradient(90deg,rgb(18_15_43/0.92)_0%,rgb(18_15_43/0.7)_45%,rgb(18_15_43/0.15)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink-950/90 to-transparent" />

      <div className="container-x flex min-h-[calc(100svh-92px)] flex-col justify-end pb-10 pt-24 md:min-h-[44rem] lg:min-h-[48rem]">
        <div className="max-w-3xl">
          <Link
            key={s.href}
            href={s.href}
            className="group inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.16em] text-gold-300 animate-fade-up"
            aria-live={paused ? "polite" : "off"}
          >
            <span className="tabular-nums">0{i + 1}</span>
            <span className="h-px w-10 bg-gold-300/60" />
            <span>{s.name}</span>
            <Icon name="external" className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <h1 className="mt-6 text-[clamp(2.6rem,6.4vw,5.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            Specialist Supported Living <br className="hidden sm:block" />& Complex Care <em className="accent text-gold-300">in Norfolk</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
            Thoughtfully planned support for adults with learning disabilities, autism and complex needs. We work with individuals,
            families and professional teams to explore safe, person-centred arrangements tailored to assessed needs.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#contact" className="btn btn-gold">
              Discuss a placement or support need <Icon name="arrow" className="size-4" />
            </Link>
            <Link href="#find-support" className="btn btn-ghost-light">
              Find the right support
            </Link>
            <a href={site.phone.href} className="btn btn-ghost-light btn-icon" aria-label={`Call ${site.phone.display}`}>
              <Icon name="phone" className="size-5" />
            </a>
            <a href={`mailto:${site.email}`} className="btn btn-ghost-light btn-icon" aria-label="Email us">
              <Icon name="mail" className="size-5" />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] font-semibold">
            <Link href="/accommodation-opportunities/" className="inline-flex items-center gap-2 text-white/90 hover:text-white">
              Accommodation in Norwich and Watton <Icon name="arrow" className="size-4" />
            </Link>
            <Link href="/private-support/" className="inline-flex items-center gap-2 text-white/90 hover:text-white">
              For families <Icon name="arrow" className="size-4" />
            </Link>
            <Link href="/professional-referrals/" className="inline-flex items-center gap-2 text-white/90 hover:text-white">
              For professionals <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-5 lg:flex-row lg:items-center">
          <CqcBadge light />
          <div className="flex items-center gap-2 lg:ml-auto">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 hover:bg-white/20"
              aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
            >
              {paused ? (
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                  <path d="M7 5h3v14H7zM14 5h3v14h-3z" />
                </svg>
              )}
            </button>
            <div role="tablist" aria-label="Choose a service" className="no-scrollbar flex gap-1 overflow-x-auto">
              {slides.map((sl, n) => (
                <button
                  key={sl.href}
                  role="tab"
                  aria-selected={n === i}
                  aria-label={`${n + 1} of ${slides.length}: ${sl.name}`}
                  onClick={() => {
                    go(n);
                    setPaused(true);
                  }}
                  className={cn(
                    "relative flex h-10 shrink-0 items-center gap-2 overflow-hidden rounded-full px-4 text-sm font-bold transition",
                    n === i ? "bg-white text-ink-950" : "text-white/70 hover:bg-white/10 hover:text-white",
                  )}
                >
                  <span className="tabular-nums">0{n + 1}</span>
                  <span className={cn("hidden whitespace-nowrap", n === i ? "md:inline" : "2xl:inline")}>{sl.name}</span>
                  {n === i && !paused && (
                    <span
                      key={`p-${i}`}
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gold-400 animate-progress"
                      style={{ animationDuration: `${DURATION}ms` }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
