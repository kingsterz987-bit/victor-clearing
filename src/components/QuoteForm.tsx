import { useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { SITE, mailtoUrl, whatsappUrl } from "@/data/site";
import { useRouter } from "@/lib/router";
import { Icon } from "./primitives";

const SERVICE_OPTIONS = ["Customs Clearance", "Freight Forwarding", "Cargo Transportation", "General Enquiry"] as const;

const QUERY_TO_SERVICE: Record<string, string> = {
  "customs-clearance": "Customs Clearance",
  "freight-forwarding": "Freight Forwarding",
  "cargo-transportation": "Cargo Transportation",
  general: "General Enquiry",
};

type FieldName = "name" | "company" | "phone" | "email" | "service" | "cargo" | "origin" | "destination" | "notes";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY_VALUES: Values = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: "",
  cargo: "",
  origin: "",
  destination: "",
  notes: "",
};

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) errors.phone = "Please enter a phone number so our team can reach you.";
  else if (digits.length < 7 || digits.length > 15)
    errors.phone = "Enter a valid phone number, including the country code.";

  const email = values.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please check the email address format.";

  if (!values.service) errors.service = "Please choose the service you need.";
  if (values.cargo.trim().length < 10) errors.cargo = "Please describe your cargo in a little more detail.";
  if (!values.origin.trim()) errors.origin = "Please tell us where the cargo is coming from.";
  if (!values.destination.trim()) errors.destination = "Please tell us where the cargo is going.";
  return errors;
}

function buildMessage(values: Values) {
  const lines: string[] = ["*New quote request — Victory Clearing Agency*", ""];
  lines.push(`*Name:* ${values.name.trim()}`);
  if (values.company.trim()) lines.push(`*Company:* ${values.company.trim()}`);
  lines.push(`*Phone:* ${values.phone.trim()}`);
  if (values.email.trim()) lines.push(`*Email:* ${values.email.trim()}`);
  lines.push(`*Service required:* ${values.service}`);
  lines.push(`*Cargo:* ${values.cargo.trim()}`);
  lines.push(`*Origin:* ${values.origin.trim()}`);
  lines.push(`*Destination:* ${values.destination.trim()}`);
  if (values.notes.trim()) lines.push(`*Additional information:* ${values.notes.trim()}`);
  return lines.join("\n");
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.top = "0";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[12.5px] font-medium leading-snug text-red-700">
      {message}
    </p>
  );
}

