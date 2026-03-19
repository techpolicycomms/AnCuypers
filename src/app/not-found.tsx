import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F7F3EE] font-sans flex items-center justify-center px-5">
      <div className="text-center max-w-md">
        <p className="font-serif text-8xl text-[#E0D8CE] mb-4">404</p>
        <h1 className="font-serif text-2xl text-[#2C2C2C] mb-3">Page not found</h1>
        <p className="text-sm text-[#5A5A5A] mb-8 leading-relaxed">
          The page you were looking for doesn't exist, or may have been moved. Try one of the links below.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans px-6 py-3 rounded-full text-sm transition-colors">
            Home
          </Link>
          <Link href="/services" className="bg-white hover:bg-[#E8F0E9] text-[#4E6E50] font-sans px-6 py-3 rounded-full text-sm transition-colors border border-[#E0D8CE]">
            Services
          </Link>
          <Link href="/blog" className="bg-white hover:bg-[#E8F0E9] text-[#4E6E50] font-sans px-6 py-3 rounded-full text-sm transition-colors border border-[#E0D8CE]">
            Articles
          </Link>
          <Link href="/contact" className="bg-white hover:bg-[#E8F0E9] text-[#4E6E50] font-sans px-6 py-3 rounded-full text-sm transition-colors border border-[#E0D8CE]">
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
