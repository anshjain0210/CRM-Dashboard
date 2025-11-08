"use client";

import { Lead } from "@/features/dashboard/pages/leads/types/lead";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  PaginationState,
  OnChangeFn,
} from "@tanstack/react-table";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useLeadColumns } from "../components/leads-table-columns";
import { LeadsTableHeaderCell } from "../components/leads-table-header-cell";
import { LeadsTablePagination } from "../components/leads-table-pagination";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

// Mock data for qualified leads (filtered from your original mock data)
const qualifiedLeads: Lead[] = [
  {
    id: "c3d4e5f6-3456-7890-1234-cdef345678",
    leadNumber: "LEAD-2025-003",
    fullName: "Michael Brown",
    email: "m.brown@example.com",
    phone: "+1 (555) 345-6789",
    company: "Tech Solutions Inc.",
    value: 25000,
    status: "qualified",
    date: "2025-03-16T09:45:00Z",
    source: "trade_show",
  },
  {
    id: "h8i9j0k1-8901-2345-6789-hijk890123",
    leadNumber: "LEAD-2025-008",
    fullName: "Amanda Thomas",
    email: "a.thomas@example.org",
    phone: "+1 (555) 890-1234",
    company: "Thomas & Co",
    value: 35000,
    status: "qualified",
    date: "2025-03-11T10:15:00Z",
    source: "website",
  },
  {
    id: "m3n4o5p6-3456-7890-1234-mnop345678",
    leadNumber: "LEAD-2025-013",
    fullName: "Daniel Jackson",
    email: "d.jackson@example.net",
    phone: "+1 (555) 345-6789",
    company: "Jackson Ltd",
    value: 40000,
    status: "qualified",
    date: "2025-03-06T13:10:00Z",
    source: "advertisement",
  },
  {
    id: "r8s9t0u1-8901-2345-6789-rstu890123",
    leadNumber: "LEAD-2025-018",
    fullName: "Mia Harris",
    email: "mia.h@example.com",
    phone: "+1 (555) 890-1234",
    company: "Harris Group",
    value: 20000,
    status: "qualified",
    date: "2025-03-01T11:15:00Z",
    source: "referral",
  }
];

interface QualifiedLeadsTableProps {
  leads: Lead[];
  totalRows: number;
  sorting: SortingState;
  onSort: OnChangeFn<SortingState>;
  pagination: PaginationState;
  onPaginationChange: OnChangeFn<PaginationState>;
  pageCount: number;
}

function QualifiedLeadsTable({
  leads,
  totalRows,
  sorting,
  onSort,
  pagination,
  onPaginationChange,
  pageCount,
}: QualifiedLeadsTableProps) {
  const columns = useLeadColumns();

  const table = useReactTable({
    data: leads,
    columns,
    state: {
      sorting,
      pagination,
    },
    pageCount,
    onSortingChange: onSort,
    onPaginationChange: onPaginationChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: true,
    manualSorting: true,
  });

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <LeadsTableHeaderCell key={header.id} header={header} />
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No qualified leads found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <Separator />
      <LeadsTablePagination table={table} totalRows={totalRows} />
    </div>
  );
}

export function QualifiedLeadsPage() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const totalRows = qualifiedLeads.length;
  const pageCount = Math.ceil(totalRows / pagination.pageSize);

  // Export qualified leads to CSV (can be opened in Excel)
  const handleExport = () => {
    try {
      if (qualifiedLeads.length === 0) {
        alert("No qualified leads to export");
        return;
      }

      // Define headers
      const headers = [
        "Lead Number",
        "Full Name",
        "Email",
        "Phone",
        "Company",
        "Value",
        "Status",
        "Source",
        "Date",
      ];

      // Map leads to rows
      const rows = qualifiedLeads.map((lead) => [
        lead.leadNumber || "",
        lead.fullName || "",
        lead.email || "",
        lead.phone || "",
        lead.company || "",
        lead.value ? `$${lead.value.toLocaleString()}` : "",
        lead.status || "",
        lead.source ? formatSource(lead.source) : "",
        lead.date ? new Date(lead.date).toLocaleDateString() : "",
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

      const filename = `qualified-leads-${new Date().toISOString().split("T")[0]}.csv`;

      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to export qualified leads. Please try again.");
    }
  };

  // Helper function to format source
  const formatSource = (source: string): string => {
    return source
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Qualified Leads</h1>
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">
            {totalRows} qualified lead{totalRows !== 1 ? 's' : ''}
          </div>
          <Button variant="outline" onClick={handleExport} disabled={totalRows === 0}>
            <Download className="size-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <QualifiedLeadsTable
          leads={qualifiedLeads}
          totalRows={totalRows}
          sorting={sorting}
          onSort={setSorting}
          pagination={pagination}
          onPaginationChange={setPagination}
          pageCount={pageCount}
        />
      </div>
    </div>
  );
}