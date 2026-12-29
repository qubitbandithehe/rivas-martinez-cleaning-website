"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function ServiceArea() {
  return (
    <section
      aria-labelledby="area-heading"
      className="section-space border-b border-forest/10 bg-ivory-deep/55"
    >
      <div className="section-shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-sage">
            Service Area
          </p>
          <h2
            id="area-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-forest"
          >
            Serving {BUSINESS.city}, {BUSINESS.state}.
          </h2>
          <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-[1.68] text-muted">
            Based in {BUSINESS.city} ({BUSINESS.region}), {BUSINESS.name}{" "}
            serves local homes and workplaces. If you are located in a nearby
            Houston neighborhood, call to confirm coverage and scheduling.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={BUSINESS.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3 text-[0.9rem] font-medium text-ivory transition-colors hover:bg-forest-dark"
            >
              <Navigation className="h-4 w-4 text-gold-soft" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-forest/25 px-6 py-3 text-[0.9rem] font-medium text-forest transition-colors hover:bg-sage-mist"
            >
              <span>Open Google Maps</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-sm border border-forest/15 bg-ivory p-7 sm:p-9">
            {/* Decorative subtle grid backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(23,50,39,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,50,39,0.08) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            <div className="relative flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-forest text-gold-soft">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-sage">
                    Listed Business Address
                  </p>
                  <p className="mt-1 font-serif text-[1.5rem] font-medium leading-[1.25] text-forest">
                    {BUSINESS.streetAddress}
                  </p>
                  <p className="text-[0.98rem] text-charcoal">
                    {BUSINESS.city}, {BUSINESS.stateAbbr} {BUSINESS.postalCode}
                  </p>
                </div>
              </div>

              <div className="border-t border-forest/12 pt-5 text-[0.86rem] leading-[1.6] text-muted">
                <p>
                  <strong className="font-medium text-forest">
                    Service area confirmed:
                  </strong>{" "}
                  Houston, Texas ({BUSINESS.region}). Additional surrounding
                  cities are omitted until confirmed by the business owner.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
