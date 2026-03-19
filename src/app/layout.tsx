import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export const metadata: Metadata = {
  metadataBase: new URL("https://ancuypers.com"),
  title: {
    default: "An Cuypers | Counselling & Psychotherapy – Geneva",
    template: "%s | An Cuypers",
  },
  description:
    "Compassionate counselling and psychotherapy for UN, I-NGO, and international organisation staff in Geneva and worldwide. Specialising in burnout, trauma, and compassion fatigue. Sessions in English, French, and Dutch.",
  keywords: [
    "therapist Geneva",
    "counsellor Geneva",
    "psychotherapy Geneva",
    "burnout counselling Geneva",
    "trauma-informed therapy",
    "compassion fatigue therapy",
    "therapy for UN workers",
    "mental health NGO staff",
    "humanitarian worker mental health",
    "counselling for aid workers",
    "therapy for expats Geneva",
    "UNHCR therapist",
    "PTSD therapy Geneva",
    "vicarious trauma",
    "sector disillusionment therapy",
  ],
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      fr: "/",
    },
  },
  openGraph: {
    title: "An Cuypers | Counselling & Psychotherapy – Geneva",
    description:
      "Supporting UN, I-NGO, and humanitarian professionals navigate burnout, trauma, and compassion fatigue. Book a free 15-min call.",
    type: "website",
    url: "https://ancuypers.com",
    siteName: "An Cuypers Counselling & Psychotherapy",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "An Cuypers – Counsellor & Psychotherapist in Geneva",
      },
    ],
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "An Cuypers | Counselling & Psychotherapy – Geneva",
    description:
      "Trauma-informed therapy for UN and humanitarian professionals. Geneva & worldwide remote. Free 15-min discovery call.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  other: {
    "geo.region": "CH-GE",
    "geo.placename": "Geneva, Switzerland",
    "geo.position": "46.2044;6.1432",
    ICBM: "46.2044, 6.1432",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalBusiness", "LocalBusiness"],
      "@id": "https://ancuypers.com/#business",
      name: "An Cuypers Counselling & Psychotherapy",
      alternateName: "An Cuypers",
      description:
        "Trauma-informed counselling and psychotherapy for UN, I-NGO, and humanitarian professionals experiencing burnout, compassion fatigue, trauma, or sector disillusionment. Individual sessions, group support, and workshops in Geneva and online worldwide.",
      url: "https://ancuypers.com",
      image: "https://ancuypers.com/an-cuypers.jpg",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Servette",
        addressLocality: "Geneva",
        addressRegion: "GE",
        postalCode: "1202",
        addressCountry: "CH",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 46.2044,
        longitude: 6.1432,
      },
      priceRange: "CHF 135–405",
      currenciesAccepted: "CHF",
      paymentAccepted: "Cash, Bank Transfer",
      areaServed: [
        { "@type": "City", name: "Geneva" },
        { "@type": "Country", name: "Switzerland" },
        { "@type": "Place", name: "Worldwide (Remote)" },
      ],
      availableLanguage: [
        { "@type": "Language", name: "English" },
        { "@type": "Language", name: "French" },
        { "@type": "Language", name: "Dutch" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      founder: { "@id": "https://ancuypers.com/#person" },
      sameAs: [
        "https://www.instagram.com/thehumanrightstherapist",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Therapy and Counselling Services",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Individual Counselling Session",
            description: "50-minute individual therapy session, in-person in Geneva or remote.",
            price: "150",
            priceCurrency: "CHF",
          },
          {
            "@type": "Offer",
            name: "Individual Counselling (Reduced Rate)",
            price: "135",
            priceCurrency: "CHF",
          },
          {
            "@type": "Offer",
            name: "Free Discovery Call",
            description: "15-minute exploratory call to explore fit — no commitment.",
            price: "0",
            priceCurrency: "CHF",
          },
        ],
      },
    },
    {
      "@type": "Person",
      "@id": "https://ancuypers.com/#person",
      name: "An Cuypers",
      jobTitle: "Counsellor & Psychotherapist",
      description:
        "Former human rights lawyer at UN OHCHR, now psychotherapist specialising in burnout, trauma, and compassion fatigue for UN and humanitarian professionals.",
      url: "https://ancuypers.com",
      image: "https://ancuypers.com/an-cuypers.jpg",
      knowsAbout: [
        "Burnout",
        "Compassion Fatigue",
        "Vicarious Trauma",
        "PTSD",
        "Anxiety",
        "Depression",
        "Humanitarian Sector Mental Health",
        "Trauma-Informed Therapy",
        "Sector Disillusionment",
      ],
      knowsLanguage: [
        { "@type": "Language", name: "English" },
        { "@type": "Language", name: "French" },
        { "@type": "Language", name: "Dutch" },
      ],
      worksFor: { "@id": "https://ancuypers.com/#business" },
      alumniOf: {
        "@type": "Organization",
        name: "UN Office of the High Commissioner for Human Rights (OHCHR)",
      },
      sameAs: [
        "https://www.instagram.com/thehumanrightstherapist",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        {/* Google Analytics — consent mode (denied by default; updated by CookieBanner on accept) */}
        {GA_ID && (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('consent', 'default', {
                    analytics_storage: 'denied',
                    ad_storage: 'denied',
                    wait_for_update: 500
                  });
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', { send_page_view: false });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="antialiased">
        {children}

        {/* GA script tag — loaded after page (only fires events when consent granted) */}
        {GA_ID && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
        )}

        {/* Meta Pixel — loaded after consent via CookieBanner */}
        {PIXEL_ID && (
          <Script
            id="meta-pixel-init"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `
                if (window.__analyticsConsent) {
                  !function(f,b,e,v,n,t,s){
                    if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                    n.queue=[];t=b.createElement(e);t.async=!0;
                    t.src=v;s=b.getElementsByTagName(e)[0];
                    s.parentNode.insertBefore(t,s)
                  }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '${PIXEL_ID}');
                  fbq('track', 'PageView');
                }
              `,
            }}
          />
        )}
      </body>
    </html>
  );
}
