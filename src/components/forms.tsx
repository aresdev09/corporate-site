"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { services } from "@/lib/services";
import { ArrowRight, CheckIcon, SpinnerIcon } from "@/components/icons";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PHONE_RE = /^[+]?[\d\s().-]{7,22}$/;

/* ---------------------------------- Newsletter ---------------------------------- */

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Please enter your email address.");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setError("That doesn't look like a valid email address.");
      return;
    }
    setError("");
    setStatus("loading");
    timer.current = setTimeout(() => setStatus("success"), 900);
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="rounded-sm border border-copper-400/40 bg-white/[0.06] p-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-copper-500 text-white">
            <CheckIcon width={15} height={15} />
          </span>
          <div>
            <p className="font-medium text-paper">You&apos;re on the list.</p>
            <p className="mt-1 text-sm leading-relaxed text-paper/60">
              We&apos;ve added <span className="text-paper/85">{email.trim()}</span> to the next issue of The Northline
              Brief. (Demo only — no email is actually sent.)
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-1">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Your work email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? "newsletter-error" : "newsletter-hint"}
          className="h-12 w-full min-w-0 flex-1 rounded-sm border border-white/20 bg-white/[0.05] px-4 text-[0.9375rem] text-paper placeholder:text-paper/40 transition-colors hover:border-white/35 focus:border-copper-400 focus:outline-none focus:ring-2 focus:ring-copper-400/30 aria-[invalid=true]:border-red-300"
        />
        <button type="submit" disabled={status === "loading"} className="btn btn-primary h-12 shrink-0 disabled:opacity-70">
          {status === "loading" ? (
            <>
              <SpinnerIcon /> Subscribing
            </>
          ) : (
            <>
              Subscribe <ArrowRight />
            </>
          )}
        </button>
      </div>
      {error ? (
        <p id="newsletter-error" role="alert" className="mt-2 text-[0.8125rem] text-copper-200">
          {error}
        </p>
      ) : (
        <p id="newsletter-hint" className="mt-2 text-xs text-paper/45">
          The Northline Brief — monthly, practical, no fluff. Unsubscribe any time. Demo only.
        </p>
      )}
    </form>
  );
}

/* ---------------------------------- Contact ---------------------------------- */

type FieldName = "name" | "company" | "email" | "phone" | "service" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const initialValues: Values = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const serviceOptions = [...services.map((s) => s.shortTitle), "Not sure yet"];

