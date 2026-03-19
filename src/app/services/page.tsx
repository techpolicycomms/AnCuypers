import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services – Counselling, Group Sessions & Workshops",
  description:
    "Therapy and counselling services for UN, NGO, and humanitarian professionals in Geneva and worldwide. Individual sessions, group support, and workplace workshops.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | An Cuypers Counselling & Psychotherapy",
    description:
      "Individual counselling, group therapy, and workshops for humanitarian and international organisation professionals.",
    url: "https://ancuypers.com/services",
  },
};

const services = [
  {
    href: "/services/individual-therapy",
    title: "Individual Counselling & Therapy",
    description:
      "One-to-one sessions tailored to your specific situation. Addressing burnout, trauma, compassion fatigue, anxiety, depression, and life transitions.",
    detail: "50-min sessions · In-person Geneva or remote",
    price: "CHF 150 / CHF 135 reduced",
    icon: "🌿",
  },
  {
    href: "/services/group-sessions",
    title: "Group Support Sessions",
    description:
      "Structured group sessions for humanitarian and international organisation professionals navigating shared challenges in a confidential, supportive environment.",
    detail: "Small groups · Online or Geneva",
    price: "Contact for current programme",
    icon: "🤝",
  },
  {
    href: "/services/workshops",
    title: "Workshops & Psychoeducation",
    description:
      "Facilitated workshops on compassion fatigue, burnout prevention, resilience, and emotional wellbeing — for teams, organisations, and professional communities.",
    detail: "Half-day or full-day · In-person or online",
    price: "Contact for organisational pricing",
    icon: "📚",
  },
];

export default function ServicesPage() {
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

      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-widest text-[#7C9A7E] mb-3">What I offer</p>
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] mb-5">
            Counselling & Therapy Services
          </h1>
          <p className="text-[#5A5A5A] max-w-2xl leading-relaxed">
            Whether you are looking for individual support, peer connection, or organisational training, I offer services
            designed specifically for people doing demanding, meaningful work. All sessions are available in English,
            French, and Dutch.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-all block"
            >
              <span className="text-3xl block mb-4">{s.icon}</span>
              <h2 className="font-serif text-xl text-[#2C2C2C] mb-3 group-hover:text-[#4E6E50] transition-colors">
                {s.title}
              </h2>
              <p className="text-sm text-[#5A5A5A] leading-relaxed mb-4">{s.description}</p>
              <p className="text-xs text-[#8B8279] mb-1">{s.detail}</p>
              <p className="text-xs font-medium text-[#7C9A7E]">{s.price}</p>
              <span className="inline-block mt-4 text-xs text-[#4E6E50] group-hover:underline">
                Learn more →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14 bg-white rounded-3xl p-8 md:p-10 text-center shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-3">Not sure where to start?</h2>
          <p className="text-sm text-[#5A5A5A] max-w-xl mx-auto mb-6">
            A free 15-minute discovery call is the easiest first step. No commitment, no pressure — just a conversation
            to explore what might be helpful.
          </p>
          <Link
            href="/#book"
            className="inline-block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-8 py-4 rounded-full text-sm transition-colors"
          >
            Book your free call
          </Link>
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
