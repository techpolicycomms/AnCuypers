const pillars = [
  {
    num: "01",
    title: "Trauma-Informed",
    body: "Every session begins with safety and respect for your nervous system. We move at your pace, never pushing you beyond what you can hold.",
  },
  {
    num: "02",
    title: "Integrative",
    body: "I draw from systemic and existential therapy, and adapt my methods to you — not the other way around. Your story is unique; your therapy should be too.",
  },
  {
    num: "03",
    title: "Collaborative",
    body: "You are the expert on your own life. I bring my expertise; you bring yours. Together we make space for your complexity, your values, and your pace.",
  },
  {
    num: "04",
    title: "Compassionate",
    body: "This is a space without judgement. You are seen here — not just as a professional with a mission, but as a full human being with your own needs.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
            My Approach
          </p>
          <h2 className="text-4xl font-serif text-[#2C2C2C] mb-4">
            A space to slow down and take stock.
          </h2>
          <p className="font-sans text-[#5A5A5A] text-lg leading-relaxed">
            Counselling is where we make room for what hurts, what matters, and what&rsquo;s
            possible — at a pace that honours you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="border border-[#E0D8CE] rounded-3xl p-8 hover:border-[#A8C5AA] transition-colors group"
            >
              <span className="font-sans text-5xl font-light text-[#E0D8CE] group-hover:text-[#A8C5AA] transition-colors block mb-4">
                {p.num}
              </span>
              <h3 className="font-serif text-xl text-[#2C2C2C] mb-3">{p.title}</h3>
              <p className="font-sans text-[#5A5A5A] text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
