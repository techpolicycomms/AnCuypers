export default function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-[#A0A0A0] py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <p className="font-serif text-white text-xl mb-3">An Cuypers</p>
          <p className="font-sans text-sm leading-relaxed">
            Counselling &amp; Psychotherapy for UN, I-NGO, and international professionals.
            Geneva &amp; remote worldwide.
          </p>
        </div>
        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Navigate</p>
          <ul className="space-y-2 font-sans text-sm">
            {["#services", "#about", "#approach", "#pricing", "#book", "#contact"].map((href) => (
              <li key={href}>
                <a href={href} className="hover:text-white transition-colors">
                  {href.replace("#", "").charAt(0).toUpperCase() + href.slice(2)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Details</p>
          <ul className="space-y-2 font-sans text-sm">
            <li>Servette – Genève, Switzerland</li>
            <li>Remote sessions worldwide</li>
            <li>English · French · Dutch</li>
            <li>SGfB Professional Member</li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t border-[#3C3C3C] flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans text-xs">
          © {new Date().getFullYear()} An Cuypers. All rights reserved.
        </p>
        <p className="font-sans text-xs">
          Confidentiality is at the heart of this practice.
        </p>
      </div>
    </footer>
  );
}
