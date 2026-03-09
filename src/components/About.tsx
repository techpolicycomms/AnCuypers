const credentials = [
  { label: "M.A. Psychological Counselling", sub: "Webster University, Switzerland/USA" },
  { label: "Advanced LL.M. Human Rights Law", sub: "University of Nottingham, UK" },
  { label: "Law Degrees", sub: "KU Leuven, Belgium" },
  { label: "SGfB Professional Member", sub: "Swiss Counselling Association" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F7F3EE]">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Visual */}
        <div className="relative">
          <div className="w-full max-w-md mx-auto lg:mx-0 aspect-square rounded-3xl bg-gradient-to-br from-[#E8F0E9] to-[#A8C5AA] flex items-center justify-center">
            {/* Replace with <Image src="/an-cuypers.jpg" ... /> */}
            <div className="text-center px-8">
              <div className="w-20 h-20 rounded-full bg-[#7C9A7E] mx-auto mb-4 flex items-center justify-center text-3xl">
                🌿
              </div>
              <p className="font-serif text-[#2C2C2C] italic text-sm">
                Photo of An Cuypers
              </p>
            </div>
          </div>

          {/* Credentials card */}
          <div className="absolute -right-4 bottom-8 bg-white rounded-2xl shadow-lg p-5 max-w-[220px]">
            <p className="font-sans text-xs text-[#7C9A7E] uppercase tracking-wide mb-3">
              Credentials
            </p>
            {credentials.map((c, i) => (
              <div key={i} className="mb-2 last:mb-0">
                <p className="font-sans text-xs font-medium text-[#2C2C2C]">{c.label}</p>
                <p className="font-sans text-xs text-[#8B8279]">{c.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
            About An
          </p>
          <h2 className="text-4xl font-serif text-[#2C2C2C] mb-6 leading-snug">
            Justice, empathy, and human connection
            <span className="text-[#7C9A7E]"> — the compass I follow.</span>
          </h2>

          <div className="space-y-4 font-sans text-[#5A5A5A] text-base leading-relaxed">
            <p>
              Before becoming a mental health professional, I worked for many years as a{" "}
              <strong className="text-[#2C2C2C]">human rights lawyer</strong> in international
              organizations across Switzerland and abroad. This gave me deep insight into the
              mental and emotional toll of working for social justice — from the intensity of the
              work itself to the quiet, often unseen costs it has on those who dedicate their
              lives to it.
            </p>
            <p>
              Today, I bring that <strong className="text-[#2C2C2C]">lived experience</strong> into
              the therapy room. I understand the culture, the pressures, the mission-driven identity,
              and the specific grief that comes when the work starts to cost too much.
            </p>
            <p>
              I offer trauma-informed, compassionate support in{" "}
              <strong className="text-[#2C2C2C]">English, French, and Dutch</strong>. I also
              speak German and understand Spanish.
            </p>
          </div>

          <a
            href="#book"
            className="mt-8 inline-block bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-7 py-3.5 rounded-full text-sm transition-colors"
          >
            Book a Free 15-Min Call
          </a>
        </div>
      </div>
    </section>
  );
}
