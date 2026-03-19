"use client";

import { useState, useEffect } from "react";

export default function StickyBookingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    // Fire analytics event if consent granted
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      (window as any).gtag("event", "cta_click", { cta_location: "sticky_button" });
    }
  };

  return (
    <a
      href="#book"
      onClick={handleClick}
      aria-label="Book a free 15-minute discovery call"
      className={`fixed bottom-6 right-5 sm:right-6 z-40 flex items-center gap-2.5 bg-[#4E6E50] hover:bg-[#2C4E2E] text-white font-sans text-sm px-5 py-3.5 rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#7C9A7E] focus:ring-offset-2 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <svg width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true">
        <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 1v4M11 1v4M2 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span>Book free call</span>
    </a>
  );
}
