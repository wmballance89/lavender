export type ProspectSignal = {
  label: string;
  detail: string;
};

export type ProspectPayload = {
  id: string;
  chipLabel: string;
  prospect: {
    name: string;
    role: string;
    company: string;
    avatar: string; // emoji-ish initial, or empty
    signals: ProspectSignal[];
  };
  company: {
    name: string;
    signals: ProspectSignal[];
  };
  market: {
    headline: string;
    signals: ProspectSignal[];
  };
  reasoning: string[]; // streamed line-by-line
  email: {
    subject: string;
    body: string;
    score: number;
  };
};

export const sampleProspects: ProspectPayload[] = [
  {
    id: "fintech-vp",
    chipLabel: "Engineering VP at a Series B fintech",
    prospect: {
      name: "Priya Mahesh",
      role: "VP of Engineering",
      company: "Glade",
      avatar: "PM",
      signals: [
        { label: "Joined", detail: "11 months ago, from a Series D infra co" },
        { label: "Recent talk", detail: "“Scaling on-call without burning out” — DevX Conf '26" },
        { label: "Personality", detail: "Direct, evidence-first, allergic to fluff" },
      ],
    },
    company: {
      name: "Glade",
      signals: [
        { label: "Funding", detail: "$48M Series B in March '26, led by Index" },
        { label: "Headcount", detail: "+34% engineering in last 90 days" },
        { label: "News", detail: "Launched real-time fraud graph last week" },
      ],
    },
    market: {
      headline: "Embedded-finance infra is consolidating",
      signals: [
        { label: "Category trend", detail: "13 new entrants since Q4 — buyers tired of demos" },
        { label: "Competitor mention", detail: "Glade's CTO complimented Stripe Issuing on LinkedIn" },
        { label: "Hiring intent", detail: "8 open SRE roles — observability budget unlocking" },
      ],
    },
    reasoning: [
      "Priya's prior company adopted SLO-driven ops two months after she joined.",
      "Glade just shipped real-time fraud — latency budgets are the constraint right now.",
      "She values evidence; the email should lead with one specific outcome, not a pitch.",
      "Connect on the on-call talk — show we read it. No flattery, just signal.",
    ],
    email: {
      subject: "On-call sanity after the fraud graph launch",
      body: "Priya — caught your DevX talk on rotating on-call without burning the team out.\n\nA pattern I've seen with teams that just shipped a real-time graph (Brex did this in '24, Mercury last summer): the first month the alert volume doubles before the dashboards catch up. Two SRE leads I work with cut that noise 60% with a SLO-driven triage layer — happy to share the playbook, no demo theater.\n\nWorth 15 minutes Thursday?",
      score: 96,
    },
  },
  {
    id: "ecomm-cmo",
    chipLabel: "CMO at a 500-person e-comm brand",
    prospect: {
      name: "Marcus Velasquez",
      role: "Chief Marketing Officer",
      company: "Northcurrent",
      avatar: "MV",
      signals: [
        { label: "Tenure", detail: "3.5 years — long for CMO, owns the brand voice" },
        { label: "Recent post", detail: "“Stop A/B testing your way to mediocre subject lines”" },
        { label: "Personality", detail: "Brand-led, skeptical of attribution claims" },
      ],
    },
    company: {
      name: "Northcurrent",
      signals: [
        { label: "Revenue", detail: "$210M GMV, up 22% YoY (public filings)" },
        { label: "Headcount", detail: "Stable — hiring lifecycle marketers" },
        { label: "News", detail: "Migrating off Klaviyo to a composable stack" },
      ],
    },
    market: {
      headline: "Lifecycle teams are rebuilding their email infra",
      signals: [
        { label: "Category trend", detail: "Composable email tools up 41% in YC batch" },
        { label: "Competitor mention", detail: "Marcus referenced Patagonia's voice as the bar" },
        { label: "Hiring intent", detail: "Open req for Senior Lifecycle Manager — copy-heavy JD" },
      ],
    },
    reasoning: [
      "Marcus distrusts attribution math; he buys when craft is obvious.",
      "Northcurrent is rebuilding lifecycle — timing window of ~6 weeks.",
      "Lead with a craft observation, not a metric. Earn the second email.",
      "Reference the Patagonia voice — proves we read his actual posts.",
    ],
    email: {
      subject: "Northcurrent's voice in a stack rebuild",
      body: "Marcus — your line about A/B-testing into mediocrity has been stuck in my head.\n\nWhile you're swapping the lifecycle layer, the risk most brands hit is averaging their voice into whatever the new tool's templates suggest. Patagonia survived that migration because their writers had veto power over the system.\n\nI work with three brands keeping their voice intact through composable migrations — happy to share what they did differently, no slides.\n\nFifteen minutes next week?",
      score: 93,
    },
  },
  {
    id: "devtools-sales",
    chipLabel: "Head of Sales at a developer tools company",
    prospect: {
      name: "Jordan Reeve",
      role: "Head of Sales",
      company: "Plinth",
      avatar: "JR",
      signals: [
        { label: "Background", detail: "Engineer-turned-seller, hates pitch-y outbound" },
        { label: "Recent post", detail: "“Devs forward your email to a Slack channel called #cringe”" },
        { label: "Personality", detail: "Pragmatic, peer-respect motivated" },
      ],
    },
    company: {
      name: "Plinth",
      signals: [
        { label: "Funding", detail: "$22M Series A, 14 months ago" },
        { label: "Headcount", detail: "Scaled GTM from 3 to 14 in 6 months" },
        { label: "Product", detail: "Just shipped CLI v3 with telemetry-on-by-default" },
      ],
    },
    market: {
      headline: "Dev-first GTM motion is having a moment",
      signals: [
        { label: "Category trend", detail: "Self-serve to sales-led transitions: 7 in our pipeline this quarter" },
        { label: "Competitor mention", detail: "Linear and Vercel cited as the bar in his last podcast" },
        { label: "Hiring intent", detail: "Hiring AEs with engineering backgrounds — copy-tested JDs" },
      ],
    },
    reasoning: [
      "Jordan publicly mocks generic outbound. We win by sounding like a peer.",
      "Plinth just expanded GTM 4x — onboarding new reps without losing voice is the live problem.",
      "Cite his Slack-channel-of-cringe line. Earn the joke.",
      "Don't pitch a tool. Pitch a way to train new reps faster without making devs hate them.",
    ],
    email: {
      subject: "Keeping your new AEs out of #cringe",
      body: "Jordan — your #cringe Slack-channel post is now required reading for half my team.\n\nYou scaled from 3 to 14 reps in six months, which usually means the next month is the first time a dev forwards an outbound email and screencaps it for the founders. Two dev-tools heads of sales I work with put their best openers into a shared library their new AEs can fork — kept their voice, cut ramp by ~5 weeks.\n\nWorth a quick swap of notes?",
      score: 94,
    },
  },
];

export function getProspect(id: string): ProspectPayload | undefined {
  return sampleProspects.find((p) => p.id === id);
}
