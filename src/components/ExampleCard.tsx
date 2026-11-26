import type { ExampleCardKind } from "@/content/services";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

/**
 * The drawn "Example" plans beside each service. They are illustrations, so they are hidden
 * from screen readers (the words beside them say the same thing), as the accessibility
 * statement promises.
 */
export function ExampleCard({ kind, className }: { kind: ExampleCardKind; className?: string }) {
  return (
    <div aria-hidden className={cn("relative w-full max-w-[22rem] select-none rounded-[1.75rem] bg-white p-5 text-ink-900 shadow-lift ring-1 ring-ink-900/5", className)}>
      {kind === "week" && <Week />}
      {kind === "plan" && <Plan />}
      {kind === "about" && <About />}
      {kind === "break" && <Break />}
      {kind === "cleaning" && <Cleaning />}
    </div>
  );
}

function Head({ icon, title, tint = "brand" }: { icon: string; title: string; tint?: "brand" | "gold" | "mint" }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span
        className={cn(
          "grid size-10 place-items-center rounded-xl",
          tint === "brand" && "bg-brand-50 text-brand-600",
          tint === "gold" && "bg-gold-100 text-gold-600",
          tint === "mint" && "bg-mint-100 text-[#2a8a73]",
        )}
      >
        <Icon name={icon} className="size-5" />
      </span>
      <span className="font-extrabold tracking-tight">{title}</span>
      <span className="chip ml-auto bg-sand-100 text-[0.65rem] uppercase tracking-wider text-ink-600">Example</span>
    </div>
  );
}

function Tick({ done = true }: { done?: boolean }) {
  return (
    <span className={cn("ml-auto grid size-6 shrink-0 place-items-center rounded-full", done ? "bg-[#2a9d5c] text-white" : "border-2 border-dashed border-ink-900/15")}>
      {done && <Icon name="check" className="size-3.5" strokeWidth={3} />}
    </span>
  );
}

function Week() {
  const rows = [
    ["Mon", "Cook dinner", "with support", true],
    ["Tue", "Bus to college", "on my own", true],
    ["Wed", "Choose new curtains", "my choice", true],
    ["Thu", "Call Mum", "after tea", false],
    ["Fri", "Football with friends", "community", false],
  ] as const;
  return (
    <>
      <Head icon="calendar" title="My week" />
      <ul className="grid gap-2">
        {rows.map(([d, t, s, done]) => (
          <li key={d} className="flex items-center gap-3 rounded-2xl bg-mint-50 px-3 py-2.5">
            <span className="w-9 text-xs font-bold uppercase text-ink-500">{d}</span>
            <span className="text-sm font-semibold leading-tight">
              {t}
              <span className="block text-xs font-medium text-ink-500">{s}</span>
            </span>
            <Tick done={done} />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-ink-900 px-4 py-3 text-white">
        <span className="text-2xl font-extrabold text-gold-300">3/5</span>
        <span className="text-xs font-semibold leading-snug text-white/80">Goals this week, chosen by me</span>
        <span className="ml-auto h-2 w-16 overflow-hidden rounded-full bg-white/15">
          <span className="block h-full w-3/5 rounded-full bg-gold-400" />
        </span>
      </div>
    </>
  );
}

function Plan() {
  const rows = [
    ["users", "Morning routine", "Two support workers"],
    ["accessibility", "Exercises set by the physio", "Every day"],
    ["image", "Communication", "Picture board"],
    ["message", "Family update", "Fridays"],
  ] as const;
  return (
    <>
      <Head icon="clipboard" title="Support plan" />
      <ul className="grid gap-2">
        {rows.map(([icon, t, s]) => (
          <li key={t} className="flex items-center gap-3 rounded-2xl bg-mint-50 px-3 py-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-white text-brand-600 shadow-sm">
              <Icon name={icon} className="size-4" />
            </span>
            <span className="text-sm font-semibold leading-tight">
              {t}
              <span className="block text-xs font-medium text-ink-500">{s}</span>
            </span>
            <Tick />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex -space-x-2">
          {["bg-brand-500", "bg-gold-400", "bg-[#2a9d5c]"].map((c) => (
            <span key={c} className={cn("grid size-8 place-items-center rounded-full text-white ring-2 ring-white", c)}>
              <Icon name="user" className="size-4" />
            </span>
          ))}
        </div>
        <span className="text-xs font-semibold text-ink-600">Reviewed with family and professionals</span>
      </div>
    </>
  );
}

function About() {
  return (
    <>
      <Head icon="heart" title="All about me" tint="gold" />
      <p className="text-xs font-bold uppercase tracking-wider text-ink-500">I like</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {["Trains", "Music", "Quiet mornings"].map((t) => (
          <span key={t} className="chip bg-brand-50 text-brand-700">
            {t}
          </span>
        ))}
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-ink-500">What helps me</p>
      <ul className="mt-2 grid gap-2">
        {[
          ["calendar", "A picture timetable"],
          ["bell", "10 minutes’ notice before changes"],
          ["sun", "Soft lights, not bright ones"],
        ].map(([i, t]) => (
          <li key={t} className="flex items-center gap-3 rounded-2xl bg-mint-50 px-3 py-2.5 text-sm font-semibold">
            <Icon name={i} className="size-4 text-brand-600" />
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gold-100 px-4 py-3 text-sm font-semibold text-ink-800">
        <Icon name="message" className="size-5 text-gold-600" />I communicate with words and Makaton
      </div>
    </>
  );
}

function Break() {
  return (
    <>
      <Head icon="sun" title="Short break plan" tint="gold" />
      <ul className="grid gap-2">
        {[
          ["Fri", "Bowling with friends"],
          ["Sat", "Cinema and lunch out"],
          ["Sun", "Walk in the park"],
        ].map(([d, t]) => (
          <li key={d} className="flex items-center gap-3 rounded-2xl bg-mint-50 px-3 py-3">
            <span className="w-9 text-xs font-bold uppercase text-ink-500">{d}</span>
            <span className="text-sm font-semibold">{t}</span>
            <Tick />
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <span className="flex items-center gap-2 rounded-2xl bg-brand-50 px-3 py-2.5 text-xs font-bold text-brand-700">
          <Icon name="home" className="size-4" /> Usual routines kept
        </span>
        <span className="flex items-center gap-2 rounded-2xl bg-brand-50 px-3 py-2.5 text-xs font-bold text-brand-700">
          <Icon name="message" className="size-4" /> Daily update to family
        </span>
      </div>
    </>
  );
}

function Cleaning() {
  const rows = [
    ["sparkles", "Kitchen", "Deep clean", true],
    ["shield", "Bathrooms", "Sanitised", true],
    ["home", "Hallway", "Weekly", true],
    ["sun", "Windows", "Monthly", false],
  ] as const;
  return (
    <>
      <Head icon="spray" title="Cleaning plan" tint="mint" />
      <ul className="grid gap-2">
        {rows.map(([icon, t, s, done]) => (
          <li key={t} className="flex items-center gap-3 rounded-2xl bg-mint-50 px-3 py-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-white text-[#2a8a73] shadow-sm">
              <Icon name={icon} className="size-4" />
            </span>
            <span className="text-sm font-semibold leading-tight">
              {t}
              <span className="block text-xs font-medium text-ink-500">{s}</span>
            </span>
            <Tick done={done} />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white">
        <Icon name="file" className="size-5 text-gold-300" /> Scope and price agreed first
      </div>
    </>
  );
}
