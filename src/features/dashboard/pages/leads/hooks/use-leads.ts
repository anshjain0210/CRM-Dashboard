import { useState, useMemo } from "react";
import { Lead, LeadFilters } from "@/features/dashboard/pages/leads/types/lead";
import { mockLeads } from "../data/mock-leads";
import {
  SortingState,
  PaginationState,
  OnChangeFn,
} from "@tanstack/react-table";

interface UseLeadsProps {
  initialLeads?: Lead[];
}

export function useLeads({ initialLeads = mockLeads }: UseLeadsProps = {}) {

  // ✅ Store leads in state so we can modify them
  const [allLeads, setAllLeads] = useState<Lead[]>(initialLeads);

  const [filters, setFilters] = useState<LeadFilters>({
    status: "all",
    search: "",
    dateRange: {
      from: undefined,
      to: undefined,
    },
  });

  const [sorting, setSorting] = useState<SortingState>([
    { id: "date", desc: true },
  ]);

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  // ✅ Filter on allLeads instead of initialLeads
  const filteredLeads = useMemo(() => {
    return allLeads.filter((lead) => {
      if (filters.status !== "all" && lead.status !== filters.status) return false;

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const searchable = [
          lead.leadNumber || "",
          lead.fullName || "",
          lead.email || "",
          lead.company || "",
        ]
          .filter(Boolean)
          .map((f) => f.toLowerCase());

        if (!searchable.some((field) => field.includes(searchLower))) return false;
      }

      if (filters.dateRange.from || filters.dateRange.to) {
        const leadDate = new Date(lead.date);
        if (filters.dateRange.from && leadDate < filters.dateRange.from) return false;
        if (filters.dateRange.to && leadDate > filters.dateRange.to) return false;
      }

      return true;
    });
  }, [allLeads, filters]);

  const addLead = (newLead: any) => {
    const leadWithId = {
      ...newLead,
      leadNumber: generateNextLeadId(),
      date: new Date().toISOString(),
    };

    setAllLeads((prev: any) => [leadWithId, ...prev]);
  };

  const paginatedAndSortedLeads = useMemo(() => {
    if (filteredLeads.length === 0) return [];
    return filteredLeads.slice(
      pagination.pageIndex * pagination.pageSize,
      pagination.pageIndex * pagination.pageSize + pagination.pageSize
    );
  }, [filteredLeads, pagination]);

  const updateFilters = (newFilters: Partial<LeadFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  const handleSortingChange: OnChangeFn<SortingState> = (updaterOrValue) => {
    setSorting(
      updaterOrValue instanceof Function
        ? updaterOrValue(sorting)
        : updaterOrValue
    );
  };

  const handlePaginationChange: OnChangeFn<PaginationState> = (
    updaterOrValue
  ) => {
    setPagination(
      updaterOrValue instanceof Function
        ? updaterOrValue(pagination)
        : updaterOrValue
    );
  };

  const handleClearFilters = () => {
    setFilters({ status: "all", search: "", dateRange: { from: undefined, to: undefined } });
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  const generateNextLeadId = () => {
    if (!initialLeads.length) return "LEAD-1001";

    const lastId = initialLeads[0].leadNumber || "LEAD-1000";
    const lastNumber = parseInt(lastId.split("-")[1]);
    return `LEAD-${lastNumber + 1}`;
  };

  return {
    leads: paginatedAndSortedLeads,
    allLeads: filteredLeads,
    pageCount: Math.ceil(filteredLeads.length / pagination.pageSize),

    filters,
    sorting,
    pagination,

    updateFilters,
    handleSortingChange,
    handlePaginationChange,
    handleClearFilters,
    addLead,
  };
}
