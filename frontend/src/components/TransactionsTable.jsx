// src/components/TransactionsTable.jsx
export default function TransactionsTable({ data, loading }) {
  if (loading) {
    return (
      <div className="px-6 py-8 text-center text-sm text-gray-500">
        Loading transactions…
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="px-6 py-8 text-center text-sm text-gray-500">
        No transactions found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">
              TRANSACTION ID
            </th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">
              DATE
            </th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">
              CUSTOMER
            </th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">
              PHONE
            </th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">
              GENDER
            </th>

            {/* AGE – more right padding */}
            <th
              className="px-4 py-3 text-right font-semibold text-gray-600"
              style={{ paddingRight: "2rem" }}
            >
              AGE
            </th>

            {/* CATEGORY – more left padding */}
            <th
              className="px-4 py-3 text-left font-semibold text-gray-600"
              style={{ paddingLeft: "2rem" }}
            >
              CATEGORY
            </th>

            <th className="px-4 py-3 text-right font-semibold text-gray-600">
              QUANTITY
            </th>

            {/* FINAL AMOUNT – more right padding */}
            <th
              className="px-4 py-3 text-right font-semibold text-gray-600"
              style={{ paddingRight: "2rem" }}
            >
              FINAL AMOUNT
            </th>

            {/* REGION – more left padding */}
            <th
              className="px-4 py-3 text-left font-semibold text-gray-600"
              style={{ paddingLeft: "2rem" }}
            >
              REGION
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100 bg-white">
          {data.map((row) => (
            <tr key={row.transactionId}>
              <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                {row.transactionId}
              </td>
              <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                {row.date}
              </td>
              <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                {row.customerName}
              </td>
              <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                {row.phoneNumber}
              </td>
              <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                {row.gender}
              </td>

              {/* AGE cells – match header spacing */}
              <td
                className="px-4 py-3 text-right text-gray-700 whitespace-nowrap"
                style={{ paddingRight: "2rem" }}
              >
                {row.age}
              </td>

              {/* CATEGORY cells */}
              <td
                className="px-4 py-3 text-gray-700 whitespace-nowrap"
                style={{ paddingLeft: "2rem" }}
              >
                {row.productCategory || row.category}
              </td>

              <td className="px-4 py-3 text-right text-gray-700 whitespace-nowrap">
                {row.quantity}
              </td>

              {/* FINAL AMOUNT cells */}
              <td
                className="px-4 py-3 text-right font-medium text-gray-900 whitespace-nowrap"
                style={{ paddingRight: "2rem" }}
              >
                ₹{" "}
                {Number(row.finalAmount || row["Final Amount"]).toLocaleString(
                  "en-IN",
                  {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }
                )}
              </td>

              {/* REGION cells */}
              <td
                className="px-4 py-3 text-gray-700 whitespace-nowrap"
                style={{ paddingLeft: "2rem" }}
              >
                {row.region || row.customerRegion}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



