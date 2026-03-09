const testimonials = [
  {
    quote: "For the first time in years, I felt like someone actually understood the specific weight of what I do. An didn't need me to explain why humanitarian work is hard — she just got it.",
    author: "Former field coordinator, UNHCR",
    lang: "Session in English",
  },
  {
    quote: "Je suis venu épuisé et profondément désabusé. Après plusieurs mois de travail avec An, j'ai retrouvé une clarté que je ne pensais plus possible.",
    author: "Conseiller juridique, organisation internationale",
    lang: "Session en français",
  },
  {
    quote: "An helped me understand that leaving the sector wasn't failure — it was an act of self-preservation. That reframe changed everything.",
    author: "Former human rights officer, UN",
    lang: "Session in English",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-[#2C2C2C]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-14">
          <p className="font-sans text-xs sm:text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">What Clients Say</p>
          <h2 className="text-3xl sm:text-4xl font-serif text-white">You are not alone in this.</h2>
        </div>
        {/* Horizontal scroll on mobile, 3-col on desktop */}
        <div className="flex gap-5 overflow-x-auto pb-4 md:pb-0 md:grid md:grid-cols-3 snap-x snap-mandatory md:overflow-visible">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="bg-[#3C3C3C] rounded-3xl p-6 sm:p-8 flex flex-col flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-auto snap-start"
            >
              <span className="font-serif text-5xl text-[#7C9A7E] leading-none mb-3 block" aria-hidden="true">&ldquo;</span>
              <blockquote className="font-serif text-white text-sm sm:text-base leading-relaxed flex-1 italic">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 pt-5 border-t border-[#4C4C4C]">
                <p className="font-sans text-sm text-[#A0A0A0]">{t.author}</p>
                <p className="font-sans text-xs text-[#7C9A7E] mt-1">{t.lang}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="text-center mt-6 font-sans text-xs text-[#5A5A5A]">
          Testimonials are anonymised and shared with client permission.
        </p>
      </div>
    </section>
  );
}
