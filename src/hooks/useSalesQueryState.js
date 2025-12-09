import { useState, useCallback } from "react";

const INITIAL_FILTERS = {
  regions: [],
  genders: [],
  productCategories: [],
  tags: [],
  paymentMethods: [],
  minAge: "",
  maxAge: "",
  startDate: "",
  endDate: ""
};

export function useSalesQueryState() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const [sort, setSort] = useState({
    sortBy: "date",
    sortOrder: "desc"
  });

  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10
  });

  const updateFilterList = useCallback((field, value) => {
    setFilters(prev => {
      const list = new Set(prev[field]);
      if (list.has(value)) {
        list.delete(value);
      } else {
        list.add(value);
      }
      return { ...prev, [field]: Array.from(list) };
    });
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  const updateFilterField = useCallback((field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  const updateSearch = useCallback((term) => {
    setSearch(term);
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  const updateSort = useCallback((sortBy) => {
    setSort({
      sortBy,
      sortOrder: sortBy === "date" ? "desc" : "asc"
    });
  }, []);

  const setPage = useCallback((page) => {
    setPagination(prev => ({ ...prev, page }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  return {
    search,
    filters,
    sort,
    pagination,
    updateSearch,
    updateFilterList,
    updateFilterField,
    updateSort,
    setPage,
    resetFilters
  };
}
