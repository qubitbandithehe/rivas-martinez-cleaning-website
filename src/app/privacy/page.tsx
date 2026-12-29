import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${BUSINESS.name} website.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-forest-ink">
      <header className="border-b border-forest/10 bg-ivory">
        <div className="section-shell flex h-[4.5rem] items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[0.9rem] font-medium text-forest transition-colors hover:text-sage"
          >
            <ArrowLeft className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Back to {BUSINESS.name}</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="section-space flex-1">
        <article className="section-shell max-w-[72ch] space-y-6 text-[0.98rem] leading-[1.75] text-charcoal">
          <div>
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-sage">
              Legal
            </p>
            <h1 className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] text-forest">
              Privacy Policy
            </h1>
            <p className="mt-2 text-[0.86rem] text-muted">
              Last updated: December 29, 2026
            </p>
          </div>

          <section className="space-y-2 border-t border-forest/12 pt-6">
            <h2 className="font-serif text-[1.45rem] font-medium text-forest">
              Quote Request Form
            </h2>
            <p>
              The quote request form on this website currently runs entirely in
              your web browser to help you format and copy your inquiry details.
              Information you enter into the form is not stored in a website
              database or automatically transmitted to a server by this site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[1.45rem] font-medium text-forest">
              External Links
            </h2>
            <p>
              This site includes links to Google Maps and your device&apos;s
              telephone application. Clicking those links is governed by the
              privacy practices of Google or your device carrier.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[1.45rem] font-medium text-forest">
              Updates &amp; Contact
            </h2>
            <p>
              If an online form backend, email integration, or analytics service
              is added in the future, this policy should be updated to reflect
              how that data is handled. For questions about {BUSINESS.name},
              please call{" "}
              <a
                href={BUSINESS.phoneHref}
                className="font-medium text-forest underline decoration-gold underline-offset-2"
              >
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
