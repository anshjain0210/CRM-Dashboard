import { useState, useMemo } from "react";
import {
  Customer,
  CustomerFilters,
} from "@/features/dashboard/pages/customers/types/customer";
import { mockCustomers } from "../data/mock-customers";
import {
  SortingState,
  PaginationState,
  OnChangeFn,
} from "@tanstack/react-table";

interface UseCustomersProps {
  initialCustomers?: Customer[];
}

export function useCustomers({ initialCustomers = mockCustomers }: UseCustomersProps = {}) {
  // ✅ Keep modifiable state
  const [allCustomers, setAllCustomers] = useState<Customer[]>(initialCustomers);

  const [filters, setFilters] = useState<CustomerFilters>({
    status: "all",
    search: "",
    dateRange: {
      from: undefined,
      to: undefined,
    },
  });

  const [sorting, setSorting] = useState<SortingState>([
    { id: "dateJoined", desc: true },
  ]);

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  // ✅ Filter logic
  const filteredCustomers = useMemo(() => {
    return allCustomers.filter((customer) => {
      if (filters.status !== "all" && customer.status !== filters.status) return false;

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const searchableFields = [
          customer.customerNumber,
          customer.fullName,
          customer.email,
          customer.company,
          customer.location,
        ].map((field) => field.toLowerCase());

        if (!searchableFields.some((field) => field.includes(searchLower))) return false;
      }

      if (filters.dateRange.from || filters.dateRange.to) {
        const date = new Date(customer.dateJoined);
        if (filters.dateRange.from && date < filters.dateRange.from) return false;
        if (filters.dateRange.to && date > filters.dateRange.to) return false;
      }

      return true;
    });
  }, [allCustomers, filters]);

  // ✅ Sorting + Pagination
  const paginatedAndSortedCustomers = useMemo(() => {
    let sortedData = [...filteredCustomers];

    if (sorting.length) {
      const { id, desc } = sorting[0];
      sortedData.sort((a, b) => {
        if (a[id as keyof Customer] < b[id as keyof Customer]) return desc ? 1 : -1;
        if (a[id as keyof Customer] > b[id as keyof Customer]) return desc ? -1 : 1;
        return 0;
      });
    }

    const start = pagination.pageIndex * pagination.pageSize;
    return sortedData.slice(start, start + pagination.pageSize);
  }, [filteredCustomers, sorting, pagination]);

  // ✅ Add Customer Function
  const addCustomer = (newCustomer: Customer) => {
    setAllCustomers((prev) => [...prev, newCustomer]);
  };

  // ✅ Filter Management
  const updateFilters = (newFilters: Partial<CustomerFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
    setSorting(updater instanceof Function ? updater(sorting) : updater);
  };

  const handlePaginationChange: OnChangeFn<PaginationState> = (updater) => {
    setPagination(updater instanceof Function ? updater(pagination) : updater);
  };

  const handleClearFilters = () => {
    setFilters({ status: "all", search: "", dateRange: { from: undefined, to: undefined } });
  };

  return {
    customers: paginatedAndSortedCustomers,
    allCustomers,
    pageCount: Math.ceil(filteredCustomers.length / pagination.pageSize),
    filters,
    sorting,
    pagination,
    updateFilters,
    handleSortingChange,
    handlePaginationChange,
    handleClearFilters,
    addCustomer,
  };
}
