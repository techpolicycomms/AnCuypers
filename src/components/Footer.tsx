export default function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-[#A0A0A0] py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <p className="font-serif text-white text-xl mb-3">An Cuypers</p>
          <p className="font-sans text-sm leading-relaxed mb-5">
            Counselling &amp; Psychotherapy for UN, I-NGO, and international professionals.
            Geneva &amp; remote worldwide.
          </p>
          {/* Social links */}
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/thehumanrightstherapist"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-[#3C3C3C] hover:bg-[#7C9A7E] flex items-center justify-center transition-colors"
              aria-label="Follow An Cuypers on Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Navigate</p>
          <ul className="space-y-2 font-sans text-sm">
            {[
              { href: "#services", label: "Services" },
              { href: "#about", label: "About" },
              { href: "#approach", label: "Approach" },
              { href: "#pricing", label: "Rates" },
              { href: "#book", label: "Book" },
              { href: "#faq", label: "FAQ" },
              { href: "#contact", label: "Contact" },
            ].map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="hover:text-white transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Content</p>
          <ul className="space-y-2 font-sans text-sm">
            <li>
              <a
                href="https://www.instagram.com/thehumanrightstherapist"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram →
              </a>
            </li>
            <li>
              <a href="#podcast" className="hover:text-white transition-colors">
                Podcast
              </a>
            </li>
            <li>
              <a href="#instagram" className="hover:text-white transition-colors">
                Reflections
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-[#7C9A7E] mb-4">Practice</p>
          <ul className="space-y-2 font-sans text-sm">
            <li>Servette – Genève, Switzerland</li>
            <li>Remote sessions worldwide</li>
            <li>English · French · Dutch</li>
            <li>SGfB Professional Member</li>
            <li className="pt-2">
              <a href="#book" className="text-[#7C9A7E] hover:text-white transition-colors font-medium">
                Book free 15-min call →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t border-[#3C3C3C] flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© {new Date().getFullYear()} An Cuypers. All rights reserved.</p>
        <p>Confidentiality is at the heart of this practice.</p>
      </div>
    </footer>
  );
}
