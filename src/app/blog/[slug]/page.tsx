import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts, getPostBySlug } from "@/lib/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `https://ancuypers.com/blog/${slug}`,
      publishedTime: post.date,
      authors: ["An Cuypers"],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "An Cuypers",
      url: "https://ancuypers.com",
    },
    publisher: {
      "@type": "Organization",
      name: "An Cuypers Counselling & Psychotherapy",
      url: "https://ancuypers.com",
    },
    keywords: post.tags.join(", "),
    url: `https://ancuypers.com/blog/${slug}`,
  };

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#F7F3EE] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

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

      <article className="max-w-2xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-[#8B8279]">
            <li><Link href="/" className="hover:text-[#2C2C2C]">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link href="/blog" className="hover:text-[#2C2C2C]">Articles</Link></li>
            <li aria-hidden="true">›</li>
            <li className="text-[#2C2C2C] truncate max-w-[160px]">{post.title}</li>
          </ol>
        </nav>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs bg-[#E8F0E9] text-[#4E6E50] px-2.5 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="font-serif text-3xl sm:text-4xl text-[#2C2C2C] mb-4 leading-tight">{post.title}</h1>
        <p className="text-[#5A5A5A] text-lg mb-6 leading-relaxed">{post.description}</p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-[#8B8279] mb-10 pb-8 border-b border-[#E0D8CE]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#A8C5AA] flex items-center justify-center text-white text-xs">
              A
            </div>
            <span>An Cuypers</span>
          </div>
          <span>·</span>
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          <span>·</span>
          <span>{post.readingTime} min read</span>
        </div>

        {/* Body */}
        <div
          className="blog-body"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Author bio */}
        <div className="mt-14 bg-[#E8F0E9] rounded-3xl p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#A8C5AA] flex items-center justify-center text-white text-lg flex-shrink-0">
              A
            </div>
            <div>
              <p className="font-serif text-[#2C2C2C] mb-1">An Cuypers</p>
              <p className="text-xs text-[#5A5A5A] leading-relaxed mb-3">
                Counsellor & psychotherapist specialising in burnout, compassion fatigue, and trauma for UN and
                humanitarian professionals. Former human rights lawyer at OHCHR. Based in Geneva, working worldwide.
              </p>
              <Link href="/#book" className="text-xs text-[#4E6E50] hover:underline font-medium">
                Book a free 15-minute call →
              </Link>
            </div>
          </div>
        </div>

        {/* More articles */}
        {otherPosts.length > 0 && (
          <div className="mt-12">
            <p className="text-xs uppercase tracking-widest text-[#8B8279] mb-5">More articles</p>
            <div className="space-y-4">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="block bg-white rounded-2xl p-5 hover:shadow-md transition-all group"
                >
                  <p className="font-serif text-[#2C2C2C] mb-1 group-hover:text-[#4E6E50] transition-colors">
                    {p.title}
                  </p>
                  <p className="text-xs text-[#8B8279]">{p.readingTime} min read</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <footer className="border-t border-[#E0D8CE] py-8 text-center">
        <p className="text-xs text-[#8B8279]">
          © {new Date().getFullYear()} An Cuypers Counselling & Psychotherapy · Geneva ·{" "}
          <Link href="/" className="hover:text-[#2C2C2C] transition-colors">Home</Link>
        </p>
      </footer>
    </main>
  );
}
