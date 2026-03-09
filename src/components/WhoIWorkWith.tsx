const themes = [
  "Stress, burnout, or compassion fatigue",
  "Grief and disillusionment about the sector",
  "Low self-esteem, anxiety, or depression",
  "Trauma and/or PTSD",
  "Neurodiversity, hypersensitivity, and emotional overwhelm",
  "Sudden termination or forced relocation",
  "Career transitions and meaning-making",
  "Relationship and relational challenges",
];

const orgs = [
  "UN System (UNHCR, WHO, OHCHR, WFP…)",
  "International NGOs (ICRC, MSF, IRC…)",
  "Human rights organizations",
  "Humanitarian and development sector",
  "International corporations & expat professionals",
];

export default function WhoIWorkWith() {
  return (
    <section id="who" className="py-24 bg-[#F7F3EE]">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        {/* Left */}
        <div>
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
            Who I Work With
          </p>
          <h2 className="text-4xl font-serif text-[#2C2C2C] mb-6 leading-snug">
            If you&rsquo;re carrying your own pain
            <span className="text-[#7C9A7E]"> while serving others.</span>
          </h2>
          <p className="font-sans text-[#5A5A5A] leading-relaxed mb-8">
            I specialise in supporting people working in human rights, humanitarian aid,
            and international organizations — especially those experiencing:
          </p>

          <ul className="space-y-3">
            {themes.map((t, i) => (
              <li key={i} className="flex items-start gap-3 font-sans text-[#5A5A5A] text-sm">
                <span className="mt-1 w-5 h-5 rounded-full bg-[#A8C5AA] flex items-center justify-center flex-shrink-0">
                  <svg width="10" height="10" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 10 10">
                    <path d="M2 5l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-8 font-sans text-[#5A5A5A] italic text-sm">
            You don&rsquo;t have to face it alone.
          </p>
          <a
            href="#book"
            className="mt-4 inline-block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-7 py-3.5 rounded-full text-sm transition-colors"
          >
            Book an Appointment
          </a>
        </div>

        {/* Right */}
        <div>
          <div className="bg-white rounded-3xl p-8 h-full">
            <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-6">
              Sectors I Serve
            </p>
            <div className="space-y-4">
              {orgs.map((o, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F3EE] hover:bg-[#E8F0E9] transition-colors"
                >
                  <span className="text-2xl flex-shrink-0">🌍</span>
                  <span className="font-sans text-sm text-[#2C2C2C]">{o}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 bg-[#4E6E50] rounded-2xl text-white">
              <p className="font-sans text-sm font-medium mb-1">Available worldwide · Remote sessions</p>
              <p className="font-sans text-xs text-[#C5DCC6]">
                In-person sessions in Servette, Geneva. Remote sessions worldwide via secure video call.
                Sessions in English, French, and Dutch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
