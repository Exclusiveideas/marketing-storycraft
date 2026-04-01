"use client";

import { useCallback, useEffect, useState } from "react";
import { Lead, LeadStatus, LEAD_STATUSES, STATUS_LABELS } from "@/lib/types";
import LeadTable from "@/components/LeadTable";
import AddLeadModal from "@/components/AddLeadModal";

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const fetchLeads = useCallback(async () => {
    const res = await fetch(`/api/leads?status=${filter}`);
    const data = await res.json();
    setLeads(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [filter]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  async function handleStatusChange(id: string, status: LeadStatus) {
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchLeads();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/leads/${id}`, { method: "DELETE" });
    fetchLeads();
  }

  function handleSave() {
    setModalOpen(false);
    setEditingLead(null);
    fetchLeads();
  }

  function handleEdit(lead: Lead) {
    setEditingLead(lead);
    setModalOpen(true);
  }

  const overdueCount = leads.filter(
    (l) => l.follow_up_due_at && new Date(l.follow_up_due_at) < new Date(new Date().toDateString())
  ).length;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Outreach Engine</h1>
            <p className="mt-1 text-sm text-gray-500">
              {leads.length} lead{leads.length !== 1 ? "s" : ""}
              {overdueCount > 0 && (
                <span className="ml-2 text-red-400">
                  {overdueCount} overdue follow-up{overdueCount !== 1 ? "s" : ""}
                </span>
              )}
            </p>
          </div>
          <button
            onClick={() => {
              setEditingLead(null);
              setModalOpen(true);
            }}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
          >
            + Add Lead
          </button>
        </div>

        {/* Status Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              filter === "all"
                ? "bg-gray-700 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            All
          </button>
          {LEAD_STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === s
                  ? "bg-gray-700 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>

        {/* Lead Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-600 border-t-blue-500" />
          </div>
        ) : (
          <LeadTable
            leads={leads}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        )}

        {/* Add/Edit Modal */}
        <AddLeadModal
          isOpen={modalOpen}
          onClose={() => {
            setModalOpen(false);
            setEditingLead(null);
          }}
          onSave={handleSave}
          editingLead={editingLead}
        />
      </div>
    </div>
  );
}
