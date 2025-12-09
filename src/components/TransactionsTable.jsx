const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function formatAmount(val) {
  if (val === null || val === undefined || isNaN(val)) return "–";
  return formatter.format(val);
}

function statusClass(status) {
  if (!status) return "badge badge--status";
  const normalized = status.toLowerCase();
  if (normalized.includes("complete") || normalized.includes("delivered")) {
    return "badge badge--status status--success";
  }
  if (normalized.includes("cancel")) {
    return "badge badge--status status--danger";
  }
  if (normalized.includes("pending") || normalized.includes("processing")) {
    return "badge badge--status status--warning";
  }
  return "badge badge--status";
}

function paymentClass(method) {
  if (!method) return "badge badge--pill";
  const m = method.toLowerCase();
  if (m.includes("upi")) return "badge badge--pill pill--primary";
  if (m.includes("card")) return "badge badge--pill pill--neutral";
  if (m.includes("cash")) return "badge badge--pill pill--soft";
  return "badge badge--pill";
}

export default function TransactionsTable({ data, loading }) {
  if (loading) {
    return (
      <div className="table-placeholder table-placeholder--loading">
        Loading live sales snapshot…
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="table-placeholder">
        No results match your current search and filters.
        <br />
        Try widening the date range or clearing some filters.
      </div>
    );
  }

  return (
    <table className="transactions-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Customer</th>
          <th>Phone</th>
          <th>Region</th>
          <th>Product</th>
          <th>Category</th>
          <th>Qty</th>
          <th>Total</th>
          <th>Final</th>
          <th>Payment</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={`${row.customerId}-${row.productId}-${idx}`}>
            <td>{row.date}</td>
            <td>{row.customerName}</td>
            <td>{row.phoneNumber}</td>
            <td>{row.customerRegion}</td>
            <td>{row.productName}</td>
            <td>{row.productCategory}</td>
            <td>{row.quantity}</td>
            <td>{formatAmount(row.totalAmount)}</td>
            <td>{formatAmount(row.finalAmount)}</td>
            <td>
              <span className={paymentClass(row.paymentMethod)}>
                {row.paymentMethod || "—"}
              </span>
            </td>
            <td>
              <span className={statusClass(row.orderStatus)}>
                {row.orderStatus || "—"}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
