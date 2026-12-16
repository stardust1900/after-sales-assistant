/**
 * FAQ sources card — shows which policy documents were referenced.
 */
"use client";

import { useT } from "../../../lib/i18n";

interface FaqSource {
  id: string;
  title: string;
  category: string;
}

const CATEGORY_ICONS: Record<string, string> = {
  refund: "💰",
  exchange: "🔄",
  shipping: "🚚",
  warranty: "🛡️",
  general: "📋",
};

export function FaqCard({ sources }: { sources: FaqSource[] }) {
  const { t } = useT();
  if (!sources || sources.length === 0) return null;

  return (
    <div className="bg-white/80 rounded-xl border border-orange-100 shadow-sm overflow-hidden max-w-sm">
      <div className="px-4 py-2 bg-orange-50 border-b border-orange-100">
        <span className="text-xs font-medium text-orange-700">{t("ui.card.faq.title")}</span>
      </div>
      <div className="px-4 py-2 space-y-1">
        {sources.map(source => (
          <div key={source.id} className="flex items-center gap-2 text-xs">
            <span>{CATEGORY_ICONS[source.category] || "📄"}</span>
            <span className="text-stone-700">{source.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
