"use client";

import { useState } from "react";

interface Source {
  name: string;
  url: string;
  what: string;
  how: string;
  searchTerms: string[];
}

interface PainSignal {
  signal: string;
  where: string;
  priority: "high" | "medium";
}

const SOURCES: Source[] = [
  {
    name: "Twitter/X Search",
    url: "https://x.com/search",
    what: "Filmmakers publicly discussing their process, frustrations, and projects",
    how: "Search these terms, scan results, copy profile URLs of relevant people into Lead Finder",
    searchTerms: [
      "documentary research process",
      "documentary fact-checking",
      "documentary pre-production nightmare",
      "documentary legal review",
      "documentary research assistant hiring",
      "documentary timeline verification",
      "documentary source verification",
      "making a documentary AND research",
      "documentary filmmaker AND frustrated",
      "investigative documentary AND sources",
    ],
  },
  {
    name: "LinkedIn Search",
    url: "https://www.linkedin.com/search/results/people/",
    what: "Documentary professionals with detailed work history and connections",
    how: "Search by title, filter by industry. Copy profile URLs into Lead Finder.",
    searchTerms: [
      "documentary filmmaker",
      "documentary producer",
      "documentary director researcher",
      "investigative documentary",
      "documentary post-production",
      "true crime documentary producer",
    ],
  },
  {
    name: "IMDb Pro",
    url: "https://pro.imdb.com",
    what: "Credits, upcoming projects, production companies. The source of truth for who made what.",
    how: "Search for recent documentaries, find the director/producer, then find them on Twitter/LinkedIn.",
    searchTerms: [
      "Search by genre: Documentary",
      "Filter: In Production or Post-Production",
      "Sort by: Release date (upcoming)",
      "Look at: Director, Producer, Researcher credits",
    ],
  },
  {
    name: "Film Festival Lineups",
    url: "#",
    what: "Filmmakers with active projects and ambition (targeting major distribution)",
    how: "Check recent lineups, note the documentary selections, find the filmmakers online.",
    searchTerms: [
      "Sundance Film Festival documentary lineup",
      "IDFA documentary selections",
      "Hot Docs festival programme",
      "Tribeca documentary world premieres",
      "Sheffield DocFest selections",
      "SXSW documentary features",
      "DOC NYC lineup",
      "CPH:DOX selections",
    ],
  },
  {
    name: "Documentary Facebook Groups",
    url: "https://www.facebook.com/groups/",
    what: "Active communities where filmmakers ask for help, share struggles, recommend tools",
    how: "Join these groups, look for posts about research pain, note who's posting.",
    searchTerms: [
      "Documentary Filmmakers (main group, 50k+ members)",
      "Documentary Film Community",
      "Independent Documentary Filmmakers",
      "True Crime Documentary Makers",
      "Documentary Research & Development",
    ],
  },
  {
    name: "Reddit",
    url: "https://www.reddit.com",
    what: "Candid discussions about documentary production challenges",
    how: "Search these subreddits for research-related posts, check the poster's profile.",
    searchTerms: [
      "r/documentary",
      "r/Filmmakers (filter: documentary)",
      "r/TrueCrimeDiscussion (find creators, not just fans)",
      "Search: 'documentary research' OR 'fact checking documentary'",
    ],
  },
  {
    name: "Podcast Guest Lists",
    url: "#",
    what: "Filmmakers who actively discuss their craft — great for understanding their pain",
    how: "Listen/skim episodes, then DM them referencing what they said on the show.",
    searchTerms: [
      "The Documentary Life podcast",
      "Doc Talk podcast",
      "The D-Word (documentary community)",
      "Filmmaker Magazine podcast",
      "IndieWire filmmaker interviews",
    ],
  },
];

