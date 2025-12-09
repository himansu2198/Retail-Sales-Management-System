// src/components/SortDropdown.jsx


const SORT_OPTIONS = [
  { value: "date_desc", label: "Date ↓ (Newest First)" },
  { value: "date_asc", label: "Date ↑ (Oldest First)" },
  { value: "quantity_desc", label: "Quantity (High → Low)" },
  { value: "quantity_asc", label: "Quantity (Low → High)" },
  { value: "customerName_asc", label: "Customer Name (A → Z)" },
];

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="flex flex-col items-start">
      <span className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Sort by
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
