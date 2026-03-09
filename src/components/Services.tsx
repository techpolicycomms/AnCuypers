const services = [
  {
    icon: "🪴",
    title: "Individual Counselling",
    description:
      "One-on-one therapy tailored to your pace and needs. We work with what matters most to you — burnout, trauma, anxiety, grief, identity, or simply the need for a space to breathe and reflect.",
    detail: "50-min sessions · In-person Geneva or remote worldwide",
  },
  {
    icon: "🌿",
    title: "Group Counselling & Peer Support",
    description:
      "Facilitated small-group sessions for people navigating similar experiences. A space to feel less alone — in the field, in transition, or in the aftermath.",
    detail: "Small groups · Recurring or one-off",
  },
  {
    icon: "📖",
    title: "Workshops & Psychoeducation",
    description:
      "Interactive workshops on burnout prevention, compassion fatigue, resilience, and emotional regulation — designed for teams, organisations, and individuals.",
    detail: "In-person or online · Custom formats available",
  },
  {
    icon: "📞",
    title: "Free 15-Min Exploratory Call",
    description:
      "Not sure if counselling is right for you? Start here. A brief, no-obligation call to explore what you're carrying and whether we're the right fit.",
    detail: "Free · No commitment",
    highlight: true,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
            What I Offer
          </p>
          <h2 className="text-4xl font-serif text-[#2C2C2C]">
            Support for those who care deeply
          </h2>
          <p className="mt-4 text-[#5A5A5A] font-sans max-w-xl mx-auto">
            Available in English, French, and Dutch — in-person in Geneva and remotely worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className={`rounded-3xl p-8 transition-shadow hover:shadow-md ${
                s.highlight
                  ? "bg-[#4E6E50] text-white"
                  : "bg-[#F7F3EE]"
              }`}
            >
              <span className="text-3xl mb-4 block">{s.icon}</span>
              <h3
                className={`text-xl font-serif mb-3 ${
                  s.highlight ? "text-white" : "text-[#2C2C2C]"
                }`}
              >
                {s.title}
              </h3>
              <p
                className={`font-sans text-sm leading-relaxed mb-4 ${
                  s.highlight ? "text-[#C5DCC6]" : "text-[#5A5A5A]"
                }`}
              >
                {s.description}
              </p>
              <p
                className={`font-sans text-xs ${
                  s.highlight ? "text-[#A8C5AA]" : "text-[#7C9A7E]"
                }`}
              >
                {s.detail}
              </p>
              {s.highlight && (
                <a
                  href="#book"
                  className="mt-6 inline-block bg-white text-[#4E6E50] font-sans text-sm px-6 py-3 rounded-full hover:bg-[#F7F3EE] transition-colors"
                >
                  Book Free Call →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
