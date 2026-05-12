export type Round1Span = {
  text: string;
  bad: boolean;
  reason?: string;
};

export const round1 = {
  intro: "Tap the phrases that are reply-killers. Leave the good ones alone.",
  subject: "Quick question",
  spans: [
    { text: "Hope this finds you well.", bad: true, reason: "Highest-friction opener in our corpus. 12% lower reply rate." },
    { text: "I noticed your team just launched the v3 release — congrats on shipping it on schedule.", bad: false, reason: "Specific, recent, no flattery. Keep it." },
    { text: "I wanted to circle back and touch base on synergies we could unlock together.", bad: true, reason: "“Circle back / touch base / synergies” — three reply-killers in one sentence." },
    { text: "Worth 15 minutes Thursday at 11 PT?", bad: false, reason: "Specific ask, low cost. Keep it." },
    { text: "Apologies in advance for the cold outreach!", bad: true, reason: "Apologizing erodes authority before you've earned attention." },
  ] satisfies Round1Span[],
};

export type Round2Option = {
  text: string;
  bestPick: boolean;
  note: string;
};

export const round2 = {
  intro: "Pick the rewrite most likely to get a reply.",
  generic: "Hi Sarah, I hope this email finds you well. I'm reaching out because I think there might be a great opportunity for us to work together. Let me know if you're interested in setting up some time to chat!",
  options: [
    {
      text: "Sarah — saw your team's note on cutting onboarding from 14 days to 4. Curious which step you killed first.",
      bestPick: true,
      note: "Specific, references their actual work, asks a question they'll enjoy answering.",
    },
    {
      text: "Hi Sarah! I'd love to explore a potential partnership between our companies. Got time this week?",
      bestPick: false,
      note: "Still generic, still asks for time before earning it.",
    },
    {
      text: "Quick one, Sarah — we help companies like yours grow 3x faster. Want a demo?",
      bestPick: false,
      note: "Stats without specifics + demo request. This is the email devs forward to #cringe.",
    },
    {
      text: "Hi Sarah, hope you're having a great week! Just following up to see if you saw my last email.",
      bestPick: false,
      note: "Follow-up to nothing. Reads as desperate.",
    },
  ] satisfies Round2Option[],
};

export const round3 = {
  intro: "Read the email. Drag the dial to your guess. Reveal the real Lavender score.",
  email: {
    subject: "The 4-day onboarding curve",
    body: "Sarah — your team's blog post on cutting onboarding from 14 days to 4 has been forwarded around our CX team twice this week.\n\nThe step that surprised me: killing the welcome email sequence entirely and replacing it with a single setup video. We had a customer try a version of that last quarter — adoption went up but their CSMs lost a signal they used to flag at-risk accounts.\n\nCurious how you're catching at-risk accounts now without that early-email behavior data. Worth swapping notes?",
  },
  actualScore: 92,
  breakdown: [
    { label: "Specificity", value: 96 },
    { label: "Personalization", value: 94 },
    { label: "Reply trigger", value: 89 },
    { label: "Length", value: 92 },
    { label: "Tone", value: 91 },
  ],
};

export function rankFromScore(score: number): { rank: string; tagline: string } {
  if (score >= 95) return { rank: "Archmage", tagline: "You write emails that bend the universe." };
  if (score >= 80) return { rank: "Wizard", tagline: "You've earned the hat." };
  if (score >= 50) return { rank: "Adept", tagline: "You can already cast — keep practicing." };
  return { rank: "Apprentice", tagline: "Every wizard starts here. Train with The Coach." };
}

export const sampleLeaderboard = [
  { name: "Lindsey B.", score: 97, rank: "Archmage" },
  { name: "Casey A.", score: 95, rank: "Archmage" },
  { name: "Kyle C.", score: 94, rank: "Wizard" },
  { name: "Devin M.", score: 92, rank: "Wizard" },
  { name: "Priya S.", score: 90, rank: "Wizard" },
  { name: "Jordan R.", score: 88, rank: "Wizard" },
  { name: "Marcus V.", score: 86, rank: "Wizard" },
  { name: "Talia K.", score: 84, rank: "Wizard" },
  { name: "Sam O.", score: 81, rank: "Wizard" },
  { name: "Riya N.", score: 79, rank: "Adept" },
];
