"use client";

/**
 * Podcast RSS Feed Section
 *
 * To add/update episodes: edit the EPISODES array below.
 * To pull dynamically from an RSS feed, replace with a fetch to your RSS URL
 * and parse the XML server-side (see /api/podcasts for a dynamic version).
 *
 * Recommended free RSS hosts: Anchor.fm (Spotify for Podcasters), Buzzsprout
 */
const EPISODES = [
  {
    title: "What Burnout Really Feels Like — and Why It's Not Weakness",
    description:
      "Burnout is often misunderstood as laziness or weakness. In this episode, we explore the neuroscience of chronic stress and why humanitarian workers are especially vulnerable.",
    duration: "32 min",
    date: "Mar 2026",
    url: "#", // Replace with real episode URL
    platform: "spotify",
  },
  {
    title: "Compassion Fatigue: When Caring Becomes Costly",
    description:
      "If you feel emotionally numb, irritable, or disconnected from work you used to love — this episode is for you. We explore what compassion fatigue is, and what to do about it.",
    duration: "28 min",
    date: "Feb 2026",
    url: "#",
    platform: "spotify",
  },
  {
    title: "The Hidden Grief of Leaving the Sector",
    description:
      "Many people who leave humanitarian or human rights work describe a grief that's hard to explain to others. This conversation explores that complicated loss with compassion.",
    duration: "41 min",
    date: "Feb 2026",
    url: "#",
    platform: "spotify",
  },
  {
    title: "Supporting Yourself After a Field Deployment",
    description:
      "The return from the field — whether from a conflict zone, refugee crisis, or development posting — is rarely straightforward. Here's how to give yourself the transition you deserve.",
    duration: "35 min",
    date: "Jan 2026",
    url: "#",
    platform: "apple",
  },
];

const platformIcons: Record<string, React.ReactNode> = {
  spotify: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  ),
  apple: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  ),
};

export default function PodcastFeed() {
  return (
    <section id="podcast" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
              Podcast
            </p>
            <h2 className="text-4xl font-serif text-[#2C2C2C]">
              The Human Rights Therapist
            </h2>
            <p className="mt-3 font-sans text-[#5A5A5A] text-sm max-w-lg">
              Conversations about mental health, justice work, and the human cost of
              caring — for those who give a lot of themselves to the world.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href="#"
              className="flex items-center gap-2 bg-[#1DB954] text-white font-sans text-sm px-4 py-2.5 rounded-full hover:opacity-90 transition-opacity"
              aria-label="Listen on Spotify"
            >
              {platformIcons.spotify}
              Spotify
            </a>
            <a
              href="#"
              className="flex items-center gap-2 bg-[#9B3099] text-white font-sans text-sm px-4 py-2.5 rounded-full hover:opacity-90 transition-opacity"
              aria-label="Listen on Apple Podcasts"
            >
              {platformIcons.apple}
              Apple
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {EPISODES.map((ep, i) => (
            <a
              key={i}
              href={ep.url}
              className="group bg-[#F7F3EE] rounded-3xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
              aria-label={`Listen to: ${ep.title}`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#4E6E50] flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" fill="white" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-sans text-xs text-[#7C9A7E] mb-1">{ep.date} · {ep.duration}</p>
                  <h3 className="font-serif text-base text-[#2C2C2C] leading-snug group-hover:text-[#4E6E50] transition-colors">
                    {ep.title}
                  </h3>
                </div>
              </div>
              <p className="font-sans text-sm text-[#5A5A5A] leading-relaxed flex-1">
                {ep.description}
              </p>
              <p className="font-sans text-xs text-[#7C9A7E] mt-4 group-hover:underline">
                Listen now →
              </p>
            </a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="font-sans text-sm text-[#8B8279]">
            Subscribe wherever you listen to podcasts · New episodes monthly
          </p>
        </div>
      </div>
    </section>
  );
}
