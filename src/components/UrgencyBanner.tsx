"use client";

import { useState } from "react";

export default function UrgencyBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      id="top"
      className="relative bg-[#4E6E50] text-white text-sm font-sans px-6 py-3 text-center"
    >
      <span className="mr-2">💬</span>
      <span className="font-medium">Navigating uncertainty in Geneva?</span>{" "}
      UN &amp; I-NGO staff facing sudden termination or relocation —{" "}
      <a href="#book" className="underline underline-offset-2 hover:text-[#A8C5AA] font-medium">
        let&apos;s talk. Free 15-min call →
      </a>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100"
        aria-label="Close banner"
      >
        ✕
      </button>
    </div>
  );
}
