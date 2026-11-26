import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/content/properties";
import { img } from "@/lib/utils";
import { Icon } from "./Icon";

export function PropertyCard({ p, compact }: { p: Property; compact?: boolean }) {
  const hasPhotos = p.photos.length > 0;
  const beds = Number(p.facts.find((f) => /bedroom/.test(f))?.match(/\d+/)?.[0] ?? 0);
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        {hasPhotos ? (
          <Image src={img(p.photos[0])} alt={`${p.title} in ${p.town}`} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#ffffff_0%,#eeecf9_45%,#e1defb_100%)]">
            <div className="bg-grid absolute inset-0 opacity-70" />
            <svg viewBox="0 0 200 150" className="absolute inset-x-0 bottom-6 mx-auto h-[62%] w-auto text-brand-600" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
              {p.title.toLowerCase().includes("bungalow") ? (
                <>
                  <path d="M20 70 L100 24 L180 70" />
                  <path d="M34 62 V128 H166 V62" />
                  <rect x="88" y="90" width="24" height="38" rx="2" fill="#ff8a6b" stroke="#f26b4a" />
                  <rect x="48" y="80" width="26" height="22" rx="2" />
                  <rect x="126" y="80" width="26" height="22" rx="2" />
                </>
              ) : (
                <>
                  <path d="M30 56 L100 16 L170 56" />
                  <path d="M42 50 V132 H158 V50" />
                  <rect x="88" y="100" width="24" height="32" rx="2" fill="#ff8a6b" stroke="#f26b4a" />
                  {[56, 90, 124].map((x) => (
                    <rect key={x} x={x} y="62" width="20" height="18" rx="2" />
                  ))}
                  <rect x="56" y="98" width="20" height="18" rx="2" />
                  <rect x="124" y="98" width="20" height="18" rx="2" />
                </>
              )}
              <path d="M8 132 H192" strokeWidth="1.5" opacity="0.5" />
            </svg>
          </div>
        )}
        <span className="chip absolute left-4 top-4 bg-white/95 text-ink-900 shadow-sm">
          <Icon name="pin" className="size-3.5 text-brand-600" /> {p.town}
        </span>
        {beds > 0 && (
          <span className="chip absolute right-4 top-4 bg-ink-950 text-white">
            {beds} bed{beds > 1 ? "s" : ""}
          </span>
        )}
        {!hasPhotos && (
          <span className="absolute bottom-3 left-4 inline-flex items-center gap-2 text-xs font-semibold text-ink-600">
            <Icon name="image" className="size-4 text-brand-600" /> Photos to follow
          </span>
        )}
        {hasPhotos && p.photos.length > 1 && <span className="chip absolute bottom-4 right-4 bg-ink-950/75 text-white">{p.photos.length} photos</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold">{p.title}</h3>
          <span className="chip shrink-0 bg-[#e3f4ea] text-[#1f7a46]">{p.status}</span>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {p.facts.map((f) => (
            <li key={f} className="chip bg-mint-100 text-ink-700">
              {f}
            </li>
          ))}
        </ul>
        {!compact && (
          <p className="mt-4 text-sm leading-relaxed text-ink-600">
            {p.features.length
              ? p.features.join(" · ")
              : "Photographs, accessibility features, suitability and current availability will be added here once they are confirmed, with the date they were last updated."}
          </p>
        )}
        {p.updated && (
          <p className="mt-3 text-xs font-semibold text-ink-500">
            Last updated {new Date(p.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        )}
        <Link href="/accommodation-opportunities/#contact" className="link-arrow mt-auto pt-5 text-sm">
          Discuss this home <Icon name="arrow" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
