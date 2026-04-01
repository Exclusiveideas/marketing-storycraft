"use client";

import { LeadStatus, STATUS_LABELS } from "@/lib/types";

const STATUS_COLORS: Record<LeadStatus, string> = {
  lead: "bg-gray-500/20 text-gray-300",
  contacted: "bg-blue-500/20 text-blue-300",
  replied: "bg-yellow-500/20 text-yellow-300",
  call_booked: "bg-purple-500/20 text-purple-300",
  founding_member: "bg-green-500/20 text-green-300",
  closed: "bg-red-500/20 text-red-300",
};

export default function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
