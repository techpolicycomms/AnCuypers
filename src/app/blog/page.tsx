import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Articles – Mental Health, Burnout & Compassion Fatigue",
  description:
    "Evidence-informed articles on burnout, compassion fatigue, vicarious trauma, and mental health for humanitarian and international organisation professionals.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Articles | An Cuypers – Mental Health for Humanitarian Professionals",
    description:
      "Evidence-informed writing on burnout, compassion fatigue, and wellbeing for UN, NGO, and humanitarian professionals.",
    url: "https://ancuypers.com/blog",
  },
};

export default function BlogPage() {
  const sorted = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="min-h-screen bg-[#F7F3EE] font-sans">
      <nav className="bg-white border-b border-[#E0D8CE] px-5 sm:px-8 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-lg text-[#2C2C2C] hover:text-[#4E6E50] transition-colors">
            An Cuypers
          </Link>
          <Link href="/#book" className="bg-[#7C9A7E] hover:bg-[#4E6E50] text-white text-sm px-5 py-2.5 rounded-full transition-colors">
            Book free call
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-widest text-[#7C9A7E] mb-3">Writing & resources</p>
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] mb-5">Articles</h1>
          <p className="text-[#5A5A5A] leading-relaxed">
            Evidence-informed writing on burnout, compassion fatigue, trauma, and the psychological realities of
            humanitarian and international work. For the people who give a lot of themselves to the world.
          </p>
        </div>

        <div className="space-y-6">
          {sorted.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs bg-[#E8F0E9] text-[#4E6E50] px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="font-serif text-xl text-[#2C2C2C] mb-2 group-hover:text-[#4E6E50] transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-[#5A5A5A] leading-relaxed mb-4">{post.description}</p>
              <div className="flex items-center gap-4 text-xs text-[#8B8279]">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                <span>·</span>
                <span>{post.readingTime} min read</span>
                <span className="ml-auto text-[#7C9A7E] group-hover:underline">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <footer className="border-t border-[#E0D8CE] py-8 text-center">
        <p className="text-xs text-[#8B8279]">
          © {new Date().getFullYear()} An Cuypers Counselling & Psychotherapy · Geneva ·{" "}
          <Link href="/" className="hover:text-[#2C2C2C] transition-colors">Home</Link>
        </p>
      </footer>
    </main>
  );
}
