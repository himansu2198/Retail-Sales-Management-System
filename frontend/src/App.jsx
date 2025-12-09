// src/App.jsx
import { useEffect, useState } from "react";
import { fetchTransactions } from "./services/api";

import Filters from "./components/Filters";
import TransactionsTable from "./components/TransactionsTable";
import SortDropdown from "./components/SortDropdown";
import Pagination from "./components/Pagination";

function parseSort(value) {
  const [field, dir] = value.split("_");
  let sortBy = "date";

  if (field === "quantity") sortBy = "quantity";
  if (field === "customerName") sortBy = "customerName";

  const sortOrder = dir === "asc" ? "asc" : "desc";
  return { sortBy, sortOrder };
}

export default function App() {
  // table + pagination
  const [transactions, setTransactions] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // search + sort
  const [search, setSearch] = useState("");
  const [sortValue, setSortValue] = useState("date_desc");

  // filters
  const [regions, setRegions] = useState([]);
  const [genders, setGenders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [ageRange, setAgeRange] = useState({ min: "", max: "" });
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  // loading / error
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // API call whenever something changes
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");

        const { sortBy, sortOrder } = parseSort(sortValue);

        const res = await fetchTransactions({
          page,
          pageSize,
          search: search.trim() || undefined,
          regions,
          genders,
          paymentMethods: payments,
          ageMin: ageRange.min || undefined,
          ageMax: ageRange.max || undefined,
          categories,
          tags,
          dateFrom: dateRange.from || undefined,
          dateTo: dateRange.to || undefined,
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
  }, [
    page,
    pageSize,
    search,
    regions,
    genders,
    payments,
    ageRange.min,
    ageRange.max,
    categories,
    tags,
    dateRange.from,
    dateRange.to,
    sortValue,
  ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleClearAllFilters = () => {
    setRegions([]);
    setGenders([]);
    setPayments([]);
    setAgeRange({ min: "", max: "" });
    setCategories([]);
    setTags([]);
    setDateRange({ from: "", to: "" });
    setPage(1);
  };

  const activeFiltersCount =
    regions.length +
    genders.length +
    payments.length +
    (ageRange.min ? 1 : 0) +
    (ageRange.max ? 1 : 0) +
    categories.length +
    tags.length +
    (dateRange.from ? 1 : 0) +
    (dateRange.to ? 1 : 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200">
      {/* HEADER */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-bold text-gray-900">
              Retail Sales Dashboard
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Search, filter, and analyze customer transactions
            </p>
          </div>

          <div className="hidden gap-4 sm:flex">
            <div className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-right">
              <div className="text-xs font-medium text-gray-500">
                Total Transactions
              </div>
              <div className="text-xl font-bold text-gray-900">
                {total.toLocaleString()}
              </div>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-right">
              <div className="text-xs font-medium text-gray-500">
                Active Filters
              </div>
              <div className="text-xl font-bold text-gray-900">
                {activeFiltersCount}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <main className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex gap-6">
          {/* LEFT: FILTER PANEL */}
          <div className="w-80 flex-shrink-0">
            <Filters
              regions={regions}
              genders={genders}
              payments={payments}
              ageRange={ageRange}
              categories={categories}
              tags={tags}
              dateRange={dateRange}
              onRegionsChange={(vals) => {
                setRegions(vals);
                setPage(1);
              }}
              onGendersChange={(vals) => {
                setGenders(vals);
                setPage(1);
              }}
              onPaymentsChange={(vals) => {
                setPayments(vals);
                setPage(1);
              }}
              onAgeRangeChange={(next) => {
                setAgeRange(next);
                setPage(1);
              }}
              onCategoriesChange={(vals) => {
                setCategories(vals);
                setPage(1);
              }}
              onTagsChange={(vals) => {
                setTags(vals);
                setPage(1);
              }}
              onDateRangeChange={(next) => {
                setDateRange(next);
                setPage(1);
              }}
              onClearAll={handleClearAllFilters}
            />
          </div>

          {/* RIGHT: MAIN CONTENT AREA */}
          <div className="min-w-0 flex-1">
            {/* TOP BAR: Search (left, smaller) + Sort (right) */}
            <div className="mb-6 rounded-lg bg-white px-4 py-3 shadow-sm">
              <div className="flex flex-row items-end justify-between gap-6">
                {/* Search – smaller width */}
                <div className="w-full max-w-md">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Search
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <svg
                        className="h-5 w-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                    <input
                      type="text"
                      value={search}
                      onChange={handleSearchChange}
                      placeholder="Search by customer name or phone..."
                      className="block w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                </div>

                {/* Sort – fixed size on the right */}
                <div className="w-56 flex-shrink-0">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    
                  </label>
                  <SortDropdown value={sortValue} onChange={setSortValue} />
                </div>
              </div>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4">
                <div className="flex items-center">
                  <svg
                    className="mr-3 h-5 w-5 text-red-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm font-medium text-red-800">
                    {error}
                  </span>
                </div>
              </div>
            )}

            {/* TABLE */}
            <div className="mt-1 mb-4 overflow-hidden rounded-lg bg-white shadow">
              <TransactionsTable data={transactions} loading={loading} />
            </div>

            {/* PAGINATION */}
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

          </div>
        </div>
      </main>
    </div>
  );
}
