"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import UrgencyBanner from "@/components/UrgencyBanner";
import Services from "@/components/Services";
import About from "@/components/About";
import Approach from "@/components/Approach";
import WhoIWorkWith from "@/components/WhoIWorkWith";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import BookingSection from "@/components/BookingSection";
import InstagramFeed from "@/components/InstagramFeed";
import PodcastFeed from "@/components/PodcastFeed";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StickyBookingCTA from "@/components/StickyBookingCTA";
import CookieBanner from "@/components/CookieBanner";

export default function Home() {
  return (
    <main>
      <StickyBookingCTA />
      <CookieBanner />
      <Nav />
      <UrgencyBanner />
      <Hero />
      <Services />
      <About />
      <Approach />
      <WhoIWorkWith />
      <Testimonials />
      <Pricing />
      <BookingSection />
      <InstagramFeed />
      <PodcastFeed />
      <FAQ />
      <ContactSection />
      <Footer />
    </main>
  );
}
