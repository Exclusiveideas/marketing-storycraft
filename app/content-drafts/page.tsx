"use client";

import { useEffect, useState } from "react";
import { ContentAngle, ContentDraft, ContentPlatform, ANGLE_LABELS } from "@/lib/types";
import TwitterThread from "@/components/TwitterThread";
import LinkedInPost from "@/components/LinkedInPost";
import ContentHistory from "@/components/ContentHistory";

const PLATFORMS: { value: ContentPlatform; label: string }[] = [
  { value: "twitter", label: "Twitter/X" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "both", label: "Both" },
];

const ANGLES: ContentAngle[] = ["educational", "cautionary", "authority"];

export default function ContentDraftsPage() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState<ContentPlatform>("both");
  const [angle, setAngle] = useState<ContentAngle>("educational");
  const [drafts, setDrafts] = useState<{ twitter?: string; linkedin?: string } | null>(null);
  const [history, setHistory] = useState<ContentDraft[]>([]);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/content-drafts")
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((data) => setHistory(Array.isArray(data) ? data : []))
      .catch(() => setHistory([]));
  }, []);

  async function handleGenerate() {
    if (!topic.trim()) return;
    setGenerating(true);
    setError("");
    setDrafts(null);
    setSaved(false);

    try {
      const res = await fetch("/api/content-drafts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, platform, angle }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Generation failed");
      }

      const data = await res.json();
      setDrafts(data.drafts);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setGenerating(false);
    }
  }

  async function handleSave() {
    if (!drafts) return;
    setSaving(true);

    try {
      const draftText = JSON.stringify(drafts);
      const res = await fetch("/api/content-drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, platform, draft_text: draftText }),
      });

      if (res.ok) {
        const savedDraft = await res.json();
        setHistory((prev) => [savedDraft, ...prev]);
        setSaved(true);
      } else {
        setError("Failed to save draft");
      }
    } catch {
      setError("Failed to save draft");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Content Drafts</h1>
          <p className="mt-1 text-sm text-gray-500">
            Generate Twitter threads and LinkedIn posts from a single idea
          </p>
        </div>

        <div className="space-y-6">
          {/* Topic Input */}
          <div>
            <label className="mb-1 block text-sm text-gray-400">
              Topic or Story
            </label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              placeholder='e.g. "The Leaving Neverland timeline error that almost derailed the whole project" or "Why most documentary filmmakers spend 3 months on research that should take 3 days"'
            />
          </div>

          {/* Platform Selector */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">Platform</label>
            <div className="flex gap-2">
              {PLATFORMS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPlatform(p.value)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    platform === p.value
                      ? "bg-blue-600 text-white"
                      : "border border-gray-700 text-gray-400 hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Angle Selector */}
          <div>
            <label className="mb-2 block text-sm text-gray-400">Content Angle</label>
            <div className="flex gap-2">
              {ANGLES.map((a) => (
                <button
                  key={a}
                  onClick={() => setAngle(a)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    angle === a
                      ? "bg-blue-600 text-white"
                      : "border border-gray-700 text-gray-400 hover:text-white"
                  }`}
                >
                  {ANGLE_LABELS[a]}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!topic.trim() || generating}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-50"
          >
            {generating ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Generating...
              </span>
            ) : (
              "Generate Content"
            )}
          </button>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* Generated Drafts */}
          {drafts && (
            <div className="space-y-6">
              {drafts.twitter && <TwitterThread thread={drafts.twitter} />}
              {drafts.linkedin && <LinkedInPost post={drafts.linkedin} />}

              <button
                onClick={handleSave}
                disabled={saving || saved}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-500 disabled:opacity-50"
              >
                {saved ? "Saved" : saving ? "Saving..." : "Save Draft"}
              </button>
            </div>
          )}

          {/* History */}
          <div className="border-t border-gray-800 pt-6">
            <ContentHistory drafts={history} />
          </div>
        </div>
      </div>
    </div>
  );
}
