"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import UrgencyBanner from "@/components/UrgencyBanner";
import Services from "@/components/Services";
import About from "@/components/About";
import Approach from "@/components/Approach";
import WhoIWorkWith from "@/components/WhoIWorkWith";
import Pricing from "@/components/Pricing";
import BookingSection from "@/components/BookingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <UrgencyBanner />
      <Hero />
      <Services />
      <About />
      <Approach />
      <WhoIWorkWith />
      <Pricing />
      <BookingSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