const PAIN_SIGNALS: PainSignal[] = [
  { signal: "\"Spent 3 months just on research\"", where: "Twitter, LinkedIn, interviews", priority: "high" },
  { signal: "\"Hiring a research assistant\" or \"looking for a fact-checker\"", where: "Twitter, Facebook groups, job boards", priority: "high" },
  { signal: "\"Our legal team flagged...\" or mentions of legal review", where: "Twitter, LinkedIn, interviews", priority: "high" },
  { signal: "\"Conflicting sources\" or \"timeline doesn't add up\"", where: "Twitter, Reddit, Facebook groups", priority: "high" },
  { signal: "References to a doc getting sued or pulled (even someone else's)", where: "Twitter, LinkedIn articles", priority: "high" },
  { signal: "\"Pre-production is killing me\" or overwhelm posts", where: "Twitter, Facebook groups", priority: "medium" },
  { signal: "Asking for research tool recommendations", where: "Facebook groups, Reddit, Twitter", priority: "high" },
  { signal: "Posts about verifying historical claims or archival research", where: "Twitter, LinkedIn", priority: "medium" },
  { signal: "Mentions budget constraints around research or legal", where: "Facebook groups, interviews", priority: "medium" },
  { signal: "Working on investigative, true crime, or historical doc", where: "IMDb, LinkedIn, Twitter", priority: "medium" },
];

const DAILY_CHECKLIST = [
  { time: "5 min", task: "Pick 1-2 sources from the list below", detail: "Rotate daily. Monday = Twitter search, Tuesday = festival lineups, etc." },
  { time: "10 min", task: "Run 2-3 searches, scan results", detail: "Look for people, not content. Who is posting? Who made this doc?" },
  { time: "5 min", task: "Copy 5-10 profile URLs into Lead Finder", detail: "Paste them all at once. Let Claude score and enrich them." },
  { time: "5 min", task: "Add leads scoring 7+ to CRM", detail: "Include any pain signals Claude found. These are your DM targets." },
];

