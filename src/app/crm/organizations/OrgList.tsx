"use client";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { OrgCard } from "@/components/crm/OrgCard";
import type { Organization } from "@/types/crm";

interface Props {
  orgs: Organization[];
}

export function OrgList({ orgs }: Props) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [stance, setStance] = useState("");

  const filtered = useMemo(() => {
    return orgs.filter((o) => {
      if (query) {
        const q = query.toLowerCase();
        if (!o.nameHe.includes(query) && !o.nameEn.toLowerCase().includes(q) && !o.description.includes(query)) return false;
      }
      if (type && o.type !== type) return false;
      if (stance && o.stance !== stance) return false;
      return true;
    });
  }, [orgs, query, type, stance]);

  const hasFilter = query || type || stance;

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="חיפוש שם, תיאור..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-2 pr-9 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 text-right"
          />
        </div>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 text-right"
        >
          <option value="">סוג — הכול</option>
          <option value="political-party">מפלגה</option>
          <option value="yeshiva">ישיבה</option>
          <option value="ngo">ארגון</option>
          <option value="government-body">גוף ממשלתי</option>
          <option value="court">בית משפט</option>
        </select>
        <select
          value={stance}
          onChange={(e) => setStance(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 text-right"
        >
          <option value="">עמדה — הכול</option>
          <option value="against-conscription">נגד גיוס</option>
          <option value="for-conscription">בעד גיוס</option>
          <option value="neutral">ניטרלי</option>
        </select>
      </div>

      <p className="text-sm text-gray-400 mb-4">
        {filtered.length} תוצאות
        {hasFilter && (
          <button
            className="mr-2 text-blue-500 hover:underline text-xs"
            onClick={() => { setQuery(""); setType(""); setStance(""); }}
          >
            נקה סינון
          </button>
        )}
      </p>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 py-12">לא נמצאו ארגונים התואמים לחיפוש</p>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((o) => <OrgCard key={o.id} org={o} />)}
        </div>
      )}
    </div>
  );
}
