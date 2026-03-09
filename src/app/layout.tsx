import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "An Cuypers | Counselling & Psychotherapy – Geneva",
  description:
    "Compassionate counselling and psychotherapy for UN, I-NGO, and international organization staff in Geneva and worldwide. Specialising in burnout, trauma, compassion fatigue, and sector disillusionment. In English, French, and Dutch.",
  keywords: [
    "therapist Geneva",
    "counsellor UN staff",
    "psychotherapy NGO",
    "burnout counselling Geneva",
    "trauma therapy international organizations",
    "compassion fatigue",
    "mental health expat Geneva",
  ],
  openGraph: {
    title: "An Cuypers | Counselling & Psychotherapy – Geneva",
    description:
      "Supporting UN, I-NGO, and humanitarian professionals navigate burnout, trauma, and life transitions. Book a free 15-min call.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Google Ads – replace GA_MEASUREMENT_ID with real ID */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
        {/* Meta Pixel – replace PIXEL_ID with real ID */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s){
                if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window,document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', 'PIXEL_ID');
              fbq('track', 'PageView');
            `,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
