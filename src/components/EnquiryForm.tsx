"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { EnquiryService } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

export type Enquirer = "support" | "family" | "professional" | "cleaning" | "other";
export type EnquiryPreset = { as?: Enquirer; service?: EnquiryService };

const enquirers: { value: Enquirer; label: string; hint: string; icon: string }[] = [
  { value: "support", label: "Myself", hint: "Seeking support", icon: "user" },
  { value: "family", label: "Family", hint: "For a loved one", icon: "heart" },
  { value: "professional", label: "Professional", hint: "Referrer", icon: "building" },
  { value: "cleaning", label: "Cleaning", hint: "Request a quote", icon: "spray" },
  { value: "other", label: "Other", hint: "Something else", icon: "message" },
];

const servicesList: EnquiryService[] = [
  "Supported Living",
  "Complex Care",
  "Learning Disability & Autism",
  "Respite & Short Breaks",
  "Specialist Cleaning",
  "Unsure, please advise",
];
const broadNeeds = ["Learning disability", "Autism", "Learning disability and autism", "Complex physical needs", "Multiple or changing needs", "Other or not sure"];
const timescales = ["As soon as possible", "Within a month", "In 1 to 3 months", "Planning ahead"];
const funding = ["Local authority", "NHS continuing healthcare", "Joint funding", "Personal or direct payment budget", "Privately funded", "Not yet known"];
const propertyTypes = ["Private home", "Supported living home", "Communal or managed property", "Office or other premises"];
const cleaningTypes = ["Deep clean", "Change of occupancy clean", "Regular cleaning", "Communal areas", "Not sure yet"];

type Values = Record<string, string>;
type Errors = Record<string, string>;

const DEMO = process.env.NEXT_PUBLIC_DEMO_FORM === "1";

