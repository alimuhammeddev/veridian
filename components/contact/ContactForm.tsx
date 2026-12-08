"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Mail, RotateCcw } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useRef, useState } from "react";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { type ContactErrors, type ContactValues, validateContact } from "@/lib/validation";

type ServiceOption = { slug: string; title: string };

const fieldOrder: (keyof ContactValues)[] = ["name", "email", "company", "service", "subject", "message"];

export function ContactForm({ services }: { services: ServiceOption[] }) {
  const searchParams = useSearchParams();
  const preselected = services.find((s) => s.slug === searchParams.get("service"))?.title ?? "";

  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactValues>({
    name: "",
    email: "",
    company: "",
    service: preselected,
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({});
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);

  const fid = (name: keyof ContactValues) => `${id}-${name}`;

  function update(name: keyof ContactValues, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    // Re-validate live once a field has been touched, so errors clear as the user fixes them.
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validateContact(next)[name] }));
  }

  function blur(name: keyof ContactValues) {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateContact(values)[name] }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validateContact(values);
    setErrors(result);
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])));
    const firstInvalid = fieldOrder.find((f) => result[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fid(firstInvalid))}`)?.focus();
      return;
    }
    setSubmitted(values);
  }

  function reset() {
    setValues({ name: "", email: "", company: "", service: "", subject: "", message: "" });
    setErrors({});
    setTouched({});
    setSubmitted(null);
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  if (submitted) {
    const body = [
      `Name: ${submitted.name}`,
      `Email: ${submitted.email}`,
      submitted.company.trim() ? `Company: ${submitted.company.trim()}` : null,
      `Service of interest: ${submitted.service}`,
      "",
      submitted.message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
    const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(submitted.subject)}&body=${encodeURIComponent(body)}`;

    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-forest/20 bg-white/60 p-8 md:p-12"
        role="status"
      >
        <CircleCheck className="h-10 w-10 text-forest" strokeWidth={1.25} aria-hidden="true" />
        <h2 className="mt-6 font-serif text-title text-evergreen">Thank you, {submitted.name.split(" ")[0]}.</h2>
        <p className="mt-4 leading-relaxed text-charcoal/75">
          Your enquiry about <strong className="font-semibold text-evergreen">{submitted.service}</strong> passed
          validation. Please note: this demonstration site does not yet have a form backend configured, so your message
          has <strong className="font-semibold">not</strong> been sent or stored.
        </p>
        <p className="mt-4 leading-relaxed text-charcoal/75">
          To send it now, open it in your email client — we’ve prepared the message for you.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={mailto} className={buttonClasses("solid-dark")}>
            <Mail className="h-4 w-4" aria-hidden="true" /> Open in email
          </a>
          <button type="button" onClick={reset} className={buttonClasses("outline-dark")}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> New enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  const inputBase =
    "peer w-full border-b bg-transparent pt-7 pb-3 text-base text-charcoal transition-colors placeholder:text-transparent focus:outline-none";
  const borderFor = (name: keyof ContactValues) =>
    errors[name] ? "border-[#b4543a]" : "border-charcoal/20 focus:border-forest";

  const label = (name: keyof ContactValues, text: string, optional = false) => (
    <FieldLabel htmlFor={fid(name)} optional={optional}>
      {text}
    </FieldLabel>
  );
  const errorText = (name: keyof ContactValues) => <FieldError id={`${fid(name)}-error`} message={errors[name]} />;

  const a11y = (name: keyof ContactValues) => ({
    id: fid(name),
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${fid(name)}-error` : undefined,
    onBlur: () => blur(name),
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-8" aria-describedby={`${id}-note`}>
      <div aria-live="assertive" className="sr-only">
        {errorCount > 0 && `There ${errorCount === 1 ? "is 1 error" : `are ${errorCount} errors`} in the form.`}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative">
          {label("name", "Full Name")}
          <input
            {...a11y("name")}
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={`${inputBase} ${borderFor("name")}`}
          />
          {errorText("name")}
        </div>
        <div className="relative">
          {label("email", "Email Address")}
          <input
            {...a11y("email")}
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={`${inputBase} ${borderFor("email")}`}
          />
          {errorText("email")}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative">
          {label("company", "Company", true)}
          <input
            {...a11y("company")}
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            className={`${inputBase} ${borderFor("company")}`}
          />
          {errorText("company")}
        </div>
        <div className="relative">
          {label("service", "Service of Interest")}
          <select
            {...a11y("service")}
            required
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            className={`${inputBase} ${borderFor("service")} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='12'%20height='8'%20fill='none'%3E%3Cpath%20d='m1%201.5%205%205%205-5'%20stroke='%23242824'%20stroke-width='1.2'/%3E%3C/svg%3E")] bg-size-[12px_8px] bg-position-[right_0.25rem_bottom_1.1rem] bg-no-repeat pr-8 ${values.service ? "" : "text-charcoal/45"}`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title} className="text-charcoal">
                {s.title}
              </option>
            ))}
            <option value="General enquiry" className="text-charcoal">
              General enquiry
            </option>
          </select>
          {errorText("service")}
        </div>
      </div>

      <div className="relative">
        {label("subject", "Subject")}
        <input
          {...a11y("subject")}
          type="text"
          required
          value={values.subject}
          onChange={(e) => update("subject", e.target.value)}
          className={`${inputBase} ${borderFor("subject")}`}
        />
        {errorText("subject")}
      </div>

      <div className="relative">
        {label("message", "Message")}
        <textarea
          {...a11y("message")}
          required
          rows={6}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${inputBase} ${borderFor("message")} resize-y`}
        />
        <div className="flex items-start justify-between gap-4">
          {errorText("message")}
          <p className="ml-auto shrink-0 pt-2 text-xs text-charcoal/45 tabular-nums">{values.message.length} / 3000</p>
        </div>
      </div>

      <div className="flex flex-col gap-6 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${id}-note`} className="max-w-sm text-xs leading-relaxed text-charcoal/55">
          Fields marked * are required. This demonstration form validates your enquiry but does not transmit or store
          data until a backend is connected.
        </p>
        <button type="submit" className={buttonClasses("solid-dark", "shrink-0")}>
          Send Enquiry <ButtonArrow />
        </button>
      </div>
    </form>
  );
}

function FieldLabel({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label
      htmlFor={htmlFor}
      className="pointer-events-none absolute top-1 left-0 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-charcoal/55"
    >
      {children}
      {optional ? (
        <span className="ml-1.5 font-normal tracking-normal normal-case text-charcoal/40">(optional)</span>
      ) : (
        <span aria-hidden="true" className="text-earth">
          {" "}*
        </span>
      )}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-start gap-1.5 overflow-hidden pt-2 text-sm text-[#a2472f]"
        >
          <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
