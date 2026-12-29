"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Copy, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, PROPERTY_TYPES, SERVICE_OPTIONS } from "@/lib/business";

interface QuoteFormProps {
  selectedService?: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  preferredDate: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  phone: "",
  email: "",
  service: SERVICE_OPTIONS[0],
  propertyType: PROPERTY_TYPES[0],
  preferredDate: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim() || phoneDigits.length < 7) {
    errors.phone = "Please enter a valid phone number so we can reach you.";
  }
  if (
    values.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }
  if (!values.service) {
    errors.service = "Please select a service.";
  }
  if (!values.propertyType) {
    errors.propertyType = "Please select a property type.";
  }
  return errors;
}

function formatSummary(values: FormValues) {
  return [
    `Quote Request — ${BUSINESS.name}`,
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Service: ${values.service}`,
    `Property Type: ${values.propertyType}`,
    values.preferredDate ? `Preferred Date: ${values.preferredDate}` : null,
    values.message.trim() ? `Details: ${values.message.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export function QuoteForm({ selectedService }: QuoteFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({
        ...prev,
        service: SERVICE_OPTIONS.includes(
          selectedService as (typeof SERVICE_OPTIONS)[number]
        )
          ? selectedService
          : SERVICE_OPTIONS[0],
      }));
      setSubmittedSummary(null);
    }
  }, [selectedService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSubmittedSummary(formatSummary(values));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref =
    submittedSummary && BUSINESS.contactEmail
      ? `mailto:${BUSINESS.contactEmail}?subject=${encodeURIComponent(
          `Cleaning Quote Request — ${values.name.trim()}`
        )}&body=${encodeURIComponent(submittedSummary)}`
      : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-space bg-ivory"
    >
      <div className="section-shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left info column */}
        <div className="lg:col-span-5">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-sage">
            Contact &amp; Quote Request
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em] text-forest"
          >
            Request a quote for your space.
          </h2>
          <p className="mt-4 max-w-[48ch] text-[0.98rem] leading-[1.68] text-muted">
            Share a few quick details about your home or office. For the fastest
            response, calling directly is always welcome.
          </p>

          <div className="mt-8 space-y-5 border-t border-forest/12 pt-7">
            <a
              href={BUSINESS.phoneHref}
              className="group flex items-start gap-4 rounded-sm transition-colors"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-forest text-gold-soft transition-colors group-hover:bg-forest-dark">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">
                  Phone
                </p>
                <p className="mt-0.5 text-[1.08rem] font-semibold text-forest group-hover:text-sage">
                  {BUSINESS.phoneDisplay}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-sage-mist text-forest">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">
                  Address
                </p>
                <p className="mt-0.5 text-[0.98rem] text-charcoal">
                  {BUSINESS.fullAddress}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 rounded-sm border border-gold/30 bg-ivory-deep/70 p-4 text-[0.82rem] leading-[1.6] text-charcoal">
            <strong className="font-medium text-forest">Note on form delivery:</strong>{" "}
            This form validates your details and prepares a ready-to-share quote
            summary in your browser. It does not transmit data to a server yet,
            so please call{" "}
            <a
              href={BUSINESS.phoneHref}
              className="font-medium text-forest underline decoration-gold underline-offset-2"
            >
              {BUSINESS.phoneDisplay}
            </a>{" "}
            to confirm your request directly.
          </p>
        </div>

        {/* Right form column */}
        <div className="lg:col-span-7">
          <div className="rounded-sm border border-forest/12 bg-white p-6 sm:p-8 lg:p-10">
            {submittedSummary ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-[1.65rem] font-medium text-forest">
                      Your quote summary is ready
                    </h3>
                    <p className="mt-1 text-[0.92rem] leading-[1.6] text-muted">
                      Because an email backend is not yet connected to this site,
                      your message has <strong>not</strong> been sent
                      automatically. Call us directly or copy your summary below
                      to share it.
                    </p>
                  </div>
                </div>

                <pre className="whitespace-pre-wrap rounded-sm border border-forest/12 bg-ivory p-4 font-sans text-[0.88rem] leading-[1.65] text-charcoal">
                  {submittedSummary}
                </pre>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3 text-[0.9rem] font-medium text-ivory transition-colors hover:bg-forest-dark"
                  >
                    <Phone className="h-4 w-4 text-gold-soft" aria-hidden="true" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-forest/25 px-5 py-3 text-[0.9rem] font-medium text-forest transition-colors hover:bg-sage-mist"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? "Copied!" : "Copy Request Summary"}</span>
                  </button>
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-forest/25 px-5 py-3 text-[0.9rem] font-medium text-forest transition-colors hover:bg-sage-mist"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedSummary(null)}
                  className="text-[0.86rem] font-medium text-sage underline decoration-gold underline-offset-4 hover:text-forest"
                >
                  Edit quote request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
                aria-label="Request a cleaning quote"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-[0.82rem] font-medium text-forest"
                    >
                      Full Name <span className="text-gold">*</span>
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, name: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      placeholder="Your name"
                      className="mt-1.5 min-h-[46px] w-full rounded-sm border border-forest/20 bg-ivory/60 px-3.5 text-[0.95rem] text-forest-ink placeholder:text-muted/70 focus:border-forest focus:bg-white"
                    />
                    {errors.name && (
                      <p id="err-name" className="mt-1 text-[0.8rem] text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-[0.82rem] font-medium text-forest"
                    >
                      Phone Number <span className="text-gold">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, phone: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "err-phone" : undefined}
                      placeholder="(281) 555-0100"
                      className="mt-1.5 min-h-[46px] w-full rounded-sm border border-forest/20 bg-ivory/60 px-3.5 text-[0.95rem] text-forest-ink placeholder:text-muted/70 focus:border-forest focus:bg-white"
                    />
                    {errors.phone && (
                      <p id="err-phone" className="mt-1 text-[0.8rem] text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-[0.82rem] font-medium text-forest"
                    >
                      Email <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, email: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "err-email" : undefined}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[46px] w-full rounded-sm border border-forest/20 bg-ivory/60 px-3.5 text-[0.95rem] text-forest-ink placeholder:text-muted/70 focus:border-forest focus:bg-white"
                    />
                    {errors.email && (
                      <p id="err-email" className="mt-1 text-[0.8rem] text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-date"
                      className="block text-[0.82rem] font-medium text-forest"
                    >
                      Preferred Date{" "}
                      <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <input
                      id="quote-date"
                      name="preferredDate"
                      type="date"
                      value={values.preferredDate}
                      onChange={(e) =>
                        setValues((v) => ({
                          ...v,
                          preferredDate: e.target.value,
                        }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-sm border border-forest/20 bg-ivory/60 px-3.5 text-[0.95rem] text-forest-ink focus:border-forest focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-[0.82rem] font-medium text-forest"
                    >
                      Service Required <span className="text-gold">*</span>
                    </label>
                    <select
                      id="quote-service"
                      name="service"
                      required
                      value={values.service}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, service: e.target.value }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-sm border border-forest/20 bg-ivory/60 px-3.5 text-[0.95rem] text-forest-ink focus:border-forest focus:bg-white"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-property"
                      className="block text-[0.82rem] font-medium text-forest"
                    >
                      Property Type <span className="text-gold">*</span>
                    </label>
                    <select
                      id="quote-property"
                      name="propertyType"
                      required
                      value={values.propertyType}
                      onChange={(e) =>
                        setValues((v) => ({
                          ...v,
                          propertyType: e.target.value,
                        }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-sm border border-forest/20 bg-ivory/60 px-3.5 text-[0.95rem] text-forest-ink focus:border-forest focus:bg-white"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-[0.82rem] font-medium text-forest"
                  >
                    Additional Message{" "}
                    <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, message: e.target.value }))
                    }
                    placeholder="Approximate size, number of rooms, or specific areas you'd like cleaned..."
                    className="mt-1.5 w-full rounded-sm border border-forest/20 bg-ivory/60 px-3.5 py-3 text-[0.95rem] leading-[1.6] text-forest-ink placeholder:text-muted/70 focus:border-forest focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full items-center justify-center rounded-sm bg-forest px-7 py-3 text-[0.95rem] font-medium text-ivory transition-colors duration-200 hover:bg-forest-dark sm:w-auto"
                >
                  Prepare Quote Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
