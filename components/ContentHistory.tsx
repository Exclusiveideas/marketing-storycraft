"use client";

import { useState } from "react";
import { ContentDraft } from "@/lib/types";

export default function ContentHistory({ drafts }: { drafts: ContentDraft[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (drafts.length === 0) return null;

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-white">Saved Drafts</h2>
      <div className="space-y-2">
        {drafts.map((draft) => (
          <div
            key={draft.id}
            className="rounded-xl border border-gray-800 bg-gray-900/50"
          >
            <button
              onClick={() =>
                setExpandedId(expandedId === draft.id ? null : draft.id)
              }
              className="flex w-full items-center justify-between px-4 py-3 text-left"
            >
              <div>
                <span className="text-sm font-medium text-white">
                  {draft.topic}
                </span>
                <span className="ml-3 rounded bg-gray-700 px-2 py-0.5 text-xs text-gray-300">
                  {draft.platform}
                </span>
              </div>
              <span className="text-xs text-gray-500">
                {new Date(draft.created_at).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </button>
            {expandedId === draft.id && (
              <div className="border-t border-gray-800 px-4 py-3">
                <pre className="whitespace-pre-wrap text-sm text-gray-300">
                  {draft.draft_text}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
