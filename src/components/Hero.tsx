"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F7F3EE] pt-20">
      {/* Soft organic background shape */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(168,197,170,0.25) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center py-24">
        {/* Text */}
        <div className="animate-fade-up">
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-4">
            Psychotherapy &amp; Counselling · Geneva
          </p>
          <h1 className="text-5xl md:text-6xl font-serif text-[#2C2C2C] leading-tight mb-6">
            You carry so much
            <br />
            <span className="text-[#7C9A7E]">for others.</span>
            <br />
            Let someone carry{" "}
            <span className="italic">with you.</span>
          </h1>
          <p className="font-sans text-lg text-[#5A5A5A] leading-relaxed mb-8 max-w-lg">
            Therapy and counselling for UN, I-NGO, and international organization
            professionals navigating burnout, trauma, grief, and the invisible cost
            of justice work — in Geneva and worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#book"
              className="bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-8 py-4 rounded-full text-base transition-all duration-200 text-center shadow-sm hover:shadow-md"
            >
              Book a Free 15-Min Call
            </a>
            <a
              href="#about"
              className="border border-[#7C9A7E] text-[#4E6E50] font-sans px-8 py-4 rounded-full text-base hover:bg-[#7C9A7E]/10 transition-colors text-center"
            >
              Learn More
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex flex-wrap gap-6 text-sm font-sans text-[#8B8279]">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#7C9A7E] inline-block" />
              M.A. Psychological Counselling
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#7C9A7E] inline-block" />
              SGfB Professional Member
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#7C9A7E] inline-block" />
              EN · FR · NL
            </span>
          </div>
        </div>

        {/* Visual card */}
        <div className="animate-fade-up delay-200 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm">
            {/* Main image placeholder – replace src with real photo */}
            <div
              className="w-full aspect-[3/4] rounded-3xl bg-gradient-to-br from-[#A8C5AA] via-[#7C9A7E] to-[#4E6E50] flex items-end p-6"
              role="img"
              aria-label="An Cuypers – counsellor and psychotherapist in Geneva"
            >
              <div className="bg-white/90 rounded-2xl p-4 w-full">
                <p className="font-serif text-[#2C2C2C] text-base italic leading-snug">
                  &ldquo;You don&rsquo;t have to earn rest. You don&rsquo;t have to justify
                  needing support.&rdquo;
                </p>
                <p className="font-sans text-[#7C9A7E] text-sm mt-2">— An Cuypers</p>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="absolute -left-6 top-8 bg-white rounded-2xl shadow-md px-4 py-3 text-center">
              <p className="font-serif text-3xl text-[#7C9A7E]">15</p>
              <p className="font-sans text-xs text-[#8B8279] mt-0.5">Min free call</p>
            </div>
            <div className="absolute -right-4 bottom-16 bg-white rounded-2xl shadow-md px-4 py-3 text-center">
              <p className="font-sans text-xs text-[#8B8279]">Covered by</p>
              <p className="font-serif text-sm text-[#2C2C2C] font-medium mt-0.5">CIGNA · UNSMIS</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg width="24" height="24" fill="none" stroke="#7C9A7E" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
