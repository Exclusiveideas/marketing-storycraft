"use client";

import { useState } from "react";
import { Lead, ScriptType, DMVariant, SCRIPT_LABELS, SCRIPT_DESCRIPTIONS, PLATFORM_LABELS } from "@/lib/types";
import LeadSelector from "@/components/LeadSelector";
import DMVariantCard from "@/components/DMVariantCard";

const SCRIPT_TYPES: ScriptType[] = ["cold_open", "pain_first", "founding_offer"];

export default function DMGeneratorPage() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [scriptType, setScriptType] = useState<ScriptType>("cold_open");
  const [profileContext, setProfileContext] = useState("");
  const [variants, setVariants] = useState<DMVariant[]>([]);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (!selectedLead) return;
    setGenerating(true);
    setError("");
    setVariants([]);

    try {
      const res = await fetch("/api/dm-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_id: selectedLead.id,
          script_type: scriptType,
          profile_context: profileContext,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Generation failed");
      }

      const data = await res.json();
      setVariants(data.variants);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setGenerating(false);
    }
  }

  async function handleSaveVariant(text: string) {
    if (!selectedLead) return;
    const res = await fetch("/api/outreach-messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lead_id: selectedLead.id,
        message_type: scriptType,
        draft_text: text,
        platform: selectedLead.platform,
      }),
    });
    if (!res.ok) {
      throw new Error("Failed to save message");
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">DM Generator</h1>
          <p className="mt-1 text-sm text-gray-500">
            Generate personalised outreach messages powered by Claude
          </p>
        </div>

        <div className="space-y-6">
          {/* Lead Selector */}
          <LeadSelector
            onSelect={(lead) => {
              setSelectedLead(lead);
              setProfileContext(lead.notes || "");
              setVariants([]);
            }}
            selectedId={selectedLead?.id}
          />

          {/* Lead Info Panel */}
          {selectedLead && (
            <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4">
              <div className="flex items-center gap-3">
                <span className="font-medium text-white">{selectedLead.name}</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-xs text-gray-300">
                  {PLATFORM_LABELS[selectedLead.platform]}
                </span>
                {selectedLead.pain_signal && (
                  <span className="rounded bg-red-500/20 px-2 py-0.5 text-xs text-red-300">
                    Pain Signal
                  </span>
                )}
              </div>
              {selectedLead.profile_url && (
                <a
                  href={selectedLead.profile_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm text-blue-400 hover:underline"
                >
                  {selectedLead.profile_url}
                </a>
              )}
              {selectedLead.notes && (
                <p className="mt-2 text-sm text-gray-400">{selectedLead.notes}</p>
              )}
            </div>
          )}

          {/* Script Type Selector */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">Script Type</label>
            <div className="grid grid-cols-3 gap-3">
              {SCRIPT_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setScriptType(type)}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    scriptType === type
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-gray-800 bg-gray-900/50 hover:border-gray-700"
                  }`}
                >
                  <div className="text-sm font-medium text-white">
                    {SCRIPT_LABELS[type]}
                  </div>
                  <div className="mt-1 text-xs text-gray-400">
                    {SCRIPT_DESCRIPTIONS[type]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Profile Context */}
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-sm text-gray-400">
                Profile Context
              </label>
              <span className="text-xs text-gray-600">
                {profileContext.length}/5000
              </span>
            </div>
            <textarea
              value={profileContext}
              onChange={(e) => setProfileContext(e.target.value.slice(0, 5000))}
              rows={5}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              placeholder="Paste their recent posts, bio, documentary credits, anything relevant..."
            />
            {selectedLead?.profile_url && (
              <p className="mt-1 text-xs text-gray-500">
                Open their{" "}
                <a
                  href={selectedLead.profile_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  profile
                </a>{" "}
                to copy relevant context
              </p>
            )}
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!selectedLead || generating}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-50"
          >
            {generating ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Generating...
              </span>
            ) : (
              "Generate 3 DM Variants"
            )}
          </button>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* Variants */}
          {variants.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-white">Your DM Variants</h2>
              {variants.map((v) => (
                <DMVariantCard
                  key={v.variant}
                  variant={v}
                  onSave={handleSaveVariant}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
