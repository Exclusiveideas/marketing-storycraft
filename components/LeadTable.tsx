"use client";

import { Lead, LeadStatus, LEAD_STATUSES, STATUS_LABELS, PLATFORM_LABELS } from "@/lib/types";

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: LeadStatus) => void;
}

function isOverdue(dateStr: string | null): boolean {
  if (!dateStr) return false;
  return new Date(dateStr) < new Date(new Date().toDateString());
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

export default function LeadTable({ leads, onEdit, onDelete, onStatusChange }: LeadTableProps) {
  if (leads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-gray-800 bg-gray-900/50 py-20">
        <p className="text-lg text-gray-400">No leads yet</p>
        <p className="mt-1 text-sm text-gray-600">Add your first lead to get started</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-800">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-800 bg-gray-900/80 text-xs uppercase text-gray-400">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Platform</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Last Contacted</th>
            <th className="px-4 py-3 font-medium">Follow-up</th>
            <th className="px-4 py-3 font-medium">Notes</th>
            <th className="px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800/50">
          {leads.map((lead) => (
            <tr
              key={lead.id}
              className={`bg-gray-900/30 transition-colors hover:bg-gray-800/50 ${
                isOverdue(lead.follow_up_due_at) ? "border-l-2 border-l-red-500" : ""
              }`}
            >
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
                {lead.pain_signal && (
                  <span className="ml-2 inline-block rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] text-red-300">
                    PAIN
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-gray-400">
                {PLATFORM_LABELS[lead.platform] || lead.platform}
              </td>
              <td className="px-4 py-3">
                <select
                  value={lead.status}
                  onChange={(e) => onStatusChange(lead.id, e.target.value as LeadStatus)}
                  className="rounded border border-gray-700 bg-transparent px-1 py-0.5 text-xs text-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-gray-900">
                      {STATUS_LABELS[s]}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-4 py-3 text-gray-400">
                {formatDate(lead.last_contacted_at)}
              </td>
              <td className="px-4 py-3">
                <span className={isOverdue(lead.follow_up_due_at) ? "font-medium text-red-400" : "text-gray-400"}>
                  {formatDate(lead.follow_up_due_at)}
                  {isOverdue(lead.follow_up_due_at) && " (overdue)"}
                </span>
              </td>
              <td className="max-w-[200px] truncate px-4 py-3 text-gray-500">
                {lead.notes || "—"}
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(lead)}
                    className="text-xs text-gray-400 hover:text-white"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete ${lead.name}?`)) onDelete(lead.id);
                    }}
                    className="text-xs text-gray-400 hover:text-red-400"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
