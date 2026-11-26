import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { site, USE_SVG_LOGO } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { Rich } from "./Rich";

export function Logo({ variant = "color", className }: { variant?: "color" | "white"; className?: string }) {
  const src = USE_SVG_LOGO && variant === "color" ? "/brand/logo.svg" : variant === "white" ? "/brand/logo-white.png" : "/brand/logo.png";
  return (
    <Image src={src} alt="" width={212} height={264} priority className={cn("h-14 w-auto", className)} />
  );
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p className={cn("eyebrow", light && "eyebrow-light")}>{children}</p>;
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "split",
  light,
  as: As = "h2",
  id,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  align?: "split" | "center" | "left";
  light?: boolean;
  as?: "h2" | "h3";
  id?: string;
}) {
  const heading = (
    <As id={id} className={cn("h-section mt-4", light ? "text-white" : "text-ink-900")}>
      <Rich text={title} accentClass={light ? "text-gold-300" : "text-brand-600"} />
    </As>
  );
  if (align === "center")
    return (
      <div className="mx-auto max-w-3xl text-center">
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        {heading}
        {lead && <div className={cn("lead mt-5", light && "text-white/75")}>{lead}</div>}
      </div>
    );
  if (align === "left")
    return (
      <div className="max-w-3xl">
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        {heading}
        {lead && <div className={cn("lead mt-5", light && "text-white/75")}>{lead}</div>}
      </div>
    );
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
      <div className="lg:col-span-7">
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        {heading}
      </div>
      {lead && <div className={cn("lead lg:col-span-5 lg:pb-2", light && "text-white/75")}>{lead}</div>}
    </div>
  );
}

export function CtaLink({
  href,
  children,
  variant = "gold",
  className,
  icon = "arrow",
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "blue" | "ghost" | "ghost-light";
  className?: string;
  icon?: string | null;
}) {
  const external = href.startsWith("http");
  const cls = cn("btn group", `btn-${variant}`, className);
  const inner = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />}
    </>
  );
  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("#"))
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function PhoneLink({ className, light, label }: { className?: string; light?: boolean; label?: string }) {
  return (
    <a href={site.phone.href} className={cn("btn group", light ? "btn-ghost-light" : "btn-ghost", className)}>
      <Icon name="phone" className="size-4" strokeWidth={2.2} />
      <span>{label ?? site.phone.display}</span>
    </a>
  );
}

export function CqcBadge({ light, className }: { light?: boolean; className?: string }) {
  return (
    <a
      href={site.cqc.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-4 text-sm font-semibold transition",
        light ? "bg-white/10 text-white ring-1 ring-white/20 backdrop-blur hover:bg-white/20" : "bg-mint-100 text-ink-900 hover:bg-mint-200",
        className,
      )}
    >
      <span className="grid size-9 place-items-center rounded-full bg-[#2a9d5c] text-white">
        <Icon name="shieldCheck" className="size-5" strokeWidth={2} />
      </span>
      <span>
        CQC rated <strong>Good</strong> · {site.cqc.short}
        <span className="sr-only"> (opens the CQC website)</span>
      </span>
      <Icon name="external" className="size-3.5 opacity-60 transition group-hover:opacity-100" />
    </a>
  );
}

export function CheckItem({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "gold" | "light" }) {
  return (
    <li className="flex gap-3">
      <span
        className={cn(
          "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full",
          tone === "brand" && "bg-brand-50 text-brand-600",
          tone === "gold" && "bg-gold-100 text-gold-600",
          tone === "light" && "bg-white/10 text-gold-300",
        )}
      >
        <Icon name="check" className="size-3.5" strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function Note({ children, icon = "shield", className }: { children: ReactNode; icon?: string; className?: string }) {
  return (
    <p className={cn("flex items-start gap-3 rounded-2xl bg-sand-100 px-5 py-4 text-[0.95rem] font-medium text-ink-700", className)}>
      <Icon name={icon} className="mt-0.5 size-5 shrink-0 text-gold-600" />
      <span>{children}</span>
    </p>
  );
}

export function IllustrationTag() {
  return (
    <span className="chip absolute left-4 top-4 bg-white/90 text-ink-700 shadow-sm backdrop-blur">
      <Icon name="image" className="size-3.5" /> Illustration
    </span>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-white/75">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-white">
            Home
          </Link>
        </li>
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {it.href ? (
              <Link href={it.href} className="hover:text-white">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
