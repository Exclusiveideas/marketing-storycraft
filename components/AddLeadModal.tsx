"use client";

import { useState } from "react";
import { Lead, LeadStatus, Platform, LEAD_STATUSES, STATUS_LABELS, PLATFORM_LABELS } from "@/lib/types";

interface AddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (lead: Lead) => void;
  editingLead?: Lead | null;
}

export default function AddLeadModal({ isOpen, onClose, onSave, editingLead }: AddLeadModalProps) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name") as string,
      platform: form.get("platform") as Platform,
      profile_url: form.get("profile_url") as string,
      email: (form.get("email") as string) || null,
      notes: form.get("notes") as string,
      status: form.get("status") as LeadStatus,
      pain_signal: form.get("pain_signal") === "on",
      follow_up_due_at: (form.get("follow_up_due_at") as string) || null,
    };

    try {
      setError("");
      const url = editingLead ? `/api/leads/${editingLead.id}` : "/api/leads";
      const method = editingLead ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Failed to save lead");
      }

      const saved = await res.json();
      onSave(saved);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save lead");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-xl border border-gray-700 bg-gray-900 p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            {editingLead ? "Edit Lead" : "Add Lead"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-gray-400">Name *</label>
            <input
              name="name"
              required
              defaultValue={editingLead?.name || ""}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              placeholder="Full name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm text-gray-400">Platform</label>
              <select
                name="platform"
                defaultValue={editingLead?.platform || "twitter"}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
              >
                {(Object.keys(PLATFORM_LABELS) as Platform[]).map((p) => (
                  <option key={p} value={p}>{PLATFORM_LABELS[p]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-400">Status</label>
              <select
                name="status"
                defaultValue={editingLead?.status || "lead"}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
              >
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-400">Profile URL</label>
            <input
              name="profile_url"
              defaultValue={editingLead?.profile_url || ""}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              placeholder="https://twitter.com/..."
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-400">Email</label>
            <input
              name="email"
              type="email"
              defaultValue={editingLead?.email || ""}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-400">Follow-up Due</label>
            <input
              name="follow_up_due_at"
              type="date"
              defaultValue={editingLead?.follow_up_due_at?.split("T")[0] || ""}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-400">Notes</label>
            <textarea
              name="notes"
              rows={3}
              defaultValue={editingLead?.notes || ""}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              placeholder="Doc credits, pain signals, context..."
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              name="pain_signal"
              type="checkbox"
              defaultChecked={editingLead?.pain_signal || false}
              className="h-4 w-4 rounded border-gray-600 bg-gray-800 text-blue-500"
            />
            <label className="text-sm text-gray-400">Pain signal detected</label>
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50"
            >
              {saving ? "Saving..." : editingLead ? "Update" : "Add Lead"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
