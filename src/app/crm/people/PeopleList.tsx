"use client";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PersonCard } from "@/components/crm/PersonCard";
import type { Person } from "@/types/crm";

interface Props {
  people: Person[];
}

export function PeopleList({ people }: Props) {
  const [query, setQuery] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [party, setParty] = useState("");

  const parties = useMemo(
    () => Array.from(new Set(people.map((p) => p.party).filter(Boolean))) as string[],
    [people]
  );

  const filtered = useMemo(() => {
    return people.filter((p) => {
      if (query) {
        const q = query.toLowerCase();
        if (
          !p.nameHe.includes(query) &&
          !p.nameEn.toLowerCase().includes(q) &&
          !p.role.includes(query) &&
          !p.bio.includes(query)
        ) return false;
      }
      if (affiliation && p.affiliation !== affiliation) return false;
      if (party && p.party !== party) return false;
      return true;
    });
  }, [people, query, affiliation, party]);

  const hasFilter = query || affiliation || party;

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="חיפוש שם, תפקיד..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-2 pr-9 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 text-right"
          />
        </div>
        <select
          value={affiliation}
          onChange={(e) => setAffiliation(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 text-right"
        >
          <option value="">תחום — הכול</option>
          <option value="political">פוליטי</option>
          <option value="religious">דתי</option>
          <option value="legal">משפטי</option>
          <option value="activist">פעיל אזרחי</option>
          <option value="academic">אקדמי</option>
        </select>
        <select
          value={party}
          onChange={(e) => setParty(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 text-right"
        >
          <option value="">מפלגה — הכול</option>
          {parties.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      <p className="text-sm text-gray-400 mb-4">
        {filtered.length} תוצאות
        {hasFilter && (
          <button
            className="mr-2 text-blue-500 hover:underline text-xs"
            onClick={() => { setQuery(""); setAffiliation(""); setParty(""); }}
          >
            נקה סינון
          </button>
        )}
      </p>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 py-12">לא נמצאו אנשים התואמים לחיפוש</p>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <PersonCard key={p.id} person={p} />)}
        </div>
      )}
    </div>
  );
}