function validateField(name: FieldName, value: string): string {
  const v = value.trim();
  switch (name) {
    case "name":
      if (!v) return "Please tell us your name.";
      if (v.length < 2) return "Your name should be at least 2 characters.";
      return "";
    case "company":
      if (!v) return "Please tell us which company you represent.";
      return "";
    case "email":
      if (!v) return "Please enter your email address.";
      if (!EMAIL_RE.test(v)) return "Please enter a valid email, e.g. name@company.com.";
      return "";
    case "phone":
      if (!v) return "Please add a phone number so a partner can reach you.";
      if (!PHONE_RE.test(v)) return "Please enter a valid phone number (digits, spaces, + and brackets).";
      return "";
    case "service":
      if (!v) return "Please choose the area you'd like to discuss.";
      return "";
    case "message":
      if (!v) return "Please tell us briefly what you're working on.";
      if (v.length < 20) return `A little more detail helps (${v.length}/20 characters minimum).`;
      return "";
    default:
      return "";
  }
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [submittedName, setSubmittedName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const name = e.target.name as FieldName;
    const value = e.target.value;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) || undefined }));
    }
  }

  function handleBlur(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const name = e.target.name as FieldName;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, e.target.value) || undefined }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const order: FieldName[] = ["name", "company", "email", "phone", "service", "message"];
    const nextErrors: Errors = {};
    for (const field of order) {
      const msg = validateField(field, values[field]);
      if (msg) nextErrors[field] = msg;
    }
    setErrors(nextErrors);
    setTouched({ name: true, company: true, email: true, phone: true, service: true, message: true });

    const firstInvalid = order.find((f) => nextErrors[f]);
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }

    setStatus("loading");
    const name = values.name.trim();
    timer.current = setTimeout(() => {
      setSubmittedName(name);
      setStatus("success");
    }, 1100);
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="card flex h-full flex-col justify-center p-8 sm:p-12"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-copper-600 text-white">
          <CheckIcon width={26} height={26} />
        </span>
        <h3 className="display mt-7 text-[clamp(1.9rem,3.4vw,2.5rem)] text-ink-900">
          Thank you, {submittedName.split(" ")[0]}.
        </h3>
        <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-muted">
          Your message has been received. A partner will read it personally and reply within one business day — usually
          sooner.
        </p>
        <div className="mt-6 rounded-sm border border-copper-200 bg-copper-50 px-4 py-3 text-sm leading-relaxed text-copper-700">
          <strong className="font-semibold">Demo notice:</strong> this is a front-end demonstration form. Nothing was
          transmitted or stored. In production, your message would be delivered to {""}
          <span className="whitespace-nowrap">hello@northlineadvisory.com</span>.
        </div>
        <button type="button" onClick={resetForm} className="btn btn-secondary mt-8 self-start">
          Send another message
        </button>
      </div>
    );
  }

  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-error`} className="field-error" role="alert">
        <span aria-hidden="true">!</span>
        <span>{errors[name]}</span>
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="card p-6 sm:p-9" aria-label="Contact form">
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">
            Full name <span className="text-copper-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Smith"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="field-input"
          />
          {fieldError("name")}
        </div>

        <div>
          <label htmlFor="company" className="field-label">
            Company <span className="text-copper-600">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            value={values.company}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={errors.company ? "true" : undefined}
            aria-describedby={errors.company ? "company-error" : undefined}
            className="field-input"
          />
          {fieldError("company")}
        </div>

        <div>
          <label htmlFor="email" className="field-label">
            Work email <span className="text-copper-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="jane@company.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="field-input"
          />
          {fieldError("email")}
        </div>

        <div>
          <label htmlFor="phone" className="field-label">
            Phone <span className="text-copper-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+44 20 7946 0000"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className="field-input"
          />
          {fieldError("phone")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service" className="field-label">
            What would you like to discuss? <span className="text-copper-600">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={errors.service ? "true" : undefined}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={`field-input field-select ${values.service ? "" : "text-[#8a969f]"}`}
          >
            <option value="">Select a service area</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldError("service")}
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="message" className="field-label">
              How can we help? <span className="text-copper-600">*</span>
            </label>
            <span className="mb-2 text-xs tabular-nums text-muted/80" aria-hidden="true">
              {values.message.trim().length} characters
            </span>
          </div>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="A sentence or two about the decision or challenge in front of you, and any timing you're working to."
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "message-error" : "message-hint"}
            className="field-input resize-y"
          />
          {errors.message ? (
            fieldError("message")
          ) : (
            <p id="message-hint" className="mt-1.5 text-xs leading-relaxed text-muted/85">
              Please don&apos;t include confidential information in this first message.
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-ink-900/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-muted">
          <strong className="font-semibold text-ink-900">Demo form.</strong> This site is a front-end demonstration —
          nothing is sent or stored.
        </p>
        <button type="submit" disabled={status === "loading"} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto">
          {status === "loading" ? (
            <>
              <SpinnerIcon /> Sending…
            </>
          ) : (
            <>
              Send message <ArrowRight />
            </>
          )}
        </button>
      </div>

      <p className="mt-4 text-xs text-muted" aria-live="polite">
        {status === "loading" ? "Sending your message…" : "We reply to every enquiry within one business day."}
      </p>
    </form>
  );
}

export function ContactFormFootnote() {
  return (
    <p className="mt-4 text-sm leading-relaxed text-muted">
      Prefer email? Write to{" "}
      <Link href="mailto:hello@northlineadvisory.com" className="font-medium text-copper-700 underline decoration-copper-300 underline-offset-4 hover:decoration-copper-600">
        hello@northlineadvisory.com
      </Link>
      .
    </p>
  );
}
