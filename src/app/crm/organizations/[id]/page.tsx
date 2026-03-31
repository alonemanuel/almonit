import { getOrganizations, getOrgById, getPersonById, getEventById } from "@/lib/crm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { STANCE_LABELS, STANCE_COLORS, formatHebrewDate, cn } from "@/lib/utils";

export async function generateStaticParams() {
  return getOrganizations().map((o) => ({ id: o.id }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OrgDetailPage({ params }: Props) {
  const { id } = await params;
  const org = getOrgById(id);
  if (!org) notFound();

  const people = (org.linkedPeople || [])
    .map((pid) => getPersonById(pid))
    .filter(Boolean);
  const events = (org.linkedEvents || [])
    .map((eid) => getEventById(eid))
    .filter(Boolean);

  const ORG_TYPE_LABELS: Record<string, string> = {
    "political-party": "מפלגה",
    "yeshiva": "ישיבה",
    "ngo": "ארגון",
    "government-body": "גוף ממשלתי",
    "court": "בית משפט",
    "media-outlet": "תקשורת",
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/crm/organizations" className="text-brand-500 text-sm hover:underline mb-6 block">
        → ארגונים
      </Link>

      <div className="bg-white border border-border rounded-2xl p-8 mb-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{org.nameHe}</h1>
            <p className="text-muted-foreground text-sm">{org.nameEn}</p>
          </div>
          {org.founded && (
            <span className="text-sm text-muted-foreground whitespace-nowrap">הוקם {org.founded}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
            {ORG_TYPE_LABELS[org.type] || org.type}
          </span>
          {org.stream && (
            <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">
              {org.stream}
            </span>
          )}
          <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", STANCE_COLORS[org.stance])}>
            {STANCE_LABELS[org.stance]}
          </span>
        </div>

        <p className="text-gray-700">{org.description}</p>

        {org.website && (
          <a
            href={org.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-sm text-brand-500 hover:underline"
          >
            אתר האינטרנט ←
          </a>
        )}
      </div>

      {people.length > 0 && (
        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">אנשי מפתח</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {people.map((p) => p && (
              <Link
                key={p.id}
                href={`/crm/people/${p.id}`}
                className="bg-white border border-border rounded-lg p-3 hover:border-brand-200 hover:shadow-sm transition-all flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-brand-50 flex items-center justify-center text-brand-700 font-bold shrink-0">
                  {p.nameHe.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-sm text-gray-900">{p.nameHe}</div>
                  <div className="text-xs text-muted-foreground">{p.role}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {events.length > 0 && (
        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">אירועים קשורים</h2>
          <div className="space-y-2">
            {events.map((e) => e && (
              <div key={e.id} className="bg-white border border-border rounded-lg p-3">
                <div className="font-medium text-sm text-gray-900">{e.titleHe}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{formatHebrewDate(e.date)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
