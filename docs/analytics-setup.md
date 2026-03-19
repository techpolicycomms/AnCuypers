# Analytics & Tracking Setup — An Cuypers

## Overview

This document covers setting up Google Analytics 4 (GA4), conversion tracking, and connecting the data to Google Search Console. The website codebase already has all the infrastructure in place — this is the configuration guide.

---

## 1. Google Analytics 4 (GA4)

### Create the property

1. Go to [analytics.google.com](https://analytics.google.com)
2. Sign in with your Google account
3. Click **Admin** (gear icon, bottom left)
4. Click **+ Create property**
5. Property name: `An Cuypers Website`
6. Reporting time zone: `Switzerland` / `(GMT+01:00) Central European Time`
7. Currency: `Swiss Franc (CHF)`
8. Click **Next** → Business information → Complete and save

### Get your Measurement ID

1. In the new property, go to **Data Streams** → **Add stream** → **Web**
2. Website URL: `ancuypers.com`
3. Stream name: `An Cuypers Website`
4. Click **Create stream**
5. Copy the **Measurement ID** (format: `G-XXXXXXXXXX`)

### Add to Vercel

1. Go to your Vercel project dashboard
2. Click **Settings** → **Environment Variables**
3. Add: `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-XXXXXXXXXX` (your actual ID)
4. Redeploy the site

### Verify it's working

1. Visit ancuypers.com in one browser
2. In GA4, go to **Reports** → **Realtime**
3. You should see 1 active user within a few minutes of visiting

---

## 2. Events to Track

The following conversion events are already partially implemented or easily enabled in the codebase:

### Automatic events (GA4 Enhanced Measurement)

Enable in GA4 → Data Streams → your stream → Enhanced measurement:
- ✓ Page views
- ✓ Scrolls (90% depth)
- ✓ Outbound clicks
- ✓ Site search (if implemented)
- ✓ File downloads
- ✓ Form interactions

### Custom events (already in codebase)

| Event name | Where fired | What it means |
|---|---|---|
| `generate_lead` | After booking form submission | Primary conversion — someone booked a call |
| `cta_click` | Sticky CTA button click | Interest signal |
| `contact_form_submit` | After contact form submission | Secondary conversion |
| `booking_started` | When user selects a time slot | Funnel step |

### Mark as Conversions in GA4

1. GA4 → **Configure** → **Events**
2. Find `generate_lead` → toggle **Mark as conversion** to ON
3. Repeat for `contact_form_submit`

These will now appear in your Conversions reports.

---

## 3. Google Search Console

### Verify your site

1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Click **+ Add property**
3. Choose **URL prefix**: `https://ancuypers.com`
4. Choose verification method: **HTML tag**
5. Copy the meta tag: `<meta name="google-site-verification" content="XXXXX" />`
6. Add to `src/app/layout.tsx` inside the `metadata` export:

```typescript
export const metadata: Metadata = {
  // ... existing metadata
  verification: {
    google: "your-verification-code-here",
  },
};
```
7. Redeploy → return to Search Console → click **Verify**

### Submit your sitemap

1. In Search Console, go to **Sitemaps**
2. Enter: `sitemap.xml`
3. Click **Submit**
4. Status should change to "Success" within a few hours

### What to monitor

Check weekly (takes ~3 months to accumulate meaningful data):
- **Performance** → which queries bring visitors, average position, clicks
- **Coverage** → any indexing errors
- **Core Web Vitals** → page speed signals
- **Links** → who links to the site

---

## 4. Connect GA4 and Search Console

1. In GA4 → **Admin** → **Property Settings** → **Search Console links**
2. Click **Link** → select your Search Console property
3. Click **Configure** → enable
4. Now Search Console data appears in GA4 Reports → Acquisition → Search Console

---

## 5. Setting Up the Campaign URL Builder

For tracking ad campaigns and email links, always use UTM parameters:

```
https://ancuypers.com/?utm_source=google&utm_medium=cpc&utm_campaign=geneva-therapist

https://ancuypers.com/?utm_source=linkedin&utm_medium=social&utm_campaign=burnout-article

https://ancuypers.com/?utm_source=mailchimp&utm_medium=email&utm_campaign=march-newsletter
```

Use [Google's Campaign URL Builder](https://ga-dev-tools.google/campaign-url-builder/) to generate these.

The website codebase already reads and stores UTM parameters from ad clicks, so these will be visible in the admin dashboard alongside each lead.

---

## 6. Monthly Reporting Template

Set up a simple monthly report in GA4 (Explore → Blank → add dimensions/metrics):

| Metric | How to find |
|---|---|
| Total users | Reports → Overview |
| Organic search users | Reports → Acquisition → Traffic acquisition → filter "google / organic" |
| Top landing pages | Reports → Engagement → Landing page |
| Conversion rate | Reports → Engagement → Conversions |
| Top search queries | Search Console linkage → Reports → Acquisition → Search Console |
| Ad campaign performance | Reports → Acquisition → Traffic acquisition → filter by campaign |

**Target benchmarks (after 6 months):**
- Organic traffic: 200–500 sessions/month
- Conversion rate (enquiry): 2–5% of organic visitors
- Top ranking keyword: Position 1–10 for "therapist Geneva"
