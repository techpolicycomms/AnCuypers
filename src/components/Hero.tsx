"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F7F3EE] pt-16 md:pt-20">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(168,197,170,0.25) 0%, transparent 70%)" }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-12 md:py-20">
        {/* Text */}
        <div className="animate-fade-up order-2 lg:order-1">
          <p className="font-sans text-xs sm:text-sm uppercase tracking-widest text-[#7C9A7E] mb-3 md:mb-4">
            Psychotherapy &amp; Counselling · Geneva
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#2C2C2C] leading-tight mb-5 md:mb-6">
            You carry so much
            <br />
            <span className="text-[#7C9A7E]">for others.</span>
            <br />
            Let someone carry{" "}
            <span className="italic">with you.</span>
          </h1>
          <p className="font-sans text-base md:text-lg text-[#5A5A5A] leading-relaxed mb-7 md:mb-8 max-w-lg">
            Therapy and counselling for UN, I-NGO, and international organization
            professionals navigating burnout, trauma, grief, and the invisible cost
            of justice work — in Geneva and worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#book"
              className="bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-7 py-4 rounded-full text-sm md:text-base transition-all duration-200 text-center shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#4E6E50] focus:ring-offset-2"
              aria-label="Book a free 15-minute exploratory call with An Cuypers"
            >
              Book a Free 15-Min Call
            </a>
            <a
              href="#about"
              className="border border-[#7C9A7E] text-[#4E6E50] font-sans px-7 py-4 rounded-full text-sm md:text-base hover:bg-[#7C9A7E]/10 transition-colors text-center focus:outline-none focus:ring-2 focus:ring-[#4E6E50] focus:ring-offset-2"
            >
              Learn More
            </a>
          </div>
          <div className="mt-8 md:mt-10 flex flex-wrap gap-4 md:gap-6 text-xs sm:text-sm font-sans text-[#8B8279]">
            {["M.A. Psychological Counselling", "SGfB Professional Member", "EN · FR · NL"].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#7C9A7E] inline-block flex-shrink-0" aria-hidden="true" />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Photo */}
        <div className="animate-fade-up delay-200 flex justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-[300px] sm:max-w-sm mx-auto">
            <div className="w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/an-cuypers.jpg"
                alt="An Cuypers, psychotherapist and counsellor in Geneva"
                className="w-full h-full object-cover object-center"
              />
            </div>
            {/* Quote below photo — no negative margin, never clips */}
            <div className="mt-3 mx-1 bg-white rounded-2xl shadow-md p-4">
              <p className="font-serif text-[#2C2C2C] text-sm italic leading-snug">
                &ldquo;You don&rsquo;t have to earn rest. You don&rsquo;t have to justify
                needing support.&rdquo;
              </p>
              <p className="font-sans text-[#7C9A7E] text-xs mt-2">— An Cuypers</p>
            </div>
            {/* Floating badges — desktop only to avoid overflow on phones */}
            <div className="hidden sm:block absolute -left-5 top-8 bg-white rounded-2xl shadow-md px-4 py-3 text-center">
              <p className="font-serif text-3xl text-[#7C9A7E]">15</p>
              <p className="font-sans text-xs text-[#8B8279] mt-0.5">Min free call</p>
            </div>
            <div className="hidden sm:block absolute -right-4 top-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-md px-4 py-3 text-center">
              <p className="font-sans text-xs text-[#8B8279]">Covered by</p>
              <p className="font-serif text-sm text-[#2C2C2C] font-medium mt-0.5">CIGNA · UNSMIS</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg width="24" height="24" fill="none" stroke="#7C9A7E" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
