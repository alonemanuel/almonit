"use client";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterConfig {
  key: string;
  label: string;
  options: FilterOption[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface CrmSearchProps<T extends Record<string, any>> {
  data: T[];
  filterConfigs: FilterConfig[];
  searchFields: (keyof T)[];
  renderCard: (item: T) => React.ReactNode;
  emptyMessage?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CrmSearch<T extends Record<string, any>>({
  data,
  filterConfigs,
  searchFields,
  renderCard,
  emptyMessage = "לא נמצאו תוצאות",
}: CrmSearchProps<T>) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return data.filter((item) => {
      if (query) {
        const q = query.toLowerCase();
        const matches = searchFields.some((field) => {
          const val = item[field];
          if (typeof val === "string") return val.toLowerCase().includes(q);
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          if (Array.isArray(val)) return val.some((v: any) => String(v).toLowerCase().includes(q));
          return false;
        });
        if (!matches) return false;
      }
      for (const [key, value] of Object.entries(filters)) {
        if (!value) continue;
        if (item[key] !== value) return false;
      }
      return true;
    });
  }, [data, query, filters, searchFields]);

  return (
    <div>
      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="חיפוש..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-border rounded-lg px-4 py-2 pr-9 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-right"
          />
        </div>
        {filterConfigs.map((fc) => (
          <select
            key={fc.key}
            value={filters[fc.key] || ""}
            onChange={(e) => setFilters((prev) => ({ ...prev, [fc.key]: e.target.value }))}
            className="border border-border rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-right"
          >
            <option value="">{fc.label} — הכול</option>
            {fc.options.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        ))}
      </div>

      {/* Result count */}
      <p className="text-sm text-muted-foreground mb-4">
        {filtered.length} תוצאות
        {(query || Object.values(filters).some(Boolean)) && (
          <button
            className="mr-2 text-brand-500 hover:underline text-xs"
            onClick={() => { setQuery(""); setFilters({}); }}
          >
            נקה סינון
          </button>
        )}
      </p>

      {filtered.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">{emptyMessage}</p>
      ) : (
        <div className={cn("grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3")}>
          {filtered.map((item, i) => (
            <div key={i}>{renderCard(item)}</div>
          ))}
        </div>
      )}
    </div>
  );
}
