const checkItem = (text: string, light = false) => (
  <li key={text} className="flex items-center gap-2 font-sans text-xs">
    <span className={`w-4 h-4 rounded-full ${light ? "bg-[#7C9A7E]" : "bg-[#A8C5AA]"} flex items-center justify-center flex-shrink-0`}>
      <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 8 8">
        <path d="M1.5 4l1.5 1.5L6.5 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
    <span className={light ? "text-[#C5DCC6]" : "text-[#5A5A5A]"}>{text}</span>
  </li>
);

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <p className="font-sans text-xs sm:text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">Rates</p>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C]">Individual Session Rates</h2>
          <p className="mt-3 text-[#5A5A5A] font-sans text-sm max-w-xl mx-auto">
            Session prices can be adjusted based on individual circumstances. Please don&rsquo;t hesitate to ask.
          </p>
        </div>

        {/* Cards — stacks on mobile, row on md+ */}
        <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {/* Full Price */}
          <div className="bg-[#F7F3EE] rounded-3xl p-6 sm:p-8 text-center flex flex-col">
            <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Full Price</p>
            <div className="mb-1">
              <span className="font-sans text-sm text-[#8B8279]">CHF </span>
              <span className="font-serif text-5xl text-[#2C2C2C]">150</span>
            </div>
            <p className="font-sans text-sm text-[#5A5A5A] mb-5">50-minute session</p>
            <ul className="text-left space-y-2 mb-6 flex-1">
              {["Online or in-person", "Geneva or remote", "EN · FR · NL"].map((f) => checkItem(f))}
            </ul>
            <a href="#book" className="block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans text-sm px-6 py-3 rounded-full transition-colors mt-auto">Book Here</a>
          </div>

          {/* Discounted — featured */}
          <div className="bg-[#4E6E50] rounded-3xl p-6 sm:p-8 text-center text-white relative overflow-hidden flex flex-col order-first sm:order-none">
            <div className="absolute top-0 right-0 bg-[#C17A5A] text-white text-xs font-sans px-3 py-1 rounded-bl-xl">Popular</div>
            <p className="font-sans text-xs uppercase tracking-widest text-[#A8C5AA] mb-4">Discounted</p>
            <div className="mb-1">
              <span className="font-sans text-sm text-[#A8C5AA]">CHF </span>
              <span className="font-serif text-5xl text-white">135</span>
            </div>
            <p className="font-sans text-sm text-[#C5DCC6] mb-1">50-minute session</p>
            <p className="font-sans text-xs text-[#A8C5AA] mb-5">CHF 405 for 3 sessions</p>
            <ul className="text-left space-y-2 mb-6 flex-1">
              {["Same as full-price session", "Adjusted for circumstances", "Bundle of 3 available"].map((f) => checkItem(f, true))}
            </ul>
            <a href="#contact" className="block bg-white text-[#4E6E50] hover:bg-[#F7F3EE] font-sans text-sm px-6 py-3 rounded-full transition-colors mt-auto">Get in Touch</a>
          </div>

          {/* Free Call */}
          <div className="border-2 border-[#A8C5AA] rounded-3xl p-6 sm:p-8 text-center flex flex-col">
            <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Exploratory</p>
            <div className="mb-1">
              <span className="font-serif text-5xl text-[#7C9A7E]">Free</span>
            </div>
            <p className="font-sans text-sm text-[#5A5A5A] mb-5">15-minute call</p>
            <ul className="text-left space-y-2 mb-6 flex-1">
              {["No commitment", "Find out if we're a fit", "Ask any question"].map((f) => checkItem(f))}
            </ul>
            <a href="#book" className="block border border-[#7C9A7E] text-[#4E6E50] hover:bg-[#7C9A7E]/10 font-sans text-sm px-6 py-3 rounded-full transition-colors mt-auto">Book Free Call</a>
          </div>
        </div>

        <div className="mt-10 max-w-2xl mx-auto text-center">
          <p className="font-sans text-sm text-[#8B8279]">
            Swiss health insurance doesn&rsquo;t currently reimburse counselling, but{" "}
            <strong className="text-[#2C2C2C]">UNSMIS and Cigna</strong> do cover costs.
          </p>
        </div>
      </div>
    </section>
  );
}
