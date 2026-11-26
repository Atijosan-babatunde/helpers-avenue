"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { aboutNav, primaryNav, serviceNav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { Logo } from "./ui";
import { SearchDialog, type SearchEntry } from "./Search";

type Menu = "services" | "about" | null;

export function Header({ searchIndex }: { searchIndex: SearchEntry[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<Menu>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const hoverOpen = (m: Menu) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(m);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const isActive = (href: string) => pathname === href;
  const servicesActive = serviceNav.some((s) => pathname === s.href);
  const aboutActive = aboutNav.some((s) => pathname === s.href);

  const linkCls = (active: boolean) =>
    cn(
      "relative inline-flex h-11 items-center gap-1.5 rounded-full px-3.5 text-[0.94rem] font-semibold transition-colors",
      active ? "text-brand-700" : "text-ink-800 hover:bg-mint-100 hover:text-ink-950",
    );

  return (
    <>
      <header
        id="top"
        className={cn(
          "sticky top-0 z-50 border-b transition-[background,box-shadow,border-color] duration-300",
          scrolled ? "border-ink-900/[0.06] bg-white/90 shadow-[0_8px_30px_-12px_rgb(28_24_64/0.18)] backdrop-blur-xl" : "border-transparent bg-white",
        )}
      >
        <div className="container-x flex items-center gap-4" style={{ height: scrolled ? 76 : 92, transition: "height .3s ease" }}>
          <Link href="/" className="flex shrink-0 items-center gap-3 rounded-lg" aria-label="Helpers Avenue, home">
            <Logo className={cn("w-auto transition-all duration-300", scrolled ? "h-12" : "h-[3.6rem]")} />
          </Link>

          <nav ref={navRef} aria-label="Main" className="ml-6 hidden flex-1 items-center gap-0.5 xl:flex">
            {/* Services mega menu */}
            <div className="relative" onMouseEnter={() => hoverOpen("services")} onMouseLeave={hoverClose}>
              <button
                type="button"
                className={linkCls(servicesActive)}
                aria-expanded={open === "services"}
                aria-controls="menu-services"
                onClick={() => setOpen(open === "services" ? null : "services")}
              >
                Our services
                <Icon name="chevron" className={cn("size-4 transition-transform", open === "services" && "rotate-180")} />
              </button>
              <div
                id="menu-services"
                hidden={open !== "services"}
                className="absolute left-0 top-full w-[44rem] pt-3"
              >
                <div className="grid grid-cols-[1fr_15rem] overflow-hidden rounded-3xl border border-ink-900/[0.08] bg-white shadow-lift animate-fade-up">
                  <ul className="grid gap-1 p-3">
                    {serviceNav.map((s, i) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          className={cn(
                            "group flex items-start gap-4 rounded-2xl p-3.5 transition hover:bg-mint-50",
                            isActive(s.href) && "bg-brand-50",
                          )}
                        >
                          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                            <Icon name={s.icon} />
                          </span>
                          <span>
                            <span className="flex items-center gap-2 font-bold text-ink-900">
                              <span className="text-xs font-bold tabular-nums text-ink-500">0{i + 1}</span>
                              {s.label}
                            </span>
                            <span className="mt-0.5 block text-sm text-ink-600">{s.description}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col justify-between bg-ink-900 p-6 text-white">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Not sure which?</p>
                      <p className="mt-3 text-lg font-bold leading-snug">Tell us what you need. We’ll point you the right way.</p>
                    </div>
                    <div className="mt-6 grid gap-2">
                      <Link href="/#find-support" className="btn btn-gold min-h-11 text-sm">
                        Find the right support
                      </Link>
                      <a href={site.phone.href} className="btn btn-ghost-light min-h-11 text-sm">
                        <Icon name="phone" className="size-4" /> {site.phone.display}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {primaryNav.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls(isActive(l.href))} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}

            <div className="relative" onMouseEnter={() => hoverOpen("about")} onMouseLeave={hoverClose}>
              <button
                type="button"
                className={linkCls(aboutActive)}
                aria-expanded={open === "about"}
                aria-controls="menu-about"
                onClick={() => setOpen(open === "about" ? null : "about")}
              >
                About
                <Icon name="chevron" className={cn("size-4 transition-transform", open === "about" && "rotate-180")} />
              </button>
              <div id="menu-about" hidden={open !== "about"} className="absolute left-0 top-full w-80 pt-3">
                <ul className="grid gap-1 rounded-3xl border border-ink-900/[0.08] bg-white p-3 shadow-lift animate-fade-up">
                  {aboutNav.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="block rounded-2xl p-3.5 transition hover:bg-mint-50">
                        <span className="font-bold text-ink-900">{l.label}</span>
                        <span className="mt-0.5 block text-sm text-ink-600">{l.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Link href="/contact/" className={linkCls(isActive("/contact/"))}>
              Contact
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="hidden h-11 items-center gap-3 rounded-full border border-ink-900/10 bg-mint-50 pl-4 pr-2 text-sm font-medium text-ink-600 transition hover:border-ink-900/25 md:inline-flex"
              aria-label="Search this site"
            >
              <Icon name="search" className="size-4" />
              <span>Search</span>
              <kbd className="rounded-md border border-ink-900/10 bg-white px-1.5 py-0.5 font-sans text-[0.7rem] font-semibold text-ink-500">⌘K</kbd>
            </button>
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="grid size-11 place-items-center rounded-full bg-mint-100 text-ink-900 md:hidden"
              aria-label="Search this site"
            >
              <Icon name="search" />
            </button>
            <a href={site.phone.href} className="hidden h-11 items-center gap-2 rounded-full px-3 text-[0.94rem] font-bold text-ink-900 hover:text-brand-600 2xl:inline-flex">
              <Icon name="phone" className="size-4 text-brand-600" />
              {site.phone.display}
            </a>
            <Link href="/contact/#contact" className="btn btn-gold hidden min-h-11 px-5 text-sm sm:inline-flex">
              Arrange a consultation
            </Link>
            <button
              type="button"
              onClick={() => setMobile(true)}
              className="grid size-11 place-items-center rounded-full bg-ink-900 text-white xl:hidden"
              aria-label="Open menu"
              aria-expanded={mobile}
              aria-controls="mobile-menu"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!mobile}
        className="fixed inset-0 z-[60] overflow-y-auto bg-ink-950 text-white xl:hidden"
      >
        <div className="container-x flex h-20 items-center justify-between">
          <Logo variant="white" className="h-12" />
          <button type="button" onClick={() => setMobile(false)} className="grid size-11 place-items-center rounded-full bg-white/10" aria-label="Close menu">
            <Icon name="x" />
          </button>
        </div>
        <div className="container-x pb-16 pt-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Our services</p>
          <ul className="mt-4 grid gap-2">
            {serviceNav.map((s, i) => (
              <li key={s.href}>
                <Link href={s.href} className="flex items-center gap-4 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 hover:bg-white/10">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600/30 text-brand-200">
                    <Icon name={s.icon} />
                  </span>
                  <span className="text-[1.05rem] font-bold">
                    <span className="mr-2 text-xs text-white/50">0{i + 1}</span>
                    {s.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-1 text-2xl font-bold">
            {[{ label: "Home", href: "/" }, ...primaryNav, ...aboutNav, { label: "Contact", href: "/contact/" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={cn("block py-2 hover:text-gold-300", isActive(l.href) && "text-gold-300")}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-3">
            <Link href="/contact/#contact" className="btn btn-gold">
              Arrange a consultation
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={site.phone.href} className="btn btn-ghost-light">
                <Icon name="phone" className="size-4" /> Call
              </a>
              <a href={`mailto:${site.email}`} className="btn btn-ghost-light">
                <Icon name="mail" className="size-4" /> Email
              </a>
            </div>
          </div>
        </div>
      </div>

      <SearchDialog open={search} onClose={() => setSearch(false)} index={searchIndex} />
    </>
  );
}
