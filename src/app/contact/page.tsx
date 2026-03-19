import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact – Book a Free Discovery Call",
  description:
    "Get in touch with An Cuypers, counsellor and psychotherapist in Geneva. Book a free 15-minute discovery call, or send a message. Sessions available in English, French, and Dutch.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | An Cuypers Counselling & Psychotherapy – Geneva",
    description:
      "Book a free 15-minute call or send a message. In-person Geneva or remote worldwide.",
    url: "https://ancuypers.com/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F7F3EE] font-sans">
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
        <div className="mb-12">
          <p className="text-xs uppercase tracking-widest text-[#7C9A7E] mb-3">Get in touch</p>
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] mb-5">Contact</h1>
          <p className="text-[#5A5A5A] leading-relaxed">
            The easiest first step is a free 15-minute discovery call — no commitment, just a conversation. If you'd
            prefer to send a message first, that works too.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Discovery call CTA */}
          <div className="bg-[#4E6E50] rounded-3xl p-7 text-white">
            <p className="text-2xl mb-1">📞</p>
            <h2 className="font-serif text-xl mb-3">Free 15-min call</h2>
            <p className="text-sm text-[#C5DCC6] leading-relaxed mb-5">
              A relaxed conversation to see if we might be a good fit. No pressure, no commitment — just an opportunity
              to ask questions and get a feel for how I work.
            </p>
            <Link
              href="/#book"
              className="inline-block bg-white text-[#4E6E50] hover:bg-[#E8F0E9] font-sans px-6 py-3 rounded-full text-sm transition-colors font-medium"
            >
              Book your call
            </Link>
          </div>

          {/* Message CTA */}
          <div className="bg-white rounded-3xl p-7 shadow-sm">
            <p className="text-2xl mb-1">✉️</p>
            <h2 className="font-serif text-xl text-[#2C2C2C] mb-3">Send a message</h2>
            <p className="text-sm text-[#5A5A5A] leading-relaxed mb-5">
              Prefer to write first? Use the contact form on the homepage. I respond to all messages within one working
              day.
            </p>
            <Link
              href="/#contact"
              className="inline-block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-6 py-3 rounded-full text-sm transition-colors"
            >
              Go to contact form
            </Link>
          </div>
        </div>

        {/* Practical info */}
        <div className="bg-white rounded-3xl p-7 sm:p-8 shadow-sm">
          <h2 className="font-serif text-xl text-[#2C2C2C] mb-5">Practical information</h2>
          <div className="space-y-4 text-sm">
            {[
              { icon: "📍", label: "In-person location", value: "Servette, Geneva (near UN campus and ICRC)" },
              { icon: "🌍", label: "Remote sessions", value: "Secure video call — available worldwide" },
              { icon: "🗣️", label: "Languages", value: "English, French, and Dutch" },
              { icon: "📅", label: "Response time", value: "Within one working day" },
              { icon: "💳", label: "Fees", value: "CHF 150 / CHF 135 reduced / CHF 405 bundle of 3" },
              { icon: "🛡️", label: "Insurance", value: "UNSMIS, CIGNA, and many supplementary plans accepted" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="font-medium text-[#2C2C2C] text-xs uppercase tracking-wide mb-0.5">{item.label}</p>
                  <p className="text-[#5A5A5A]">{item.value}</p>
                </div>
              </div>
            ))}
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
