"use client";

import { useState } from "react";
import { SERVICE_OPTIONS } from "@/lib/business";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { About } from "./About";
import { WhyChooseUs } from "./WhyChooseUs";
import { Reviews } from "./Reviews";
import { ServiceArea } from "./ServiceArea";
import { QuoteForm } from "./QuoteForm";
import { Footer } from "./Footer";

export function HomeClient() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_OPTIONS[0]
  );

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(
      SERVICE_OPTIONS.includes(
        serviceTitle as (typeof SERVICE_OPTIONS)[number]
      )
        ? serviceTitle
        : SERVICE_OPTIONS[0]
    );
  };

  return (
    <div className="min-h-screen bg-ivory text-forest-ink">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <About />
        <WhyChooseUs />
        <Reviews />
        <ServiceArea />
        <QuoteForm
          selectedService={selectedService}
          onServiceChange={handleSelectService}
        />
      </main>
      <Footer />
    </div>
  );
}
