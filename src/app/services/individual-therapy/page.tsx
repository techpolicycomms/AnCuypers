import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Individual Counselling & Therapy in Geneva",
  description:
    "One-to-one trauma-informed therapy for UN, NGO, and humanitarian professionals in Geneva and worldwide. Specialising in burnout, compassion fatigue, anxiety, trauma, and PTSD. Sessions in English, French, and Dutch.",
  keywords: [
    "individual therapy Geneva",
    "therapist Geneva UN workers",
    "trauma-informed therapy Geneva",
    "burnout therapy Geneva",
    "counselling for NGO staff",
    "compassion fatigue therapy",
    "PTSD therapy Geneva",
    "counsellor Geneva humanitarian",
  ],
  alternates: { canonical: "/services/individual-therapy" },
  openGraph: {
    title: "Individual Counselling & Therapy | An Cuypers – Geneva",
    description:
      "Trauma-informed one-to-one therapy for humanitarian, UN, and NGO professionals. In-person Geneva or remote worldwide.",
    url: "https://ancuypers.com/services/individual-therapy",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Individual Counselling & Psychotherapy",
  description:
    "Trauma-informed individual therapy sessions for UN, NGO, and humanitarian professionals experiencing burnout, compassion fatigue, anxiety, depression, or trauma. In-person in Geneva or remote worldwide.",
  provider: {
    "@type": "Person",
    name: "An Cuypers",
    url: "https://ancuypers.com",
  },
  areaServed: [{ "@type": "City", name: "Geneva" }, { "@type": "Place", name: "Worldwide (Remote)" }],
  availableLanguage: ["English", "French", "Dutch"],
  offers: [
    { "@type": "Offer", name: "Standard session", price: "150", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Reduced rate", price: "135", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Bundle of 3 sessions", price: "405", priceCurrency: "CHF" },
    { "@type": "Offer", name: "Free discovery call (15 min)", price: "0", priceCurrency: "CHF" },
  ],
};

