"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { BUSINESS, REVIEW_THEMES } from "@/lib/business";

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="section-space bg-forest text-ivory"
    >
      <div className="section-shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-gold-soft">
            Google Reviews
          </p>
          <h2
            id="reviews-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ivory"
          >
            Trusted across Houston.
          </h2>

          <div className="mt-7 flex items-baseline gap-3">
            <span className="font-serif text-[clamp(3.2rem,5vw,4.5rem)] font-medium leading-none text-ivory">
              {BUSINESS.googleRating.toFixed(1)}
            </span>
            <span className="text-[1.1rem] text-sage-soft">/ 5.0</span>
          </div>

          <div
            className="mt-3 flex items-center gap-1"
            aria-label={`Rated ${BUSINESS.googleRating} out of 5 stars on Google`}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`h-5 w-5 ${
                  n <= 5 ? "fill-gold-soft text-gold-soft" : "text-sage-soft/40"
                }`}
                aria-hidden="true"
              />
            ))}
            <span className="ml-2 text-[0.92rem] text-sage-soft">
              {BUSINESS.googleReviewCount} Google reviews
            </span>
          </div>

          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-gold-soft/50 px-6 py-3 text-[0.9rem] font-medium text-ivory transition-colors duration-200 hover:border-gold-soft hover:bg-gold-soft/15"
          >
            <span>View Google Business Profile</span>
            <ArrowUpRight className="h-4 w-4 text-gold-soft" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Authentic summary card (no fabricated reviewer names or quotes) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-sm border border-ivory/15 bg-forest-dark/65 p-7 sm:p-9 lg:col-span-7"
        >
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-soft">
            Public Review Summary
          </p>
          <p className="mt-4 max-w-[60ch] font-serif text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.4] text-ivory">
            Across public listings for {BUSINESS.name}, customers frequently
            highlight consistent service quality and careful cleaning work.
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {REVIEW_THEMES.map((theme) => (
              <span
                key={theme}
                className="rounded-sm border border-ivory/20 bg-ivory/8 px-3.5 py-2 text-[0.84rem] font-medium text-sage-soft"
              >
                {theme}
              </span>
            ))}
          </div>

          <p className="mt-7 border-t border-ivory/12 pt-5 text-[0.82rem] leading-[1.6] text-sage-soft/85">
            To preserve accuracy, individual customer reviews are not copied or
            fabricated on this website. Please read the latest verified customer
            reviews directly on Google using the link above.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
