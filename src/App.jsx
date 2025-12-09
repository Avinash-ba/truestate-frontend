import { useEffect, useState, useMemo } from "react";
import SearchBar from "./components/SearchBar.jsx";
import FilterPanel from "./components/FilterPanel.jsx";
import SortDropdown from "./components/SortDropdown.jsx";
import TransactionsTable from "./components/TransactionsTable.jsx";
import PaginationControls from "./components/PaginationControls.jsx";

import { useSalesQueryState } from "./hooks/useSalesQueryState.js";
import { buildQueryParams } from "./utils/queryString.js";
import { fetchSales } from "./services/api.js";

export default function App() {
  const {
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
  } = useSalesQueryState();

  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 1
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const params = buildQueryParams(search, filters, sort, pagination);
        const res = await fetchSales(params);
        setRows(res.data || []);
        setMeta(res.meta || meta);
      } catch (err) {
        console.error("Error fetching sales:", err);
        setRows([]);
        setMeta(prev => ({ ...prev, total: 0, totalPages: 1 }));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [search, filters, sort, pagination.page]);

  const summary = useMemo(() => {
    const totalOnPage = rows.reduce(
      (sum, r) => sum + (Number(r.finalAmount) || 0),
      0
    );
    const avgTicket = rows.length ? totalOnPage / rows.length : 0;
    return {
      totalOnPage,
      avgTicket
    };
  }, [rows]);

  const formatShortCurrency = (val) => {
    if (!val) return "₹0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-main">
          <h1>Retail Sales Management</h1>
          <p className="header-subtitle">
            Interactive sales explorer built for the TruEstate SDE Intern
            assignment. Search, slice and sort 1M+ transactions in real time.
          </p>
        </div>
      </header>

      <main className="app-main">
        <FilterPanel
          filters={filters}
          onToggleListFilter={updateFilterList}
          onChangeField={updateFilterField}
          onReset={resetFilters}
        />

        <section className="content">
          <div className="kpi-row">
            <div className="kpi-card">
              <span className="kpi-label">Records (filtered)</span>
              <div className="kpi-value">{meta.total.toLocaleString()}</div>
              <span className="kpi-hint">
                Page {meta.page} of {meta.totalPages}
              </span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Revenue on this page</span>
              <div className="kpi-value">
                {formatShortCurrency(summary.totalOnPage)}
              </div>
              <span className="kpi-hint">
                Sum of Final Amount for current page
              </span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Avg ticket size</span>
              <div className="kpi-value">
                {formatShortCurrency(summary.avgTicket)}
              </div>
              <span className="kpi-hint">
                Final Amount ÷ rows on this page
              </span>
            </div>
          </div>

          <div className="content-top">
            <SearchBar value={search} onChange={updateSearch} />
            <SortDropdown sortBy={sort.sortBy} onChange={updateSort} />
          </div>

          <TransactionsTable data={rows} loading={loading} />

          <PaginationControls meta={meta} onPageChange={setPage} />
        </section>
      </main>
    </div>
  );
}
