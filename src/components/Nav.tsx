"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#F7F3EE]/95 backdrop-blur shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#top" className="text-xl font-serif text-[#2C2C2C] tracking-wide">
          An Cuypers
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-sans text-[#5A5A5A]">
          <a href="#services" className="hover:text-[#4E6E50] transition-colors">Services</a>
          <a href="#about" className="hover:text-[#4E6E50] transition-colors">About</a>
          <a href="#approach" className="hover:text-[#4E6E50] transition-colors">Approach</a>
          <a href="#pricing" className="hover:text-[#4E6E50] transition-colors">Rates</a>
          <Link href="/admin" className="hover:text-[#4E6E50] transition-colors">Admin</Link>
          <a
            href="#book"
            className="bg-[#7C9A7E] text-white px-5 py-2 rounded-full text-sm hover:bg-[#4E6E50] transition-colors"
          >
            Book Free Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#2C2C2C]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F7F3EE] border-t border-[#E0D8CE] px-6 py-4 flex flex-col gap-4 text-sm font-sans">
          {["#services", "#about", "#approach", "#pricing", "#book"].map((href, i) => (
            <a
              key={i}
              href={href}
              className="text-[#5A5A5A] hover:text-[#4E6E50]"
              onClick={() => setMenuOpen(false)}
            >
              {href.replace("#", "").charAt(0).toUpperCase() + href.slice(2)}
            </a>
          ))}
          <Link href="/admin" className="text-[#5A5A5A] hover:text-[#4E6E50]" onClick={() => setMenuOpen(false)}>
            Admin
          </Link>
        </div>
      )}
    </header>
  );
}
