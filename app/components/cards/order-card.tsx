/**
 * Order detail card — shows order info, items, status, tracking.
 */
"use client";

import { useT } from "../../../lib/i18n";

interface OrderItem {
  name: string;
  specs: string;
  quantity: number;
  price: number;
}

interface Order {
  orderId: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  createdAt: string;
  trackingNumber?: string;
  carrier?: string;
}

const STATUS_COLORS: Record<string, { color: string; bg: string }> = {
  pending: { color: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200" },
  shipped: { color: "text-orange-700", bg: "bg-orange-50 border-orange-200" },
  delivered: { color: "text-green-700", bg: "bg-green-50 border-green-200" },
  refund_requested: { color: "text-orange-700", bg: "bg-orange-50 border-orange-200" },
  refund_approved: { color: "text-orange-700", bg: "bg-orange-50 border-orange-200" },
  refund_completed: { color: "text-stone-700", bg: "bg-cream-50/80 border-orange-100" },
  exchange_requested: { color: "text-orange-700", bg: "bg-orange-50 border-orange-200" },
  exchange_shipped: { color: "text-orange-700", bg: "bg-orange-50 border-orange-200" },
};

export function OrderCard({ order }: { order: Order }) {
  const { t, locale } = useT();
  const colors = STATUS_COLORS[order.status] || { color: "text-stone-700", bg: "bg-cream-50/80 border-orange-100" };
  const label = t(`status.${order.status}`);

  return (
    <div className="bg-white/80 rounded-xl border border-orange-100 shadow-sm overflow-hidden max-w-sm">
      {/* Header */}
      <div className="px-4 py-3 bg-cream-50/80 border-b border-orange-100 flex items-center justify-between">
        <span className="text-xs font-mono text-stone-500">{order.orderId}</span>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${colors.bg} ${colors.color}`}>
          {label}
        </span>
      </div>

      {/* Items */}
      <div className="px-4 py-3 space-y-2">
        {order.items.map((item, i) => (
          <div key={i} className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-stone-800">{item.name}</p>
              <p className="text-xs text-stone-500">{item.specs} x{item.quantity}</p>
            </div>
            <span className="text-sm font-medium text-stone-700">¥{item.price}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-cream-50/80 border-t border-orange-100 space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-stone-500">{t("ui.card.order.total")}</span>
          <span className="font-semibold text-stone-800">¥{order.totalAmount}</span>
        </div>
        {order.trackingNumber && (
          <div className="flex justify-between text-xs text-stone-500">
            <span>{t("ui.card.order.shipping")}</span>
            <span>{order.carrier} {order.trackingNumber}</span>
          </div>
        )}
        <div className="flex justify-between text-xs text-stone-400">
          <span>{t("ui.card.order.placedAt")}</span>
          <span>{new Date(order.createdAt).toLocaleDateString(locale === "en" ? "en-US" : "zh-CN")}</span>
        </div>
      </div>
    </div>
  );
}
