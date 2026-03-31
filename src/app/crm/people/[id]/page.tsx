import { getPeople, getPersonById, getOrgById, getEventById } from "@/lib/crm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AFFILIATION_LABELS, STANCE_COLORS, formatHebrewDate, cn } from "@/lib/utils";

export async function generateStaticParams() {
  return getPeople().map((p) => ({ id: p.id }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PersonDetailPage({ params }: Props) {
  const { id } = await params;
  const person = getPersonById(id);
  if (!person) notFound();

  const orgs = (person.linkedOrganizations || [])
    .map((oid) => getOrgById(oid))
    .filter(Boolean);
  const events = (person.linkedEvents || [])
    .map((eid) => getEventById(eid))
    .filter(Boolean);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/crm/people" className="text-brand-500 text-sm hover:underline mb-6 block">
        → אנשי מפתח
      </Link>

      <div className="bg-white border border-border rounded-2xl p-8 mb-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-brand-50 border-2 border-brand-200 flex items-center justify-center text-brand-700 font-bold text-2xl shrink-0">
            {person.nameHe.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{person.nameHe}</h1>
            <p className="text-muted-foreground">{person.role}</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full font-medium">
                {AFFILIATION_LABELS[person.affiliation]}
              </span>
              {person.party && (
                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
                  {person.party}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">ביוגרפיה</h3>
            <p className="text-gray-700">{person.bio}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">עמדה בסוגייה</h3>
            <p className="text-gray-700">{person.position}</p>
          </div>
        </div>

        {person.keyQuotes && person.keyQuotes.length > 0 && (
          <div className="mt-5 space-y-3">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">ציטוטים מרכזיים</h3>
            {person.keyQuotes.map((q, i) => (
              <blockquote key={i} className="border-r-4 border-brand-500 pr-4 py-2 bg-brand-50 rounded-l-lg">
                <p className="text-gray-800 italic text-sm">&quot;{q.quote}&quot;</p>
                <footer className="text-xs text-muted-foreground mt-1">
                  {q.source} · {formatHebrewDate(q.date)}
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>

      {orgs.length > 0 && (
        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">ארגונים קשורים</h2>
          <div className="flex flex-wrap gap-2">
            {orgs.map((o) => o && (
              <Link
                key={o.id}
                href={`/crm/organizations/${o.id}`}
                className={cn("text-sm px-3 py-1.5 rounded-lg border font-medium transition-colors hover:shadow-sm", STANCE_COLORS[o.stance])}
              >
                {o.nameHe}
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

      {person.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {person.tags.map((tag) => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
