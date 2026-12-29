"use client";

import { useState } from "react";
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
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="min-h-screen bg-ivory text-forest-ink">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services onSelectService={setSelectedService} />
        <About />
        <WhyChooseUs />
        <Reviews />
        <ServiceArea />
        <QuoteForm selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
