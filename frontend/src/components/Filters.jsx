import { useState } from "react";

// Small helper to toggle a value in an array
function toggleInArray(list, value) {
  if (list.includes(value)) {
    return list.filter((v) => v !== value);
  }
  return [...list, value];
}

export default function Filters({
  regions,
  genders,
  payments,
  ageRange,
  categories,
  tags,
  dateRange,
  onRegionsChange,
  onGendersChange,
  onPaymentsChange,
  onAgeRangeChange,
  onCategoriesChange,
  onTagsChange,
  onDateRangeChange,
  onClearAll,
}) {
  // Accordion open/close state for each section
  const [open, setOpen] = useState({
    region: true,
    gender: true,
    age: false,
    category: false,
    tags: false,
    payment: true,
    date: false,
  });

  const toggleSection = (key) =>
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  const regionOptions = ["North", "South", "East", "West", "Central"];
  const genderOptions = ["Male", "Female"];
  const paymentOptions = [
    "UPI",
    "Credit Card",
    "Debit Card",
    "Wallet",
    "Net Banking",
    "Cash",
  ];

  // You can adjust these to exactly match your CSV values
  const categoryOptions = ["Electronics", "Clothing", "Beauty", "Home", "Sports"];
  const tagOptions = [
    "wireless",
    "smart",
    "portable",
    "organic",
    "beauty",
    "makeup",
    "gadgets",
    "cotton",
    "formal",
    "casual",
  ];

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

  const sectionHeaderClasses =
    "flex w-full items-center justify-between rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wide text-gray-500 cursor-pointer hover:bg-gray-50";

  const chevron = (isOpen) => (
    <span
      className={`text-xs transition-transform ${
        isOpen ? "rotate-180" : "rotate-0"
      }`}
    >
      ▾
    </span>
  );

  const pillBase =
    "rounded-full border px-3 py-1 text-xs font-medium transition";
  const pillSelected =
    "border-blue-500 bg-blue-50 text-blue-700 shadow-sm";
  const pillUnselected =
    "border-gray-300 bg-gray-50 text-gray-700 hover:border-blue-300 hover:bg-blue-50/50";

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      {/* Header row */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">Filters</h2>
          <p className="text-xs text-gray-500">
            {activeFiltersCount} active
          </p>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs font-medium text-blue-600 hover:text-blue-800"
        >
          Clear all
        </button>
      </div>

      <div className="space-y-3 text-sm">
        {/* Customer Region */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection("region")}
            className={sectionHeaderClasses}
          >
            <span>Customer Region</span>
            {chevron(open.region)}
          </button>
          {open.region && (
            <div className="mt-2 flex flex-wrap gap-2">
              {regionOptions.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() =>
                    onRegionsChange(toggleInArray(regions, r))
                  }
                  className={`${pillBase} ${
                    regions.includes(r) ? pillSelected : pillUnselected
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Gender */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection("gender")}
            className={sectionHeaderClasses}
          >
            <span>Gender</span>
            {chevron(open.gender)}
          </button>
          {open.gender && (
            <div className="mt-2 flex flex-wrap gap-2">
              {genderOptions.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() =>
                    onGendersChange(toggleInArray(genders, g))
                  }
                  className={`${pillBase} ${
                    genders.includes(g) ? pillSelected : pillUnselected
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Age Range */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection("age")}
            className={sectionHeaderClasses}
          >
            <span>Age Range</span>
            {chevron(open.age)}
          </button>
          {open.age && (
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-gray-500">
                  Min
                </label>
                <input
                  type="number"
                  min="0"
                  value={ageRange.min}
                  onChange={(e) =>
                    onAgeRangeChange({
                      ...ageRange,
                      min: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-300"
                  placeholder="Min"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-500">
                  Max
                </label>
                <input
                  type="number"
                  min="0"
                  value={ageRange.max}
                  onChange={(e) =>
                    onAgeRangeChange({
                      ...ageRange,
                      max: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-300"
                  placeholder="Max"
                />
              </div>
            </div>
          )}
        </div>

        {/* Product Category */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection("category")}
            className={sectionHeaderClasses}
          >
            <span>Product Category</span>
            {chevron(open.category)}
          </button>
          {open.category && (
            <div className="mt-2 flex flex-wrap gap-2">
              {categoryOptions.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() =>
                    onCategoriesChange(toggleInArray(categories, c))
                  }
                  className={`${pillBase} ${
                    categories.includes(c)
                      ? pillSelected
                      : pillUnselected
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tags */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection("tags")}
            className={sectionHeaderClasses}
          >
            <span>Tags</span>
            {chevron(open.tags)}
          </button>
          {open.tags && (
            <div className="mt-2 flex flex-wrap gap-2">
              {tagOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() =>
                    onTagsChange(toggleInArray(tags, t))
                  }
                  className={`${pillBase} ${
                    tags.includes(t) ? pillSelected : pillUnselected
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Payment Method */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection("payment")}
            className={sectionHeaderClasses}
          >
            <span>Payment Method</span>
            {chevron(open.payment)}
          </button>
          {open.payment && (
            <div className="mt-2 flex flex-wrap gap-2">
              {paymentOptions.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() =>
                    onPaymentsChange(toggleInArray(payments, p))
                  }
                  className={`${pillBase} ${
                    payments.includes(p)
                      ? pillSelected
                      : pillUnselected
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Date Range */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection("date")}
            className={sectionHeaderClasses}
          >
            <span>Date Range</span>
            {chevron(open.date)}
          </button>
          {open.date && (
            <div className="mt-2 space-y-2">
              <div>
                <label className="mb-1 block text-xs text-gray-500">
                  From
                </label>
                <input
                  type="date"
                  value={dateRange.from}
                  onChange={(e) =>
                    onDateRangeChange({
                      ...dateRange,
                      from: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-300"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-500">
                  To
                </label>
                <input
                  type="date"
                  value={dateRange.to}
                  onChange={(e) =>
                    onDateRangeChange({
                      ...dateRange,
                      to: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-300"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}









