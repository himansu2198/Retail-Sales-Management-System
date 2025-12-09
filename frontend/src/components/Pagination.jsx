// src/components/Pagination.jsx

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const canPrev = page > 1;
  const canNext = page < totalPages;

  const windowSize = 5;
  let start = Math.max(1, page - 2);
  let end = Math.min(totalPages, start + windowSize - 1);
  if (end - start < windowSize - 1) {
    start = Math.max(1, end - windowSize + 1);
  }

  const pages = [];
  for (let p = start; p <= end; p++) pages.push(p);

  return (
    // full-width bar, left = buttons, right = "Page X of Y"
    <div className="mt-4 flex w-full items-center justify-between gap-4 text-sm text-gray-700">
      {/* LEFT: Previous + page numbers */}
      <div className="flex items-center gap-2">
        {/* Previous */}
        <button
          onClick={() => canPrev && onPageChange(page - 1)}
          disabled={!canPrev}
          className="inline-flex items-center rounded-full border border-gray-300 bg-white px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>

        {/* Page numbers */}
        <div className="flex items-center gap-2">
          {start > 1 && (
            <>
              <button
                onClick={() => onPageChange(1)}
                className={`h-8 w-8 rounded-full border text-sm ${
                  page === 1
                    ? "border-blue-500 bg-blue-500 text-white"
                    : "border-gray-300 bg-white text-gray-700"
                }`}
              >
                1
              </button>
              {start > 2 && <span className="px-1 text-gray-400">…</span>}
            </>
          )}

          {pages.map((p) => (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`h-8 w-8 rounded-full border text-sm ${
                page === p
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-gray-300 bg-white text-gray-700"
              }`}
            >
              {p}
            </button>
          ))}

          {end < totalPages && (
            <>
              {end < totalPages - 1 && (
                <span className="px-1 text-gray-400">…</span>
              )}
              <button
                onClick={() => onPageChange(totalPages)}
                className={`h-8 w-8 rounded-full border text-sm ${
                  page === totalPages
                    ? "border-blue-500 bg-blue-500 text-white"
                    : "border-gray-300 bg-white text-gray-700"
                }`}
              >
                {totalPages}
              </button>
            </>
          )}
        </div>
      </div>

      {/* RIGHT: Page info */}
      <div className="text-xs text-gray-500 whitespace-nowrap">
        Page {page.toLocaleString()} of {totalPages.toLocaleString()}
      </div>
    </div>
  );
}

