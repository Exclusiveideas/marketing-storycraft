"use client";

import { useEffect, useState } from "react";
import { Lead, PLATFORM_LABELS } from "@/lib/types";

interface LeadSelectorProps {
  onSelect: (lead: Lead) => void;
  selectedId?: string;
}

export default function LeadSelector({ onSelect, selectedId }: LeadSelectorProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch("/api/leads")
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((data) => setLeads(Array.isArray(data) ? data : []))
      .catch(() => setLeads([]));
  }, []);

  const filtered = leads.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  const selected = leads.find((l) => l.id === selectedId);

  return (
    <div className="relative">
      <label className="mb-1 block text-sm text-gray-400">Select Lead</label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2.5 text-left text-white focus:border-blue-500 focus:outline-none"
      >
        {selected ? (
          <span>
            {selected.name}{" "}
            <span className="text-gray-500">
              ({PLATFORM_LABELS[selected.platform]})
            </span>
          </span>
        ) : (
          <span className="text-gray-500">Choose a lead...</span>
        )}
      </button>

      {open && (
        <div className="absolute z-20 mt-1 w-full rounded-lg border border-gray-700 bg-gray-900 shadow-xl">
          <div className="p-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads..."
              className="w-full rounded border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              autoFocus
            />
          </div>
          <div className="max-h-60 overflow-y-auto">
            {filtered.length === 0 ? (
              <p className="px-3 py-2 text-sm text-gray-500">No leads found</p>
            ) : (
              filtered.map((lead) => (
                <button
                  key={lead.id}
                  onClick={() => {
                    onSelect(lead);
                    setOpen(false);
                    setSearch("");
                  }}
                  className={`w-full px-3 py-2 text-left text-sm transition-colors hover:bg-gray-800 ${
                    lead.id === selectedId ? "bg-gray-800 text-white" : "text-gray-300"
                  }`}
                >
                  <span className="font-medium">{lead.name}</span>
                  <span className="ml-2 text-gray-500">
                    {PLATFORM_LABELS[lead.platform]}
                  </span>
                  {lead.pain_signal && (
                    <span className="ml-2 rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] text-red-300">
                      PAIN
                    </span>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