export default function ProspectingGuidePage() {
  const [expandedSource, setExpandedSource] = useState<string | null>(null);
  const [copiedTerm, setCopiedTerm] = useState<string | null>(null);

  async function copyTerm(term: string) {
    await navigator.clipboard.writeText(term);
    setCopiedTerm(term);
    setTimeout(() => setCopiedTerm(null), 1500);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Prospecting Guide</h1>
          <p className="mt-1 text-sm text-gray-500">
            Where to find documentary filmmakers, what to look for, and how to feed the pipeline
          </p>
        </div>

        {/* Daily Checklist */}
        <div className="mb-10 rounded-xl border border-blue-500/30 bg-blue-500/5 p-5">
          <h2 className="mb-4 text-lg font-semibold text-white">Daily Prospecting Routine (25 min)</h2>
          <div className="space-y-3">
            {DAILY_CHECKLIST.map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex h-8 w-16 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-xs font-medium text-blue-300">
                  {item.time}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{item.task}</p>
                  <p className="text-xs text-gray-500">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The Goal */}
        <div className="mb-10 rounded-xl border border-gray-800 bg-gray-900/50 p-5">
          <h2 className="mb-2 text-lg font-semibold text-white">The Only Metric That Matters</h2>
          <p className="text-3xl font-bold text-blue-400">10 conversations / week</p>
          <p className="mt-2 text-sm text-gray-400">
            Not DMs sent. Not leads added. Conversations — meaning they replied.
            Work backwards: if 20% reply, you need to send ~50 DMs/week (~10/day).
            To send 10 quality DMs/day, you need ~15 fresh leads/day in your CRM.
          </p>
        </div>

        {/* Where to Find Leads */}
        <div className="mb-10">
          <h2 className="mb-4 text-lg font-semibold text-white">Where to Find Leads</h2>
          <div className="space-y-3">
            {SOURCES.map((source) => (
              <div
                key={source.name}
                className="rounded-xl border border-gray-800 bg-gray-900/50 transition-colors"
              >
                <button
                  onClick={() =>
                    setExpandedSource(expandedSource === source.name ? null : source.name)
                  }
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <div>
                    <h3 className="text-sm font-medium text-white">{source.name}</h3>
                    <p className="mt-0.5 text-xs text-gray-500">{source.what}</p>
                  </div>
                  <span className="text-gray-600">{expandedSource === source.name ? "−" : "+"}</span>
                </button>

                {expandedSource === source.name && (
                  <div className="border-t border-gray-800 px-5 py-4">
                    <p className="mb-3 text-xs text-gray-400">{source.how}</p>
                    <div className="space-y-1.5">
                      {source.searchTerms.map((term) => (
                        <button
                          key={term}
                          onClick={() => copyTerm(term)}
                          className="flex w-full items-center justify-between rounded-lg bg-gray-800/50 px-3 py-2 text-left text-sm text-gray-300 transition-colors hover:bg-gray-800"
                        >
                          <span>{term}</span>
                          <span className="ml-2 shrink-0 text-xs text-gray-600">
                            {copiedTerm === term ? "Copied!" : "Click to copy"}
                          </span>
                        </button>
                      ))}
                    </div>
                    {source.url !== "#" && (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-xs text-blue-400 hover:underline"
                      >
                        Open {source.name} →
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Pain Signals to Watch For */}
        <div className="mb-10">
          <h2 className="mb-2 text-lg font-semibold text-white">Pain Signals to Watch For</h2>
          <p className="mb-4 text-xs text-gray-500">
            When you see these, the person is a high-priority lead. Flag them with the pain signal checkbox in the CRM.
          </p>
          <div className="space-y-2">
            {PAIN_SIGNALS.map((ps, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 rounded-lg px-4 py-3 ${
                  ps.priority === "high"
                    ? "border border-red-500/20 bg-red-500/5"
                    : "border border-gray-800 bg-gray-900/50"
                }`}
              >
                <span
                  className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                    ps.priority === "high"
                      ? "bg-red-500/20 text-red-300"
                      : "bg-yellow-500/20 text-yellow-300"
                  }`}
                >
                  {ps.priority.toUpperCase()}
                </span>
                <div>
                  <p className="text-sm text-gray-200">{ps.signal}</p>
                  <p className="text-xs text-gray-500">Where: {ps.where}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Who is NOT your ICP */}
        <div className="mb-10 rounded-xl border border-gray-800 bg-gray-900/50 p-5">
          <h2 className="mb-3 text-lg font-semibold text-white">Skip These People</h2>
          <p className="mb-3 text-xs text-gray-500">Not everyone in the documentary space is a fit. Save your DMs for the right people.</p>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-gray-600">—</span>
              <span><strong className="text-gray-300">Reality TV / corporate video producers</strong> — different workflow, different pain</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-gray-600">—</span>
              <span><strong className="text-gray-300">Film students with no active projects</strong> — no budget, no urgency</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-gray-600">—</span>
              <span><strong className="text-gray-300">Documentary fans / critics</strong> — they watch docs, they don&apos;t make them</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-gray-600">—</span>
              <span><strong className="text-gray-300">YouTube vloggers calling it &ldquo;documentary&rdquo;</strong> — different format, no research pain</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-gray-600">—</span>
              <span><strong className="text-gray-300">Large production companies (50+ employees)</strong> — they have in-house research teams already</span>
            </li>
          </ul>
        </div>

        {/* Pro Tips */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-5">
          <h2 className="mb-3 text-lg font-semibold text-white">Prospecting Tips</h2>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>
              <strong className="text-white">Follow the credits, not the content.</strong> When you find one good filmmaker, check who they collaborated with. Documentary is a small world — one lead opens five more.
            </li>
            <li>
              <strong className="text-white">Festival lineups are goldmines.</strong> Everyone on the lineup has an active project, ambition, and is reachable during the festival buzz. Check lineups 2-4 weeks before the event.
            </li>
            <li>
              <strong className="text-white">Pain signals beat credentials.</strong> A filmmaker with 1 doc credit who posts about research struggles is a better lead than a 10-credit veteran who never discusses process.
            </li>
            <li>
              <strong className="text-white">Batch your prospecting.</strong> Don&apos;t prospect and DM in the same session. Find leads in the morning, DM in a separate block. Context-switching kills your speed.
            </li>
            <li>
              <strong className="text-white">Tuesday-Thursday are best for DMs.</strong> Monday is inbox-clearing day. Friday people are winding down. Weekends get buried.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
