// Coloured pill badge for order status, used on the customer orders list and
// the admin orders list. Each status gets a distinct colour so the state is
// visible at a glance without reading the text carefully.

type OrderStatus =
  | "PENDING"
  | "PAID"
  | "APPROVED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

const STATUS_STYLES: Record<OrderStatus, string> = {
  PENDING:    "bg-yellow-100 text-yellow-800",
  PAID:       "bg-blue-100   text-blue-800",
  APPROVED:   "bg-indigo-100 text-indigo-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  SHIPPED:    "bg-orange-100 text-orange-800",
  DELIVERED:  "bg-green-100  text-green-800",
  CANCELLED:  "bg-red-100    text-red-700",
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING:    "Awaiting payment",
  PAID:       "Payment received",
  APPROVED:   "Approved",
  PROCESSING: "Processing",
  SHIPPED:    "Shipped",
  DELIVERED:  "Delivered",
  CANCELLED:  "Cancelled",
};

export function StatusBadge({ status }: { status: string }) {
  const s = status as OrderStatus;
  const styles = STATUS_STYLES[s] ?? "bg-gray-100 text-gray-700";
  const label = STATUS_LABELS[s] ?? status;
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${styles}`}
    >
      {label}
    </span>
  );
}
