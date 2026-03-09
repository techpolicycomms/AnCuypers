"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is this therapy or coaching?",
    a: "I offer counselling and psychotherapy — which is distinct from coaching. Therapy explores psychological patterns, emotions, and past experiences at a deeper level. It's appropriate if you're experiencing distress, burnout, trauma, grief, anxiety, or depression.",
  },
  {
    q: "Does Swiss health insurance cover sessions?",
    a: "Swiss basic health insurance (Lamal/KVG) currently does not reimburse counselling sessions. However, CIGNA, UNSMIS (UN Staff Mutual Insurance Society), and some supplementary insurances do cover costs. I recommend checking directly with your provider. I'm happy to provide invoices in the required format.",
  },
  {
    q: "Do I have to be based in Geneva?",
    a: "Not at all. I offer remote sessions via secure video call to clients worldwide. Many of my clients are humanitarian professionals working in the field, or expats who have relocated since we started working together.",
  },
  {
    q: "What if I'm not sure therapy is right for me?",
    a: "That's exactly what the free 15-minute exploratory call is for. There's no commitment — just a conversation to see if we're a good fit and whether therapy could be helpful for what you're going through.",
  },
  {
    q: "How many sessions will I need?",
    a: "There is no fixed number. Some people find significant relief after 6–10 sessions; others choose to work longer-term. We'll always discuss what feels right for you. You're in control of the pace and length of therapy.",
  },
  {
    q: "Do you work with couples or families?",
    a: "My practice currently focuses on individual counselling and psychotherapy. I don't offer couples or family therapy at this time, but I'm happy to suggest a referral if that's what you need.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-[#F7F3EE]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">FAQ</p>
          <h2 className="text-4xl font-serif text-[#2C2C2C]">Common questions</h2>
        </div>

        <div className="space-y-3" role="list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden"
              role="listitem"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#7C9A7E]"
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span className="font-serif text-base text-[#2C2C2C] pr-4">{faq.q}</span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full border border-[#E0D8CE] flex items-center justify-center transition-transform ${
                    open === i ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  <svg width="12" height="12" fill="none" stroke="#7C9A7E" strokeWidth="2" viewBox="0 0 12 12">
                    <path d="M6 1v10M1 6h10" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <div
                  id={`faq-answer-${i}`}
                  className="px-6 pb-5 font-sans text-sm text-[#5A5A5A] leading-relaxed border-t border-[#F7F3EE]"
                >
                  <p className="pt-4">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="font-sans text-sm text-[#5A5A5A] mb-4">
            Still have a question?
          </p>
          <a
            href="#contact"
            className="inline-block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-7 py-3.5 rounded-full text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#4E6E50] focus:ring-offset-2"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