export default function IndividualTherapyPage() {
  return (
    <main className="min-h-screen bg-[#F7F3EE] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <nav className="bg-white border-b border-[#E0D8CE] px-5 sm:px-8 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-lg text-[#2C2C2C] hover:text-[#4E6E50] transition-colors">
            An Cuypers
          </Link>
          <Link href="/#book" className="bg-[#7C9A7E] hover:bg-[#4E6E50] text-white text-sm px-5 py-2.5 rounded-full transition-colors">
            Book free call
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-[#8B8279]">
            <li><Link href="/" className="hover:text-[#2C2C2C]">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link href="/services" className="hover:text-[#2C2C2C]">Services</Link></li>
            <li aria-hidden="true">›</li>
            <li className="text-[#2C2C2C]">Individual therapy</li>
          </ol>
        </nav>

        <p className="text-xs uppercase tracking-widest text-[#7C9A7E] mb-3">One-to-one support</p>
        <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] mb-6 leading-tight">
          Individual Counselling<br />& Therapy
        </h1>
        <p className="text-[#5A5A5A] text-lg leading-relaxed mb-10">
          A confidential space to understand what you are carrying, process what has been difficult, and find your way
          back to a sense of clarity and direction. Tailored to your specific situation, at a pace that feels right
          for you.
        </p>

        {/* Who it's for */}
        <section className="bg-white rounded-3xl p-7 sm:p-8 mb-6 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-5">Who I work with</h2>
          <p className="text-sm text-[#5A5A5A] mb-4 leading-relaxed">
            I specialise in supporting people whose work carries significant emotional and moral weight — particularly
            those in:
          </p>
          <ul className="space-y-2">
            {[
              "UN system, including UNHCR, WHO, OHCHR, UNICEF, WFP, ILO, UNDP",
              "Humanitarian aid organisations and I-NGOs (ICRC, MSF, Oxfam, IRC and others)",
              "Human rights and international justice contexts",
              "International civil service and diplomatic roles",
              "Expat professionals navigating relocation, isolation, and identity",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#5A5A5A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C9A7E] mt-1.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* What we address */}
        <section className="bg-white rounded-3xl p-7 sm:p-8 mb-6 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-5">What we can work on together</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Burnout and chronic exhaustion",
              "Compassion fatigue and vicarious trauma",
              "Anxiety and depression",
              "PTSD and trauma",
              "Sector disillusionment",
              "Grief and loss",
              "Career transitions and identity",
              "Meaning and purpose",
              "Relocation and belonging",
              "Neurodiversity and hypersensitivity",
              "Self-esteem and confidence",
              "Difficult relationships and boundaries",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-[#5A5A5A]">
                <span className="text-[#7C9A7E]">✓</span>
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="bg-white rounded-3xl p-7 sm:p-8 mb-6 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-5">What to expect</h2>
          <div className="space-y-5">
            {[
              {
                step: "1",
                title: "Free 15-minute discovery call",
                desc: "We have a brief conversation to see if we are a good fit. No commitment, no pressure. You can ask anything you want.",
              },
              {
                step: "2",
                title: "First session",
                desc: "We take time to understand your situation, what has brought you to therapy, and what you are hoping for. This is the beginning of building the therapeutic relationship.",
              },
              {
                step: "3",
                title: "Ongoing sessions",
                desc: "Sessions are 50 minutes, typically weekly. We work at the pace that feels right, adjusting the focus and frequency as things develop.",
              },
              {
                step: "4",
                title: "Review and continuity",
                desc: "Periodically we review how things are going and whether the approach is serving you well. You are always in control of how long we continue.",
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-[#A8C5AA] text-white flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                  {s.step}
                </div>
                <div>
                  <p className="font-medium text-[#2C2C2C] text-sm mb-1">{s.title}</p>
                  <p className="text-sm text-[#5A5A5A] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-[#E8F0E9] rounded-3xl p-7 sm:p-8 mb-8 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-5">Fees</h2>
          <div className="space-y-3">
            {[
              { label: "Standard session (50 min)", price: "CHF 150" },
              { label: "Reduced rate session", price: "CHF 135" },
              { label: "Bundle of 3 sessions", price: "CHF 405" },
              { label: "Free 15-min discovery call", price: "Free" },
            ].map((f) => (
              <div key={f.label} className="flex justify-between items-center text-sm">
                <span className="text-[#5A5A5A]">{f.label}</span>
                <span className="font-medium text-[#2C2C2C]">{f.price}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#5A5A5A] mt-4 leading-relaxed">
            UNSMIS, CIGNA, and many supplementary insurances cover sessions. I provide invoices in the format required
            for reimbursement. Reduced rate available — please ask.
          </p>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/#book"
            className="inline-block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-10 py-4 rounded-full text-sm transition-colors"
          >
            Book your free discovery call
          </Link>
          <p className="text-xs text-[#8B8279] mt-3">Available in Geneva and worldwide via secure video call</p>
        </div>

        {/* Related links */}
        <div className="mt-14 border-t border-[#E0D8CE] pt-8">
          <p className="text-xs uppercase tracking-widest text-[#8B8279] mb-4">Also available</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/services/group-sessions" className="bg-white rounded-2xl p-5 hover:shadow-md transition-all block">
              <p className="font-serif text-[#2C2C2C] mb-1">Group Support Sessions</p>
              <p className="text-xs text-[#5A5A5A]">Peer connection with others who understand</p>
            </Link>
            <Link href="/services/workshops" className="bg-white rounded-2xl p-5 hover:shadow-md transition-all block">
              <p className="font-serif text-[#2C2C2C] mb-1">Workshops & Psychoeducation</p>
              <p className="text-xs text-[#5A5A5A]">For teams and organisations</p>
            </Link>
          </div>
        </div>
      </div>

      <footer className="border-t border-[#E0D8CE] py-8 text-center">
        <p className="text-xs text-[#8B8279]">
          © {new Date().getFullYear()} An Cuypers Counselling & Psychotherapy · Geneva ·{" "}
          <Link href="/" className="hover:text-[#2C2C2C] transition-colors">Home</Link>
        </p>
      </footer>
    </main>
  );
}
