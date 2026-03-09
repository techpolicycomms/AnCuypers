/**
 * Testimonials — replace with real anonymised client quotes.
 * In therapy contexts, use only anonymised/composite accounts with client consent.
 */
const testimonials = [
  {
    quote:
      "For the first time in years, I felt like someone actually understood the specific weight of what I do. An didn't need me to explain why humanitarian work is hard — she just got it.",
    author: "Former field coordinator, UNHCR",
    lang: "Session in English",
  },
  {
    quote:
      "Je suis venu épuisé et profondément désabusé. Après plusieurs mois de travail avec An, j'ai retrouvé une clarté que je ne pensais plus possible.",
    author: "Conseiller juridique, organisation internationale",
    lang: "Session en français",
  },
  {
    quote:
      "An helped me understand that leaving the sector wasn't failure — it was an act of self-preservation. That reframe changed everything.",
    author: "Former human rights officer, UN",
    lang: "Session in English",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#2C2C2C]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
            What Clients Say
          </p>
          <h2 className="text-4xl font-serif text-white">
            You are not alone in this.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="bg-[#3C3C3C] rounded-3xl p-8 flex flex-col"
            >
              {/* Large quote mark */}
              <span className="font-serif text-6xl text-[#7C9A7E] leading-none mb-4 block" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="font-serif text-white text-base leading-relaxed flex-1 italic">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-[#4C4C4C]">
                <p className="font-sans text-sm text-[#A0A0A0]">{t.author}</p>
                <p className="font-sans text-xs text-[#7C9A7E] mt-1">{t.lang}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="text-center mt-10 font-sans text-xs text-[#5A5A5A]">
          Testimonials are anonymised and shared with client permission. Details changed to protect confidentiality.
        </p>
      </div>
    </section>
  );
}
