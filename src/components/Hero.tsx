"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-forest/10 bg-ivory"
    >
      <div className="section-shell grid min-h-[min(86svh,820px)] grid-cols-1 items-center gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16 xl:gap-16">
        {/* Left column — Editorial copy */}
        <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-5">
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-sage"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {BUSINESS.city}, {BUSINESS.state}
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-forest/20 sm:inline-block" />
            <a
              href="#reviews"
              className="inline-flex items-center gap-1.5 text-forest transition-colors hover:text-sage"
            >
              <Star
                className="h-3.5 w-3.5 fill-gold text-gold"
                aria-hidden="true"
              />
              <span>
                {BUSINESS.googleRating.toFixed(1)}/5 ({BUSINESS.googleReviewCount} Google reviews)
              </span>
            </a>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(2.4rem,5.4vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.02em] text-forest"
          >
            Thoughtful cleaning for homes &amp; spaces across Houston.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[54ch] text-[clamp(0.98rem,1.25vw,1.1rem)] leading-[1.68] text-muted"
          >
            {BUSINESS.name} provides detail-focused residential and workspace
            cleaning grounded in reliability and clear communication. Reach out
            to discuss your space and request a quote tailored to your needs.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-forest px-7 py-3 text-[0.94rem] font-medium text-ivory transition-colors duration-200 hover:bg-forest-dark"
            >
              <span>Request a Quote</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-forest/25 bg-transparent px-6 py-3 text-[0.94rem] font-medium text-forest transition-colors duration-200 hover:border-forest/45 hover:bg-sage-mist"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </motion.div>

          {/* Compact verified summary strip */}
          <motion.dl
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-2 gap-6 border-t border-forest/12 pt-6 sm:max-w-md"
          >
            <div>
              <dt className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-muted">
                Google Rating
              </dt>
              <dd className="mt-1 font-serif text-[clamp(1.65rem,2.4vw,2rem)] font-medium leading-none text-forest">
                {BUSINESS.googleRating.toFixed(1)}
                <span className="ml-1 text-[1rem] text-muted">/ 5.0</span>
              </dd>
            </div>
            <div>
              <dt className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-muted">
                Verified Count
              </dt>
              <dd className="mt-1 font-serif text-[clamp(1.65rem,2.4vw,2rem)] font-medium leading-none text-forest">
                {BUSINESS.googleReviewCount}
                <span className="ml-1.5 font-sans text-[0.8rem] font-normal text-muted">
                  reviews
                </span>
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Right column — Editorial interior photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 xl:col-span-7"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-forest/10 bg-ivory-deep sm:aspect-[16/11] lg:aspect-[5/4] xl:aspect-[16/11]">
            <Image
              src="/images/hero-interior.jpg"
              alt="Sunlit, spotless modern living room and open kitchen with warm ivory walls, light oak floors, and deep forest green accents"
              fill
              priority
              quality={85}
              sizes="(max-width: 1024px) 100vw, (max-width: 1600px) 58vw, 900px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-dark/28 via-transparent to-transparent"
            />
          </div>

          {/* Subtle location caption bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[0.78rem] text-muted">
            <span>{BUSINESS.fullAddress}</span>
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-forest underline decoration-gold/70 underline-offset-4 transition-colors hover:text-sage"
            >
              View on Google Maps
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
