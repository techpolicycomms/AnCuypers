export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">Rates</p>
          <h2 className="text-4xl font-serif text-[#2C2C2C]">Individual Session Rates</h2>
          <p className="mt-4 text-[#5A5A5A] font-sans max-w-xl mx-auto">
            Session prices can be adjusted based on individual circumstances. Please don&rsquo;t
            hesitate to ask — I want support to be accessible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Full Price */}
          <div className="bg-[#F7F3EE] rounded-3xl p-8 text-center">
            <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Full Price</p>
            <div className="mb-2">
              <span className="font-sans text-sm text-[#8B8279]">CHF</span>
              <span className="font-serif text-5xl text-[#2C2C2C] mx-1">150</span>
            </div>
            <p className="font-sans text-sm text-[#5A5A5A] mb-6">50-minute session</p>
            <ul className="text-left space-y-2 mb-6">
              {["Online or in-person", "In Geneva or remote", "EN · FR · NL"].map((f, i) => (
                <li key={i} className="flex items-center gap-2 font-sans text-xs text-[#5A5A5A]">
                  <span className="w-4 h-4 rounded-full bg-[#7C9A7E] flex items-center justify-center flex-shrink-0">
                    <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 8 8">
                      <path d="M1.5 4l1.5 1.5L6.5 2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#book"
              className="block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans text-sm px-6 py-3 rounded-full transition-colors"
            >
              Book Here
            </a>
          </div>

          {/* Discounted */}
          <div className="bg-[#4E6E50] rounded-3xl p-8 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#C17A5A] text-white text-xs font-sans px-3 py-1 rounded-bl-xl">
              Popular
            </div>
            <p className="font-sans text-xs uppercase tracking-widest text-[#A8C5AA] mb-4">Discounted</p>
            <div className="mb-2">
              <span className="font-sans text-sm text-[#A8C5AA]">CHF</span>
              <span className="font-serif text-5xl text-white mx-1">135</span>
            </div>
            <p className="font-sans text-sm text-[#C5DCC6] mb-1">50-minute session</p>
            <p className="font-sans text-xs text-[#A8C5AA] mb-6">CHF 405 for 3 sessions</p>
            <ul className="text-left space-y-2 mb-6">
              {["Same as full-price session", "Adjusted for circumstances", "Bundle of 3 available"].map((f, i) => (
                <li key={i} className="flex items-center gap-2 font-sans text-xs text-[#C5DCC6]">
                  <span className="w-4 h-4 rounded-full bg-[#7C9A7E] flex items-center justify-center flex-shrink-0">
                    <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 8 8">
                      <path d="M1.5 4l1.5 1.5L6.5 2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="block bg-white text-[#4E6E50] hover:bg-[#F7F3EE] font-sans text-sm px-6 py-3 rounded-full transition-colors"
            >
              Get in Touch
            </a>
          </div>

          {/* Free Call */}
          <div className="border-2 border-[#A8C5AA] rounded-3xl p-8 text-center">
            <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Exploratory</p>
            <div className="mb-2">
              <span className="font-serif text-5xl text-[#7C9A7E]">Free</span>
            </div>
            <p className="font-sans text-sm text-[#5A5A5A] mb-6">15-minute call</p>
            <ul className="text-left space-y-2 mb-6">
              {["No commitment", "Find out if we're a fit", "Ask any question"].map((f, i) => (
                <li key={i} className="flex items-center gap-2 font-sans text-xs text-[#5A5A5A]">
                  <span className="w-4 h-4 rounded-full bg-[#A8C5AA] flex items-center justify-center flex-shrink-0">
                    <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 8 8">
                      <path d="M1.5 4l1.5 1.5L6.5 2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#book"
              className="block border border-[#7C9A7E] text-[#4E6E50] hover:bg-[#7C9A7E]/10 font-sans text-sm px-6 py-3 rounded-full transition-colors"
            >
              Book Free Call
            </a>
          </div>
        </div>

        {/* Insurance note */}
        <div className="mt-12 max-w-2xl mx-auto text-center">
          <p className="font-sans text-sm text-[#8B8279]">
            Swiss health insurance doesn&rsquo;t currently reimburse counselling, but{" "}
            <strong className="text-[#2C2C2C]">UNSMIS and Cigna</strong> do cover costs.
            Please check with your provider directly.
          </p>
        </div>
      </div>
    </section>
  );
}
