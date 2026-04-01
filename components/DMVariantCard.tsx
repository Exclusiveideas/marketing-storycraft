"use client";

import { useState } from "react";
import { DMVariant } from "@/lib/types";

interface DMVariantCardProps {
  variant: DMVariant;
  onSave: (text: string) => Promise<void>;
}

export default function DMVariantCard({ variant, onSave }: DMVariantCardProps) {
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(variant.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleSave() {
    setSaving(true);
    setSaveError(false);
    try {
      await onSave(variant.text);
      setSaved(true);
    } catch {
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium text-gray-400">
          Variant {variant.variant}
        </span>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="rounded-lg px-3 py-1 text-xs font-medium text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={handleSave}
            disabled={saving || saved}
            title={saveError ? "Save failed — click to retry" : undefined}
            className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-50"
          >
            {saved ? "Saved" : saving ? "Saving..." : saveError ? "Retry Save" : "Save & Mark Sent"}
          </button>
        </div>
      </div>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-200">
        {variant.text}
      </p>
    </div>
  );
}
