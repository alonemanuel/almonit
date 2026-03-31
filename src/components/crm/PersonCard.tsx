import Link from "next/link";
import type { Person } from "@/types/crm";
import { AFFILIATION_LABELS, cn } from "@/lib/utils";

const AFFILIATION_COLORS: Record<string, string> = {
  political: "bg-blue-100 text-blue-800",
  religious: "bg-purple-100 text-purple-800",
  activist: "bg-green-100 text-green-800",
  legal: "bg-yellow-100 text-yellow-800",
  academic: "bg-orange-100 text-orange-800",
  media: "bg-gray-100 text-gray-700",
};

interface Props {
  person: Person;
}

export function PersonCard({ person }: Props) {
  return (
    <Link href={`/crm/people/${person.id}`} className="block group">
      <div className="bg-white border border-border rounded-xl p-5 h-full hover:shadow-md hover:border-brand-200 transition-all">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-brand-700 font-bold text-lg shrink-0">
            {person.nameHe.charAt(0)}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-gray-900 group-hover:text-brand-700 transition-colors truncate">
              {person.nameHe}
            </h3>
            <p className="text-sm text-muted-foreground truncate">{person.role}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", AFFILIATION_COLORS[person.affiliation])}>
            {AFFILIATION_LABELS[person.affiliation]}
          </span>
          {person.party && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
              {person.party}
            </span>
          )}
        </div>

        <p className="text-sm text-gray-600 line-clamp-2">{person.position}</p>
      </div>
    </Link>
  );
}
