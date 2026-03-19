"use client";

import { useState } from "react";

const faqs = [
  // ── About therapy ──────────────────────────────────────────────────────────
  {
    group: "About therapy",
    q: "Is this therapy or coaching?",
    a: "I offer counselling and psychotherapy — which is distinct from coaching. Therapy explores psychological patterns, emotions, and past experiences at a deeper level. It is appropriate if you are experiencing distress, burnout, trauma, grief, anxiety, or depression. Coaching typically focuses on goal-setting and performance; therapy focuses on understanding and healing.",
  },
  {
    group: "About therapy",
    q: "What is trauma-informed therapy?",
    a: "Trauma-informed therapy means working with an awareness of how difficult experiences — whether acute trauma or the gradual accumulation of stress and loss — shape our thoughts, feelings, and behaviour. It is grounded, non-judgmental, and paced to what feels safe and manageable for you. It does not require you to relive painful events in order to heal.",
  },
  {
    group: "About therapy",
    q: "What is an integrative approach?",
    a: "An integrative approach means I draw on multiple therapeutic frameworks — rather than rigidly following one model — to meet your specific needs. I bring together elements of person-centred therapy, somatic awareness, psychodynamic understanding, and cognitive approaches depending on what is most useful for you at any given time.",
  },
  {
    group: "About therapy",
    q: "How is therapy different from talking to a friend?",
    a: "A trusted friend is invaluable, and I would never suggest otherwise. Therapy offers something different: a trained professional who can help you understand patterns beneath the surface, hold space without judgment, and work with you systematically toward change. There is also no worry about burdening a friend, or about the relationship dynamic affecting what you say.",
  },
  {
    group: "About therapy",
    q: "What is compassion fatigue?",
    a: "Compassion fatigue is a form of exhaustion that develops from absorbing the suffering of others over time. It is common among people in caring, humanitarian, and justice-oriented roles, and often shows up as emotional numbness, reduced empathy, a loss of meaning, or physical depletion. It is not a character flaw — it is a natural human response to sustained exposure to others' pain without sufficient support.",
  },
  {
    group: "About therapy",
    q: "What is vicarious trauma?",
    a: "Vicarious trauma — sometimes called secondary traumatic stress — occurs when repeated exposure to others' traumatic experiences begins to affect your own psychological wellbeing, worldview, and sense of safety. It is particularly common among humanitarian workers, human rights professionals, lawyers, and healthcare providers. It can be addressed effectively through therapy and self-care.",
  },
  // ── Practical & logistics ──────────────────────────────────────────────────
  {
    group: "Practical & logistics",
    q: "Does Swiss health insurance cover sessions?",
    a: "Swiss basic health insurance (Lamal/KVG) does not currently reimburse counselling. However, UNSMIS (UN Staff Mutual Insurance Society), CIGNA, and many supplementary insurance plans do cover sessions. I am happy to provide invoices in the format required for reimbursement — just let me know what your insurer needs.",
  },
  {
    group: "Practical & logistics",
    q: "Do I have to be based in Geneva?",
    a: "Not at all. I offer remote sessions via secure video call to clients worldwide. Many of my clients are humanitarian professionals working in the field, or international staff who have relocated and want continuity of support. As long as we can find a time that works across time zones, location is not a barrier.",
  },
  {
    group: "Practical & logistics",
    q: "What languages do you work in?",
    a: "I offer sessions in English, French, and Dutch. Many clients find it more natural to do therapeutic work in their first language, and I welcome working in whichever language feels most comfortable. We can also work across languages if that better reflects your daily reality.",
  },
  {
    group: "Practical & logistics",
    q: "How long is a session and how often do we meet?",
    a: "Individual sessions are 50 minutes. Most clients meet weekly, especially at the beginning of therapy. As things progress, some clients shift to fortnightly sessions. The frequency is always something we discuss and agree together based on your needs and circumstances.",
  },
  {
    group: "Practical & logistics",
    q: "What is your cancellation policy?",
    a: "I ask for at least 48 hours' notice if you need to cancel or reschedule. Sessions cancelled with less than 48 hours' notice may be charged in full, except in genuine emergencies. I understand that humanitarian and international work brings unpredictable demands, and I aim to be as flexible as possible.",
  },
  {
    group: "Practical & logistics",
    q: "Where are you based in Geneva?",
    a: "My practice is in the Servette neighbourhood of Geneva, which is easily accessible from the Palais des Nations, the ICRC, and the main UN campus. Full address details are shared when we confirm our first appointment.",
  },
  // ── Specialisation ─────────────────────────────────────────────────────────
  {
    group: "An's specialisation",
    q: "Why do you focus specifically on UN and humanitarian professionals?",
    a: "I spent years working as a human rights lawyer within the UN system, including at OHCHR. That experience gave me a firsthand understanding of the pressures, culture, and psychological realities of this work — the mission, the bureaucracy, the relocations, the accumulation of exposure to injustice. I work with people in this sector because I know how specific it is, and how much it matters to be understood without having to explain the context from scratch.",
  },
  {
    group: "An's specialisation",
    q: "Do you work with people outside the humanitarian sector?",
    a: "Yes. While I have a particular specialisation in humanitarian, UN, NGO, and human rights contexts, my practice is open to anyone experiencing burnout, anxiety, depression, trauma, grief, life transitions, or questions of meaning and identity. If what I describe resonates with you, I'd be glad to have a conversation.",
  },
  {
    group: "An's specialisation",
    q: "Do you work with couples or families?",
    a: "My practice currently focuses on individual counselling. I do not offer couples or family therapy. If that is what you are looking for, I am happy to suggest a referral to a colleague who specialises in relational work.",
  },
  {
    group: "An's specialisation",
    q: "Can you help with anxiety and depression as well as burnout?",
    a: "Yes. Anxiety, depression, and burnout often overlap and influence one another. I work with all of these, as well as grief, life transitions, identity questions, trauma, and the particular challenges of meaning and purpose in demanding careers.",
  },
  {
    group: "An's specialisation",
    q: "Do you work with neurodiversity or hypersensitivity?",
    a: "Yes. I work with clients who identify as highly sensitive, neurodivergent, or who are exploring questions around neurodiversity. Many highly sensitive individuals are drawn to humanitarian and justice-oriented work — and are also particularly vulnerable to the cumulative effects of that environment. I am experienced in this area and approach it with care and curiosity.",
  },
  {
    group: "An's specialisation",
    q: "What if my issue is not work-related?",
    a: "Therapy does not have to be about work. Many clients come with questions about relationships, identity, grief, family, purpose, or simply a sense that something is not right. You do not need to identify a specific problem to begin therapy — a general feeling that you would like support is enough.",
  },
  // ── Getting started ────────────────────────────────────────────────────────
  {
    group: "Getting started",
    q: "What if I'm not sure therapy is right for me?",
    a: "That is exactly what the free 15-minute exploratory call is for. There is no commitment — just a conversation to see if we might be a good fit and whether therapy could be helpful for what you are going through. Many people find that the call itself brings some clarity.",
  },
  {
    group: "Getting started",
    q: "What happens during the free 15-minute call?",
    a: "The call is a relaxed, informal conversation. You can share a little about what brings you to therapy and what you are looking for, and I will tell you a bit about how I work. There is no pressure and no expectation. The goal is simply to get a sense of whether working together feels right for both of us.",
  },
  {
    group: "Getting started",
    q: "How many sessions will I need?",
    a: "There is no fixed number. Some people find real relief after 6–10 sessions; others work longer-term and find that therapy becomes an ongoing resource. We always discuss what feels right for you, and you remain in control of the pace and length of therapy. I will never suggest continuing unnecessarily.",
  },
  {
    group: "Getting started",
    q: "How do I prepare for my first session?",
    a: "You do not need to prepare anything in particular. Many people come to their first session unsure of where to begin — that is completely normal and entirely fine. We will find our way in together. It can sometimes be useful to have thought briefly about what prompted you to reach out now, but even that is not required.",
  },
  {
    group: "Getting started",
    q: "Do you offer reduced fees?",
    a: "Yes. A reduced rate of CHF 135 per session is available for those who need it — for example, those on local contracts, early-career professionals, or anyone for whom the standard rate would be a significant barrier. A bundle of three sessions is available at CHF 405. Please feel free to mention this during our call; I want financial considerations to be as low a barrier as possible.",
  },
  {
    group: "Getting started",
    q: "How quickly can I get an appointment?",
    a: "I aim to respond to all enquiries within one working day. Availability varies, but I typically have initial slots within one to two weeks. If you are in a more urgent situation, please mention this and I will do my best to accommodate you or suggest an appropriate alternative.",
  },
];

