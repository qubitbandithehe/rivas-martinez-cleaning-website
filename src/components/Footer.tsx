import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const FOOTER_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-dark text-ivory">
      <div className="section-shell py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center border border-gold-soft/40 bg-forest font-serif text-lg font-semibold text-gold-soft"
              >
                RM
              </span>
              <div>
                <p className="font-serif text-[1.35rem] font-medium leading-none text-ivory">
                  {BUSINESS.name}
                </p>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-sage-soft/80">
                  {BUSINESS.city}, {BUSINESS.state}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-[42ch] text-[0.9rem] leading-[1.68] text-sage-soft/85">
              Residential and workspace cleaning enquiries in {BUSINESS.city},{" "}
              {BUSINESS.state}. Call directly to confirm service scope and
              scheduling.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-soft">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.92rem]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sage-soft transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-4">
            <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold-soft">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3 text-[0.92rem] text-sage-soft">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ivory"
                >
                  <Phone className="h-4 w-4 text-gold-soft" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                  aria-hidden="true"
                />
                <span>{BUSINESS.fullAddress}</span>
              </li>
              <li>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ivory underline decoration-gold-soft/60 underline-offset-4 transition-colors hover:text-gold-soft"
                >
                  <span>Google Business Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p className="mt-5 text-[0.78rem] text-sage-soft/70">
              Social media profiles are omitted until verified by the business
              owner.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-ivory/10 pt-6 text-[0.8rem] text-sage-soft/75 sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            {BUSINESS.city}, {BUSINESS.stateAbbr} · {BUSINESS.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
