"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

/** Fades content up once it scrolls into view. Respects reduced motion (see globals.css). */
export function Reveal({ children, className, delay = 0, as: As = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section" }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <As ref={ref as any} className={cn("reveal", visible && "is-visible", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </As>
  );
}

/** Call / enquire bar pinned to the bottom of the screen on phones. */
export function MobileActionBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      data-mobile-bar
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 rounded-full bg-ink-950/95 p-1.5 shadow-lift backdrop-blur transition duration-300 md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0",
      )}
      style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
    >
      <a href={site.phone.href} className="btn min-h-11 bg-white/10 text-sm text-white">
        <Icon name="phone" className="size-4" /> Call us
      </a>
      <Link href="/contact/#contact" className="btn btn-gold min-h-11 text-sm">
        Enquire
      </Link>
    </div>
  );
}

/** Sticky "On this page" list that highlights the section being read. */
export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">On this page</p>
      <ol className="mt-4 grid gap-0.5 border-l border-ink-900/10">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-4 text-[0.93rem] transition",
                active === i.id ? "border-brand-600 font-bold text-brand-700" : "border-transparent text-ink-600 hover:text-ink-900",
              )}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A link that jumps to the enquiry form and pre-selects who is enquiring. */
export function PresetLink({ as, service, className, children }: { as: string; service?: string; className?: string; children: ReactNode }) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("enquiry:preset", { detail: { as, service } }))}
    >
      {children}
    </a>
  );
}
