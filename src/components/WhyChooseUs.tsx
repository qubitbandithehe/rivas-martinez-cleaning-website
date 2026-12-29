"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Sparkles, Star } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/lib/business";

const ICON_MAP = {
  star: Star,
  sparkles: Sparkles,
  phone: Phone,
  mapPin: MapPin,
} as const;

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="section-space border-b border-forest/10 bg-sage-mist/60"
    >
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-sage">
            Why Reach Out
          </p>
          <h2
            id="why-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-forest"
          >
            Straightforward service you can verify.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col rounded-sm border border-forest/10 bg-ivory p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-[1.15rem] font-medium text-gold">
                    {item.number}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-sage-soft/75 text-forest">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-[1.45rem] font-medium leading-[1.2] text-forest">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.92rem] leading-[1.65] text-muted">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
