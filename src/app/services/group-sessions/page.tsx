import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Group Support Sessions for Humanitarian Professionals",
  description:
    "Structured group therapy and peer support for UN, NGO, and humanitarian professionals in Geneva and online. A confidential space to process shared challenges with others who understand.",
  keywords: [
    "group therapy Geneva",
    "group counselling humanitarian workers",
    "burnout support group NGO",
    "group therapy UN staff",
    "peer support humanitarian professionals",
    "group sessions Geneva",
  ],
  alternates: { canonical: "/services/group-sessions" },
  openGraph: {
    title: "Group Support Sessions | An Cuypers – Geneva",
    description:
      "Structured group therapy for humanitarian and UN professionals. Small groups, online or Geneva.",
    url: "https://ancuypers.com/services/group-sessions",
  },
};

export default function GroupSessionsPage() {
  return (
    <main className="min-h-screen bg-[#F7F3EE] font-sans">
      <nav className="bg-white border-b border-[#E0D8CE] px-5 sm:px-8 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-lg text-[#2C2C2C] hover:text-[#4E6E50] transition-colors">
            An Cuypers
          </Link>
          <Link href="/#contact" className="bg-[#7C9A7E] hover:bg-[#4E6E50] text-white text-sm px-5 py-2.5 rounded-full transition-colors">
            Enquire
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
            <li className="text-[#2C2C2C]">Group sessions</li>
          </ol>
        </nav>

        <p className="text-xs uppercase tracking-widest text-[#7C9A7E] mb-3">Peer connection</p>
        <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] mb-6 leading-tight">
          Group Support Sessions
        </h1>
        <p className="text-[#5A5A5A] text-lg leading-relaxed mb-10">
          Sometimes the most powerful realisation in therapy is that you are not alone. Group sessions offer a
          facilitated space to share experiences with peers who genuinely understand the pressures of humanitarian and
          international work — without having to explain the context.
        </p>

        <section className="bg-white rounded-3xl p-7 sm:p-8 mb-6 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-4">What group sessions offer</h2>
          <ul className="space-y-3">
            {[
              "A confidential space facilitated by a trained therapist",
              "Peer connection with people in similar professional environments",
              "Shared understanding of sector-specific pressures — no need to explain the context",
              "Structured yet flexible format, covering themes that matter to the group",
              "A complement to individual therapy, or a standalone starting point",
              "Reduced cost compared to individual sessions",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#5A5A5A]">
                <span className="text-[#7C9A7E] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-3xl p-7 sm:p-8 mb-6 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-4">Themes we explore</h2>
          <div className="grid sm:grid-cols-2 gap-3 text-sm text-[#5A5A5A]">
            {[
              "Compassion fatigue and emotional depletion",
              "Burnout and recovery",
              "Sector disillusionment and loss of meaning",
              "Navigating career transitions and contract endings",
              "Belonging and rootlessness in expat life",
              "Setting limits in high-demand environments",
              "Grief — professional and personal",
              "Identity beyond the job title",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C9A7E] flex-shrink-0" />
                {t}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl p-7 sm:p-8 mb-6 shadow-sm">
          <h2 className="font-serif text-2xl text-[#2C2C2C] mb-4">Format</h2>
          <div className="space-y-3 text-sm text-[#5A5A5A]">
            <p><span className="font-medium text-[#2C2C2C]">Group size: </span>4–8 participants maximum, to maintain intimacy and safety</p>
            <p><span className="font-medium text-[#2C2C2C]">Duration: </span>90-minute sessions, typically bi-weekly or monthly</p>
            <p><span className="font-medium text-[#2C2C2C]">Format: </span>Online via secure video call, or in-person in Geneva</p>
            <p><span className="font-medium text-[#2C2C2C]">Languages: </span>English (French groups available upon demand)</p>
            <p><span className="font-medium text-[#2C2C2C]">Confidentiality: </span>All participants agree to a confidentiality framework at the outset</p>
          </div>
        </section>

        <div className="bg-[#FFF8F0] border border-[#F0DDD0] rounded-3xl p-7 sm:p-8 mb-8">
          <h2 className="font-serif text-xl text-[#2C2C2C] mb-3">Current availability</h2>
          <p className="text-sm text-[#5A5A5A] mb-4 leading-relaxed">
            Group programmes run periodically based on demand. If you are interested, please get in touch to find out
            about current or upcoming groups, or to register your interest for a future programme.
          </p>
          <Link
            href="/#contact"
            className="inline-block bg-[#C17A5A] hover:bg-[#A0603A] text-white font-sans px-7 py-3.5 rounded-full text-sm transition-colors"
          >
            Register your interest
          </Link>
        </div>

        <div className="mt-10 border-t border-[#E0D8CE] pt-8">
          <p className="text-xs uppercase tracking-widest text-[#8B8279] mb-4">Also available</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/services/individual-therapy" className="bg-white rounded-2xl p-5 hover:shadow-md transition-all block">
              <p className="font-serif text-[#2C2C2C] mb-1">Individual Counselling</p>
              <p className="text-xs text-[#5A5A5A]">One-to-one tailored support</p>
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
