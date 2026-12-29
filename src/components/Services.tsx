"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { ADDITIONAL_INQUIRIES, SERVICES } from "@/lib/business";

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const handleSelect = (title: string) => {
    onSelectService(title);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-space border-b border-forest/10 bg-ivory-deep/55"
    >
      <div className="section-shell">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-sage">
              Cleaning Services
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em] text-forest"
            >
              Care tailored to how you live and work.
            </h2>
          </div>
          <p className="max-w-[54ch] text-[0.98rem] leading-[1.68] text-muted lg:col-span-5 lg:justify-self-end">
            Core cleaning categories commonly listed for Houston homes and
            offices. Specific inclusions, add-ons, and pricing are confirmed
            directly when you request a quote.
          </p>
        </div>

        {/* Primary photographic service cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-full flex-col overflow-hidden rounded-sm border border-forest/12 bg-white transition-shadow duration-300 hover:shadow-[0_14px_40px_-20px_rgba(23,50,39,0.22)]"
            >
              {service.image && (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-deep">
                  <Image
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gold">
                  {service.category}
                </p>
                <h3 className="mt-2 font-serif text-[1.6rem] font-medium leading-[1.15] text-forest">
                  {service.title}
                </h3>
                <p className="mt-3 text-[0.94rem] leading-[1.65] text-muted">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-forest/10 pt-5 text-[0.87rem] text-charcoal">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <p className="mb-3 text-[0.76rem] text-muted">{service.note}</p>
                  <button
                    type="button"
                    onClick={() =>
                      handleSelect(
                        service.id === "office-cleaning"
                          ? "Office / Workspace Cleaning"
                          : service.title
                      )
                    }
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-sm border border-forest/20 px-4 py-2.5 text-[0.86rem] font-medium text-forest transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-ivory"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional cleaning inquiries band */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-forest/12 pt-10 md:grid-cols-3 md:gap-6">
          {ADDITIONAL_INQUIRIES.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-sm border border-forest/10 bg-ivory p-5 sm:p-6"
            >
              <div>
                <h3 className="font-serif text-[1.32rem] font-medium text-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-[1.6] text-muted">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleSelect(
                    item.id === "custom-cleaning-request"
                      ? "Other / Custom Request"
                      : item.title
                  )
                }
                className="mt-4 inline-flex min-h-[44px] w-fit items-center gap-1.5 text-[0.85rem] font-medium text-forest underline decoration-gold/80 underline-offset-4 transition-colors hover:text-sage"
              >
                <span>Request details</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
