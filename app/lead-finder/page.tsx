"use client";

import { useState } from "react";
import { EnrichedLead } from "@/lib/types";
import LeadFinderResults from "@/components/LeadFinderResults";

export default function LeadFinderPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<EnrichedLead[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!query.trim()) return;
    setAnalyzing(true);
    setError("");
    setResults([]);

    try {
      const res = await fetch("/api/lead-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Analysis failed");
      }

      const data = await res.json();
      // Sort by relevance score descending
      const sorted = data.leads.sort(
        (a: EnrichedLead, b: EnrichedLead) => b.relevance_score - a.relevance_score
      );
      setResults(sorted);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Lead Finder</h1>
          <p className="mt-1 text-sm text-gray-500">
            Enrich and score prospects against the StoryCraft ICP
          </p>
        </div>

        <div className="space-y-6">
          {/* Query Input */}
          <div>
            <label className="mb-1 block text-sm text-gray-400">
              Search Query or Profile URLs
            </label>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={5}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              placeholder={`Enter a search description or paste profile URLs (one per line):

e.g. "Documentary filmmakers on Twitter who post about research struggles"

or paste URLs:
https://twitter.com/filmmaker1
https://linkedin.com/in/filmmaker2`}
            />
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!query.trim() || analyzing}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-50"
          >
            {analyzing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Analyzing...
              </span>
            ) : (
              "Analyze & Score Leads"
            )}
          </button>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* Results */}
          {results.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-white">
                {results.length} Lead{results.length !== 1 ? "s" : ""} Found
              </h2>
              <LeadFinderResults results={results} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
