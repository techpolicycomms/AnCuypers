export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO 8601
  readingTime: number; // minutes
  tags: string[];
  content: string; // HTML string
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-compassion-fatigue",
    title: "What Is Compassion Fatigue? Signs, Causes and How to Recover",
    description:
      "Compassion fatigue affects people in caring professions — aid workers, human rights lawyers, humanitarian staff — long before they realise it. Here's what it is, how to recognise it, and what actually helps.",
    date: "2026-03-10",
    readingTime: 8,
    tags: ["compassion fatigue", "burnout", "humanitarian workers", "mental health"],
    content: `
<h2>What Is Compassion Fatigue?</h2>
<p>Compassion fatigue is a form of emotional and physical exhaustion that develops from absorbing the suffering of others over time. It is sometimes called <strong>secondary traumatic stress</strong> or <strong>vicarious trauma</strong>, and it is remarkably common among people who work in helping, caring, or justice-oriented roles.</p>
<p>Unlike burnout — which is often caused by overwork and organisational stress — compassion fatigue is specifically linked to the <em>content</em> of the work: listening to stories of trauma, witnessing injustice, carrying responsibility for vulnerable people. It can affect therapists, doctors, humanitarian aid workers, human rights lawyers, social workers, and anyone who regularly holds space for others' pain.</p>

<h2>Signs You May Be Experiencing Compassion Fatigue</h2>
<p>Compassion fatigue doesn't always announce itself dramatically. It tends to creep in gradually, often mistaken for tiredness, cynicism, or simply "needing a holiday." Some of the most common signs include:</p>
<ul>
  <li><strong>Emotional numbness or detachment</strong> — feeling less moved by situations that would previously have affected you deeply</li>
  <li><strong>Reduced empathy</strong> — finding it harder to care, or feeling irritated by clients or colleagues who are struggling</li>
  <li><strong>Intrusive thoughts or images</strong> — replaying difficult stories or situations you've been exposed to</li>
  <li><strong>Physical exhaustion</strong> that doesn't improve with rest</li>
  <li><strong>Loss of meaning or purpose</strong> — questioning why you do this work, or whether it matters</li>
  <li><strong>Avoidance</strong> — dreading work, withdrawing from colleagues, or numbing with alcohol, screens, or overwork</li>
  <li><strong>Hypervigilance or anxiety</strong> — feeling on edge, struggling to switch off</li>
</ul>
<p>Many people experiencing compassion fatigue also feel guilty for struggling — a painful irony, given that it is precisely their capacity for empathy that made them vulnerable in the first place.</p>

<h2>Why Humanitarian and Human Rights Professionals Are Especially At Risk</h2>
<p>People working in humanitarian aid, human rights, peacekeeping, and international organisations are exposed to a particular combination of risk factors:</p>
<ul>
  <li>Regular exposure to accounts of trauma, violence, displacement, and injustice</li>
  <li>High-stakes responsibility with limited resources or institutional support</li>
  <li>Frequent deployments, relocations, and disrupted relationships</li>
  <li>A culture that prizes resilience and can stigmatise vulnerability</li>
  <li>Structural dysfunction — bureaucracy, short contracts, restructuring — that can breed disillusionment</li>
</ul>
<p>In this context, compassion fatigue is not a weakness. It is a natural human response to sustained, unprocessed exposure to suffering.</p>

<h2>The Difference Between Compassion Fatigue, Burnout, and PTSD</h2>
<p>These three experiences overlap but are distinct:</p>
<ul>
  <li><strong>Burnout</strong> is primarily driven by chronic workplace stress — overload, lack of autonomy, organisational dysfunction. It tends to manifest as exhaustion, cynicism, and reduced effectiveness.</li>
  <li><strong>Compassion fatigue</strong> is specifically linked to the emotional cost of caring — the absorption of others' suffering. Someone can be burning out and experiencing compassion fatigue simultaneously.</li>
  <li><strong>PTSD (Post-Traumatic Stress Disorder)</strong> follows direct or witnessed trauma, and involves intrusive symptoms, avoidance, and physiological hyper-arousal. Compassion fatigue can, in some cases, develop into PTSD.</li>
</ul>

<h2>What Actually Helps</h2>
<p>Recovery from compassion fatigue requires more than a holiday. Research and clinical experience suggest the following approaches are effective:</p>
<h3>1. Professional support</h3>
<p>Therapy — particularly trauma-informed approaches — provides a space to process what you've been carrying, understand the patterns that have developed, and rebuild your internal resources. This is not a luxury. It is often the most direct path through.</p>
<h3>2. Nervous system regulation</h3>
<p>Compassion fatigue lives in the body as much as the mind. Practices that regulate the nervous system — including somatic exercises, breathwork, movement, and mindfulness — can gradually reduce the physiological impact of accumulated stress.</p>
<h3>3. Meaningful rest and boundary-setting</h3>
<p>Rest is not just the absence of work. It means activities that genuinely restore you — connection, creativity, nature, play. It also means being honest about limits, and learning to protect them without guilt.</p>
<h3>4. Peer support and community</h3>
<p>Isolation amplifies compassion fatigue. Connecting with others who understand the specific pressures of your field — without having to explain or justify your experience — can be profoundly relieving.</p>
<h3>5. Revisiting meaning</h3>
<p>When compassion fatigue is deep, the sense of purpose that originally drew you to this work can feel distant or even hollow. Therapy can help you explore what still feels meaningful, and how to stay connected to it without burning out again.</p>

<h2>You Don't Have to Wait Until You're in Crisis</h2>
<p>One of the most important things to understand about compassion fatigue is that early support is far more effective than waiting for collapse. If you recognise yourself in any of the signs above, that recognition is itself a form of courage — and a signal worth paying attention to.</p>
<p>If you're a humanitarian professional, UN or NGO staff member, or someone in a caring role who is quietly struggling, I'd be glad to talk. The first step is a free 15-minute call — no commitment, no pressure, just a conversation.</p>
`,
  },
  {
    slug: "burnout-humanitarian-workers",
    title: "Burnout in Humanitarian Workers: Why the Sector Struggles to Talk About It",
    description:
      "Burnout is widespread among aid workers, human rights professionals, and UN staff — yet the sector's culture of resilience often makes it harder to acknowledge. Why this happens, and what can be done.",
    date: "2026-02-18",
    readingTime: 7,
    tags: ["burnout", "humanitarian workers", "UN staff", "mental health", "sector disillusionment"],
    content: `
<h2>Burnout Is Not a Personal Failure</h2>
<p>Burnout in the humanitarian and human rights sector is endemic. Study after study — and the quiet conversations that happen in offices, field camps, and over video calls — confirm what many already know: the people doing some of the world's most necessary work are often doing so at enormous personal cost.</p>
<p>Yet the sector still struggles to talk about it. The very values that draw people to humanitarian work — commitment, resilience, selflessness — can make burnout feel like a character flaw rather than a systemic problem. This needs to change.</p>

<h2>What Burnout Actually Looks Like in This Context</h2>
<p>Burnout is defined by three dimensions: <strong>exhaustion</strong>, <strong>cynicism or depersonalisation</strong>, and <strong>reduced sense of efficacy</strong>. In humanitarian and international contexts, it often shows up as:</p>
<ul>
  <li>A persistent fatigue that no amount of leave seems to touch</li>
  <li>A loss of idealism — the gradual erosion of the belief that the work makes a difference</li>
  <li>Emotional detachment from beneficiaries, colleagues, or the mission itself</li>
  <li>Physical symptoms: headaches, insomnia, digestive problems, recurring illness</li>
  <li>Resentment, irritability, or a cynicism that feels foreign to your earlier self</li>
  <li>A growing sense that you are simply going through the motions</li>
</ul>
<p>For many humanitarian professionals, this trajectory is familiar — even if they haven't named it as burnout.</p>

<h2>Why the Sector Is Particularly Vulnerable</h2>
<p>Several structural and cultural factors make humanitarian workers especially susceptible to burnout:</p>
<h3>The work itself carries moral weight</h3>
<p>When the stakes are people's lives, dignity, and safety, it becomes almost impossible to draw a clean psychological boundary between "work" and "not work." Many professionals carry the weight of unresolved situations — failed missions, bureaucratic obstruction, cases that haunt them — long after they've left the field.</p>
<h3>Cultures of silence and resilience</h3>
<p>Humanitarian organisations have historically prized toughness. Asking for help can feel like admitting you're not cut out for the work. This creates a feedback loop where people suppress early warning signs until the situation becomes acute.</p>
<h3>Structural dysfunction</h3>
<p>Short-term contracts, constant restructuring, funding insecurity, and institutional bureaucracy take a heavy toll. The disillusionment that results — sometimes called <em>sector fatigue</em> — is not just personal. It is a rational response to systems that often fail the people working within them.</p>
<h3>Frequent disruption and loss</h3>
<p>Repeated deployments, relocations, and the loss of teams, relationships, and community that come with each move accumulate into a kind of chronic grief that rarely gets acknowledged or processed.</p>
<h3>Witnessing and absorbing trauma</h3>
<p>Exposure to stories and images of violence, displacement, and injustice — day after day, year after year — takes a toll on the nervous system that is physiological, not just psychological.</p>

<h2>The Cost of Not Addressing It</h2>
<p>Untreated burnout doesn't simply resolve itself. It deepens. Left unaddressed, it can lead to:</p>
<ul>
  <li>Complete professional withdrawal — leaving the sector entirely</li>
  <li>Significant mental health difficulties including depression, anxiety disorders, and PTSD</li>
  <li>Relationship breakdown and social isolation</li>
  <li>Physical health problems linked to chronic stress</li>
  <li>A loss of the skills, expertise, and commitment the sector badly needs</li>
</ul>
<p>The humanitarian sector cannot afford to lose the people who carry its mission. Supporting their wellbeing is not a soft issue — it is a strategic imperative.</p>

<h2>What Can Help</h2>
<p>Recovery from burnout takes time, and it typically requires more than self-care advice. Some of the most effective supports include:</p>
<ul>
  <li><strong>Therapy with someone who understands this context</strong> — generic support can be helpful, but having a therapist who actually understands the UN system, field deployment, or humanitarian culture removes the burden of having to explain yourself from scratch</li>
  <li><strong>Peer support</strong> — structured or informal connection with others who have shared the same environment</li>
  <li><strong>Organisational change</strong> — this sits beyond individual therapy, but advocating for better supervision, duty of care policies, and psychological safety within organisations matters</li>
  <li><strong>Time and permission to grieve</strong> — the losses accumulated through this work — of mission, of colleagues, of idealism — deserve to be acknowledged, not bypassed</li>
</ul>

<h2>A Note on Seeking Help</h2>
<p>If you're reading this and recognising your own experience, that recognition matters. The fact that the sector's culture makes it hard to ask for support doesn't mean the need isn't real — it means the barriers are higher than they should be.</p>
<p>Working with people who know this terrain — who don't need to be told what OIOS is, or what a "rotation" means, or what it feels like to hand over a case you've been carrying for years — can make a real difference. If that sounds like what you need, I'd welcome a conversation.</p>
`,
  },
  {
    slug: "therapy-un-staff-geneva",
    title: "Therapy for UN Staff in Geneva: Why Specialised Support Matters",
    description:
      "Finding the right therapist in Geneva as a UN or international organisation staff member involves more than geography. Here's why specialised support makes a difference — and what to look for.",
    date: "2026-01-22",
    readingTime: 6,
    tags: ["therapy Geneva", "UN staff mental health", "counselling Geneva", "UNHCR", "OHCHR", "expat therapy"],
    content: `
<h2>Finding Therapy in Geneva as an International Professional</h2>
<p>Geneva is home to some of the world's most important international institutions — the United Nations, UNHCR, WHO, ILO, ICRC, and hundreds of NGOs and diplomatic missions. It is a city of extraordinary professional purpose and, often, equally extraordinary personal pressure.</p>
<p>Finding good therapeutic support in Geneva as an international professional is not always straightforward. The city has many excellent therapists — but the experience of working within the UN system, I-NGOs, or humanitarian organisations carries specific psychological dimensions that general therapy doesn't always address well.</p>

<h2>What Makes the UN and Humanitarian Context Distinct</h2>
<p>People working in international organisations and humanitarian contexts bring specific experiences and pressures to therapy:</p>
<ul>
  <li><strong>A complex relationship with mission and meaning</strong> — the deep sense of purpose that drew you to this work, and what happens when it starts to feel hollow, bureaucratic, or impossible</li>
  <li><strong>Exposure to structural trauma</strong> — not just individual difficult cases, but the cumulative toll of witnessing injustice without sufficient power to address it</li>
  <li><strong>Career precarity and identity</strong> — short contracts, restructuring, and the lack of stability that even senior professionals often face</li>
  <li><strong>Relocation and belonging</strong> — the particular loneliness and rootlessness that comes from building a life in one city, then moving on, repeatedly</li>
  <li><strong>High-functioning distress</strong> — many international professionals are extremely capable people who maintain high performance while privately struggling significantly</li>
  <li><strong>Organisational dynamics</strong> — navigating complex hierarchies, political pressures, and institutional dysfunction specific to international organisations</li>
</ul>
<p>None of these experiences are impossible to address in generic therapy — but addressing them well is faster, and often more meaningful, when your therapist already understands the environment.</p>

<h2>What "Trauma-Informed" Means in This Context</h2>
<p>Trauma-informed therapy doesn't mean exclusively working with dramatic or acute trauma. It means approaching the whole person — including their nervous system, their history, their coping patterns — with the understanding that difficult experiences shape us in ways that are often below conscious awareness.</p>
<p>For UN and humanitarian professionals, this is particularly relevant because:</p>
<ul>
  <li>Vicarious trauma and secondary traumatic stress accumulate gradually and often go unrecognised</li>
  <li>Many people in this sector have developed highly effective coping mechanisms that also carry costs</li>
  <li>The normalisation of stress within the sector means that people often underestimate how much they are carrying</li>
</ul>
<p>A trauma-informed approach creates space to explore these dimensions without judgement, at whatever pace feels manageable.</p>

<h2>Practical Information: Therapy in Geneva</h2>
<h3>Languages</h3>
<p>I offer sessions in <strong>English, French, and Dutch</strong>. Many UN and international staff find it easier to do therapeutic work in their native language — if that's Dutch or a combination of languages, that's entirely possible.</p>
<h3>Location and format</h3>
<p>I work from a quiet, private practice space in the Servette neighbourhood of Geneva, easily accessible from the Palais des Nations, CICR, and the main UN campus. I also offer remote sessions via secure video call — particularly useful during field assignments, travel, or for international staff based outside Geneva.</p>
<h3>Session fees and insurance</h3>
<p>Sessions are CHF 150 per 50 minutes, with a reduced rate of CHF 135 available. A bundle of three sessions is CHF 405. The first 15-minute exploratory call is always free.</p>
<p>Swiss Lamal (basic health insurance) does not currently reimburse counselling sessions. However, <strong>UNSMIS (UN Staff Mutual Insurance Society)</strong>, CIGNA, and many supplementary insurance plans do provide coverage. I issue invoices in the appropriate format for reimbursement.</p>
<h3>Confidentiality</h3>
<p>Everything discussed in therapy is strictly confidential. I am bound by the professional and ethical standards of my certification body, and I take the privacy and dignity of my clients very seriously.</p>

<h2>Taking the First Step</h2>
<p>The most common thing I hear from clients who eventually reach out is that they waited longer than they needed to — often because they weren't sure they were struggling "enough" to deserve support, or because they were managing well enough on the surface.</p>
<p>If something resonates in what you've read — whether it's exhaustion, loss of meaning, a sense of carrying too much, or simply not feeling like yourself — a 15-minute call costs nothing and commits you to nothing. It's just a conversation.</p>
`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
