import Link from "next/link";
import type { Organization } from "@/types/crm";
import { STANCE_LABELS, STANCE_COLORS, cn } from "@/lib/utils";

const ORG_TYPE_LABELS: Record<string, string> = {
  "political-party": "מפלגה",
  "yeshiva": "ישיבה",
  "ngo": "ארגון",
  "government-body": "גוף ממשלתי",
  "court": "בית משפט",
  "media-outlet": "תקשורת",
};

interface Props {
  org: Organization;
}

export function OrgCard({ org }: Props) {
  return (
    <Link href={`/crm/organizations/${org.id}`} className="block group">
      <div className="bg-white border border-border rounded-xl p-5 h-full hover:shadow-md hover:border-brand-200 transition-all">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-semibold text-gray-900 group-hover:text-brand-700 transition-colors">
              {org.nameHe}
            </h3>
            <p className="text-sm text-muted-foreground">{org.nameEn}</p>
          </div>
          {org.founded && (
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {org.founded}~
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
            {ORG_TYPE_LABELS[org.type] || org.type}
          </span>
          {org.stream && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">
              {org.stream}
            </span>
          )}
          <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", STANCE_COLORS[org.stance])}>
            {STANCE_LABELS[org.stance]}
          </span>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2">{org.description}</p>
      </div>
    </Link>
  );
}
