import Link from "next/link";
import { serviceNav, site } from "@/content/site";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="bg-mint-50 py-24 md:py-32">
      <div className="container-x max-w-3xl text-center">
        <p className="font-serif text-7xl italic text-brand-600">404</p>
        <h1 className="h-section mt-4">We can’t find that page.</h1>
        <p className="lead mt-4">It may have moved. These links might help, or call us on {site.phone.display}.</p>
        <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
          {[{ label: "Home", href: "/" }, ...serviceNav, { label: "Contact", href: "/contact/" }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="card flex items-center justify-between gap-3 p-4 font-bold hover:border-brand-600">
                {l.label} <Icon name="arrow" className="size-4 text-brand-600" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