export function EnquiryForm({ preset }: { preset?: EnquiryPreset }) {
  const uid = useId();
  const [as, setAs] = useState<Enquirer>(preset?.as ?? (preset?.service === "Specialist Cleaning" ? "cleaning" : "family"));
  const [step, setStep] = useState<1 | 2>(1);
  const [v, setV] = useState<Values>({ service: preset?.service ?? "", contactBy: "Phone" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // Accept presets from the URL (?as=professional&service=Complex%20Care) and from in-page buttons.
  useEffect(() => {
    const apply = (p: EnquiryPreset) => {
      if (p.as) setAs(p.as);
      if (p.service) setV((x) => ({ ...x, service: p.service! }));
      setStep(1);
      setStatus("idle");
    };
    const params = new URLSearchParams(window.location.search);
    const qAs = params.get("as") as Enquirer | null;
    const qService = params.get("service") as EnquiryService | null;
    if (qAs || qService) apply({ as: qAs ?? undefined, service: qService ?? undefined });
    const onPreset = (e: Event) => apply((e as CustomEvent<EnquiryPreset>).detail);
    window.addEventListener("enquiry:preset", onPreset);
    return () => window.removeEventListener("enquiry:preset", onPreset);
  }, []);

  const isPro = as === "professional";
  const isClean = as === "cleaning";
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((x) => ({ ...x, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: "" }));
  };

  const validate = (s: 1 | 2): Errors => {
    const e: Errors = {};
    if (s === 1) {
      if (!isClean && !v.service) e.service = "Choose the service you need, or ‘Unsure, please advise’.";
      if (!v.area?.trim()) e.area = "Tell us the town or postcode district, for example ‘Norwich’ or ‘NR5’.";
      if (isClean && !v.propertyType) e.propertyType = "Choose the type of property.";
      if (isClean && !v.cleaningType) e.cleaningType = "Choose the type of cleaning, or ‘Not sure yet’.";
    } else {
      if (!v.name?.trim()) e.name = "Enter your full name.";
      if (isPro && !v.role?.trim()) e.role = "Tell us your role, for example ‘Social worker’.";
      const email = v.email?.trim() ?? "";
      const phone = (v.phone ?? "").replace(/[^\d+]/g, "");
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter an email address like name@example.com.";
      if (v.contactBy === "Phone" && phone.length < 10) e.phone = "Enter a UK phone number so we can call you back.";
      if (v.contactBy === "Email" && !email) e.email = "Enter your email address so we can reply.";
      if (!v.consent) e.consent = "Please confirm we may contact you about this enquiry.";
    }
    return e;
  };

  const focusFirstError = (e: Errors) => {
    const first = Object.keys(e).find((k) => e[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const next = () => {
    const e = validate(1);
    setErrors(e);
    if (Object.values(e).some(Boolean)) return focusFirstError(e);
    setStep(2);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step === 1) return next();
    const e = validate(2);
    setErrors(e);
    if (Object.values(e).some(Boolean)) return focusFirstError(e);
    setStatus("sending");
    const payload = { ...v, as, service: isClean ? "Specialist Cleaning" : v.service, page: window.location.pathname };
    try {
      if (DEMO) await new Promise((r) => setTimeout(r, 900));
      else {
        const res = await fetch("/api/enquiry/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(String(res.status));
      }
      setStatus("sent");
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("error");
    }
  };

  const field = (name: string, label: string, opts: { type?: string; required?: boolean; hint?: string; autoComplete?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"] } = {}) => (
    <div>
      <label htmlFor={`${uid}-${name}`} className="field-label">
        {label} {!opts.required && <span className="font-normal text-ink-500">(optional)</span>}
      </label>
      <input
        id={`${uid}-${name}`}
        name={name}
        type={opts.type ?? "text"}
        value={v[name] ?? ""}
        onChange={set(name)}
        autoComplete={opts.autoComplete}
        inputMode={opts.inputMode}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${uid}-${name}-err` : opts.hint ? `${uid}-${name}-hint` : undefined}
        className="field"
      />
      {opts.hint && !errors[name] && (
        <p id={`${uid}-${name}-hint`} className="mt-1.5 text-sm text-ink-500">
          {opts.hint}
        </p>
      )}
      <FieldError id={`${uid}-${name}-err`} msg={errors[name]} />
    </div>
  );

  const select = (name: string, label: string, options: string[], opts: { required?: boolean } = {}) => (
    <div>
      <label htmlFor={`${uid}-${name}`} className="field-label">
        {label} {!opts.required && <span className="font-normal text-ink-500">(optional)</span>}
      </label>
      <div className="relative">
        <select
          id={`${uid}-${name}`}
          name={name}
          value={v[name] ?? ""}
          onChange={set(name)}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${uid}-${name}-err` : undefined}
          className="field appearance-none pr-10"
        >
          <option value="">{opts.required ? "Choose one" : "Choose one, if known"}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <Icon name="chevron" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-500" />
      </div>
      <FieldError id={`${uid}-${name}-err`} msg={errors[name]} />
    </div>
  );

  if (status === "sent") {
    return (
      <div ref={topRef} className="card scroll-mt-28 p-8 md:p-10" role="status" aria-live="polite">
        <span className="grid size-14 place-items-center rounded-2xl bg-[#2a9d5c] text-white">
          <Icon name="check" className="size-7" strokeWidth={2.6} />
        </span>
        <h3 className="mt-6 text-2xl font-extrabold tracking-tight md:text-3xl">Thank you for contacting Helpers Avenue.</h3>
        <p className="mt-3 text-lg text-ink-600">
          Your enquiry has been received. A member of our team will {v.contactBy === "Email" ? "email you" : "call you on your number"}.
        </p>
        <ol className="mt-8 grid gap-4">
          {[
            "We review your enquiry and get back to you to arrange a conversation.",
            "We talk through the person, their needs and the support considered.",
            "Where suitable, you receive a clear proposal before anything begins.",
          ].map((t, i) => (
            <li key={t} className="flex gap-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 font-bold text-brand-700">{i + 1}</span>
              <span className="pt-1 text-ink-700">{t}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 rounded-2xl bg-sand-100 px-5 py-4 text-sm font-medium text-ink-700">
          If you need urgent help, please call 999, or NHS 111 for urgent health advice, rather than using this form.
        </p>
        {DEMO && <p className="mt-4 text-xs text-ink-500">Preview mode: nothing was sent.</p>}
      </div>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-28">
      <form ref={formRef} onSubmit={submit} noValidate className="card overflow-hidden" aria-describedby={`${uid}-privacy`}>
        {/* Progress */}
        <div className="border-b border-ink-900/[0.07] bg-white px-6 pt-6 md:px-8">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="text-ink-900">
              Step {step} of 2 · <span className="text-ink-600">{step === 1 ? "Your needs" : "Your details"}</span>
            </span>
            <span className="text-ink-500">About 2 minutes</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-mint-100" aria-hidden>
            <div className="h-full rounded-full bg-brand-600 transition-all duration-500" style={{ width: step === 1 ? "50%" : "100%" }} />
          </div>
          <div className="h-6" />
        </div>

        <div className="grid gap-6 p-6 md:p-8">
          {step === 1 && (
            <>
              <fieldset>
                <legend className="field-label">I am contacting you as</legend>
                <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {enquirers.map((e) => (
                    <label
                      key={e.value}
                      className={cn(
                        "relative flex cursor-pointer flex-col items-start gap-2 rounded-2xl border p-3.5 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold-300",
                        as === e.value ? "border-brand-600 bg-brand-50 shadow-[inset_0_0_0_1px_var(--color-brand-600)]" : "border-ink-900/12 hover:border-ink-900/30",
                      )}
                    >
                      <input type="radio" name="as" value={e.value} checked={as === e.value} onChange={() => setAs(e.value)} className="sr-only" />
                      <Icon name={e.icon} className={cn("size-5", as === e.value ? "text-brand-600" : "text-ink-500")} />
                      <span className="text-sm font-bold leading-tight">
                        {e.label}
                        <span className="block text-xs font-medium text-ink-500">{e.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                {!isClean && select("service", "Which service do you need?", servicesList, { required: true })}
                {field("area", "General area (town or postcode district)", { required: true, autoComplete: "address-level2" })}
                {isClean && select("propertyType", "Type of property", propertyTypes, { required: true })}
                {isClean && select("cleaningType", "Type of cleaning", cleaningTypes, { required: true })}
                {!isClean && select("broadNeeds", "Broad needs (no identifying details)", broadNeeds)}
                {!isClean && select("timescale", "Timescale", timescales)}
                {!isClean && (isPro || as === "family" || as === "support") && select("funding", "Funding route (if known)", funding)}
              </div>
              {isClean && field("size", "Approximate size and scope", { hint: "For example “3-bedroom house, kitchen and bathrooms”." })}
              <div>
                <label htmlFor={`${uid}-message`} className="field-label">
                  {isClean ? "Anything else we should know?" : "What are you looking for?"} <span className="font-normal text-ink-500">(optional)</span>
                </label>
                <textarea id={`${uid}-message`} name="message" rows={4} value={v.message ?? ""} onChange={set("message")} className="field resize-y" aria-describedby={`${uid}-msg-hint`} />
                <p id={`${uid}-msg-hint`} className="mt-1.5 flex items-center gap-2 text-sm text-ink-500">
                  <Icon name="lock" className="size-3.5" /> Please do not include names or medical details.
                </p>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", "Full name", { required: true, autoComplete: "name" })}
                {(isPro || isClean) && field("organisation", "Organisation", { autoComplete: "organization" })}
                {isPro && field("role", "Your role", { required: true, autoComplete: "organization-title" })}
                {field("phone", "Phone", { type: "tel", required: v.contactBy === "Phone", autoComplete: "tel", inputMode: "tel" })}
                {field("email", isPro ? "Work email" : "Email", { type: "email", required: v.contactBy === "Email", autoComplete: "email", inputMode: "email" })}
                <fieldset>
                  <legend className="field-label">Best way to reach you</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {["Phone", "Email"].map((m) => (
                      <label
                        key={m}
                        className={cn(
                          "flex h-[3.1rem] cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-bold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold-300",
                          v.contactBy === m ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-900/15 hover:border-ink-900/30",
                        )}
                      >
                        <input type="radio" name="contactBy" value={m} checked={v.contactBy === m} onChange={set("contactBy")} className="sr-only" />
                        <Icon name={m === "Phone" ? "phone" : "mail"} className="size-4" />
                        {m}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-mint-50 p-4 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold-300">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={!!v.consent}
                    onChange={(e) => {
                      setV((x) => ({ ...x, consent: e.target.checked ? "yes" : "" }));
                      setErrors((x) => ({ ...x, consent: "" }));
                    }}
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
                    className="mt-0.5 size-5 shrink-0 accent-brand-600"
                  />
                  <span className="text-[0.95rem] text-ink-700">
                    I agree to be contacted about this enquiry, in line with the{" "}
                    <Link href="/privacy/" className="font-semibold text-brand-600 underline underline-offset-2">
                      Privacy Notice
                    </Link>
                    .
                  </span>
                </label>
                <FieldError id={`${uid}-consent-err`} msg={errors.consent} />
              </div>
            </>
          )}

          {/* Honeypot: real people never see or fill this */}
          <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
            <label>
              Leave this empty
              <input tabIndex={-1} autoComplete="off" name="website" value={v.website ?? ""} onChange={set("website")} />
            </label>
          </div>

          {status === "error" && (
            <p role="alert" className="flex items-start gap-3 rounded-2xl bg-red-50 px-5 py-4 text-sm font-semibold text-red-800">
              <Icon name="bell" className="mt-0.5 size-4 shrink-0" />
              Sorry, that did not send. Please try again, or call us on {site.phone.display} or email {site.email}.
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-ink-900/[0.07] pt-6 sm:flex-row sm:items-center">
            <p id={`${uid}-privacy`} className="flex items-center gap-2 text-sm text-ink-500 sm:mr-auto">
              <Icon name="shield" className="size-4 text-[#2a9d5c]" />
              Your enquiry is confidential. Urgent help? Call 999 or NHS 111.
            </p>
            {step === 2 && (
              <button type="button" onClick={() => setStep(1)} className="btn btn-ghost">
                Back
              </button>
            )}
            {step === 1 ? (
              <button type="submit" className="btn btn-blue">
                Continue <Icon name="arrow" className="size-4" />
              </button>
            ) : (
              <button type="submit" disabled={status === "sending"} className="btn btn-gold">
                {status === "sending" ? "Sending…" : "Send enquiry"} <Icon name="arrow" className="size-4" />
              </button>
            )}
          </div>
        </div>
      </form>
      <noscript>
        <p className="mt-4 rounded-2xl bg-sand-100 p-4 text-sm">
          The form needs JavaScript. Please call {site.phone.display} or email {site.email}.
        </p>
      </noscript>
    </div>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-semibold text-red-700">
      {msg}
    </p>
  );
}
