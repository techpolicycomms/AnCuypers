/**
 * Rule-based lead qualification — no AI API required.
 *
 * Scores 0–100 based on keyword relevance to An Cuypers' specialism:
 * UN/I-NGO/humanitarian staff experiencing burnout, trauma, compassion fatigue.
 *
 * To upgrade: swap this for the Claude API version in api/book/route.ts
 */

const HIGH_SCORE_KEYWORDS = [
  // Organisations
  "un ", "unhcr", "who ", "wfp", "unicef", "ohchr", "undp", "unep", "ilo ", "oecd",
  "icrc", "msf", "oxfam", "save the children", "irc", "ngo", "ingo", "humanitarian",
  "human rights", "peacekeeping", "development sector", "aid worker", "field",
  // Conditions in specialism
  "burnout", "compassion fatigue", "vicarious trauma", "secondary trauma", "ptsd",
  "post-traumatic", "moral injury", "disillusionment", "sector fatigue",
  "termination", "restructuring", "contract ended", "laid off", "relocation", "deployment",
];

const MID_SCORE_KEYWORDS = [
  "anxiety", "depression", "stress", "overwhelmed", "exhausted", "grief", "loss",
  "identity", "transition", "career change", "meaning", "purpose", "direction",
  "relationship", "isolation", "loneliness", "self-esteem", "confidence",
  "trauma", "difficult childhood", "family", "boundaries",
];

const LOW_SCORE_KEYWORDS = [
  "coaching", "business advice", "marketing", "legal", "financial", "investment",
];

export function qualifyLead(text: string): {
  score: number;
  status: "qualified" | "new" | "unqualified";
  notes: string;
  welcomeMessage: string;
} {
  const lower = (text || "").toLowerCase();

  // Check for out-of-scope
  const isOutOfScope = LOW_SCORE_KEYWORDS.some((k) => lower.includes(k));
  if (isOutOfScope) {
    return {
      score: 20,
      status: "unqualified",
      notes: "Message appears out of scope for An Cuypers' specialism. Recommend gentle redirect.",
      welcomeMessage:
        "Thank you for reaching out. I've received your message and will be in touch to see how I can best help or point you in the right direction.",
    };
  }

  const highMatches = HIGH_SCORE_KEYWORDS.filter((k) => lower.includes(k));
  const midMatches = MID_SCORE_KEYWORDS.filter((k) => lower.includes(k));

  const rawScore = Math.min(
    100,
    40 + highMatches.length * 12 + midMatches.length * 6
  );
  const score = Math.round(rawScore);

  const status: "qualified" | "new" =
    score >= 70 ? "qualified" : "new";

  const topThemes = [
    ...highMatches.slice(0, 3),
    ...midMatches.slice(0, 2),
  ].join(", ");

  const notes =
    score >= 80
      ? `Strong fit. Key themes detected: ${topThemes || "sector-specific distress"}. Priority follow-up recommended within 24h.`
      : score >= 60
      ? `Good fit. Themes: ${topThemes || "general wellbeing concern"}. Suggest 15-min discovery call.`
      : `Moderate fit. Themes: ${topThemes || "unspecified"}. Welcome email + nurture sequence recommended.`;

  const welcomeMessage =
    score >= 70
      ? `Thank you for reaching out — it takes courage to seek support. I've read what you've shared and I'm glad you're here. I'll be in touch very soon.`
      : `Thank you for your message. I've received it and will get back to you within 48 hours to explore how I might support you.`;

  return { score, status, notes, welcomeMessage };
}

/**
 * Mailchimp integration — add lead to audience and trigger automation.
 *
 * Setup:
 * 1. Create free Mailchimp account at mailchimp.com (free up to 500 contacts)
 * 2. Get API key: Account → Extras → API keys
 * 3. Get List/Audience ID: Audience → Settings → Audience name and defaults
 * 4. Add MAILCHIMP_API_KEY and MAILCHIMP_LIST_ID to .env.local
 * 5. Optionally create an automation in Mailchimp triggered by tag "new-lead"
 */
export async function addToMailchimp(params: {
  email: string;
  firstName: string;
  lastName: string;
  score: number;
  source: string;
  language?: string;
}) {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const listId = process.env.MAILCHIMP_LIST_ID;

  if (!apiKey || !listId) return; // Silently skip if not configured

  const datacenter = apiKey.split("-").pop(); // e.g. "us21"

  const tags = [
    "new-lead",
    params.source.replace("_", "-"),
    params.score >= 80 ? "high-priority" : params.score >= 60 ? "warm-lead" : "cold-lead",
    params.language === "fr" ? "francophone" : params.language === "nl" ? "dutch-speaking" : "english-speaking",
  ];

  try {
    await fetch(
      `https://${datacenter}.api.mailchimp.com/3.0/lists/${listId}/members`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: params.email,
          status: "subscribed",
          merge_fields: {
            FNAME: params.firstName,
            LNAME: params.lastName,
          },
          tags,
        }),
      }
    );
  } catch {
    // Non-fatal — lead is already saved locally
  }
}
