const credentials = [
  { label: "M.A. Psychological Counselling", sub: "Webster University, Switzerland/USA" },
  { label: "Advanced LL.M. Human Rights Law", sub: "University of Nottingham, UK" },
  { label: "Law Degrees", sub: "KU Leuven, Belgium" },
  { label: "SGfB Professional Member", sub: "Swiss Counselling Association" },
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#F7F3EE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Photo + credentials */}
        <div className="flex flex-col gap-5">
          <div className="w-full max-w-md mx-auto lg:mx-0 aspect-square rounded-3xl overflow-hidden shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/an-cuypers.jpg"
              alt="An Cuypers, psychotherapist and counsellor in Geneva, seated in a warm indoor setting"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Credentials — inline on mobile instead of absolute-positioned */}
          <div className="bg-white rounded-2xl p-5 max-w-md mx-auto lg:mx-0 w-full">
            <p className="font-sans text-xs text-[#7C9A7E] uppercase tracking-wide mb-3">
              Credentials
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {credentials.map((c, i) => (
                <div key={i}>
                  <p className="font-sans text-xs font-medium text-[#2C2C2C]">{c.label}</p>
                  <p className="font-sans text-xs text-[#8B8279] mt-0.5">{c.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center">
          <p className="font-sans text-xs sm:text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
            About An
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C] mb-5 leading-snug">
            Justice, empathy, and human connection
            <span className="text-[#7C9A7E]"> — the compass I follow.</span>
          </h2>
          <div className="space-y-4 font-sans text-[#5A5A5A] text-base leading-relaxed">
            <p>
              Before becoming a mental health professional, I worked for many years as a{" "}
              <strong className="text-[#2C2C2C]">human rights lawyer</strong> in international
              organizations across Switzerland and abroad. This gave me deep insight into the
              mental and emotional toll of working for social justice.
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
            className="mt-8 self-start bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-7 py-3.5 rounded-full text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#4E6E50] focus:ring-offset-2"
          >
            Book a Free 15-Min Call
          </a>
        </div>
      </div>
    </section>
  );
}