export function QuoteForm() {
  const { search } = useRouter();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const prefill = useMemo(() => {
    const key = new URLSearchParams(search).get("service") ?? "";
    return QUERY_TO_SERVICE[key] ?? "";
  }, [search]);

  const [values, setValues] = useState<Values>({ ...EMPTY_VALUES, service: prefill });
  const [errors, setErrors] = useState<Errors>({});
  const [prepared, setPrepared] = useState<{ url: string; message: string; emailHref: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefill) setValues((previous) => ({ ...previous, service: prefill }));
  }, [prefill]);

  const fid = (name: FieldName) => `${uid}-${name}`;
  const hasErrors = Object.keys(errors).length > 0;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    const value = event.target.value;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
    setPrepared(null);
    setCopied(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setPrepared(null);
      const first = Object.keys(nextErrors)[0] as FieldName;
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      });
      return;
    }

    const message = buildMessage(values);
    const url = whatsappUrl(message);
    setCopied(false);
    setPrepared({ url, message, emailHref: mailtoUrl("Quote request — Victory Clearing Agency", message) });

    /* Try to open WhatsApp with the prepared message. The message is NOT sent
       until the customer reviews it and presses Send in WhatsApp. */
    window.open(url, "_blank", "noopener,noreferrer");

    requestAnimationFrame(() => {
      statusRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "nearest",
      });
    });
  };

  const handleCopy = async () => {
    if (!prepared) return;
    const ok = await copyText(prepared.message);
    setCopied(ok);
  };

  const describedBy = (name: FieldName) => (errors[name] ? fid(name) + "-error" : undefined);

  const labelClass = "flex items-baseline justify-between gap-3 text-[12.5px] font-semibold tracking-[0.01em] text-navy";
  const hintClass = "text-[11px] font-medium text-muted";

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="text-navy" aria-label="Quote request form">
      {hasErrors && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium leading-relaxed text-red-800"
        >
          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
          <span>Please correct the highlighted fields so we have the details we need to respond.</span>
        </div>
      )}

      <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <div>
          <label htmlFor={fid("name")} className={labelClass}>
            <span>
              Full name <span aria-hidden="true" className="text-[#b45309]">*</span>
            </span>
            <span className={hintClass}>Required</span>
          </label>
          <input
            id={fid("name")}
            name="name"
            type="text"
            autoComplete="name"
            className="input"
            placeholder="Your name"
            value={values.name}
            onChange={handleChange}
            required
            maxLength={80}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
          />
          <FieldError id={`${fid("name")}-error`} message={errors.name} />
        </div>

        <div>
          <label htmlFor={fid("company")} className={labelClass}>
            <span>Company name</span>
            <span className={hintClass}>Optional</span>
          </label>
          <input
            id={fid("company")}
            name="company"
            type="text"
            autoComplete="organization"
            className="input"
            placeholder="Company or organisation"
            value={values.company}
            onChange={handleChange}
            maxLength={100}
          />
        </div>

        <div>
          <label htmlFor={fid("phone")} className={labelClass}>
            <span>
              Phone number <span aria-hidden="true" className="text-[#b45309]">*</span>
            </span>
            <span className={hintClass}>Required</span>
          </label>
          <input
            id={fid("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="input"
            placeholder="+250 7XX XXX XXX"
            value={values.phone}
            onChange={handleChange}
            required
            maxLength={30}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
          />
          <FieldError id={`${fid("phone")}-error`} message={errors.phone} />
        </div>

        <div>
          <label htmlFor={fid("email")} className={labelClass}>
            <span>Email address</span>
            <span className={hintClass}>Optional</span>
          </label>
          <input
            id={fid("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className="input"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            maxLength={120}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
          />
          <FieldError id={`${fid("email")}-error`} message={errors.email} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={fid("service")} className={labelClass}>
            <span>
              Required service <span aria-hidden="true" className="text-[#b45309]">*</span>
            </span>
            <span className={hintClass}>Required</span>
          </label>
          <select
            id={fid("service")}
            name="service"
            className="input"
            value={values.service}
            onChange={handleChange}
            required
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={describedBy("service")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <FieldError id={`${fid("service")}-error`} message={errors.service} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={fid("cargo")} className={labelClass}>
            <span>
              Cargo description <span aria-hidden="true" className="text-[#b45309]">*</span>
            </span>
            <span className={hintClass}>Required</span>
          </label>
          <textarea
            id={fid("cargo")}
            name="cargo"
            rows={3}
            className="input"
            placeholder="What are the goods, how many, and what do they weigh or measure — if you know?"
            value={values.cargo}
            onChange={handleChange}
            required
            maxLength={600}
            aria-invalid={errors.cargo ? true : undefined}
            aria-describedby={describedBy("cargo")}
          />
          <FieldError id={`${fid("cargo")}-error`} message={errors.cargo} />
        </div>

        <div>
          <label htmlFor={fid("origin")} className={labelClass}>
            <span>
              Origin <span aria-hidden="true" className="text-[#b45309]">*</span>
            </span>
            <span className={hintClass}>Required</span>
          </label>
          <input
            id={fid("origin")}
            name="origin"
            type="text"
            className="input"
            placeholder="Port, city or country of loading"
            value={values.origin}
            onChange={handleChange}
            required
            maxLength={120}
            aria-invalid={errors.origin ? true : undefined}
            aria-describedby={describedBy("origin")}
          />
          <FieldError id={`${fid("origin")}-error`} message={errors.origin} />
        </div>

        <div>
          <label htmlFor={fid("destination")} className={labelClass}>
            <span>
              Destination <span aria-hidden="true" className="text-[#b45309]">*</span>
            </span>
            <span className={hintClass}>Required</span>
          </label>
          <input
            id={fid("destination")}
            name="destination"
            type="text"
            className="input"
            placeholder="Final destination"
            value={values.destination}
            onChange={handleChange}
            required
            maxLength={120}
            aria-invalid={errors.destination ? true : undefined}
            aria-describedby={describedBy("destination")}
          />
          <FieldError id={`${fid("destination")}-error`} message={errors.destination} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={fid("notes")} className={labelClass}>
            <span>Additional information</span>
            <span className={hintClass}>Optional</span>
          </label>
          <textarea
            id={fid("notes")}
            name="notes"
            rows={3}
            className="input"
            placeholder="Timeline, documents you already hold, loading requirements, or anything else we should know."
            value={values.notes}
            onChange={handleChange}
            maxLength={600}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button type="submit" className="btn btn-primary btn-lg w-full sm:w-auto">
          Submit Quote Request
          <span className="btn-arrow">
            <Icon name="send" className="h-[17px] w-[17px]" strokeWidth={2} />
          </span>
        </button>
        <a
          href={whatsappUrl("Hello Victory Clearing Agency, I would like to ask about your logistics services.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline btn-lg w-full sm:w-auto"
        >
          <Icon name="chat" className="h-[17px] w-[17px]" />
          Contact Us on WhatsApp
        </a>
      </div>

      <p className="mt-4 text-[12px] leading-relaxed text-muted">
        The form does not send anything by itself. When your details are complete, it prepares a structured WhatsApp
        message for you to review and send to {SITE.whatsappDisplay}. We use your details only to respond to your
        enquiry.
      </p>

      {prepared && (
        <div
          ref={statusRef}
          role="status"
          aria-live="polite"
          className="mt-6 scroll-mt-28 rounded-2xl border border-amber/45 bg-amber/[0.09] p-5"
        >
          <p className="font-display text-[1.05rem] font-bold tracking-[-0.01em] text-navy">
            Your message is ready — one step left
          </p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy/75">
            We have tried to open WhatsApp with your enquiry. <strong className="font-semibold">Nothing has reached
            our team yet:</strong> review the message below, then press <strong className="font-semibold">Send</strong> in
            WhatsApp so that we receive it.
          </p>

          <pre className="mt-4 max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-navy/10 bg-white/85 p-4 font-sans text-[12.5px] leading-relaxed text-navy/85">
            {prepared.message}
          </pre>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <a href={prepared.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Open WhatsApp
              <span className="btn-arrow">
                <Icon name="arrowUpRight" className="btn-arrow-up h-4 w-4" strokeWidth={2} />
              </span>
            </a>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleCopy}>
              <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
              {copied ? "Message copied" : "Copy message"}
            </button>
            <a href={prepared.emailHref} className="btn btn-outline btn-sm">
              <Icon name="mail" className="h-4 w-4" />
              Send by email instead
            </a>
          </div>

          <p className="mt-3 text-[12px] leading-relaxed text-muted">
            Prefer to talk? Call{" "}
            <a href={SITE.phoneHref} className="font-semibold text-navy underline decoration-amber underline-offset-4">
              {SITE.phoneDisplay}
            </a>
            . We are available 24 hours a day, Monday to Sunday.
          </p>
        </div>
      )}
    </form>
  );
}
