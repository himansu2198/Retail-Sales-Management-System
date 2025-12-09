// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import RegionFilter from "../components/Filters/RegionFilter";
import GenderFilter from "../components/Filters/GenderFilter";
import PaymentFilter from "../components/Filters/PaymentFilter";
import SearchBar from "../components/SearchBar";
import SortDropdown from "../components/SortDropdown";
import Pagination from "../components/Pagination";
import TransactionTable from "../components/TransactionTable";
import { fetchTransactions } from "../services/api";
import "../styles/Dashboard.css";

const REGION_MAP = {
  north: "North",
  south: "South",
  east: "East",
  west: "West",
  central: "Central",
};

const GENDER_MAP = {
  male: "Male",
  female: "Female",
  other: "Other",
};

const PAYMENT_MAP = {
  credit_card: "Credit Card",
  debit_card: "Debit Card",
  upi: "UPI",
  cash: "Cash",
};

function mapSort(sortOption) {
  switch (sortOption) {
    case "date-newest":
      return { sortBy: "date", sortOrder: "desc" };
    case "date-oldest":
      return { sortBy: "date", sortOrder: "asc" };
    case "amount-high":
      return { sortBy: "finalAmount", sortOrder: "desc" };
    case "amount-low":
      return { sortBy: "finalAmount", sortOrder: "asc" };
    case "name-az":
      return { sortBy: "customerName", sortOrder: "asc" };
    default:
      return { sortBy: "date", sortOrder: "desc" };
  }
}

export default function Dashboard() {
  const [activeFilters, setActiveFilters] = useState({
    region: null,
    gender: null,
    payment: null,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("date-newest");

  const [transactions, setTransactions] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFilterChange = (filterType, value) => {
    setActiveFilters((prev) => ({
      ...prev,
      [filterType]: prev[filterType] === value ? null : value,
    }));
    setPage(1);
  };

  const clearAllFilters = () => {
    setActiveFilters({ region: null, gender: null, payment: null });
    setPage(1);
  };

  const activeFilterCount = Object.values(activeFilters).filter(Boolean).length;

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");

        const { sortBy, sortOrder } = mapSort(sortOption);

        const regionParam = activeFilters.region
          ? REGION_MAP[activeFilters.region]
          : undefined;
        const genderParam = activeFilters.gender
          ? GENDER_MAP[activeFilters.gender]
          : undefined;
        const paymentParam = activeFilters.payment
          ? PAYMENT_MAP[activeFilters.payment]
          : undefined;

        const res = await fetchTransactions({
          page,
          pageSize,
          search: searchTerm.trim() || undefined,
          regions: regionParam ? [regionParam] : [],
          genders: genderParam ? [genderParam] : [],
          paymentMethods: paymentParam ? [paymentParam] : [],
          sortBy,
          sortOrder,
        });

        setTransactions(res.data || []);
        setTotal(res.total || 0);
      } catch (err) {
        console.error(err);
        setError("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [page, pageSize, searchTerm, activeFilters, sortOption]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="dashboard-container">
      {/* HEADER */}
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Retail Sales Dashboard</h1>
          <p className="dashboard-subtitle">
            Search, filter, and analyze customer transactions
          </p>
        </div>

        <div className="header-stats">
          <div className="stat-card">
            <span className="stat-label">Total Transactions</span>
            <span className="stat-value">{total.toLocaleString()}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Active Filters</span>
            <span className="stat-value">{activeFilterCount}</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT: sidebar + main panel */}
      <div className="dashboard-content">
        {/* LEFT: FILTERS SIDEBAR */}
        <aside className="filters-sidebar">
          <div className="filters-header">
            <h2>Filters</h2>
            {activeFilterCount > 0 && (
              <button className="clear-filters-btn" onClick={clearAllFilters}>
                Clear all
              </button>
            )}
          </div>

          <div className="filters-content">
            {/* Region */}
            <RegionFilter
              selected={activeFilters.region}
              onSelect={(region) => handleFilterChange("region", region)}
            />

            <div className="filter-divider" />

            {/* Gender */}
            <GenderFilter
              selected={activeFilters.gender}
              onSelect={(gender) => handleFilterChange("gender", gender)}
            />

            <div className="filter-divider" />

            {/* Payment */}
            <PaymentFilter
              selected={activeFilters.payment}
              onSelect={(payment) => handleFilterChange("payment", payment)}
            />
          </div>
        </aside>

        {/* RIGHT: MAIN PANEL (search + sort + table + pagination) */}
        <section className="main-panel">
          {/* top row: search + sort in one line */}
          <div className="top-controls">
            <SearchBar value={searchTerm} onChange={setSearchTerm} />

            <div className="controls-right">
              <SortDropdown value={sortOption} onChange={setSortOption} />
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="active-filters-bar">
              <span className="active-filters-label">Active Filters:</span>

              {activeFilters.region && (
                <span className="active-filter-chip">
                  Region: {REGION_MAP[activeFilters.region]}
                  <button
                    type="button"
                    onClick={() =>
                      handleFilterChange("region", activeFilters.region)
                    }
                  >
                    ×
                  </button>
                </span>
              )}

              {activeFilters.gender && (
                <span className="active-filter-chip">
                  Gender: {GENDER_MAP[activeFilters.gender]}
                  <button
                    type="button"
                    onClick={() =>
                      handleFilterChange("gender", activeFilters.gender)
                    }
                  >
                    ×
                  </button>
                </span>
              )}

              {activeFilters.payment && (
                <span className="active-filter-chip">
                  Payment: {PAYMENT_MAP[activeFilters.payment]}
                  <button
                    type="button"
                    onClick={() =>
                      handleFilterChange("payment", activeFilters.payment)
                    }
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Error */}
          {error && <div className="error-message">{error}</div>}

          {/* Table */}
          <div className="table-section">
            <TransactionTable data={transactions} loading={loading} />
          </div>

          {/* Pagination */}
          <div className="pagination-section">
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </section>
      </div>
    </div>
  );
}


