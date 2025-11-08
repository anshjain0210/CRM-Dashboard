"use client";

import Link from "next/link";
import { Plus, Download } from "lucide-react";
import { useLeads } from "./hooks/use-leads";
import { LeadsTable } from "./components/leads-table";
import { LeadsFilters } from "./components/leads-filters";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { NewLeadModal } from "./components/new-lead-modal";

export function LeadsPage() {

  const [openModal, setOpenModal] = useState(false);
  const {
    leads,
    allLeads,
    pageCount,
    filters,
    sorting,
    pagination,
    updateFilters,
    handleSortingChange,
    handlePaginationChange,
    handleClearFilters,
    addLead,
  } = useLeads();

  const isEmpty = allLeads.length === 0;

  // Export leads to CSV (can be opened in Excel)
  const handleExport = () => {
    try {
      // Get all filtered leads (not just current page)
      const leadsToExport = allLeads;

      if (leadsToExport.length === 0) {
        alert("No leads to export");
        return;
      }

      // Define headers - adjust these based on your Lead data structure
      const headers = [
        "ID",
        "Name",
        "Company",
        "Email",
        "Phone",
        "Status",
        "Source",
        "Score",
        "Value",
        "Created Date",
        "Last Contact",
        "Owner",
      ];

      // Map leads to rows - adjust field names based on your actual Lead type
      const rows = leadsToExport.map((lead: any) => [
        lead.id || "",
        lead.name || lead.fullName || "",
        lead.company || lead.companyName || "",
        lead.email || "",
        lead.phone || lead.phoneNumber || "",
        lead.status || "",
        lead.source || "",
        lead.score || "",
        lead.value || lead.estimatedValue || "",
        lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : "",
        lead.lastContact ? new Date(lead.lastContact).toLocaleDateString() : "",
        lead.owner || lead.assignedTo || "",
      ]);

      // Create CSV content
      const csvContent = [
        headers.join(","),
        ...rows.map((row) =>
          row
            .map((cell) => {
              // Escape quotes and wrap in quotes if contains comma or quotes
              const cellStr = String(cell);
              if (cellStr.includes(",") || cellStr.includes('"') || cellStr.includes("\n")) {
                return `"${cellStr.replace(/"/g, '""')}"`;
              }
              return cellStr;
            })
            .join(",")
        ),
      ].join("\n");

      // Create blob and download
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);

      const filename = `leads-export-${new Date().toISOString().split("T")[0]}.csv`;

      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to export leads. Please try again.");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Leads</h1>
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleExport} disabled={isEmpty}>
            <Download className="size-4" />
            Export
          </Button>
          <Button onClick={() => setOpenModal(true)}>
            <Plus className="size-4" />
            New Lead
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-card">
        <div className="border-b p-4">
          <LeadsFilters filters={filters} onFiltersChange={updateFilters} />
        </div>
        <div className="p-3">
          <LeadsTable
            leads={leads}
            totalRows={allLeads.length}
            sorting={sorting}
            onSort={handleSortingChange}
            pagination={pagination}
            onPaginationChange={handlePaginationChange}
            pageCount={pageCount}
          />
        </div>
      </div>

      {isEmpty && (
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center animate-in fade-in-50">
          <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
            <h3 className="mt-4 text-lg font-semibold">No leads found</h3>
            <p className="mb-4 mt-2 text-sm text-muted-foreground">
              Try adjusting your search or filter to find what you are looking
              for.
            </p>
            <Button variant="outline" onClick={handleClearFilters}>
              Clear Filters
            </Button>
          </div>
        </div>

      )}

      <NewLeadModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSave={addLead}
        nextLeadId={
          allLeads.length > 0
            ? `LEAD-${parseInt(allLeads[0].leadNumber?.split("-")[1] || "1000") + 1}`
            : "LEAD-1001"
        }
      />
    </div>
  );
}