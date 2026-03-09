"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#approach", label: "Approach" },
  { href: "#pricing", label: "Rates" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on any navigation (hash change)
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[#F7F3EE]/95 backdrop-blur shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-6 py-4 flex items-center justify-between">
        <a href="#top" className="text-lg sm:text-xl font-serif text-[#2C2C2C] tracking-wide">
          An Cuypers
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-sans text-[#5A5A5A]">
          {links.map(({ href, label }) => (
            <a key={href} href={href} className="hover:text-[#4E6E50] transition-colors">
              {label}
            </a>
          ))}
          <Link href="/admin" className="hover:text-[#4E6E50] transition-colors">Admin</Link>
          <a
            href="#book"
            className="bg-[#7C9A7E] text-white px-5 py-2 rounded-full text-sm hover:bg-[#4E6E50] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4E6E50] focus:ring-offset-2"
          >
            Book Free Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 -mr-2 text-[#2C2C2C] rounded-lg hover:bg-[#E0D8CE]/50 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu — full-width slide-down */}
      {menuOpen && (
        <div className="md:hidden bg-[#F7F3EE] border-t border-[#E0D8CE] px-5 pt-3 pb-5 flex flex-col gap-1">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-[#5A5A5A] hover:text-[#4E6E50] font-sans text-base py-2.5 border-b border-[#E0D8CE] last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <Link
            href="/admin"
            className="text-[#5A5A5A] hover:text-[#4E6E50] font-sans text-base py-2.5 border-b border-[#E0D8CE]"
            onClick={() => setMenuOpen(false)}
          >
            Admin
          </Link>
          {/* Prominent CTA in mobile menu */}
          <a
            href="#book"
            className="mt-3 bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans text-sm px-6 py-3.5 rounded-full text-center transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Book Free 15-Min Call
          </a>
        </div>
      )}
    </header>
  );
}
