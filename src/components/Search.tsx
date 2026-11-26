"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

export type SearchEntry = { title: string; href: string; section: string; text: string };

const suggestions = ["Supported living", "Nursing", "Privately funded", "Accommodation", "Respite", "Complaints", "CQC rating"];

function score(entry: SearchEntry, terms: string[]) {
  const t = entry.title.toLowerCase();
  const body = entry.text.toLowerCase();
  let s = 0;
  for (const term of terms) {
    if (t.includes(term)) s += t.startsWith(term) ? 12 : 8;
    else if (body.includes(term)) s += 3;
    else return 0;
  }
  return s;
}

function snippet(text: string, term: string) {
  if (!term) return text.slice(0, 120);
  const i = text.toLowerCase().indexOf(term);
  if (i < 0) return text.slice(0, 120);
  const start = Math.max(0, i - 40);
  return (start > 0 ? "…" : "") + text.slice(start, start + 130) + (start + 130 < text.length ? "…" : "");
}

export function SearchDialog({ open, onClose, index }: { open: boolean; onClose: () => void; index: SearchEntry[] }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => input.current?.focus(), 30);
      document.documentElement.style.overflow = "hidden";
    } else document.documentElement.style.overflow = "";
  }, [open]);

  const terms = useMemo(() => q.toLowerCase().split(/\s+/).filter((t) => t.length > 1), [q]);
  const results = useMemo(() => {
    if (!terms.length) return index.filter((e) => e.section === "Page").slice(0, 8);
    return index
      .map((e) => ({ e, s: score(e, terms) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((r) => r.e);
  }, [terms, index]);

  useEffect(() => setActive(0), [q]);

  if (!open) return null;

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-ink-950/50 p-4 pt-[10vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search this site"
        className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-lift animate-fade-up"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-ink-900/10 px-5">
          <Icon name="search" className="size-5 text-ink-500" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && results[active]) go(results[active].href);
              else if (e.key === "Escape") onClose();
            }}
            placeholder="Search services, questions and pages…"
            className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-500"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            aria-label="Search"
          />
          <button onClick={onClose} className="rounded-lg border border-ink-900/10 px-2 py-1 text-xs font-semibold text-ink-500">
            Esc
          </button>
        </div>
        {!terms.length && (
          <div className="flex flex-wrap gap-2 border-b border-ink-900/5 px-5 py-4">
            {suggestions.map((s) => (
              <button key={s} onClick={() => setQ(s)} className="chip bg-mint-100 text-ink-700 hover:bg-mint-200">
                {s}
              </button>
            ))}
          </div>
        )}
        <ul id="search-results" role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-10 text-center text-ink-600">
              Nothing found for “{q}”. Try another word, or call us on <strong>01603 555220</strong>.
            </li>
          )}
          {results.map((r, i) => (
            <li key={r.href + r.title + i} id={`sr-${i}`} role="option" aria-selected={i === active}>
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r.href)}
                className={cn("flex w-full items-start gap-4 rounded-2xl px-4 py-3 text-left", i === active ? "bg-brand-50" : "hover:bg-mint-50")}
              >
                <span className={cn("mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl", i === active ? "bg-brand-600 text-white" : "bg-mint-100 text-brand-600")}>
                  <Icon name={r.section === "Question" ? "message" : r.section === "Page" ? "file" : "arrow"} className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-ink-900">{r.title}</span>
                  <span className="mt-0.5 block text-sm text-ink-600">{snippet(r.text, terms[0] ?? "")}</span>
                </span>
                <span className="ml-auto shrink-0 self-center text-xs font-semibold text-ink-500">{r.section}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