const groups = Array.from(new Set(faqs.map((f) => f.group)));

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 md:py-24 bg-[#F7F3EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-14">
          <p className="font-sans text-xs sm:text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
            Frequently asked questions
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C]">
            Common questions
          </h2>
          <p className="font-sans text-sm text-[#8B8279] mt-3 max-w-xl mx-auto">
            If you don't find what you're looking for, you're always welcome to get in touch directly.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group} className="mb-8">
            <h3 className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-3 pl-1">
              {group}
            </h3>
            <div className="space-y-2">
              {faqs
                .filter((f) => f.group === group)
                .map((faq, gi) => {
                  const globalIdx = faqs.indexOf(faq);
                  return (
                    <div key={gi} className="bg-white rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setOpen(open === globalIdx ? null : globalIdx)}
                        className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#7C9A7E]"
                        aria-expanded={open === globalIdx}
                        aria-controls={`faq-${globalIdx}`}
                      >
                        <span className="font-serif text-sm sm:text-base text-[#2C2C2C] pr-4">
                          {faq.q}
                        </span>
                        <span
                          className={`flex-shrink-0 w-6 h-6 rounded-full border border-[#E0D8CE] flex items-center justify-center transition-transform ${
                            open === globalIdx ? "rotate-45" : ""
                          }`}
                          aria-hidden="true"
                        >
                          <svg
                            width="12"
                            height="12"
                            fill="none"
                            stroke="#7C9A7E"
                            strokeWidth="2"
                            viewBox="0 0 12 12"
                          >
                            <path d="M6 1v10M1 6h10" strokeLinecap="round" />
                          </svg>
                        </span>
                      </button>
                      {open === globalIdx && (
                        <div
                          id={`faq-${globalIdx}`}
                          className="px-5 sm:px-6 pb-5 font-sans text-sm text-[#5A5A5A] leading-relaxed border-t border-[#F7F3EE]"
                        >
                          <p className="pt-4">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        ))}

        <div className="mt-10 text-center">
          <p className="font-sans text-sm text-[#5A5A5A] mb-4">Still have a question?</p>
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
