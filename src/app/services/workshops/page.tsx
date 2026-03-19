import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Compassion Fatigue & Resilience Workshops for Organisations",
  description:
    "Facilitated workshops on compassion fatigue, burnout prevention, and emotional resilience for humanitarian organisations, NGOs, and international teams. Available in Geneva and online.",
  keywords: [
    "compassion fatigue workshop",
    "resilience workshop humanitarian",
    "burnout prevention training NGO",
    "mental health workshop Geneva",
    "psychoeducation workshop",
    "wellbeing training international organisations",
    "workshop UN staff wellbeing",
  ],
  alternates: { canonical: "/services/workshops" },
  openGraph: {
    title: "Workshops & Psychoeducation | An Cuypers – Geneva",
    description:
      "Compassion fatigue, burnout, and resilience workshops for humanitarian organisations and international teams.",
    url: "https://ancuypers.com/services/workshops",
  },
};

const workshops = [
  {
    title: "Understanding Compassion Fatigue",
    duration: "Half-day (3–4 hours)",
    audience: "Teams of 8–30",
    desc: "An evidence-informed introduction to compassion fatigue: what it is, how it develops, and practical tools for recognition and recovery. Interactive, non-clinical, and grounded in real humanitarian context.",
  },
  {
    title: "Burnout Prevention for High-Impact Professionals",
    duration: "Half-day or full-day",
    audience: "Teams of 8–30",
    desc: "Explores the structural and personal drivers of burnout in humanitarian and international environments, and builds a practical personal resilience toolkit. Includes psychoeducation on the nervous system and evidence-based recovery strategies.",
  },
  {
    title: "Wellbeing Strategy for Teams",
    duration: "Full-day facilitation",
    audience: "Teams of 6–20",
    desc: "A deeper facilitation helping teams build shared language around wellbeing, identify systemic contributors to distress, and develop sustainable team practices. Involves reflection, dialogue, and practical planning.",
  },
  {
    title: "Custom Psychoeducation Session",
    duration: "1–2 hours",
    audience: "Any size",
    desc: "A focused educational session on a specific theme — vicarious trauma, sector disillusionment, emotional regulation, or another topic — tailored to your team's current needs.",
  },
];

export default function WorkshopsPage() {
  return (
    <main className="min-h-screen bg-[#F7F3EE] font-sans">
      <nav className="bg-white border-b border-[#E0D8CE] px-5 sm:px-8 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-lg text-[#2C2C2C] hover:text-[#4E6E50] transition-colors">
            An Cuypers
          </Link>
          <Link href="/#contact" className="bg-[#7C9A7E] hover:bg-[#4E6E50] text-white text-sm px-5 py-2.5 rounded-full transition-colors">
            Request a workshop
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-[#8B8279]">
            <li><Link href="/" className="hover:text-[#2C2C2C]">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link href="/services" className="hover:text-[#2C2C2C]">Services</Link></li>
            <li aria-hidden="true">›</li>
            <li className="text-[#2C2C2C]">Workshops</li>
          </ol>
        </nav>

        <p className="text-xs uppercase tracking-widest text-[#7C9A7E] mb-3">For teams & organisations</p>
        <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] mb-6 leading-tight">
          Workshops &<br />Psychoeducation
        </h1>
        <p className="text-[#5A5A5A] text-lg leading-relaxed mb-10">
          Practical, evidence-informed workshops designed for humanitarian organisations, NGOs, and international teams.
          Grounded in clinical understanding and the realities of this sector, delivered with warmth, clarity, and
          respect for the complexity of your context.
        </p>

        {/* Why this matters */}
        <section className="bg-white rounded-3xl p-7 sm:p-8 mb-8 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-4">Why this matters</h2>
          <p className="text-sm text-[#5A5A5A] leading-relaxed mb-4">
            Burnout and compassion fatigue cost organisations significantly — in staff turnover, reduced performance,
            sick leave, and the loss of people who care deeply about the mission. Research consistently shows that
            psychoeducation and structured wellbeing support reduce these outcomes meaningfully.
          </p>
          <p className="text-sm text-[#5A5A5A] leading-relaxed">
            These workshops are not wellness exercises. They are evidence-based professional development, delivered by
            someone who has worked within this sector and understands its specific culture, pressures, and resistances.
          </p>
        </section>

        {/* Workshop offerings */}
        <section className="mb-8">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-5">Workshop programmes</h2>
          <div className="space-y-4">
            {workshops.map((w) => (
              <div key={w.title} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-serif text-lg text-[#2C2C2C] mb-2">{w.title}</h3>
                <div className="flex flex-wrap gap-3 mb-3">
                  <span className="text-xs bg-[#E8F0E9] text-[#4E6E50] px-3 py-1 rounded-full">{w.duration}</span>
                  <span className="text-xs bg-[#F7F3EE] text-[#8B8279] px-3 py-1 rounded-full">{w.audience}</span>
                </div>
                <p className="text-sm text-[#5A5A5A] leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Format */}
        <section className="bg-white rounded-3xl p-7 sm:p-8 mb-8 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-4">Format & logistics</h2>
          <div className="space-y-3 text-sm text-[#5A5A5A]">
            <p><span className="font-medium text-[#2C2C2C]">Delivery: </span>In-person in Geneva or the participant's location, or via secure online facilitation</p>
            <p><span className="font-medium text-[#2C2C2C]">Languages: </span>English or French</p>
            <p><span className="font-medium text-[#2C2C2C]">Group size: </span>Adapted by workshop — typically 8–30 participants</p>
            <p><span className="font-medium text-[#2C2C2C]">Customisation: </span>All workshops are adapted to your organisation's context, sector, and current needs</p>
            <p><span className="font-medium text-[#2C2C2C]">Pricing: </span>Available on request — varies by format, duration, and organisation type</p>
          </div>
        </section>

        {/* CTA */}
        <div className="bg-[#E8F0E9] rounded-3xl p-7 sm:p-8 text-center">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-3">Request a workshop</h2>
          <p className="text-sm text-[#5A5A5A] max-w-lg mx-auto mb-6">
            Get in touch to discuss your organisation's needs, team size, and timing. I will respond within one working day
            with information on availability and a proposed approach.
          </p>
          <Link
            href="/#contact"
            className="inline-block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-8 py-4 rounded-full text-sm transition-colors"
          >
            Get in touch
          </Link>
        </div>

        <div className="mt-12 border-t border-[#E0D8CE] pt-8">
          <p className="text-xs uppercase tracking-widest text-[#8B8279] mb-4">Also available</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/services/individual-therapy" className="bg-white rounded-2xl p-5 hover:shadow-md transition-all block">
              <p className="font-serif text-[#2C2C2C] mb-1">Individual Counselling</p>
              <p className="text-xs text-[#5A5A5A]">One-to-one tailored support</p>
            </Link>
            <Link href="/services/group-sessions" className="bg-white rounded-2xl p-5 hover:shadow-md transition-all block">
              <p className="font-serif text-[#2C2C2C] mb-1">Group Support Sessions</p>
              <p className="text-xs text-[#5A5A5A]">Peer connection and facilitated support</p>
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
