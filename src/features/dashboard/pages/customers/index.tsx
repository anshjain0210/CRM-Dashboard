"use client";

import { Download, Plus } from "lucide-react";
import { useCustomers } from "./hooks/use-customers";
import { CustomersTable } from "./components/customers-table";
import { CustomersFilters } from "./components/customers-filters";
import { Button } from "@/components/ui/button";
import { AddCustomerModal } from "./components/add-customer-modal";
import { useState } from "react";

export function CustomersPage() {
  const {
    customers,
    allCustomers,
    pageCount,
    filters,
    sorting,
    pagination,
    updateFilters,
    handleSortingChange,
    handlePaginationChange,
    handleClearFilters,
    addCustomer
  } = useCustomers();


  const [open, setOpen] = useState(false);
  const isEmpty = allCustomers.length === 0;

  const handleExport = () => {
    try {
      // Get all filtered leads (not just current page)
      const customerToExport = allCustomers;

      if (customerToExport.length === 0) {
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
      const rows = customerToExport.map((customer: any) => [
        customer.id || "",
        customer.name || customer.fullName || "",
        customer.company || customer.companyName || "",
        customer.email || "",
        customer.phone || customer.phoneNumber || "",
        customer.status || "",
        customer.source || "",
        customer.score || "",
        customer.value || customer.estimatedValue || "",
        customer.createdAt ? new Date(customer.createdAt).toLocaleDateString() : "",
        customer.lastContact ? new Date(customer.lastContact).toLocaleDateString() : "",
        customer.owner || customer.assignedTo || "",
      ]);

      // Create CSV content
      const csvContent = [
        headers.join(","),
        ...rows.map((row: any) =>
          row
            .map((cell: any) => {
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

      const filename = `customer-export-${new Date().toISOString().split("T")[0]}.csv`;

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
        <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleExport} disabled={isEmpty}>
            <Download className="size-4" />
            Export
          </Button>
          <Button onClick={() => setOpen(true)}>
            <Plus className="size-4" />
            New Customer
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-card">
        <div className="border-b p-4">
          <CustomersFilters filters={filters} onFiltersChange={updateFilters} />
        </div>
        <div className="p-3">
          <CustomersTable
            customers={customers}
            totalRows={allCustomers.length}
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
            <h3 className="mt-4 text-lg font-semibold">No customers found</h3>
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
      <AddCustomerModal open={open} onClose={() => setOpen(false)} onSave={addCustomer} />
    </div>
  );
} 