"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-space border-b border-forest/10 bg-ivory"
    >
      <div className="section-shell grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-sage">
            About the Business
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em] text-forest"
          >
            Local care, built on consistency.
          </h2>
          <div aria-hidden="true" className="mt-6 h-px w-16 bg-gold" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[65ch] space-y-5 text-[1rem] leading-[1.75] text-charcoal lg:col-span-7"
        >
          <p>
            <strong className="font-semibold text-forest">
              {BUSINESS.name}
            </strong>{" "}
            is a Houston, Texas cleaning service provider listed at{" "}
            {BUSINESS.fullAddress}. With a {BUSINESS.googleRating.toFixed(1)}-star
            rating across {BUSINESS.googleReviewCount} Google reviews, the
            business has earned strong recognition from local customers who
            value a clean, well-kept space.
          </p>
          <p className="text-muted">
            Rather than relying on generic online booking scripts, inquiries are
            handled directly so you can confirm the scope of your cleaning,
            property type, and preferred schedule before any appointment is set.
          </p>
          <div className="grid grid-cols-1 gap-4 border-t border-forest/12 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">
                Primary Contact
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-1.5 inline-flex min-h-[44px] items-center gap-2 font-medium text-forest transition-colors hover:text-sage"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
            <div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">
                Hours &amp; Availability
              </p>
              <p className="mt-1.5 text-[0.94rem] text-charcoal">
                Call directly to confirm current business hours and scheduling
                availability.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
