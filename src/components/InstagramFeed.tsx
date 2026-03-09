"use client";

import { useEffect, useRef } from "react";

/**
 * Instagram post shortcodes — to update:
 * 1. Go to https://www.instagram.com/thehumanrightstherapist/
 * 2. Click any post → the URL is instagram.com/p/SHORTCODE/
 * 3. Paste the shortcode into the array below
 */
const POST_SHORTCODES: string[] = [
  // Add your real post shortcodes here, e.g.:
  // "C1234567890",
  // "C0987654321",
  // Replace these placeholders once you have the real ones from @thehumanrightstherapist
];

// Fallback preview cards when no shortcodes are configured
const PREVIEW_CARDS = [
  {
    emoji: "🌿",
    caption: "The invisible weight of caring for others — you're allowed to put it down.",
    date: "Mar 2026",
  },
  {
    emoji: "💙",
    caption: "Burnout is not a personal failure. It's what happens when the system takes more than it gives back.",
    date: "Feb 2026",
  },
  {
    emoji: "🌍",
    caption: "Humanitarian work is meaningful. It can also break your heart. Both things are true.",
    date: "Feb 2026",
  },
  {
    emoji: "🤍",
    caption: "Compassion fatigue isn't a sign you care too much. It's a sign you've been giving without receiving.",
    date: "Jan 2026",
  },
  {
    emoji: "🌱",
    caption: "Therapy is not about fixing what's broken. It's about understanding what hurts — and why.",
    date: "Jan 2026",
  },
  {
    emoji: "☕",
    caption: "You don't have to be in crisis to deserve support. Struggling quietly still counts.",
    date: "Dec 2025",
  },
];

function InstagramEmbed({ shortcode }: { shortcode: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Instagram embed script once
    if (!(window as any).instgrm) {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => (window as any).instgrm?.Embeds?.process();
      document.body.appendChild(script);
    } else {
      (window as any).instgrm?.Embeds?.process();
    }
  }, [shortcode]);

  return (
    <div ref={ref} className="rounded-2xl overflow-hidden">
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={`https://www.instagram.com/p/${shortcode}/`}
        data-instgrm-version="14"
        style={{ maxWidth: "100%", minWidth: 0, width: "100%" }}
      />
    </div>
  );
}

export default function InstagramFeed() {
  const hasPosts = POST_SHORTCODES.length > 0;

  return (
    <section id="instagram" className="py-24 bg-[#F7F3EE]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
              @thehumanrightstherapist
            </p>
            <h2 className="text-4xl font-serif text-[#2C2C2C]">
              Thoughts from the practice
            </h2>
            <p className="mt-3 font-sans text-[#5A5A5A] text-sm max-w-lg">
              Reflections on mental health, justice work, and what it means to carry
              difficult things — follow along on Instagram.
            </p>
          </div>
          <a
            href="https://www.instagram.com/thehumanrightstherapist"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gradient-to-r from-[#C17A5A] via-[#9B59B6] to-[#3498DB] text-white font-sans text-sm px-5 py-3 rounded-full hover:opacity-90 transition-opacity flex-shrink-0"
            aria-label="Follow An Cuypers on Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Follow on Instagram
          </a>
        </div>

        {hasPosts ? (
          /* Real embedded posts */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {POST_SHORTCODES.map((code) => (
              <InstagramEmbed key={code} shortcode={code} />
            ))}
          </div>
        ) : (
          /* Preview cards — shown until real shortcodes are added */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PREVIEW_CARDS.map((card, i) => (
              <a
                key={i}
                href="https://www.instagram.com/thehumanrightstherapist"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-3xl p-6 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                aria-label={`View Instagram post: ${card.caption}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-[#A8C5AA] flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/an-cuypers.jpg"
                      alt=""
                      className="w-full h-full object-cover object-top"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="font-sans text-xs font-medium text-[#2C2C2C]">thehumanrightstherapist</p>
                    <p className="font-sans text-xs text-[#8B8279]">{card.date}</p>
                  </div>
                  <svg
                    className="ml-auto text-[#C17A5A] opacity-70"
                    width="18" height="18" viewBox="0 0 24 24" fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <p className="font-serif text-[#2C2C2C] text-base leading-relaxed mb-3 italic">
                  &ldquo;{card.caption}&rdquo;
                </p>
                <p className="font-sans text-xs text-[#7C9A7E] group-hover:underline">
                  View on Instagram →
                </p>
              </a>
            ))}
          </div>
        )}

        <p className="text-center mt-8 font-sans text-xs text-[#8B8279]">
          To show real posts:{" "}
          <span className="text-[#5A5A5A]">
            add post shortcodes to <code className="bg-white px-1 rounded">InstagramFeed.tsx</code> →{" "}
            <code className="bg-white px-1 rounded">POST_SHORTCODES</code>
          </span>
        </p>
      </div>
    </section>
  );
}
