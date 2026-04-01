"use client";

import { useState } from "react";
import { EnrichedLead, PLATFORM_LABELS } from "@/lib/types";
import RelevanceScore from "./RelevanceScore";

interface LeadFinderResultsProps {
  results: EnrichedLead[];
}

export default function LeadFinderResults({ results }: LeadFinderResultsProps) {
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [adding, setAdding] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Set<number>>(new Set());

  async function handleAddToCRM(lead: EnrichedLead, index: number) {
    setAdding(index);
    setFailedIds((prev) => {
      const next = new Set(prev);
      next.delete(index);
      return next;
    });
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: lead.name,
          platform: lead.platform,
          profile_url: lead.profile_url,
          notes: lead.summary,
          relevance_score: lead.relevance_score,
          pain_signal: lead.pain_signal,
          status: "lead",
        }),
      });
      if (res.ok) {
        setAddedIds((prev) => new Set(prev).add(index));
      } else {
        setFailedIds((prev) => new Set(prev).add(index));
      }
    } catch {
      setFailedIds((prev) => new Set(prev).add(index));
    } finally {
      setAdding(null);
    }
  }

  if (results.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-800">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-800 bg-gray-900/80 text-xs uppercase text-gray-400">
          <tr>
            <th className="px-4 py-3 font-medium">Score</th>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Platform</th>
            <th className="px-4 py-3 font-medium">Summary</th>
            <th className="px-4 py-3 font-medium">Pain Signals</th>
            <th className="px-4 py-3 font-medium">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800/50">
          {results.map((lead, i) => (
            <tr key={`${lead.name}-${lead.platform}-${i}`} className="bg-gray-900/30 transition-colors hover:bg-gray-800/50">
              <td className="px-4 py-3">
                <RelevanceScore score={lead.relevance_score} />
              </td>
              <td className="px-4 py-3">
                <div className="font-medium text-white">{lead.name}</div>
                {lead.profile_url && (
                  <a
                    href={lead.profile_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-400 hover:underline"
                  >
                    Profile
                  </a>
                )}
              </td>
              <td className="px-4 py-3 text-gray-400">
                {PLATFORM_LABELS[lead.platform] || lead.platform}
              </td>
              <td className="max-w-[250px] px-4 py-3 text-gray-300">
                {lead.summary}
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  {lead.pain_signals.map((signal, j) => (
                    <span
                      key={j}
                      className="rounded bg-red-500/15 px-2 py-0.5 text-[11px] text-red-300"
                    >
                      {signal}
                    </span>
                  ))}
                  {lead.pain_signals.length === 0 && (
                    <span className="text-xs text-gray-600">None</span>
                  )}
                </div>
              </td>
              <td className="px-4 py-3">
                <button
                  onClick={() => handleAddToCRM(lead, i)}
                  disabled={addedIds.has(i) || adding === i}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-50"
                >
                  {addedIds.has(i) ? "Added" : adding === i ? "Adding..." : failedIds.has(i) ? "Retry" : "Add to CRM"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
