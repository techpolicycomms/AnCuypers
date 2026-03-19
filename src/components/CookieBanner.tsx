"use client";

import { useState, useEffect } from "react";

const CONSENT_KEY = "ancuypers_cookie_consent";

function grantAnalyticsConsent() {
  // Update GA4 consent mode
  if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
    (window as any).gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "granted",
    });
    // Fire the page_view that was held back
    (window as any).gtag("event", "page_view");
  }
  // Signal to Meta Pixel init script
  (window as any).__analyticsConsent = true;
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      setVisible(true);
    } else if (consent === "granted") {
      grantAnalyticsConsent();
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, "granted");
    grantAnalyticsConsent();
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-2xl mx-auto bg-[#2C2C2C] text-white rounded-2xl shadow-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm leading-relaxed text-[#D8D0C8]">
            This site uses cookies to understand how visitors find and use it — helping improve the experience for everyone.{" "}
            <a
              href="#"
              className="underline text-[#A8C5AA] hover:text-white focus:outline-none"
              onClick={(e) => e.preventDefault()}
            >
              Learn more
            </a>
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 rounded-xl text-sm font-sans text-[#A0A0A0] hover:text-white border border-[#4C4C4C] hover:border-[#7C9A7E] transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C9A7E]"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 rounded-xl text-sm font-sans bg-[#7C9A7E] hover:bg-[#4E6E50] text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C9A7E] focus:ring-offset-2 focus:ring-offset-[#2C2C2C]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
